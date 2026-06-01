import React, { useContext, useEffect, useState } from "react";
import {
  Autocomplete,
  Container,
  Dialog,
  DialogContent,
  DialogContentText,
  Grid,
  TextField,
} from "@mui/material";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import DataContext from "../../../context/DataContext";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Eventregister from "../../Media-module/Media-layout-page/Event-Page/Eventregister";
import apiService from "../../../api/apiService";
import { MdArrowDropDownCircle } from "react-icons/md";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
const HomeEventSection = () => {
  const { navigator, setPageLoading, fullScreen } = useContext(DataContext);
  useDidMountEffect(() => {
    categorylistApi();
  }, []);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [opens, setOpens] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [categoryId, setCategoryId] = useState("");
  const [week, setWeek] = useState(0);
  const [upcomingEvents, setUpcomingEvents] = useState(true);
  const [activeTab, setActiveTab] = useState("upcoming");
  const [screenSize, setScreenSize] = useState(4);
  let token = localStorage.getItem("jwttoken");
  let useId = localStorage.getItem("id");
  var type = localStorage.getItem("type");
  useDidMountEffect(() => {
    listApi();
  }, [page, categoryId, week, upcomingEvents]);
  const [eventList, setEventList] = useState([]);

  const listApi = () => {
    setEventList([]);
    setPageLoading(true);
    const today = new Date();
    const nextYear = new Date();
    nextYear.setFullYear(today.getFullYear() + 1);

    // Format the dates as YYYY-MM-DD
    const fromDate = today.toISOString().split("T")[0];
    const toDate = nextYear.toISOString().split("T")[0];
    var req = {
      categoryId: categoryId,
      listSize: 1000,
      pageNumber: page,
      // week: week,
      // fromDate: fromDate,
      // toDate: toDate,
      upcomingEvents: upcomingEvents,
    };
    let method;
    if (token) {
      method = "post";
    } else {
      method = "unauthpost";
    }
    apiService(`event/home/list`, req, method)
      .then((result) => {
        setPageLoading(false);
        if (result && result.data && result.data.event) {
          setEventList(result.data.event);
          setTotalPage(result.data.totalPages);
        }
      })
      .catch((err) => {});
  };
  const handleWeekChange = (value) => {
    setWeek(value);
  };
  const [eventId, setEventId] = useState(0);
  // const handleRegister = (val) => {
  //   var token = localStorage.getItem("jwttoken");
  //   if (token === "") {
  //     navigator("/login");
  //   } else if (token === null) {
  //     navigator("/login");
  //   } else {
  //     setEventId(val);
  //     setOpens(true);
  //   }
  // };
  const role = localStorage.getItem("role");
  const handleRegister = (val) => {
    var location = window.location.pathname;
    localStorage.setItem("EventLocation", location);
    if (
      role !== "CHIEF-EXECUTIVE-OFFICER" ||
      role !== "SUPER-ADMIN" ||
      role !== "VICE-PRESIDENT"
    ) {
      if (token) {
        debugger;
        var req = {
          userId: Number(useId),
          eventId: val.id,
          paid: val.paid,
          eventType: val.eventType,
        };
        apiService(`event/register`, req, "post")
          .then((result) => {
            navigator(`/event/${btoa(val.id)}`);
          })
          .catch((err) => {});
      } else {
        navigator("/login");
        debugger;
      }
    } else {
      navigator(`/event/${btoa(val.id)}`);
    }
  };
  const handleReportClose = () => {
    setOpens(false);
  };
  const handleChange = (value) => {
    setPage(value);
  };
  const [store, setStore] = useState([]);
  const categorylistApi = () => {
    apiService(`home/category/list?type=event`, "", "unauthget")
      .then((result) => {
        if (result && result.data && result.data.categories) {
          setStore(result.data.categories);
        }
      })
      .catch((err) => {});
  };
  const [eventValue, setEventValue] = useState("");

  const handleEventFilter = (id, name) => {
    setEventValue(name);

    if (name !== null) {
      var value = store.filter((option) => option.category === name);
      setCategoryId(value[0].id);
    } else {
      setCategoryId("");
    }
  };

  useEffect(() => {
    size();
  }, []);
  const size = () => {
    if (window.innerWidth > 1440) {
      setScreenSize(4);
    } else if (window.innerWidth <= 1440 && window.innerWidth > 1024) {
      setScreenSize(4);
    } else if (window.innerWidth <= 1024 && window.innerWidth > 992) {
      setScreenSize(4);
    } else if (window.innerWidth <= 992 && window.innerWidth > 768) {
      setScreenSize(4);
    } else if (window.innerWidth <= 768 && window.innerWidth > 575) {
      setScreenSize(4);
    } else {
      setScreenSize(1);
    }
  };

  const handleTabClick = (tab, status) => {
    setActiveTab(tab);
    setUpcomingEvents(status);
  };
  const isRegistrationClosed = (registrationEndDate) => {
    if (!registrationEndDate) return true;

    const currentDate = new Date();
    const registrationEnd = new Date(registrationEndDate);

    // Normalize both dates to midnight to ignore time comparison
    currentDate.setHours(0, 0, 0, 0);
    registrationEnd.setHours(0, 0, 0, 0);

    // Check if the current date is strictly greater than the registration end date
    return currentDate > registrationEnd;
  };
  const handleViewEventDetails = (val) => {
    var locationList = window.location.pathname;
    localStorage.setItem("EventLocation", locationList);
    debugger;
    navigator(`/event/${btoa(val)}`);
  };
  return (
    <section className="event-section">
      <div className="whole-event-sections">
        <div className="event-header mb-5">
          <h4>
            {/* <b>Upcoming Events</b> */}
            <b>Events</b>
          </h4>
        </div>
        <div className="home-event-title">
          {/* <h4 className="home-coming">
            <b>Events</b>
          </h4> */}
          <div className="event-filters">
            {/* <div className="filter-btns c-pointer">
              <span>
                <img
                  src={"/images/filtericn.png"}
                  alt="filtericn"
                  onClick={() => setShowForm(!showForm)}
                />
              </span>
              <p className="filter-text" onClick={() => setShowForm(!showForm)}>
                Filters
              </p>
            </div> */}
            <div className="mb-3">
              {/* {showForm && ( */}
              <Grid
                container
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                spacing={2}
              >
                <Grid item xs={12} sm={12} md={3} lg={3} xl={3}>
                  <div className="tabs-container">
                    <button
                      className={`tab ${
                        activeTab === "upcoming" ? "active" : ""
                      }`}
                      onClick={() => handleTabClick("upcoming", true)}
                    >
                      Upcoming
                    </button>
                    <button
                      className={`tab ${
                        activeTab === "previous" ? "active" : ""
                      }`}
                      onClick={() => handleTabClick("previous", false)}
                    >
                      Previous
                    </button>
                  </div>
                </Grid>
                <Grid item xs={12} sm={12} md={3} lg={3} xl={3}>
                  {showForm && (
                    <Autocomplete
                      // disableClearable
                      disablePortal
                      id="combo-box-demo"
                      value={eventValue}
                      options={store.map((option) => option.category)}
                      popupIcon={<MdArrowDropDownCircle />}
                      onChange={(e, selectedOption) =>
                        handleEventFilter(e, selectedOption)
                      }
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Select Category"
                          placeholder="Select Category"
                        />
                      )}
                    />
                  )}

                  <div>
                    {/* <Pagination
                      count={totalPage}
                      page={page}
                      onChange={handlepageChange}
                    /> */}
                  </div>
                </Grid>
              </Grid>
              {/* )} */}
            </div>
          </div>
          {eventList.length > 0 ? (
            <>
              <Swiper
                slidesPerView={screenSize}
                spaceBetween={30}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                pagination={{
                  clickable: true,
                  renderBullet: function (index, className) {
                    return `<span class="${className}" style="background-color: orange;"></span>`;
                  },
                }}
                modules={[Pagination, Autoplay]}
                className="mySwiper"
                style={{ paddingBottom: "50px" }}
              >
                {eventList &&
                  eventList.map((item, index) => (
                    <SwiperSlide>
                      {/* <div className="event-list">
                        <div
                          class="card"
                          style={{
                            width: "18rem",
                            minHeight: "380px",
                            borderRadius: "10px",
                            padding: "15px 0px",
                          }}
                          key={index}
                        >
                          <div className="event-img">
                            <img
                              src={
                                item.imageName
                                  ? item.imageName
                                  : "/images/oneTn/white-image.png"
                              }
                              class="event-home-img-top"
                              alt=""
                            />
                            <div className="img-top">
                              <div className="buttonStyle">
                                {item.category ? item.category : "-"}
                              </div>
                            </div>
                          </div>
                          <div
                            class="card-body"
                            style={{ padding: "10px", position: "relative" }}
                          >
                            <div className="event-details">
                              <div>
                                <h5>{item.title ? item.title : "-"}</h5>

                                <span className="event-location">
                                  <img
                                    src="/images/oneTn/locations.png"
                                    alt=""
                                    className="mr-2"
                                  />
                                  {item.location ? item.location : "-"}
                                </span>
                                <h6 className="event-time mt-2">
                                  <img
                                    src="/images/oneTn/calander.png"
                                    alt=""
                                    className="mr-2"
                                  />
                                  {item.startDay ? item.startDay : ""} ,{" "}
                                  {item.endDay ? item.endDay : ""}{" "}
                                  {item.startMonth ? item.startMonth : ""}{" "}
                                  {item.year ? item.year : ""}
                                </h6>
                              </div>
                              <div className="reg-fees2 mt-2">
                                <span className="event-free">
                                  ₹ {item.amount}/-{" "}
                                  <span className="event-frees-spans">
                                    onwards
                                  </span>
                                </span>

                                <div>
                                  <button
                                    className="reg-btn"
                                    onClick={() =>
                                      handleRegister(item.id, item.url)
                                    }
                                  >
                                    Book Now
                                  </button>
                                </div>                               
                              </div>
                            </div>
                          </div>
                        </div>
                      </div> */}
                      <div className="event-list" style={{ cursor: "pointer" }}>
                        <div
                          class="card"
                          style={{
                            width: "100%",
                            minHeight: "380px",
                            borderRadius: "10px",
                          }}
                        >
                          <div
                            className="event-img"
                            onClick={() => handleViewEventDetails(item.id)}
                          >
                            <img
                              src={
                                item.imageName
                                  ? item.imageName
                                  : "/images/oneTn/white-image.png"
                              }
                              class="card-img-top"
                              alt=""
                            />
                            {item.category && (
                              <div className="img-top">
                                <span>
                                  {item.category ? item.category : ""}
                                </span>
                              </div>
                            )}
                          </div>
                          <div
                            class="card-body"
                            style={{ padding: "10px", position: "relative" }}
                          >
                            <div className="event-details">
                              <div
                                onClick={() => handleViewEventDetails(item.id)}
                              >
                                <h5>{item.title}</h5>
                                <h6 className="event-time mt-2">
                                  <img
                                    src="/images/calendarimg.png"
                                    alt=""
                                    className="mr-2"
                                  />
                                  {item.startMonth ? item.startMonth : ""}{" "}
                                  {item.startDay ? item.startDay : ""},{" "}
                                  {item.fromyear ? item.fromyear : ""}{" "}
                                  {item.endMonth ? `- ${item.endMonth}` : ""}{" "}
                                  {item.endDay ? item.endDay : ""}
                                  {item.endDay
                                    ? `,${" "}${item.toyear ? item.toyear : ""}`
                                    : ""}
                                </h6>
                                <h6 className="event-time mt-2">
                                  <img
                                    src="/images/clock-icon.png"
                                    alt=""
                                    className="mr-2"
                                  />
                                  {item.time ? item.time : "-"}
                                </h6>
                                {/* <h6 className="event-time mt-2">
                                <img
                                  src="/images/logo/end.png"
                                  alt=""
                                  className="mr-2"
                                  style={{width:'20px'}}
                                />
                                {item.registrationEndDate ? formatDate(item.registrationEndDate) : "-"}
                                
                              </h6> */}
                                {item.district ? (
                                  <span className="event-location">
                                    <img
                                      src="/images/location-icon.png"
                                      alt=""
                                      className="mr-2"
                                      // onClick={() => handleMap(item.mapLink)}
                                    />
                                    {item.district}
                                  </span>
                                ) : (
                                  <span className="event-location">
                                    <img
                                      src="/images/online-symbal.png"
                                      alt=""
                                      className="mr-2"
                                    />
                                    {item.mode}
                                  </span>
                                )}
                              </div>
                              <div className="reg-feeing my-2">
                                <div>
                                  {item.paid === false ? (
                                    <span className="reg-titles">Free</span>
                                  ) : (
                                    <span className="reg-titles">
                                      ₹ &nbsp; {item.amount}
                                    </span>
                                  )}
                                </div>
                                {type !== "CORE-TEAM" ? (
                                  <>
                                    {item.register === false ? (
                                      <>
                                        {item.eventType === "open" ? (
                                          <div>
                                            {!isRegistrationClosed(
                                              item.registrationEndDate
                                            ) ? (
                                              <button
                                                className="reg-btn"
                                                style={{ padding: "7px 28px" }}
                                                onClick={() =>
                                                  handleRegister(item)
                                                }
                                              >
                                                Register
                                              </button>
                                            ) : (
                                              ""
                                            )}
                                          </div>
                                        ) : (
                                          <div>
                                            {!isRegistrationClosed(
                                              item.registrationEndDate
                                            ) ? (
                                              <button
                                                className="reg-btn"
                                                style={{ padding: "7px 28px" }}
                                                onClick={() =>
                                                  handleRegister(item)
                                                }
                                              >
                                                Show Interest
                                              </button>
                                            ) : (
                                              ""
                                            )}
                                          </div>
                                        )}
                                      </>
                                    ) : (
                                      <>
                                        {!isRegistrationClosed(
                                          item.registrationEndDate
                                        ) ? (
                                          <button
                                            className="reg-btn"
                                            style={{
                                              background: "gray",
                                              cursor: "not-allowed",
                                            }}
                                          >
                                            {item.eventType === "open"
                                              ? "Registered"
                                              : "Interest Recorded"}
                                          </button>
                                        ) : (
                                          ""
                                        )}
                                      </>
                                    )}
                                  </>
                                ) : (
                                  ""
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
              </Swiper>
            </>
          ) : (
            <>
              <h3
                style={{
                  textAlign: "center",
                  padding: "70px 0px",
                }}
              >
                Coming Soon . . .
              </h3>
            </>
          )}
        </div>
      </div>
      <Dialog fullScreen={fullScreen} maxWidth={"lg"} open={opens}>
        <DialogContent className="dialog-modal">
          <DialogContentText id="alert-dialog-description">
            <div>
              <span
                style={{ color: "#2260FF", cursor: "pointer" }}
                onClick={handleReportClose}
              >
                <ArrowBackIcon /> Back
              </span>
            </div>
            <Eventregister
              categoryId={eventId}
              setOpens={setOpens}
              via={"home"}
            />
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default HomeEventSection;

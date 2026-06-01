import {
  Dialog,
  DialogContent,
  DialogContentText,
  Pagination,
  Stack,
  Grid,
  Divider,
} from "@mui/material";
import React, { useContext, useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Eventregister from "./Eventregister";
import apiService from "../../../../api/apiService";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import DataContext from "../../../../context/DataContext";
import Mediafilter from "../Mediafilter";
import Norecordsfound from "../../../common-pages/Norecordsfound";
const Eventlist = () => {
  const { navigator, setPageLoading, fullScreen } = useContext(DataContext);
  const [opens, setOpens] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [searchInputValue, setSearchInputValue] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [depId, setDepId] = useState("");
  const [zoneId, setZoneId] = useState("");
  const [zoneName, setZoneName] = useState("");
  const [zoneData, setZoneData] = useState("");
  const [registerOpen, setRegisterOpen] = useState();
  const [activeTab, setActiveTab] = useState("upcoming");
  const [upcomingEvents, setUpcomingEvents] = useState(true);
  let token = localStorage.getItem("jwttoken");
  let useId = localStorage.getItem("id");
  var type = localStorage.getItem("type");
  useDidMountEffect(() => {
    listApi();
  }, [
    page,
    searchInputValue,
    categoryId,
    startDate,
    endDate,
    depId,
    zoneId,
    zoneName,
    zoneData,
    upcomingEvents,
  ]);
  const [eventList, setEventList] = useState([]);
  const listApi = () => {
    setEventList([]);
    setPageLoading(true);
    var req = {
      searchString: searchInputValue,
      categoryId: categoryId,
      listSize: 6,
      pageNumber: page,
      fromDate: startDate ? startDate : "",
      toDate: endDate ? endDate : "",
      zoneId: zoneId,
      district: zoneData,
      upcomingEvents: upcomingEvents,
      // token:token ?? ""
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
        if (result && result.data) {
          setTotalPage(result.data.totalPages);
          if (result.data.event) {
            setEventList(result.data.event);
            setRegisterOpen(result.data.registrationEndDate);
          }
        }
      })
      .catch((err) => {});
  };
  const [regCateId, setRegCateId] = useState("");
  // const handleRegister = (val) => {
  //   var token = localStorage.getItem("jwttoken");
  //   if (token === "") {
  //     navigator("/login");
  //   } else if (token === null) {
  //     navigator("/login");
  //   } else {
  //     setRegCateId(val);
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

  const handleTabClick = (tab, status) => {
    setActiveTab(tab);
    setUpcomingEvents(status);
    setPage(1);
    setTotalPage(1);
  };

  const handleReportClose = () => {
    setOpens(false);
    listApi();
  };
  const handleChange = (event, value) => {
    setPage(value);
  };
  const [selectionRange, setSelectionRange] = useState({
    startDate: new Date(),
    endDate: new Date(),
    key: "selection",
  });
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
    var location = window.location.pathname;
    localStorage.setItem("EventLocation", location);
    navigator(`/event/${btoa(val)}`);
  };
  const handleMap = (url) => {
    if (url !== undefined) {
      window.open(url, "_blank");
    }
  };
  const handleBookfest = () => {
    navigator("/fest");
  };
  return (
    <>
      <Grid
        container
        direction="row"
        alignItems="flex-start"
        justifyContent="center"
        spacing={3}
      >
        <Grid item sm={12} md={3} lg={3}>
          <Mediafilter
            endDate={endDate}
            setEndDate={setEndDate}
            startDate={startDate}
            setStartDate={setStartDate}
            selectionRange={selectionRange}
            setSelectionRange={setSelectionRange}
            setSearchInputValue={setSearchInputValue}
            setCategoryId={setCategoryId}
            type={"event"}
            seachLableName={"Enter Event"}
            setDepId={setDepId}
            setZoneId={setZoneId}
            setZoneName={setZoneName}
            zoneData={zoneData}
            setZoneData={setZoneData}
            page={page}
            setPage={setPage}
          />
        </Grid>
        <Grid item sm={12} md={9} lg={9}>
          <div className="event-title">
            <h2 className="event-titles">Events</h2>
            <div className="event-line">
              <img src="/images/event-line.png" alt="" />
            </div>
          </div>
          {/* <div className="banner-events-new">
            <img src={'/images/thiruvizhapage/Event_new_Banner.png'} alt="new_banners" className="new_banners_img" />
         <div className="banner_image_contents">
          <div>
          <h6 style={{fontWeight: 600}}>Startup Thiruvizha 2024 - Madurai Edition</h6>
          <span>Tamukkam Ground - Madurai</span>
          </div>
          <div>
            <button className="new_imag_banner_events" onClick={()=>handleBookfest()}>Book Now</button>
          </div>
         </div>
          </div> */}
          <div className="event-title">
            {/* <h4 className="event-titles">Previous Events</h4> */}
            {/* <div className="event-line">
              <img src="/images/event-line.png" alt="" />
            </div> */}
          </div>
          <div className="container-fluid">
            <Grid
              container
              direction="row"
              alignItems="flex-start"
              justifyContent="flex-start"
              spacing={3}
            >
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12}>
                <div
                  className="tabings-container mt-3 mb-4"
                  style={{
                    borderBottom: "2px solid #000000",
                    borderRadius: "8px",
                  }}
                >
                  <button
                    className={`tab ${
                      activeTab === "upcoming" ? "active" : ""
                    }`}
                    onClick={() => handleTabClick("upcoming", true)}
                    style={{ marginBottom: "8px" }}
                  >
                    Upcoming
                  </button>
                  <button
                    className={`tab ${
                      activeTab === "previous" ? "active" : ""
                    }`}
                    onClick={() => handleTabClick("previous", false)}
                    style={{ marginBottom: "8px" }}
                  >
                    Previous
                  </button>
                </div>
              </Grid>
              {eventList.length > 0 ? (
                eventList.map((item, i) => (
                  <Grid item xs={12} sm={12} md={12} lg={6} key={i}>
                    <div className="event-list" style={{ cursor: "pointer" }}>
                      <div className="card event-crd">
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
                            className="card-img-top"
                            alt=""
                          />
                          {item.category && (
                            <div className="img-top">
                              <span>{item.category ? item.category : ""}</span>
                            </div>
                          )}

                          {/* <div className="event-time-top">
                            <div className="home-event-days">
                              {item.startDay && (
                                <>
                                  <div className="time-bg">
                                    <h6 className="time-color">
                                      {item.startDay}
                                    </h6>
                                    <span>{item.startMonth}</span>
                                  </div>
                                </>
                              )}
                              {item.endDay && (
                                <>
                                  <div className="time-bg ml-2">
                                    <h6 className="time-color">
                                      {item.endDay}
                                    </h6>
                                    <span>{item.endMonth}</span>
                                  </div>
                                </>
                              )}
                            </div>
                          </div> */}
                        </div>
                        <div
                          className="card-body"
                          style={{ padding: "10px", position: "relative" }}
                          onClick={() => handleViewEventDetails(item.id)}
                        >
                          <div className="event-details">
                            <h5>{item.title}</h5>
                            <div className="event-clockss">
                              <div>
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
                              </div>
                              <Divider
                                orientation="vertical"
                                variant="middle"
                                flexItem
                                sx={{
                                  borderWidth: 1,
                                  fontWeight: "bold",
                                }}
                              />
                              <div>
                                <h6 className="event-time mt-2">
                                  <img
                                    src="/images/clock-icon.png"
                                    alt=""
                                    className="mr-2"
                                  />
                                  {item.time ? item.time : "-"}
                                </h6>
                              </div>
                            </div>
                            <div className="item-location">
                              {item.district ? (
                                <h6 className="event-location">
                                  <img
                                    src="/images/location-icon.png"
                                    alt=""
                                    className="mr-2"
                                    onClick={() => handleMap(item.mapLink)}
                                  />
                                  {item.venue} ,&nbsp;{item.district}&nbsp;
                                  {item.pinCode}
                                </h6>
                              ) : (
                                <h6 className="event-location">
                                  <img
                                    src="/images/online-symbal.png"
                                    alt=""
                                    className="mr-2"
                                  />
                                  {item.mode}
                                </h6>
                              )}
                            </div>
                          </div>
                        </div>
                        <div
                          className="reg-fees2 my-2"
                          style={{ paddingLeft: "10px" }}
                        >
                          <div>
                            {item.paid === false ? (
                              <span className="reg-titles">Free</span>
                            ) : (
                              <span className="reg-titles">
                                ₹&nbsp;{item.amount}
                              </span>
                            )}
                          </div>
                          {type !== "CORE-TEAM" ? (
                            <>
                              {item.register === false ? (
                                <div>
                                  {!isRegistrationClosed(
                                    item.registrationEndDate
                                  ) ? (
                                    <button
                                      className="reg-btn"
                                      style={{ padding: "7px 28px" }}
                                      onClick={() => handleRegister(item)}
                                    >
                                      {item.eventType === "open"
                                        ? "Register"
                                        : "Show Interest"}
                                    </button>
                                  ) : (
                                    ""
                                  )}
                                </div>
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
                  </Grid>
                ))
              ) : (
                <>
                  {/* <Norecordsfound name="No Records Found" /> */}
                  <div className="text-center w-100 m-5 nodatacss">
                    <div>
                      <img
                        src="/images/blue horizontal.png"
                        alt="blue horizontal.png"
                        className="logo_dash img-fluid"
                      />
                    </div>
                    <h5 className="mt-4">Coming Soon . . .</h5>
                    {/* <div className="mt-5">
                      <h3 className="title_p opa">StartupTN 3.0</h3>
                    </div> */}
                  </div>
                </>
              )}
            </Grid>
            {totalPage > 1 ? (
              <div className="event-pagination">
                <Stack spacing={2}>
                  <Pagination
                    count={totalPage}
                    page={page}
                    onChange={handleChange}
                  />
                </Stack>
              </div>
            ) : (
              <></>
            )}
          </div>
        </Grid>
      </Grid>
      <Dialog fullScreen={fullScreen} maxWidth={"lg"} open={opens}>
        <DialogContent sx={{ minWidth: "800px" }}>
          <div>
            <span
              style={{ color: "#2260FF", cursor: "pointer" }}
              onClick={handleReportClose}
            >
              <ArrowBackIcon /> Back
            </span>
          </div>
          <Eventregister
            categoryId={regCateId}
            setOpens={setOpens}
            via={"home"}
          />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Eventlist;

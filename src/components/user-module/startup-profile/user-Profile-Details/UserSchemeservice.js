import { Button, Divider } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { BiSearchAlt } from "react-icons/bi";
import { IoLocationOutline } from "react-icons/io5";
import { FaCalendarAlt } from "react-icons/fa";
import { FaRegClock } from "react-icons/fa6";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
// Import Swiper styles
import "swiper/css";
import apiService from "../../../../api/apiService";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import DataContext from "../../../../context/DataContext";
import Norecordsfound from "../../../common-pages/Norecordsfound";

const UserSchemeservice = () => {
  const { navigator, setPageLoading } = useContext(DataContext);
  let token = localStorage.getItem("jwttoken");
  let useId = localStorage.getItem("id");
  // const service = [
  //   "Funding",
  //   "Mentoring",
  //   "Literacy",
  //   "Smart Card Services",
  //   "Market Access",
  //   "Incubation",
  //   "Co- Working Spaces",
  //   "Others",
  // ];
  const [tabDetails, setTabDetails] = useState([]);
  const [tabIndex, setTabIndex] = useState(1);

  const [tabDetailsList, setTabDetailsList] = useState([]);
  const [selectedtab, setSelectedtab] = useState("");
  const handleTabDetails = (value, index) => {
    setTabIndex(index + 1);
    setTabDetails(value);
    setSelectedtab(value);
    ShowgetApi(value);
    setActiveButton(value);
  };
  useDidMountEffect(() => {
    getApi();
    listApi();
  }, []);
  const [feed, setFeed] = useState([]);
  const getApi = () => {
    setTabSerive([]);
    apiService(`home/services?serviceName=`, "", "get")
      .then((result) => {
        if (result && result.data) {
          debugger;
          //  var data = result.data[0]
          setTabIndex(0 + 1);
          setTabDetailsList(result.data);
          if (result.data[0].projects) {
            setTabSerive(result.data[0].projects);
            setTabDetails(result.data[0].name);
            setActiveButton(result.data[0].name);
          }
        }
      })
      .catch((err) => {});
  };
  const [latestNews, setLatestNews] = useState([]);
  const [showAllBlogs, setShowAllBlogs] = useState(20);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  useDidMountEffect(() => {
    listApi();
    eventlistApi();
  }, [page]);
  const [eventList, setEventList] = useState([]);

  const eventlistApi = () => {
    setEventList([]);
    setPageLoading(true);
    var req = {
      listSize: 1000,
      upcomingEvents: true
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
          setTotalPage(result.data.count);
          if (result.data.event) {
            result.data.event.forEach((element) => {
              debugger;
              const hasTopFeeds = result.data.event.some((element) => element.feedTop === true);
              setFeed(hasTopFeeds);
            });
          }
        }
      })
      .catch((err) => {});
  };
  const listApi = () => {
    setLatestNews([]);
    setPageLoading(true);
    var req = {
      searchString: "",
      categoryId: "",
      listSize: showAllBlogs,
      pageNumber: page,
    };
    apiService(`news/home/list`, req, "unauthpost")
      .then((result) => {
        setPageLoading(false);
        if (result && result.data) {
          if (result.data.news) {
            setLatestNews(result.data.news);
            setTotalPage(result.data.totalPages);
          }
        }
      })
      .catch((err) => {});
  };
  const [tabSerive, setTabSerive] = useState([]);
  const ShowgetApi = (value) => {
    setTabSerive([]);
    apiService(`home/services?serviceName=${value}`, "", "get")
      .then((result) => {
        if (result && result.data) {
          var data = result.data[0];

          if (data && data.projects) {
            setTabSerive(data.projects);
          }
        }
      })
      .catch((err) => {});
  };
  const [activeButton, setActiveButton] = useState(null);

  const handleButtonClick = (service) => {
    setActiveButton(service);
  };
  useEffect(() => {
    size();
    size1();
  }, []);
  const [screenSize, setScreenSize] = useState(2);
  const size = () => {
    if (window.innerWidth > 1440) {
      setScreenSize(2);
    } else if (window.innerWidth <= 1440 && window.innerWidth > 1024) {
      setScreenSize(2);
    } else if (window.innerWidth <= 1024 && window.innerWidth > 992) {
      setScreenSize(2);
    } else if (window.innerWidth <= 992 && window.innerWidth > 768) {
      setScreenSize(2);
    } else if (window.innerWidth <= 768 && window.innerWidth > 575) {
      setScreenSize(2);
    } else {
      setScreenSize(1);
    }
  };
  const [screenSize1, setScreenSize1] = useState(1);
  const size1 = () => {
    if (window.innerWidth > 1440) {
      setScreenSize1(1);
    } else if (window.innerWidth <= 1440 && window.innerWidth > 1024) {
      setScreenSize1(1);
    } else if (window.innerWidth <= 1024 && window.innerWidth > 992) {
      setScreenSize1(1);
    } else if (window.innerWidth <= 992 && window.innerWidth > 768) {
      setScreenSize1(1);
    } else if (window.innerWidth <= 768 && window.innerWidth > 575) {
      setScreenSize1(1);
    } else {
      setScreenSize1(1);
    }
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
  const handleRegister = (val) => {
    var location = window.location.pathname;
    localStorage.setItem("EventLocation", location);
    debugger;
    if (token) {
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
    }
  };
  const handleRouteValue = (path) => {
    // if (path !== "") {
    //   navigator(path);
    // }

    if (path !== undefined) {
      const fullUrl =
        path.startsWith("http://") || path.startsWith("https://")
          ? path
          : "https://" + path;

      window.open(fullUrl, "_blank");
    }
  };

  return (
    <div className="scheme-bg">
      <div className="">
        {/* <div className="scheme-box-1">
        <div className="scheme-search">
          <input
            type="input"
            placeholder="Search for Services What You’re Looking for"
            class="form-control input-height"
          />
          <div className="scheme-search-button search-icon-profile">
            <Button
              variant="contained"
              startIcon={<BiSearchAlt />}
              sx={{
                backgroundColor: "#020671",
                textTransform: "none",

                "&:hover": { backgroundColor: "#020671" },
              }}
            >
              Search
            </Button>
          </div>
          <div className="scheme-search-button search-icon-profile-res">
            <BiSearchAlt />
          </div>
        </div>
      </div> */}
        <div className="row">
          <div className="col-lg-3">
            <div className="Services-box">
              <span>Services</span>
              <div className="service-name mt-3">
                {/* {service &&
                    service.map((option) => (
                      <Button variant="contained" sx={{  backgroundColor: '#020671', width:'100%',padding:'10px',margin:'10px', textTransform:'none','&:hover':{backgroundColor:'#020671'} }}>{option} </Button>
                    ))} */}
                {tabDetailsList.map((service, index) => (
                  <Button
                    key={index}
                    variant="contained"
                    // onClick={() => handleButtonClick(service)}
                    onClick={(e) => handleTabDetails(service.name, index)}
                    className="userProf-servBtns"
                    sx={{
                      backgroundColor:
                        activeButton === service.name
                          ? "#020671"
                          : "transparent",
                      borderColor:
                        activeButton === service.name ? "#020671" : "",
                      color:
                        activeButton === service.name ? "white" : "#020671",
                      "&:hover": {
                        backgroundColor:
                          activeButton === service.name
                            ? "#020671"
                            : "transparent",
                      },
                    }}
                  >
                    {service.name}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="Services-box-2">
              <span>{tabDetails} &nbsp;Services</span>
              <table
                className="table mt-3"
                style={{ width: "100%", borderCollapse: "collapse" }}
              >
                <tbody>
                  {tabSerive.length > 0 ? (
                    tabSerive.map((list, index) => (
                      <tr key={index}>
                        <td
                          style={{
                            padding: "0.75rem",
                            verticalAlign: "top",
                            width: "50px",
                          }}
                        >
                          <div className="funding-logo">
                            <img
                              className="comp-logo-schemess"
                              src={
                                list.logoName
                                  ? list.logoName
                                  : "/images/racket-img.png"
                              }
                              alt="company-logo"
                            />
                          </div>
                        </td>
                        <td
                          style={{ padding: "0.75rem", verticalAlign: "top" }}
                        >
                          <div className="funding-details">
                            <h6>{list.name}</h6>
                            <span>StartupTN</span>
                            <p>{list.brief}</p>
                          </div>
                        </td>
                        <td
                          className="bloggings-tabled"
                          style={{
                            padding: "0.75rem",
                            verticalAlign: "top",
                            width: "120px",
                          }}
                        >
                          <div style={{ textAlign: "right" }}>
                            {list.redirectPath && (
                              <Button
                                variant="contained"
                                sx={{
                                  backgroundColor: "#020671",
                                  "&:hover": { backgroundColor: "#020671" },
                                }}
                                onClick={() =>
                                  handleRouteValue(list.redirectPath)
                                }
                              >
                                Apply
                              </Button>
                            )}
                          </div>
                        </td>
                        <div className="grid-border"></div>
                      </tr>
                    ))
                  ) : (
                    <div className="text-center nodatacss_admin">
                      <h5 className="mb-4">No Records found</h5>
                      <div>
                        <img
                          src="/images/blue horizontal.png"
                          alt="blue horizontal.png"
                          className="logo_dash img-fluid"
                        />
                      </div>
                    </div>
                  )}
                </tbody>
              </table>
            </div>
            <div className="Services-box">
              <span>Events</span>
              {eventList.length > 0 ? (
                <div>
                  <Swiper
                    slidesPerView={screenSize}
                    spaceBetween={30}
                    autoplay={{
                      delay: 2500,
                      disableOnInteraction: false,
                    }}
                    modules={[Autoplay]}
                    className="mySwiper"
                  >
                    {eventList &&
                      eventList.map((item, i) => (
                        <SwiperSlide key={i}>
                          <div className="event-box">
                            <div className="">
                              <img
                                src={
                                  item.imageName
                                    ? item.imageName
                                    : "/images/oneTn/white-image.png"
                                }
                                alt=""
                                className="event-swiper-browse"
                              />
                            </div>
                            <div className="event-content">
                              <div className="mt-2">
                                <h6>{item.title}</h6>
                              </div>
                              <div className="feeds-loaction">
                                <span className="ml-2">
                                  {item.district ? (
                                    <span className="event-location-br">
                                      <IoLocationOutline />
                                      {item.venue} ,&nbsp;{item.district}&nbsp;
                                      {item.pinCode}
                                    </span>
                                  ) : (
                                    <span className="event-location-br">
                                      <img
                                        src="/images/online-symbal.png"
                                        alt=""
                                        className="mr-2"
                                      />
                                      {item.mode}
                                    </span>
                                  )}
                                </span>
                              </div>
                            </div>
                            <div className="event-clockss-br">
                              <div>
                                <h6 className="event-time-br mt-2">
                                  <img
                                    src="/images/calendarimg.png"
                                    alt=""
                                    className="time-br mr-2"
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
                                <h6 className="event-time-br mt-2">
                                  <img
                                    src="/images/clock-icon.png"
                                    alt=""
                                    className="time-br mr-2"
                                  />
                                  {item.time ? item.time : "-"}
                                </h6>
                              </div>
                            </div>
                            {/* <Button
                          variant="contained"
                          sx={{
                            backgroundColor: "#020671",
                            width: "100%",
                            marginTop: "10px",
                            textTransform: "none",
                            "&:hover": { backgroundColor: "#020671" },
                          }}
                        >
                          {item.eventType === "open" ? 'Register' : "Show Interest"}
                        </Button> */}
                            {item.register === false ? (
                              <>
                                {!isRegistrationClosed(
                                  item.registrationEndDate
                                ) ? (
                                  <Button
                                    sx={{
                                      backgroundColor: "#020671",
                                      width: "100%",
                                      marginTop: "10px",
                                      textTransform: "none",
                                      color: "#fff",
                                      "&:hover": { backgroundColor: "#020671" },
                                    }}
                                    onClick={() => handleRegister(item)}
                                  >
                                    {item.eventType === "open"
                                      ? "Register"
                                      : "Show Interest"}
                                  </Button>
                                ) : (
                                  <Button
                                    sx={{
                                      visibility: "hidden",
                                      backgroundColor: "#020671",
                                      width: "100%",
                                      marginTop: "10px",
                                      textTransform: "none",
                                      color: "#fff",
                                      "&:hover": { backgroundColor: "#020671" },
                                    }}
                                    onClick={() => handleRegister(item)}
                                  >
                                    {item.eventType === "open"
                                      ? "Register"
                                      : "Show Interest"}
                                  </Button>
                                )}
                              </>
                            ) : (
                              <>
                                {!isRegistrationClosed(
                                  item.registrationEndDate
                                ) ? (
                                  <Button
                                    disabled
                                    variant="contained"
                                    fullWidth
                                  >
                                    {item.eventType === "open"
                                              ? "Registered"
                                              : "Interest Recorded"}
                                  </Button>
                                ) : (
                                  ""
                                )}
                              </>
                            )}
                          </div>
                        </SwiperSlide>
                      ))}
                  </Swiper>
                </div>
              ) : (
                <div className="text-center nodatacss_admin">
                  <h5 className="mb-4">No Records found</h5>
                  <div>
                    <img
                      src="/images/blue horizontal.png"
                      alt="blue horizontal.png"
                      className="logo_dash img-fluid"
                    />
                  </div>
                </div>
              )}
            </div>
            {/* <div className="Services-box">
              <span>GoTN - Departments for Funding Services</span>
              <div className="mt-4">
                <Swiper
                  slidesPerView={4}
                  spaceBetween={30}
                  autoplay={{
                    delay: 1500,
                    disableOnInteraction: false,
                  }}
                  modules={[Autoplay]}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <img
                      src="/images/Frame-1.png"
                      alt=""
                      className="img-fluid"
                    />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img
                      src="/images/Frame-2.png"
                      alt=""
                      className="img-fluid"
                    />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img
                      src="/images/Frame-3.png"
                      alt=""
                      className="img-fluid"
                    />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img
                      src="/images/Frame-4.png"
                      alt=""
                      className="img-fluid"
                    />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img
                      src="/images/Frame-5.png"
                      alt=""
                      className="img-fluid"
                    />
                  </SwiperSlide>
                </Swiper>
              </div>
            </div> */}
          </div>
          <div className="col-lg-3 col-md-12 col-sm-12">
            <div className="Services-box service-res">
              <span>Top Feeds </span>
              {feed === true ? (
                <div>
                  <Swiper
                    slidesPerView={screenSize1}
                    spaceBetween={30}
                    autoplay={{
                      delay: 2500,
                      disableOnInteraction: false,
                    }}
                    modules={[Autoplay]}
                    className="mySwiper"
                  >
                    {eventList &&
                      eventList.map((item, i) => (
                        <>
                          {item.feedTop === true && (
                            <SwiperSlide key={i}>
                              <div className="event-box">
                                <div className="">
                                  <img
                                    src={
                                      item.imageName
                                        ? item.imageName
                                        : "/images/oneTn/white-image.png"
                                    }
                                    alt=""
                                    className="event-swiper-browse"
                                  />
                                </div>
                                <div className="event-content">
                                  <div className="mt-2">
                                    <h6>{item.title}</h6>
                                  </div>
                                  <div className="feeds-loaction">
                                    <span className="ml-2">
                                      {item.district ? (
                                        <span className="event-location-br">
                                          <IoLocationOutline />
                                          {item.venue} ,&nbsp;{item.district}
                                          &nbsp;
                                          {item.pinCode}
                                        </span>
                                      ) : (
                                        <span className="event-location-br">
                                          <img
                                            src="/images/online-symbal.png"
                                            alt=""
                                            className="mr-2"
                                          />
                                          {item.mode}
                                        </span>
                                      )}
                                    </span>
                                  </div>
                                </div>
                                <div className="event-clockss-br">
                                  <div>
                                    <h6 className="event-time-br mt-2">
                                      <img
                                        src="/images/calendarimg.png"
                                        alt=""
                                        className="time-br mr-2"
                                      />
                                      {item.startMonth ? item.startMonth : ""}{" "}
                                      {item.startDay ? item.startDay : ""},{" "}
                                      {item.fromyear ? item.fromyear : ""}{" "}
                                      {item.endMonth
                                        ? `- ${item.endMonth}`
                                        : ""}{" "}
                                      {item.endDay ? item.endDay : ""}
                                      {item.endDay
                                        ? `,${" "}${
                                            item.toyear ? item.toyear : ""
                                          }`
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
                                    <h6 className="event-time-br mt-2">
                                      <img
                                        src="/images/clock-icon.png"
                                        alt=""
                                        className="time-br mr-2"
                                      />
                                      {item.time ? item.time : "-"}
                                    </h6>
                                  </div>
                                </div>
                                {/* <Button
                                  variant="contained"
                                  onClick={() => handleRegister(item)}
                                  sx={{
                                    backgroundColor: "#020671",
                                    width: "100%",
                                    marginTop: "10px",
                                    textTransform: "none",
                                    color: "#fff",
                                    "&:hover": { backgroundColor: "#020671" },
                                  }}
                                >
                                  {item.eventType === "open"
                                    ? "Register"
                                    : "Show Interest"}
                                </Button> */}
                                {item.register === false ? (
                                  <>
                                    {!isRegistrationClosed(
                                      item.registrationEndDate
                                    ) ? (
                                      <Button
                                        sx={{
                                          backgroundColor: "#020671",
                                          width: "100%",
                                          marginTop: "10px",
                                          textTransform: "none",
                                          color: "#fff",
                                          "&:hover": {
                                            backgroundColor: "#020671",
                                          },
                                        }}
                                        onClick={() => handleRegister(item)}
                                      >
                                        {item.eventType === "open"
                                          ? "Register"
                                          : "Show Interest"}
                                      </Button>
                                    ) : (
                                      <Button
                                        sx={{
                                          visibility: "hidden",
                                          backgroundColor: "#020671",
                                          width: "100%",
                                          marginTop: "10px",
                                          textTransform: "none",
                                          color: "#fff",
                                          "&:hover": {
                                            backgroundColor: "#020671",
                                          },
                                        }}
                                        onClick={() => handleRegister(item)}
                                      >
                                        {item.eventType === "open"
                                          ? "Register"
                                          : "Show Interest"}
                                      </Button>
                                    )}
                                  </>
                                ) : (
                                  <>
                                    {!isRegistrationClosed(
                                      item.registrationEndDate
                                    ) ? (
                                      <Button
                                        disabled
                                        variant="contained"
                                        fullWidth
                                      >
                                         {item.eventType === "open"
                                              ? "Registered"
                                              : "Interest Recorded"}
                                      </Button>
                                    ) : (
                                      ""
                                    )}
                                  </>
                                )}
                              </div>
                            </SwiperSlide>
                          )}
                        </>
                      ))}
                  </Swiper>
                </div>
               ) : (
                <div className="text-center nodatacss_admin">
                  <h5 className="mb-4" style={{ fontSize: "12px" }}>
                    No Records found
                  </h5>
                  <div>
                    <img
                      src="/images/blue horizontal.png"
                      alt="blue horizontal.png"
                      className="logo_dash img-fluid"
                    />
                  </div>
                </div>
              )} 
            </div>
            <div className="Services-box-1">
              <span>Our Latest News</span>
              {latestNews.length > 0 ? (
                latestNews.map((item, i) => (
                  <>
                    <div className="funding-contents">
                      <div className="">
                        <img
                          src={item.fileName}
                          alt="LatestNews_image"
                          className="latest_news"
                        />
                      </div>
                      <div className="news-detailss">
                        <h6 className="m-0">{item.title}</h6>
                        <p className="m-0">
                          {item.description && item.description.length > 12
                            ? item.description.slice(0, 45) + "..."
                            : item.description}
                        </p>
                        <span>{item.date}</span>
                      </div>
                    </div>
                    <table>
                      <tr>
                        <td></td>
                      </tr>
                    </table>
                  </>
                ))
              ) : (
                <div className="text-center nodatacss_admin">
                  <h5 className="mb-4" style={{ fontSize: "12px" }}>
                    No Records found
                  </h5>
                  <div>
                    <img
                      src="/images/blue horizontal.png"
                      alt="blue horizontal.png"
                      className="logo_dash img-fluid"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserSchemeservice;

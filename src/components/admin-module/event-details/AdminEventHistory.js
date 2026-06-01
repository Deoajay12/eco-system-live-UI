import React, { useState, useEffect, useContext } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import {
  Button,
  CardActionArea,
  CardActions,
  Container,
  Dialog,
  Paper,
  DialogContent,
  DialogContentText,
  Pagination,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Menu,
  Rating,
  Box,
} from "@mui/material";
import { Grid } from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import DataContext from "../../../context/DataContext";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import apiService from "../../../api/apiService";
import Norecordsfound from "../../common-pages/Norecordsfound";
import Eventregister from "../../Media-module/Media-layout-page/Event-Page/Eventregister";
import AdminEventFilter from "./AdminEventFilter";
import ReactApexChart from "react-apexcharts";

const AdminEventHistory = () => {
  const {
    navigator,
    fullScreen,
    setPageLoading,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
  } = useContext(DataContext);
  useDidMountEffect(() => {
    setStartDate("");
    setEndDate("");
  }, []);
  const [totalPage, setTotalPage] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [selectedEventIndex, setSelectedEventIndex] = useState(0);
  const [page, setPage] = useState(1);
  const [searchInputValue, setSearchInputValue] = useState("");
  const [eventsData, setEventsData] = useState([]);
  const [selectedPeriod, setSelectedPeriod] = useState("All");
  const [selectedType, setSelectedType] = useState(0);
  const [sortBy, setSortBy] = useState(false);
  const [activemainTabs, setActiveMainTabs] = useState(0);
  const [departmentId, setDepartmentId] = useState(0);
  const [eventDash, setEventDash] = useState([]);
  const [activeTab, setActiveTab] = useState("upcoming");
  const [upcomingEvents, setUpcomingEvents] = useState(true);

  useDidMountEffect(() => {
    listApi();
    fetchDashboardData();
  }, [
    searchInputValue,
    page,
    selectedPeriod,
    selectedType,
    startDate,
    endDate,
    sortBy,
    departmentId,
    upcomingEvents,
  ]);

  const listApi = () => {
    setPageLoading(true);
    setEventsData([]);
    var data = {
      listSize: 10,
      pageNumber: page,
      searchString: searchInputValue,
      period: selectedPeriod,
      type: selectedType,
      startDate: startDate ? startDate : "",
      endDate: endDate ? endDate : "",
      sort: sortBy ? "asc" : "desc",
      upcomingEvents: upcomingEvents,
    };
    apiService("event/list", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result && result.data) {
          setTotalPage(result.data.totalPages);
          if (result.data.responseModelList) {
            setEventsData(result.data.responseModelList);
          }
        }
      })
      .catch((err) => {
        console.error("Error fetching events:", err);
      });
  };

  const handleTabClick = (tab, status) => {
    setActiveTab(tab);
    setUpcomingEvents(status);
    setPage(1)
  };

  const handleChange = (event, value) => {
    setPage(value);
  };

  useDidMountEffect(() => {
    if (eventsData.length > 0) {
      setSelectedEvent(eventsData[selectedEventIndex]);
    } else {
      setSelectedEvent(null);
      setSelectedEventIndex(0);
    }
  }, [eventsData]);
  const handleEventClick = (event, index) => {
    setSelectedEvent(event);
    setSelectedEventIndex(index);
  };

  const [series, setSeries] = useState([]);

  const [options, setOptions] = useState({
    chart: {
      width: "100%",
      height: 500,
      type: "polarArea",
    },
    labels: ["Total Events", "Upcoming Events","Past Events"],
    fill: {
      opacity: 1,
    },
    stroke: {
      width: 1,
      colors: undefined,
    },
    yaxis: {
      show: false,
    },
    legend: {
      position: "bottom",
      show: false,
    },
    dataLabels: {
      enabled: true,
    },
    plotOptions: {
      polarArea: {
        rings: {
          strokeWidth: 0,
        },
        spokes: {
          strokeWidth: 0,
        },
      },
    },
    colors: ["#FFD700", "#1E90FF", "#00FFFF","#4B0082", "#FF69B4", "#FFA500"],
    theme: {
      monochrome: {
        enabled: false,
      },
    },
  });
  const fetchDashboardData = async () => {
    try {
      const result = await apiService(`event/dashboard`, "", "get");
      if (result?.data) {
        setEventDash(result.data);
        setSeries(result.data.chartValues);
        setOptions((prevState) => ({
          ...prevState,
          series: [result.data.chartValues],
        }));
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };
  return (
    <div className="admin-event-page">
      <AdminEventFilter
        setSearchInputValue={setSearchInputValue}
        setSelectedPeriod={setSelectedPeriod}
        selectedPeriod={selectedPeriod}
        setSelectedType={setSelectedType}
        selectedType={selectedType}
        setSortBy={setSortBy}
        sortBy={sortBy}
        setDepartmentId={setDepartmentId}
        setActiveMainTabs={setActiveMainTabs}
        activemainTabs={activemainTabs}
        setPage={setPage}
        name={"report"}
      />
      <div className="event-datas-list py-5">
        <Grid
          container
          direction="row"
          alignItems="flex-start"
          justifyContent="flex-start"
          spacing={5}
        >
          <Grid item xs={12} sm={12} md={8} lg={8} xl={8}>
            <div className="report-boxs">
              <div className="sess-1">
                <Box className="widget-boxes">
                  <p>Total Events</p>
                  <h3 className="bluee-clrr">
                    {eventDash.totalEvents ? eventDash.totalEvents : 0}
                  </h3>
                </Box>
              </div>
              <div className="sess-1">
                <Box className="widget-boxes">
                  <p>Upcoming Events</p>
                  <h3 className="bluee-clrr">
                    {eventDash.upcomingEvents ? eventDash.upcomingEvents : 0}
                  </h3>
                </Box>
              </div>
              <div className="sess-1">
                <Box className="widget-boxes">
                  <p>Past Events</p>
                  <h3 className="bluee-clrr">
                    {eventDash.pastEvents ? eventDash.pastEvents : 0}
                  </h3>
                </Box>
              </div>
            </div>
            <div className="table_main_div">
              {/* <div className="past mt-4 mb-3">
                <span>Past Events</span>
              </div> */}
              {/* <div
                className="tabings-container mt-3 mb-4"
                style={{
                  borderBottom: "2px solid #000000",
                  borderRadius: "8px",
                  width: "40%",
                }}
              >
                <button
                  className={`tab ${activeTab === "upcoming" ? "active" : ""}`}
                  onClick={() => handleTabClick("upcoming", 1)}
                  style={{ marginBottom: "6px", fontSize: "13px" }}
                >
                  Upcoming Events
                </button>
                <button
                  className={`tab ${activeTab === "previous" ? "active" : ""}`}
                  onClick={() => handleTabClick("previous", 0)}
                  style={{ marginBottom: "6px", fontSize: "13px" }}
                >
                  Past Events
                </button>
              </div> */}
              <div className="filter-buttons mt-4 mb-2">
                <button
                  className={
                    activeTab === "upcoming" ? "applyBtn act_span" : "applyBtn"
                  }
                  onClick={() => handleTabClick("upcoming", true)}
                >
                  Upcoming Events
                </button>
                <button
                  className={
                    activeTab === "previous" ? "applyBtn act_span" : "applyBtn"
                  }
                  onClick={() => handleTabClick("previous", false)}
                >
                  Past Events
                </button>
              </div>

              <TableContainer component={Paper}>
                <Table
                  sx={{
                    borderCollapse: "separate",
                    borderSpacing: "0 10px",
                  }}
                >
                  <TableBody sx={{ position: "relative" }}>
                    {eventsData.length > 0 ? (
                      <>
                        {eventsData &&
                          eventsData.map((a, i) => (
                            <TableRow
                              sx={{
                                position: "relative",
                                "&:after": {
                                  content: '""',
                                  position: "absolute",
                                  top: 0,
                                  bottom: 0,
                                  left: 0,
                                  right: 0,
                                  border: "1px solid rgba(224, 224, 224, 1)",
                                  borderRadius: "20px",
                                  pointerEvents: "none",
                                  marginBottom: "-1px",
                                },
                                "& > *": {
                                  padding: "10px",
                                  backgroundColor: "#fff",
                                  "&:last-of-type": {
                                    borderTopRightRadius: "20px",
                                    borderBottomRightRadius: "20px",
                                  },
                                },
                                marginBottom: "10px",
                              }}
                              className="Sup-list-past"
                              key={i}
                            >
                              <TableCell>
                                <div className="px-3">
                                  <Typography
                                    variant="h6"
                                    className="list-2-clr"
                                  >
                                    {a.title ? (
                                      a.title.length > 20 ? (
                                        <>{a.title.slice(0, 20)}...</>
                                      ) : (
                                        <>{a.title}</>
                                      )
                                    ) : (
                                      <>-</>
                                    )}
                                  </Typography>
                                  <div className="listing mt-1">
                                    <div>
                                      <span className="list-2-grey">
                                        Category :{" "}
                                      </span>
                                      <span className="list-2-black">
                                        {a.category ? a.category : "-"}
                                      </span>
                                    </div>
                                    {/* <div>
                                      <span className="list-2-grey">
                                        Department :{" "}
                                      </span>
                                      <span className="list-2-black">
                                        {a.departmentName
                                          ? a.departmentName
                                          : "-"}
                                      </span>
                                    </div> */}
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>
                                {/* <div className="events-date-box">
                              <div className="date-blue-box mr-2">
                                <p>{a.startDay}</p>
                                <p>{a.startMonth}</p>
                              </div>
                            </div> */}
                                <div className="events-date-box">
                                  <>
                                    {a.startDay && a.startMonth ? (
                                      <div className="date-blue-box1-eve mr-2">
                                        <p>{a.startDay}</p>
                                        <p>{a.startMonth}</p>
                                      </div>
                                    ) : (
                                      <></>
                                    )}
                                  </>
                                  <>
                                    {a.endDay && a.endDay && a.endMonth ? (
                                      <div className="date-blue-box1-eve">
                                        <p>{a.endDay}</p>
                                        <p>{a.endMonth}</p>
                                      </div>
                                    ) : (
                                      <></>
                                    )}
                                  </>
                                </div>
                              </TableCell>
                              <TableCell>
                                {/* <div className="events-time-box mr-3">
                              <div className="time-gray-boxed">
                                <div className="rateds">
                                  <div>
                                    <span className="four">4.0</span>
                                  </div>
                                  <div>
                                    <Rating
                                      name="size-medium"
                                      defaultValue={4}
                                    />
                                  </div>
                                </div>

                                <div className="text-center">
                                  <span>52 participants</span>
                                </div>
                              </div>
                            </div> */}
                              </TableCell>
                            </TableRow>
                          ))}
                      </>
                    ) : (
                      <>
                        <div className="text-center nodatacss_admin">
                          <h5 className="mb-4">No Records found</h5>
                          <div>
                            <img
                              src="/images/blue horizontal.png"
                              alt="blue horizontal.png"
                              className="logo_dash img-fluid"
                            />
                          </div>
                          {/* <div className="mt-5">
                            <h3 className="title_p opa">StartupTN 3.0</h3>
                          </div> */}
                        </div>
                      </>
                    )}
                  </TableBody>
                </Table>
                {totalPage > 1 && (
                  <div className="event-pagination">
                    <Stack spacing={2}>
                      <Pagination
                        count={totalPage}
                        page={page}
                        onChange={handleChange}
                      />
                    </Stack>
                  </div>
                )}
              </TableContainer>
            </div>
          </Grid>

          <Grid item xs={12} sm={12} md={4} lg={4} xl={4}>
            {eventDash.totalEvents || eventDash.upcomingEvents !== 0 ? (
              <div>
                <div className="chart-container">
                  <p className="text-center">Events Chart View</p>
                  <ReactApexChart
                    options={options}
                    series={series}
                    type="polarArea"
                  />
                </div>
              </div>
            ) : (
              <></>
            )}
          </Grid>
        </Grid>
      </div>
    </div>
  );
};

export default AdminEventHistory;

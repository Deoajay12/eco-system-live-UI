import React, { useContext, useEffect, useState } from "react";
import Navbar from "../../home-module/navbar-page/Navbar";
import {
  Box,
  Button,
  Checkbox,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Grid,
  Paper,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
import { useParams } from "react-router-dom";
import DataContext from "../../../context/DataContext";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import apiService from "../../../api/apiService";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import FacebookIcon from "@mui/icons-material/Facebook";
import notifyService from "../../../api/notifySerivce";
import { FaArrowLeft } from "react-icons/fa6";
import ExcelToMail from "../common-page/ExcelToMail";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import cryptodecryptJS from "../../../hooks/cryptodecryptJS";
import { TabContext, TabList, TabPanel } from "@mui/lab";
import AdminEventApproval from "./AdminEventApproval";
import AdminEventCheckIn from "./AdminEventCheckIn";

const AdminEventViewdetails = () => {
  const { setPageLoading, navigator } = useContext(DataContext);
  const [formData, setFormData] = useState({});
  const [count, setCount] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);
  const [details, setDetails] = useState([]);
  const [activeTab, setActiveTab] = useState("details");
  const [checkedList, setCheckedList] = useState([]);
  const [itemsChecked, setItemsChecked] = useState(false);
  const [indexValue, setIndexValue] = useState([]);
  const [approved, setApproved] = useState([]);
  let token = localStorage.getItem("jwttoken");
  let useId = localStorage.getItem("id");
  var role = localStorage.getItem("role");
  var type = localStorage.getItem("type");
  const { id } = useParams();
  let eventId;
  if (id !== undefined) {
    eventId = atob(id);
  }
  // useDidMountEffect(() => {
  //   if (
  //     role === "CHIEF-EXECUTIVE-OFFICER" ||
  //     role === "SUPER-ADMIN" ||
  //     role === "VICE-PRESIDENT"
  //   ) {
  //     listApi();
  //   }
  // }, [role, page, rowsPerPage, activeTab]);

  useDidMountEffect(() => {
    getApi();
  }, []);
  // const [checkInData, setCheckInData] = useState(false);
  // const listApi = () => {
  //   debugger;
  //   setPageLoading(true);
  //   setDetails([]);
  //   var req = {
  //     listSize: rowsPerPage,
  //     pageNumber: page + 1,
  //     eventId: Number(eventId),
  //   };
  //   apiService("event/registered/list", req, "post")
  //     .then((result) => {
  //       setPageLoading(false);
  //       if (result?.data) {
  //         setCount(result.data.count);
  //         setApproved(result.data.allApproved);
  //         setCheckInData(result.data.enableCheckin);
  //         if (result?.data?.users) {
  //           setDetails(result.data.users);
  //         }
  //       }
  //     })
  //     .catch((err) => {
  //       console.error(err);
  //     });
  // };
  const getApi = () => {
    setPageLoading(true);
    let method;
    if (token) {
      method = "get";
    } else {
      method = "unauthget";
    }
    apiService(`event/home/get?id=${eventId}`, "", method)
      .then((result) => {
        setPageLoading(false);
        if (result && result.data) {
          var data = result.data;
          if (data.active === false) {
            navigator("/events-not-found");
          } else {
            setFormData(data);
          }
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  // const approve = () => {
  //   debugger;
  //   setPageLoading(true);
  //   var req = {
  //     userId: checkedList,
  //     eventId: Number(eventId),
  //     approve: true,
  //   };
  //   apiService("event/approve", req, "post")
  //     .then((res) => {
  //       setPageLoading(false);
  //       if (res?.data?.responseStatus === "Success") {
  //         handleCloseApproveModal();
  //         listApi();
  //         notifyService("success", "Success", "Approved Successfully");
  //       }
  //     })
  //     .catch((err) => {
  //       setPageLoading(false);
  //       console.error(err);
  //     });
  // };
  // const CheckInApprove = () => {
  //   debugger;
  //   setPageLoading(true);
  //   var req = {
  //     userId: checkedList,
  //     eventId: Number(eventId),
  //     checkin: true,
  //   };
  //   apiService("event/checkin", req, "post")
  //     .then((res) => {
  //       setPageLoading(false);
  //       if (res?.data?.responseStatus === "Success") {
  //         handleCloseCheckInModal();
  //         listApi();
  //         notifyService("success", "Success", "Checkin Successfully");
  //       }
  //     })
  //     .catch((err) => {
  //       setPageLoading(false);
  //       console.error(err);
  //     });
  // };
  const handleCheckboxClick = (e, index) => {
    const { value, checked } = e.target;
    var num = Number(value);
    if (checked) {
      setCheckedList([...checkedList, value * 1]);
      setIndexValue([...indexValue, index]);
      sectFgs();
    } else {
      setIndexValue((indexValue) =>
        indexValue.filter((item) => item !== index)
      );
      setCheckedList((checkedList) =>
        checkedList.filter((item) => item !== num)
      );
      if (checkedList.length === 1) {
        setItemsChecked(false);
        setCheckedList([]);
      }
    }
  };
  const sectFgs = () => {
    if (details.length === indexValue.length) {
      setItemsChecked(true);
    } else {
      setItemsChecked(false);
    }
  };
  const selectItem = (e) => {
    const { checked } = e.target;
    const collection = [];
    if (checked) {
      for (const category of details) {
        collection.push(category.userId);
      }
    }
    setCheckedList(collection);
    setItemsChecked(checked);
  };
  const resetCheckbox = () => {
    setItemsChecked(false);
    setCheckedList([]);
  };
  const handleRegister = (val, url) => {
    if (token) {
      var req = {
        userId: Number(useId),
        eventId: val,
      };
      apiService(`event/register`, req, "post")
        .then((res) => {
          if (res.data.responseStatus === "Success") {
            notifyService(
              "success",
              "Success",
              "Event Registered Successfully"
            );
            getApi();
          }
        })
        .catch((err) => {
          console.log(err);
        });

      // if (url !== undefined) {
      //   const fullUrl = /^https?:\/\//.test(url) ? url : `https://${url}`;
      //   window.open(fullUrl, "_blank");
      // }
    } else {
      navigator("/login");
    }
  };
  const handleMap = (url) => {
    if (url !== undefined) {
      window.open(url, "_blank");
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
    setCheckedList([]);
    setItemsChecked(false);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
    setCheckedList([]);
    setItemsChecked(false);
  };

  const isRegistrationClosed = (registrationEndDate) => {
    if (!registrationEndDate) return true;
    const currentDate = new Date();
    const registrationEnd = new Date(registrationEndDate);
    currentDate.setHours(0, 0, 0, 0);
    registrationEnd.setHours(0, 0, 0, 0);
    return currentDate > registrationEnd;
  };

  const handleCopyUrl = () => {
    const currentUrl = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(currentUrl)
        .then(() => {
          notifyService("success", "URL copied to clipboard!");
        })
        .catch((err) => {
          console.error("Failed to copy: ", err);
        });
    } else {
      // Fallback
      const tempInput = document.createElement("textarea");
      tempInput.value = currentUrl;
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand("copy");
        notifyService("success", "URL copied to clipboard!");
      } catch (err) {
        console.error("Fallback copy failed: ", err);
      } finally {
        document.body.removeChild(tempInput);
      }
    }
  };

  const backBtn = () => {
    var eventLoc = localStorage.getItem("EventLocation");
    localStorage.removeItem("EventLocation");
    navigator(eventLoc);
  };

  const formatDate = (apiDate) => {
    if (!apiDate) return "-";
    const date = new Date(apiDate);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const handleDetails = () => {
    setActiveTab("details");
  };

  const handleRegistered = () => {
    setActiveTab("registered");
  };

  const [openApproveModal, setOpenApproveModal] = useState(false);
  const handleOpenApproveModal = () => {
    setOpenApproveModal(true);
  };
  const [openCheckInModal, setOpenCheckInModal] = useState(false);
  const handleOpenCheckInModal = () => {
    setOpenCheckInModal(true);
  };

  const handleCloseApproveModal = () => {
    setOpenApproveModal(false);
    setCheckedList([]);
    setItemsChecked(false);
  };
  const handleCloseCheckInModal = () => {
    setOpenCheckInModal(false);
    setCheckedList([]);
    setItemsChecked(false);
  };
  const [value, setValue] = useState(
    role === "CHIEF-EXECUTIVE-OFFICER" ||
      role === "SUPER-ADMIN" ||
      role === "VICE-PRESIDENT"
      ? "1"
      : "2"
  );

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <div className="bg-color ">
      <>
        <Navbar />
      </>
      <div>
        <Grid
          container
          direction="row"
          alignItems="center"
          justifyContent="center"
        >
          <Grid item xs={12} sm={12} md={12} lg={12}>
            <Container>
              <div className="main-title">
                <div>
                  <p className="event-backed-btns mb-0" onClick={backBtn}>
                    <FaArrowLeft />
                    <span style={{ marginLeft: "5px" }}>Back</span>
                  </p>
                </div>
                <span className="small-tit">EVENT DETAILS</span>
              </div>
              <Grid
                container
                spacing={2}
                direction="row"
                className="event-register-box2"
              >
                <Grid item xs={12} sm={12} md={3} lg={3}>
                  <div>
                    <img
                      src={formData.imageName}
                      alt="Event_image"
                      className="event_det_img"
                    />
                  </div>
                </Grid>
                <Grid item xs={12} sm={12} md={9} lg={9}>
                  <div className="event-title-boxss">
                    <div className="width-div-evelist">
                      <h2 className="formData_title_view">{formData.title}</h2>
                      {/* <p className="mt-4">
                        Event Coordination :{" "}
                        <span>{formData.formattedEventCoordinators ? formData.formattedEventCoordinators : '-'}</span>
                      </p> */}

                      <p className="mt-4">
                        Event Coordination:{" "}
                        <span>
                          {formData.formattedEventCoordinators
                            ? (() => {
                                const names =
                                  formData.formattedEventCoordinators
                                    .split(",")
                                    .map((name) => name.trim())
                                    .filter((name) => name); // Ensure no empty strings

                                const count = names.length;

                                if (count <= 3) {
                                  return names.join(", ");
                                } else {
                                  const visible = names.slice(0, 3).join(", ");
                                  const hiddenCount = count - 3;
                                  return `${visible} +${hiddenCount} other${
                                    hiddenCount > 1 ? "s" : ""
                                  }`;
                                }
                              })()
                            : "-"}
                        </span>
                      </p>

                      <p>
                        Special Participants:{" "}
                        {/* <span>{selectedEvent.formattedSpecialParticipant ? selectedEvent.formattedSpecialParticipant : '-'}</span> */}
                        <span>
                          {formData.formattedSpecialParticipant
                            ? (() => {
                                const names =
                                  formData.formattedSpecialParticipant
                                    .split(",")
                                    .map((name) => name.trim())
                                    .filter((name) => name); // Ensure no empty strings

                                const count = names.length;

                                if (count <= 3) {
                                  return names.join(", ");
                                } else {
                                  const visible = names.slice(0, 3).join(", ");
                                  const hiddenCount = count - 3;
                                  return `${visible} +${hiddenCount} other${
                                    hiddenCount > 1 ? "s" : ""
                                  }`;
                                }
                              })()
                            : "-"}
                        </span>
                      </p>
                      <p>
                        No of Participants:{" "}
                        <span>
                          {formData.formattedNoOfParticipant
                            ? formData.formattedNoOfParticipant
                            : "-"}
                        </span>
                      </p>
                    </div>
                    <div className="">
                      {formData.paid === false ? (
                        <span className="reg-titles">Free</span>
                      ) : (
                        <span className="reg-titles">
                          ₹ &nbsp;{formData.amount}
                        </span>
                      )}
                    </div>
                  </div>
                  <Divider />
                  <div className="event-class">
                    <Grid
                      container
                      spacing={2}
                      direction="row"
                      alignItems="center"
                    >
                      <Grid item xs={12} sm={12} md={7} lg={7}>
                        <div>
                          <div className="event-clockss">
                            <div>
                              <h6 className="event-time mt-2">
                                <img
                                  src="/images/calendarimg.png"
                                  alt=""
                                  className="mr-2"
                                />
                                {formData.startMonth ? formData.startMonth : ""}{" "}
                                {formData.startDay ? formData.startDay : ""},{" "}
                                {formData.fromyear ? formData.fromyear : ""}{" "}
                                {formData.endMonth
                                  ? `- ${formData.endMonth}`
                                  : ""}{" "}
                                {formData.endDay ? formData.endDay : ""}
                                {formData.endDay
                                  ? `,${" "}${
                                      formData.toyear ? formData.toyear : ""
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
                              <h6 className="event-time mt-2">
                                <img
                                  src="/images/clock-icon.png"
                                  alt=""
                                  className="mr-2"
                                />
                                {formData.time ? formData.time : "-"}
                              </h6>
                            </div>
                          </div>
                          <div className="item-location">
                            {formData.district ? (
                              <h6 className="event-location-register">
                                <img
                                  src="/images/location-icon.png"
                                  alt=""
                                  className="mr-2"
                                  // onClick={() => handleMap(formData.mapLink)}
                                />
                                {formData.venue} ,&nbsp;{formData.district}
                                &nbsp;
                                {formData.pinCode}
                              </h6>
                            ) : (
                              <h6 className="event-location-register">
                                <img
                                  src="/images/online-symbal.png"
                                  alt=""
                                  className="mr-2"
                                />
                                {formData.mode}
                              </h6>
                            )}
                          </div>
                        </div>
                      </Grid>
                      <Grid item xs={12} sm={12} md={5} lg={5}>
                        <div>
                          {type !== "CORE-TEAM" ? (
                            <div className="event-title-regs">
                              <div>
                                {!isRegistrationClosed(
                                  formData.registrationEndDate
                                ) ? (
                                  <>
                                    {formData.register === false ? (
                                      <button
                                        className="reg-btn"
                                        onClick={() =>
                                          handleRegister(
                                            formData.id,
                                            formData.redirectUrl
                                          )
                                        }
                                      >
                                        {formData.eventType === "closed"
                                          ? "Show Interest"
                                          : "Register"}
                                      </button>
                                    ) : (
                                      <button
                                        className="reg-btn"
                                        style={{
                                          background: "gray",
                                          cursor: "not-allowed",
                                        }}
                                      >
                                        {formData.eventType === "closed"
                                          ? "Interest Recorded"
                                          : "Registered "}
                                      </button>
                                    )}
                                  </>
                                ) : (
                                  ""
                                )}
                              </div>
                            </div>
                          ) : (
                            <></>
                          )}
                          {!isRegistrationClosed(
                            formData.registrationEndDate
                          ) ? (
                            <h6
                              className="mt-3 mb-3 "
                              style={{
                                textAlign: "end",
                                color: "#000",
                                fontWeight: "500",
                                fontSize: "15px",
                              }}
                            >
                              Ends on:&nbsp;
                              {formData.registrationEndDate
                                ? formatDate(formData.registrationEndDate)
                                : "-"}
                            </h6>
                          ) : (
                            ""
                          )}
                          {/* {(role === "CHIEF-EXECUTIVE-OFFICER" ||
                            role === "SUPER-ADMIN" ||
                            role === "VICE-PRESIDENT") && ( */}
                          {type === "CORE-TEAM" && (
                            <div className="event-title-regseds">
                              <div>
                                <button
                                  className={`reg-btn ${
                                    activeTab === "details" ? "active" : ""
                                  }`}
                                  onClick={handleDetails}
                                >
                                  Show Details
                                </button>
                              </div>
                              <div>
                                <button
                                  className={`reg-btn ${
                                    activeTab === "registered" ? "active" : ""
                                  }`}
                                  onClick={handleRegistered}
                                >
                                  Show Registered
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </Grid>
                    </Grid>
                  </div>
                </Grid>
              </Grid>
            </Container>
          </Grid>
        </Grid>
      </div>
      <div className="mt-2">
        {activeTab === "details" && (
          <Container>
            <Grid container direction="row" spacing={2}>
              <Grid
                item
                xs={12}
                sm={12}
                md={9}
                lg={9}
                xl={9}
                style={{ paddingLeft: "0" }}
              >
                <div className="event-register-box3">
                  <div>
                    <h4 className="event-share">About Event</h4>
                  </div>
                  <Divider />
                  <div
                    className="event-shared-btn"
                    dangerouslySetInnerHTML={{
                      __html: formData.description,
                    }}
                  ></div>
                </div>
              </Grid>
              <Grid item xs={12} sm={12} md={3} lg={3} xl={3}>
                <div className="event-register-box8 mb-3">
                  <div>
                    <h4 className="event-share mb-0">Share This Event </h4>
                  </div>
                  <div onClick={handleCopyUrl} style={{ cursor: "pointer" }}>
                    <img
                      src="/images/icon/solar_share-outline.png"
                      alt="share"
                    />
                  </div>
                </div>
                {formData.mode === "Offline" && (
                  <div
                    className="event-register-box4"
                    style={{ wordBreak: "break-word" }}
                  >
                    <div>
                      <h4 className="event-share">Venue</h4>
                    </div>
                    <Divider />
                    <div>
                      <p className="event-district">{formData.district}</p>
                    </div>
                    <div className="event-shar-btn">
                      <div
                        className="map-boxdetailmap"
                        style={{ height: "165px", overflowY: "auto" }}
                        dangerouslySetInnerHTML={{ __html: formData.mapLink }}
                      >
                        {/* {formData.mapLink} */}
                      </div>
                    </div>
                  </div>
                )}
              </Grid>
            </Grid>
          </Container>
        )}

        {activeTab === "registered" && (
          <Container>
            <div className="table_tag">
              <Box sx={{ marginTop: "10px" }}>
                <Box sx={{ width: "100%" }}>
                  <TabContext value={value}>
                    <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                      <TabList
                        onChange={handleChange}
                        aria-label="lab API tabs example"
                      >
                        {(role === "CHIEF-EXECUTIVE-OFFICER" ||
                          role === "SUPER-ADMIN" ||
                          role === "VICE-PRESIDENT") && (
                          <Tab
                            label="Approval"
                            value="1"
                            sx={{
                              "&.Mui-selected": {
                                background: "none !important",
                                color: "#000 !important",
                                borderRadius: "0px !important",
                                borderBottom: "3px solid #083fb2 !important",
                              },
                            }}
                          />
                        )}
                        <Tab
                          label="Attendance"
                          value="2"
                          sx={{
                            "&.Mui-selected": {
                              background: "none !important",
                              color: "#000 !important",
                              borderRadius: "0px !important",
                              borderBottom: "3px solid #083fb2 !important",
                            },
                          }}
                        />
                      </TabList>
                    </Box>
                    {(role === "CHIEF-EXECUTIVE-OFFICER" ||
                      role === "SUPER-ADMIN" ||
                      role === "VICE-PRESIDENT") && (
                      <TabPanel value="1">
                        <AdminEventApproval
                          eventId={eventId}
                          activeTab={activeTab}
                        />
                      </TabPanel>
                    )}
                    <TabPanel value="2">
                      <AdminEventCheckIn
                        eventId={eventId}
                        activeTab={activeTab}
                      />
                    </TabPanel>
                  </TabContext>
                </Box>
              </Box>
            </div>
          </Container>
        )}
        {/* {activeTab === "registered" && (
          <Container>
            <div className="table_tag">
              {details.length > 0 ? (
                <>
                  <div className="approved-excel-btn">
                    {checkInData === true && (
                      <div>
                        <Button
                          variant="contained"
                          color="success"
                          onClick={handleOpenCheckInModal}
                          disabled={checkedList.length === 0}
                          style={{
                            padding: "3px 30px",
                            fontSize: "16px",
                            fontFamily: "Poppins",
                            textTransform: "none",
                          }}
                        >
                          <span>Check In</span>
                        </Button>
                      </div>
                    )}

                    <div>
                      <Button
                        variant="contained"
                        color="success"
                        onClick={handleOpenApproveModal}
                        disabled={checkedList.length === 0}
                        style={{
                          padding: "3px 30px",
                          fontSize: "16px",
                          fontFamily: "Poppins",
                          textTransform: "none",
                        }}
                        startIcon={<DoneAllIcon />}
                      >
                        <span>Approve</span>
                      </Button>
                    </div>

                    <ExcelToMail
                      name="eventViewPage"
                      rowsPerPage={rowsPerPage}
                      page={page}
                      eventId={eventId}
                    />
                  </div>
                  <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="caption table">
                      <TableHead>
                        <TableRow>
                          <TableCell padding="checkbox">
                            <Checkbox
                              color="primary"
                              checked={itemsChecked}
                              onClick={(e) => selectItem(e)}
                            />
                          </TableCell>
                          <TableCell align="center">#</TableCell>
                          <TableCell align="center">Name</TableCell>
                          <TableCell align="center">Email</TableCell>
                          <TableCell align="center">Phone No</TableCell>
                          <TableCell align="center">
                            Event Registered Time
                          </TableCell>
                          <TableCell align="center">Checked In</TableCell>
                          <TableCell align="center">Status</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {details &&
                          details.map((row, index) => (
                            <TableRow key={index}>
                              <TableCell padding="checkbox">
                                <Checkbox
                                  item={row}
                                  value={row.userId}
                                  checked={checkedList.includes(row.userId)}
                                  onChange={(e) =>
                                    handleCheckboxClick(e, index)
                                  }
                                />
                              </TableCell>
                              <TableCell align="center">
                                {page * rowsPerPage + index + 1}
                              </TableCell>
                              <TableCell align="center">
                                <span>{row.name ? row.name : "-"}</span>
                              </TableCell>
                              <TableCell align="center">
                                {row.email ? row.email : "-"}
                              </TableCell>
                              <TableCell align="center">
                                {row.phone ? row.phone : "-"}
                              </TableCell>
                              <TableCell align="center">
                                {row.showInterestTime
                                  ? row.showInterestTime
                                  : "-"}
                              </TableCell>
                              <TableCell align="center">
                                <span className="list2-ran">
                                  {row.checkin === false && (
                                    <p className="check-out">No</p>
                                  )}
                                  {row.checkin === true && (
                                    <p className="check-in">YES</p>
                                  )}
                                </span>
                              </TableCell>
                              <TableCell align="center">
                                <span className="list2-ran">
                                  {row.status === 0 && (
                                    <p className="list-6-clr-smcr">Pending</p>
                                  )}
                                  {row.status === 1 && (
                                    <p className="list-5-clr-smc">Approved</p>
                                  )}
                                </span>
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                    <TablePagination
                      component="div"
                      count={count}
                      page={page}
                      onPageChange={handleChangePage}
                      rowsPerPage={rowsPerPage}
                      onRowsPerPageChange={handleChangeRowsPerPage}
                      style={{ float: "right", margin: "0px" }}
                      sx={{ margin: 0 }}
                    />
                  </TableContainer>
                </>
              ) : (
                <div className="text-center nodatacss_admin">
                  <h5 className="mb-4">No Record found</h5>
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
          </Container>
        )} */}
      </div>
      <div className="event-footer">
        <span>
          Never Miss a Beat – Events, News, Blogs and More at Your Fingertips! |
          Follow Us for the Latest Updates{" "}
          <img
            src="/images/icon/twiiter-icon.png"
            alt="Twitter"
            className="events-icons"
          />
          <FacebookIcon className="events-icons" />
          <WhatsAppIcon className="events-icons" />
          <InstagramIcon className="events-icons" />
          <LinkedInIcon className="events-icons" />
        </span>
      </div>
    </div>
  );
};

export default AdminEventViewdetails;

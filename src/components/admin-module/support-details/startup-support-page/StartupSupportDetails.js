import React, { useContext, useRef, useState } from "react";
import {
  Grid,
  Container,
  Button,
  Chip,
  Divider,
  Rating,
  TextField,
  Typography,
  Box,
  InputAdornment,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { IoCheckmark } from "react-icons/io5";
import { IoMailOpenOutline } from "react-icons/io5";
import { FaArrowLeft } from "react-icons/fa6";

import SendIcon from "@mui/icons-material/Send";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import EmailIcon from "@mui/icons-material/Email";
import AdminSupportAssign from "../AdminSupportAssign";
import DataContext from "../../../../context/DataContext";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import apiService from "../../../../api/apiService";
import notifyService from "../../../../api/notifySerivce";
import cryptodecryptJS from "../../../../hooks/cryptodecryptJS";
import { IoIosCloseCircle } from "react-icons/io";

const StartupSupportDetails = ({ name }) => {
  const { id } = useParams();
  let supportId;
  if (id != null) {
    supportId = atob(id);
  }
  const { navigator, setPageLoading, isWhitespace, setShowViewbtn } =
    useContext(DataContext);
  const [formData, setFormData] = useState({});
  const {
    control,
    reset,
    setValue,
    getValues,
    handleSubmit,
    formState: { errors },
  } = useForm({ values: formData });
  useDidMountEffect(() => {
    getApi();
  }, []);
  let roles = localStorage.getItem("role");
  let type = localStorage.getItem("type");
  const [convo, setConvo] = useState({});
  const [userId, setUserId] = useState();
  const [photoList, setPhotoList] = useState([]);
  const getApi = () => {
    setFormData({});
    apiService(`support/ticket/get?id=${supportId}`, "", "get")
      .then((result) => {
        if (result && result.data) {
          var data = result.data;
          setFormData(data);
          if (result.data.status) {
            setStatusBtn(result.data.status);
          }
          if (result.data.userId) {
            setUserId(result.data.userId);
          }
          if (result.data.attachments) {
            setPhotoList(result.data.attachments);
          }
          if (result.data.conversation) {
            setConvo(result.data.conversation);
          }
          setRating(result.data.rating);
          setHeight();
        }
      })
      .catch((err) => {});
  };

  const handleReopenClick = () => {
    var req = {
      id: supportId,
      status: 0,
    };
    apiService("support/ticket/status/save", req, "post")
      .then((result) => {
        if (result.data.responseStatus === "Success") {
          getApi();
        }
      })
      .catch((err) => {});
  };
  const [isClosedd, setIsClosedd] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [statusBtn, setStatusBtn] = useState();

  const handleRatingChange = (event, value) => {
    setIsClosedd(true);
    setDialogOpen(true);
    setRating(value);
  };

  const [isClosed, setIsClosed] = useState(false);

  const handleClosedClick = () => {
    setIsClosed(true);
  };

  // const handleReopenClick = () => { };

  const handleFeedbackChange = (event) => {
    setFeedback(event.target.value);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
  };

  const handleRating = () => {};

  const onSubmit = (data) => {
    var getform = data;
    debugger;
    getform.supportId = supportId;
    getform.userId = userId;
    apiService("support/conversation/save", getform, "post")
      .then((result) => {
        if (result.data.responseStatus === "Success") {
          getApi();
        }
      })
      .catch((err) => {});
  };
  const handleBackBtn = () => {
    navigator(`/admin/support/${name}/list`);
  };
  const div1Ref = useRef(null);
  const div2Ref = useRef(null);
  const div3Ref = useRef(null);
  const setHeight = () => {
    const div1Height = div1Ref.current.offsetHeight;
    div2Ref.current.style.height = `${div1Height}px`;
    div3Ref.current.style.height = `${div1Height - 70}px`;
  };
  const [openModal, setOpenModal] = useState(false);
  const [statusValue, setStatusValue] = useState();
  const [message, setMessage] = useState("");
  const handleStatusBtn = (value, msg) => {
    setOpenModal(true);
    setStatusValue(value);
    setMessage(msg);
  };
  const handleStatusSave = () => {
    setPageLoading(true);
    var req = {
      id: supportId,
      status: statusValue,
    };

    apiService("support/ticket/status/save", req, "post").then((res) => {
      setPageLoading(false);
      if (res) {
        if (res.data.responseStatus === "Success") {
          getApi();
          handleCloseModal();
          notifyService("success", "Success", "");
        }
      }
    });
  };
  const handleCloseModal = () => {
    setOpenModal(false);
  };
  const handleRedirect = (persona, id) => {
    debugger;
    let loc = window.location.pathname;
    localStorage.setItem("loc", loc);
    if (persona === "STARTUP") {
      navigator(`/startup/profile/${btoa(persona)}/${btoa(id)}`);
    } else if (persona === "ASPIRANT") {
      navigator(`/aspirant/profile/${btoa(persona)}/${btoa(id)}`);
    } else if (persona === "MENTOR") {
      navigator(`/mentor/profile/${btoa(persona)}/${btoa(id)}`);
    } else if (persona === "INNOVATOR") {
      navigator(`/innovator/profile/${btoa(persona)}/${btoa(id)}`);
    } else if (persona === "INVESTOR") {
      navigator(`/investor/profile/${btoa(persona)}/${btoa(id)}`);
    } else if (persona === "STARTUP-ECO") {
      navigator(`/ecosystem/profile/${btoa(persona)}/${btoa(id)}`);
    } else if (persona === "STARTUPS-SERVPROV") {
      navigator(`/service-provider/profile/${btoa(persona)}/${btoa(id)}`);
    }
    setShowViewbtn(0);
  };
  const [openImageModal, setOpenImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
    setOpenImageModal(true);
    debugger;
  };

  const handleCloseImageModal = () => {
    setOpenImageModal(false);
    setSelectedImage(null);
  };

  return (
    <div>
      <div className="container-fluid main-lists-support">
        <div className="list-divs">
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="flex-start"
            spacing={2}
            sx={{ position: "relative" }}
          >
            <Grid item xs={12} sm={12}>
              <div className="d-flex align-items-center">
                <Button className="back-btns" onClick={handleBackBtn}>
                  <FaArrowLeft />
                  <span style={{ marginLeft: "5px" }}>Back</span>
                </Button>
                <div className="ml-auto set-two">
                  {/* <div className="phone">
                    <LocalPhoneIcon />
                  </div>
                  <div className="msg">
                    <EmailIcon />
                  </div> */}
                  <div>
                    {/* {formData.status === 0 && (
                      <AdminSupportAssign
                        name={name}
                        supportId={supportId}
                        getApi={getApi}
                      />
                    )} */}
                    {formData.status === 2 && (
                      <Button
                        className="clon"
                        variant="contained"
                        color="success"
                        onClick={() =>
                          handleStatusBtn(3, "Confirm to Mark as Resolved ?")
                        }
                      >
                        Mark as Resolved
                      </Button>
                    )}
                    {formData.status === 3 && (
                      <Button
                        className="clon"
                        variant="contained"
                        color="success"
                        onClick={() =>
                          handleStatusBtn(4, "Confirm to Close this Ticket ?")
                        }
                      >
                        Close
                      </Button>
                    )}
                    {formData.status === 4 && (
                      <Button
                        className="clon"
                        variant="contained"
                        color="success"
                        onClick={() =>
                          handleStatusBtn(1, "Confirm to Reopen this Ticket ?")
                        }
                      >
                        Reopen
                      </Button>
                    )}
                  </div>
                  <div></div>
                </div>
              </div>
            </Grid>
            <Grid item xs={12} sm={12} md={6} lg={6}>
              <div className="ticketadd_admin mb-5" ref={div1Ref}>
                <div>
                  <div className="empower-box mb-3">
                    <p className="empower-p text-center">
                      {formData.queryTitle}{" "}
                    </p>
                    <p className="text-center pb-3">
                      {name === "startup" ? (
                        <span className="gray">Organization Name: </span>
                      ) : (
                        ""
                      )}
                      {name === "startup" ? (
                        <span
                          className="blue c-pointer"
                          onClick={() =>
                            handleRedirect(formData.persona, formData.assignedUserId)
                          }
                        >
                          {formData.organizationName}
                        </span>
                      ) : (
                        <span className="blue">
                          {formData.organizationName}
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="mb-3">
                    <div className="text-center mb-2">
                      <div className="d-flex justify-content-between">
                        <div>
                          <span className="list-2-grey">Ticket Number:</span>{" "}
                          <span className="list-2-black">
                            {formData.ticketNo}
                          </span>
                        </div>
                        {/* <div>
                          <span className="list-2-grey">Smartcard ID:</span>{" "}
                          <span className="list-2-black">
                            {formData.smartCardNumber}
                          </span>
                        </div> */}
                      </div>
                      <div className="d-flex justify-content-between">
                        <div>
                          <span className="list-2-grey">Created at:</span>{" "}
                          <span className="list-2-black">
                            {formData.creationTime}
                          </span>
                        </div>
                        <div>
                          <span className="list-2-grey">Assigned to: </span>{" "}
                          <span className="list-2-black">
                            {formData.assignedUser
                              ? formData.assignedUser
                              : "Not Assigned"}{" "}
                            {formData.assignedUserEmail &&
                              `(${cryptodecryptJS(
                                formData.assignedUserEmail
                              )})`}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <hr />

                  <div className="mb-4">
                    <div className="my-4">
                      <span className="dar-blue">Query Description</span>
                    </div>
                    <div className="">
                      <span style={{ wordBreak: "break-word" }}>
                        {formData.queryDesc}
                      </span>
                    </div>
                  </div>

                  <div>
                    {photoList.length > 0 && (
                      <>
                        <div className="attach-blue my-4">
                          <span>Attachments</span>
                        </div>
                        <div className="d-flex">
                          {photoList.map((list, index) => (
                            <div key={index} className="d-flex">
                              <div className="">
                                <img
                                  src={list.fileName}
                                  className="vehicle_logo"
                                  alt={index}
                                  style={{
                                    width: "67px",
                                    objectFit: "contain",
                                    marginLeft: "10px",
                                    cursor: "pointer",
                                  }}
                                  onClick={() =>
                                    handleImageClick(
                                      getValues(`attachments.${index}.fileName`)
                                    )
                                  }
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}

                    {/* {statusBtn === 0 && (
                      <center>
                        <Button
                          style={{
                            background: "#ffc107",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            fontSize: "20px",
                            fontWeight: "500",
                            padding: "10px 40px",
                            textTransform: "none",
                            marginTop: "30px",
                            marginBottom: "30px",
                          }}
                          variant="outlined"
                        >
                          Not Assigned
                        </Button>
                      </center>
                    )}
                    {statusBtn === 1 && (
                      <center>
                        <Button
                          style={{
                            background: "#269949",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            fontSize: "20px",
                            fontWeight: "500",
                            padding: "10px 40px",
                            textTransform: "none",
                            marginTop: "30px",
                            marginBottom: "30px",
                          }}
                          variant="outlined"
                        >
                          Responded
                        </Button>
                      </center>
                    )}
                    {statusBtn === 2 && (
                      <div
                        className="pb-5"
                        style={{
                          display: "flex",
                          marginTop: "30px",
                          justifyContent: "center",
                          gap: "20px",
                        }}
                      >
                        <Button
                          style={{
                            fontSize: "16px",
                            color: "#020671",
                            borderColor: "#020671",
                            padding: "12px 40px",
                            textTransform: "none",
                            borderRadius: "8px",
                            border: "1px solid",
                          }}
                          variant="outlined"
                          startIcon={<IoMailOpenOutline />}
                          onClick={handleReopenClick}
                        >
                          Reopen
                        </Button>
                        <Button
                          style={{
                            background: "#269949",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            fontSize: "20px",
                            fontWeight: "500",
                            padding: "10px 40px",
                            textTransform: "none",
                          }}
                          variant="outlined"
                          startIcon={<IoCheckmark />}
                          onClick={handleClosedClick}
                        >
                          Closed
                        </Button>
                      </div>
                    )} */}
                  </div>
                </div>
              </div>
            </Grid>
            <Grid item xs={12} sm={12} md={6} lg={6}>
              <div
                className="box1"
                style={{
                  padding: "24px 24px 24px 24px",
                  height: "101vh",
                  borderRadius: "12px",
                  background: "#EFEFF7",
                  boxShadow: "rgba(9, 30, 66, 0.25) 0px 4px 8px -2px",
                  cursor: "auto",
                }}
              >
                <div
                  className="chat"
                  style={{ height: "calc(100vh - 120px)", overflowY: "auto" }}
                >
                  {convo && convo.length > 0 ? (
                    <div className="messages-chat">
                      {convo.map((list, index) => (
                        <div key={index}>
                          {list.position === "LEFT" ? (
                            <div>
                              <div className="message">
                                <div>
                                  <img
                                    className="photo1"
                                    src={
                                      list.logoFileName
                                        ? list.logoFileName
                                        : "/images/user.png"
                                    }
                                    alt=""
                                  />
                                </div>
                                <p className="text1">
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                    }}
                                  >
                                    <div className="team">
                                      <p className="mb-0">
                                        {list.responderName}
                                        <p style={{ fontSize: "10px" }}>
                                          (
                                          {list.email
                                            ? cryptodecryptJS(list.email)
                                            : ""}
                                          )
                                        </p>
                                      </p>
                                      <p style={{ fontSize: "11px" }}>
                                        Ph no:
                                        {list.phone
                                          ? cryptodecryptJS(list.phone)
                                          : ""}
                                      </p>
                                    </div>
                                    <div className="ml-auto">
                                      <p className="time1">
                                        {list.creationTime}
                                      </p>
                                    </div>
                                  </div>
                                  <div style={{ wordBreak: "break-word" }}>
                                    {list.message}
                                  </div>
                                </p>
                              </div>
                              {/* <div className="message4 text-only">
                                      <p className="text2">
                                        {" "}
                                        <Link>www.startuptn.in/funding-programs//</Link>
                                      </p>
                                    </div> */}
                            </div>
                          ) : (
                            <div
                              className="message1"
                              style={{
                                marginTop: "25px",
                                display: "flex",
                              }}
                            >
                              <div className="text3">
                                <div
                                  className="dates"
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                  }}
                                >
                                  <div className="team">
                                    <p>{list.responderName}</p>
                                  </div>
                                  <div className="ml-auto">
                                    <p className="time2">{list.creationTime}</p>
                                  </div>
                                </div>
                                <div style={{ wordBreak: "break-word" }}>
                                  {list.message}
                                </div>
                              </div>

                              <div>
                                <img
                                  className="photo2"
                                  src={
                                    list.logoFileName
                                      ? list.logoFileName
                                      : "/images/user.png"
                                  }
                                  alt=""
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <center>
                        <p>No Chat Found</p>
                      </center>
                    </>
                  )}
                </div>
                <div>
                  {statusBtn !== 4 && (
                    <form onSubmit={handleSubmit(onSubmit)}>
                      <Box className="message-box">
                        <Controller
                          name="message"
                          control={control}
                          defaultValue=""
                          rules={{
                            validate: {
                              noWhitespace: (value) =>
                                !isWhitespace(value) ||
                                "WhiteSpace not allowed",
                            },
                          }}
                          render={({ field, fieldState }) => (
                            <TextField
                              {...field}
                              fullWidth
                              placeholder="Write a Message"
                              id="fullWidth"
                              style={{ background: "white" }}
                              error={!!fieldState.error}
                              helperText={fieldState.error?.message}
                              InputProps={{
                                endAdornment: (
                                  <InputAdornment position="end">
                                    <Button type="submit">
                                      <SendIcon />
                                    </Button>
                                  </InputAdornment>
                                ),
                              }}
                            />
                          )}
                        />
                      </Box>
                      {/* <Button type="submit">Save</Button> */}
                    </form>
                  )}
                  {statusBtn === 4 && (
                    <div className="bg-feedback">
                      {rating > 0 ? (
                        <div className="feedback">
                          <Typography
                            style={{ fontSize: "18px" }}
                            component="legend"
                          >
                            Your Rating
                          </Typography>
                          <Rating
                            style={{ fontSize: "40px" }}
                            name="size-large"
                            value={rating}
                            size="large"
                            readOnly
                          />
                        </div>
                      ) : (
                        // <Rating
                        //   style={{ fontSize: "40px" }}
                        //   name="size-large"
                        //   defaultValue={0}
                        //   size="large"
                        //   onChange={handleRatingChange}
                        // />
                        <></>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </Grid>
          </Grid>
        </div>
      </div>
      <Dialog open={openModal} maxWidth="lg" onClose={handleCloseModal}>
        <Box sx={{ minWidth: "500px" }}>
          <form className="text-center">
            <DialogContent>
              <img
                src={"/images/Banner/attention.gif"}
                className="are_you"
                alt="Sure_img"
              />
              <h3>{message}</h3>
            </DialogContent>
            <DialogActions>
              <div className="text-center mb-3 w-100">
                <Button onClick={handleCloseModal} className="discard-btn">
                  Cancel
                </Button>
                <Button onClick={handleStatusSave} className="publish-button">
                  {" "}
                  Confirm
                </Button>
              </div>
            </DialogActions>
          </form>
        </Box>
      </Dialog>
      <Dialog
        open={openImageModal}
        // onClose={handleCloseImageModal}
        maxWidth="md"
      >
        <DialogTitle>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Preview</span>
            <Button onClick={handleCloseImageModal}>
              <IoIosCloseCircle style={{ color: "red", fontSize: "25px" }} />
            </Button>
          </div>
        </DialogTitle>
        <DialogContent>
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Attachment Preview"
              style={{ width: "100%", height: "60vh", objectFit: "contain" }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default StartupSupportDetails;

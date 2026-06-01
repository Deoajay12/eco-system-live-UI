import React, { useRef, useState } from "react";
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
} from "@mui/material";
import { IoCheckmark } from "react-icons/io5";
import { IoMailOpenOutline } from "react-icons/io5";
import { FaArrowLeft } from "react-icons/fa6";

import SendIcon from "@mui/icons-material/Send";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { Link, Navigate, useNavigate } from "react-router-dom";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import EmailIcon from "@mui/icons-material/Email";

const TeamSupportDetails = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const [convo, setConvo] = useState({});
  const [isClosedd, setIsClosedd] = useState(false);
  const {
    control,
    reset,
    setValue,
    getValues,
    handleSubmit,
    formState: { errors },
  } = useForm({ values: formData });
  const [feedback, setFeedback] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [statusBtn, setStatusBtn] = useState();

  const {
    fields: photosFields,
    append: photosAppend,
    remove: photosRemove,
  } = useFieldArray({
    control,
    name: "attachments",
  });

  const handleRatingChange = (event, value) => {
    setIsClosedd(true);
    setDialogOpen(true);
    setRating(value);
  };

  const handleBackBtn = () => {
    navigate("/admin/support/team/list");
  };

  const [isClosed, setIsClosed] = useState(false);

  const handleClosedClick = () => {
    setIsClosed(true);
  };

  const handleReopenClick = () => {};

  const handleFeedbackChange = (event) => {
    setFeedback(event.target.value);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
  };

  const handleRating = () => {};

  const onSubmit = (data) => {};

  const div1Ref = useRef(null);
  const div2Ref = useRef(null);
  const div3Ref = useRef(null);
  const setHeight = () => {
    const div1Height = div1Ref.current.offsetHeight;
    div2Ref.current.style.height = `${div1Height}px`;
    div3Ref.current.style.height = `${div1Height - 70}px`;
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
            <Grid item xs={12} sm={12} md={6} lg={6}>
              <div className="ticketadd mb-5 pt-4" ref={div1Ref}>
                <div className="pad-x">
                  <div className="">
                    <Button className="back-btns" onClick={handleBackBtn}>
                      <FaArrowLeft />
                      <span style={{ marginLeft: "5px" }}>Back</span>
                    </Button>
                  </div>
                  <div className="empower-box mb-3">
                    <p className="empower-p text-center">
                      Access to Funding Opportunities for early stage deep tech
                      startup
                    </p>
                    <p className="text-center pb-3">
                      <span className="gray">Organization Name: </span>
                      <span className="blue">Aura Lab Pvt. Ltd</span>
                    </p>
                  </div>
                  <div className="mb-3">
                    <div className="text-center mb-2">
                      <div className="d-flex justify-content-between">
                        <div>
                          <span className="list-2-grey">Ticket Number:</span>{" "}
                          <span className="list-2-black">SPT876119</span>
                        </div>
                        <div>
                          <span className="list-2-grey">Smartcard ID:</span>{" "}
                          <span className="list-2-black">STN0001</span>
                        </div>
                      </div>
                      <div className="d-flex justify-content-between">
                        <div>
                          <span className="list-2-grey">Created at:</span>{" "}
                          <span className="list-2-black">
                            28/05/2024 , 11:00AM
                          </span>
                        </div>
                        <div>
                          <span className="list-2-grey">Assigned to: </span>{" "}
                          <span className="list-2-black">
                            Ragesh (ragesh@startuptn.in)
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
                      <span>
                        I am the founder of a startup focused on [brief
                        description of the startup and its industry]. We are
                        currently in the [early/growth] stage and are seeking
                        funding to [brief description of funding purpose, such
                        as scale operations, develop a new product, expand to
                        new markets, etc.]. I would like to apply for the
                        funding opportunities offered through StartupTN. Could
                        you please provide detailed information on the
                        application process, eligibility criteria, required
                        documentation, and any deadlines or important dates that
                        we need to be aware of? Additionally, I would appreciate
                        any tips or best practices that can help improve our
                        chances of securing funding.
                      </span>
                    </div>
                  </div>
                  <div>
                    {photosFields.length > 0 && (
                      <>
                        <div className="attach-blue my-4">
                          <span>Attachments</span>
                        </div>
                        <img src="/images/Phone.png" alt="" />
                        <div className="d-flex">
                          {photosFields.map((field, index) => (
                            <div key={index} className="d-flex">
                              {getValues(`attachments.${index}.fileName`) && (
                                <>
                                  <div className="">
                                    <img
                                      src={getValues(
                                        `attachments.${index}.fileName`
                                      )}
                                      className="vehicle_logo"
                                      alt={`attachments.${index}.fileName`}
                                      style={{
                                        width: "67px",
                                        objectFit: "contain",
                                        marginLeft: "10px",
                                      }}
                                    />
                                  </div>
                                </>
                              )}
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                    {statusBtn === 0 && (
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
                        <span
                          style={{
                            background: "#269949",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            fontSize: "20px",
                            fontWeight: "500",
                            padding: "10px 40px",
                            textTransform: "none",
                            marginTop: "20px",
                            marginBottom: "30px",
                          }}
                          variant="outlined"
                        >
                          Responded
                        </span>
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
                    )}
                  </div>
                </div>
              </div>
            </Grid>
            {/* <Grid item xs={12} sm={12} md={6} lg={6}>
              <div>
              <Button variant="contained" color="success">
                Success
              </Button>
              </div>
        
              <div
                style={{
                  borderRadius: "12px",
                  border: "0.5px solid #d9d9d9",
                  background: "#EFEFF7",
                  boxShadow: "rgba(9, 30, 66, 0.25) 0px 4px 8px -2px",
                  marginBottom: "20px",
                  overflowY: "hide",
                  position: "relative",
                }}
                // ref={div2Ref}
              >
                <div
                  style={{ padding: "24px", overflowY: "auto" }}
                  // ref={div3Ref}
                >
                  {convo && convo.length > 0 ? (
                    convo.map((list, index) => (
                      <div>
                        {list.position === "LEFT" ? (
                          <div className="left-mess">
                            <div className="message">
                              <div>
                                <img
                                  className="photo1"
                                  src="/images/apple.png"
                                  alt=""
                                />
                              </div>
                              <p className="text3">
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "baseline",
                                    justifyContent: "space-between",
                                  }}
                                >
                                  <div className="team">
                                    <p>Apple.inc</p>
                                  </div>
                                  <div>
                                    <p className="time1">
                                      28/05/2024 , 11:00AM
                                    </p>
                                  </div>
                                </div>
                                <div>Thanks for your support.</div>
                              </p>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="right-mess">
                              <div
                                className="message1"
                                style={{
                                  marginTop: "25px",
                                  display: "flex",
                                  justifyContent: "flex-end",
                                  width: "90%",
                                }}
                              >
                                <div className="text3">
                                  <div
                                    className="date"
                                    style={{
                                      display: "flex",
                                      alignItems: "baseline",
                                      justifyContent: "space-between",
                                    }}
                                  >
                                    <div className="team">
                                      <p>TN Startup</p>
                                    </div>
                                    <div>
                                      <p className="time2">
                                        28/05/2024 , 11:00AM
                                      </p>
                                    </div>
                                  </div>
                                  <div>
                                    Thank you for reaching out to us with your
                                    inquiry about funding opportunities through
                                    StartupTN. We are excited to support your
                                    startup's growth and development. Here is a
                                    detailed overview of the application process
                                    for our funding programs
                                  </div>
                                </div>
                                <div>
                                  <img
                                    className="photo2"
                                    src="/images/apple.png"
                                    alt=""
                                  />
                                </div>
                              </div>
                            </div>
                          </>
                        )}
                        
                      </div>
                    ))
                  ) : (
                    <>
                      <center>
                        <p>No Chat Found</p>
                      </center>
                    </>
                  )}
                </div>
                <div className="msg_box">
                  {statusBtn !== 2 && (
                    <form onSubmit={handleSubmit(onSubmit)}>
                      <Box className="message-box">
                        <Controller
                          name="message"
                          control={control}
                          defaultValue=""
                          render={({ field }) => (
                            <TextField
                              {...field}
                              fullWidth
                              placeholder="Write a Message"
                              id="fullWidth"
                              style={{ background: "white" }}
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
                      
                    </form>
                  )}
                
                  {statusBtn === 2 && (
                    <div className="bg-feedback">
                      <div className="feedback">
                        <Typography
                          style={{ fontSize: "18px" }}
                          component="legend"
                        >
                          Your Rating
                        </Typography>
                        {rating > 0 ? (
                          <Rating
                            style={{ fontSize: "40px" }}
                            name="size-large"
                            value={rating}
                            size="large"
                            readOnly
                          />
                        ) : (
                          <Rating
                            style={{ fontSize: "40px" }}
                            name="size-large"
                            defaultValue={0}
                            size="large"
                            onChange={handleRatingChange}
                          />
                        )}
                      </div>
                    </div>
                  )}
                  
                  <Dialog
                    open={dialogOpen}
                    onClose={handleCloseDialog}
                    maxWidth="sm"
                    fullWidth
                  >
                    <div style={{ padding: 20 }}>
                      <TextField
                        label="Feedback"
                        variant="outlined"
                        multiline
                        rows={4}
                        fullWidth
                        value={feedback}
                        onChange={handleFeedbackChange}
                      />
                      <center>
                        <Button
                          variant="outlined"
                          color="primary"
                          className="mt-3"
                          onClick={handleRating}
                        >
                          Submit Feedback
                        </Button>
                      </center>
                    </div>
                  </Dialog>
                </div>
              </div>
            </Grid> */}
            <Grid item xs={12} sm={12} md={6} lg={6}>
              <div className="set-two">
                <div className="phone">
                  <LocalPhoneIcon />
                </div>
                <div className="msg">
                  <EmailIcon />
                </div>
                <div>
                  <Button className="assign-btn" variant="outlined">
                    Assign
                  </Button>
                </div>
                <div>
                  <Button className="clon" variant="contained" color="success">
                    Close
                  </Button>
                </div>
              </div>

              <div
                className="box1"
                style={{
                  padding: "24px 24px 24px 24px",
                  height: "101vh",
                  borderRadius: "12px",
                  background: "#EFEFF7",
                  boxShadow: "rgba(9, 30, 66, 0.25) 0px 4px 8px -2px",
                }}
              >
                <div
                  className="chat"
                  style={{ height: "calc(100vh - 120px)", overflowY: "auto" }}
                >
                  <div className="messages-chat">
                    <div className="message">
                      <div>
                        <img
                          className="photo1"
                          src="/images/apple.png"
                          alt=""
                        />
                      </div>
                      <p className="text1">
                        <div
                          style={{
                            display: "flex",
                            alignItems: "baseline",
                            gap: "36px",
                          }}
                        >
                          <div className="team">
                            <p>Team StartupTN</p>
                          </div>
                          <div>
                            <p className="time1">28/05/2024 , 11:00AM</p>
                          </div>
                        </div>
                        <div>
                          Thank you for reaching out to us with your inquiry
                          about funding opportunities through StartupTN. We are
                          excited to support your startup's growth and
                          development. Here is a detailed overview of the
                          application process for our funding programs
                        </div>
                      </p>
                    </div>
                    <div className="message4 text-only">
                      <p className="text2">
                        {" "}
                        <Link>www.startuptn.in/funding-programs//</Link>
                      </p>
                    </div>
                    <div
                      className="message1"
                      style={{
                        marginTop: "25px",
                        display: "flex",
                        justifyContent: "flex-end",
                      }}
                    >
                      <div className="text3">
                        {" "}
                        <div
                          className="date"
                          style={{
                            display: "flex",
                            alignItems: "baseline",
                            gap: "74px",
                          }}
                        >
                          <div className="team">
                            <p>Apple.inc</p>
                          </div>
                          <div>
                            <p className="time2">28/05/2024 , 11:00AM</p>
                          </div>
                        </div>
                        <div>Thanks for your support.</div>
                      </div>

                      <div>
                        <img
                          className="photo2"
                          src="/images/apple.png"
                          alt=""
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  {!isClosed && (
                    <Box sx={{ width: "100%" }}>
                      <TextField
                        fullWidth
                        label="Write a Message"
                        id="fullWidth"
                        style={{ background: "white" }}
                      />
                    </Box>
                  )}
                  {isClosed && (
                    <div className="feedback">
                      <Typography
                        style={{ fontSize: "18px" }}
                        component="legend"
                      >
                        Your Feedback
                      </Typography>
                      <Rating
                        style={{ fontSize: "40px" }}
                        name="size-large"
                        defaultValue={0}
                        size="large"
                      />
                    </div>
                  )}
                </div>
              </div>
            </Grid>
          </Grid>
        </div>
      </div>
    </div>
  );
};

export default TeamSupportDetails;

import { Button, FormHelperText, Grid, TextField } from "@mui/material";
import React, { useContext, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FaArrowLeft } from "react-icons/fa6";
import DataContext from "../../../context/DataContext";
import notifyService from "../../../api/notifySerivce";
import apiService from "../../../api/apiService";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker, TimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import { useParams } from "react-router-dom";
import Viewimage from "../../../api/Viewimage";
import CloudDoneIcon from "@mui/icons-material/CloudDone";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";

const today = dayjs();
const TendersAdd = () => {
  const { id } = useParams();
  let tenderId;
  if (id !== undefined) {
    tenderId = atob(id);
  }

  const { navigator, setPageLoading, VisuallyHiddenInput, isWhitespace } =
    useContext(DataContext);
  const [formData, setFormData] = useState({});
  const {
    handleSubmit,
    control,
    setValue,
    reset,
    clearErrors,
    getValues,
    setError,
    formState: { errors },
  } = useForm({ values: formData, mode: "onChange" });
  useDidMountEffect(() => {
    if (tenderId) {
      getApi(tenderId);
    }
  }, []);
  const [publishId, setPublishId] = useState(0);
  const getApi = (val) => {
    setPageLoading(true);
    apiService(`tender/get?id=${val}`, "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          var data = result.data;
          if (data.publishDate) {
            data.publishDate = dayjs(data.publishDate, "YYYY-MM-DD");
          }
          if (data.closeDate) {
            data.closeDate = dayjs(data.closeDate, "YYYY-MM-DD");
          }
          if (data.startTime) {
            data.startTime = dayjs(data.startTime, "HH:mm");
          }
          if (data.endTime) {
            data.endTime = dayjs(data.endTime, "HH:mm");
          }
          if (data.fileName) {
            data.fileUrl = data.fileName;
          }
          setFormData(data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  let logoselecetdFile = "";
  const handleFileUpload = (event, filekey, fileName, fileUrl, format) => {
    if (event !== null) {
      if (event.target === undefined) {
        logoselecetdFile = event;
      } else {
        logoselecetdFile = event.target.files[0];
      }
      const maxFileSize = 5 * 1024 * 1024; // 5MB in bytes
      if (logoselecetdFile) {
        if (logoselecetdFile.size < maxFileSize) {
          var reader = new FileReader();
          var imagetype = logoselecetdFile.type;
          var imagedatatype = imagetype.split("/");
          var img_crt_type = imagedatatype[1];
          if (
            (format === "file" && img_crt_type === "pdf") ||
            (format === "image" &&
              (img_crt_type === "jpeg" ||
                img_crt_type === "jpg" ||
                img_crt_type === "png"))
          ) {
            setValue(filekey, "");
            setValue(fileName, "");
            setValue(fileUrl, "");
            var fileValue = logoselecetdFile;
            reader.readAsDataURL(logoselecetdFile);
            reader.onload = () => {
              var logourl1 = reader.result;
              var spl = logourl1.split(",");
              var ImageValue = spl[1];
              var img_name = fileValue.name;
              // setUrl(logourl1)
              setValue(filekey, ImageValue);
              setValue(fileName, img_name);
              setValue(fileUrl, logourl1);
              clearErrors(filekey);
              clearErrors(fileName);
              clearErrors(fileUrl);
              //
              // clearErrors('dpiitCertificateName')
            };
          } else {
            notifyService(
              "danger",
              "File Format Invalided",
              "Please check your file format"
            );
          }
        } else {
          notifyService(
            "danger",
            "File Size Exceeded",
            `Maximum file size allowed is 5 MB`
          );
        }
      }
    }
  };
  const [open, setOpen] = useState(false);
  const [viewImage, setViewImage] = useState("");
  const [viewImageName, setViewImageName] = useState("");
  const handleClickOpen = (value, name) => {
    setViewImage(value);
    setViewImageName(name);
    setOpen(true);
  };
  const [startTime, setStartTime] = useState(null);
  const handleStartTimeFormat = (newValue) => {
    setStartTime(newValue);
    setValue("startTime", newValue);
    clearErrors("startTime");
  };
  const [endTime, setEndTime] = useState(null);
  const handleEndTimeFormat = (newValue) => {
    setEndTime(newValue);
    setValue("endTime", newValue);
    clearErrors("endTime");
  };
  const handleClose = () => {
    setOpen(false);
  };
  const onSubmit = (data) => {
    console.log(data);
    if (data.publishDate) {
      data.publishDate = data.publishDate.format("YYYY-MM-DD");
    }
    if (data.closeDate) {
      data.closeDate = data.closeDate.format("YYYY-MM-DD");
    }
    if (data.startTime) {
      data.startTime = data.startTime.format("HH:mm");
    }
    if (data.endTime) {
      data.endTime = data.endTime.format("HH:mm");
    }
    if (data.startTime === data.endTime) {
      notifyService("danger", "Start Time and End Time cannot be the same");
      return;
    }
    if (dayjs(data.closeDate).isBefore(dayjs(data.publishDate))) {
      notifyService("danger", "Close Date cannot be before Publish Date");
      return;
    }
    if (selectedDate === true) {
      notifyService("danger", "Please select a Valid Date");
      return;
    }
    setPageLoading(true);
    apiService("tender/save", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data?.responseStatus === "Success") {
          getApi(result.data.id);
          backBtn();
          notifyService("success", `Successfully Saved`);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const onError = (event) => {
    console.log("error Data:", event);
    notifyService(
      "danger",
      "Submit Failed",
      "Please check the mandatory fields"
    );
  };
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [selectedDate, setSelectedDate] = useState(false);
  const handleStartDateChange = (newValue) => {
    if (endDate && dayjs(newValue).isAfter(endDate)) {
      notifyService("danger", "Publish Date cannot be after Close Date");
      setError("publishDate", {
        type: "manual",
        message: "Publish Date cannot be after Close Date",
      });
      setSelectedDate(true);
    } else {
      setStartDate(newValue);
      setValue("publishDate", newValue);
      clearErrors("publishDate");
      setSelectedDate(false);
    }
  };
  const handleEndDateChange = (newValue) => {
    if (startDate && dayjs(newValue).isBefore(startDate)) {
      notifyService("danger", "Close Date cannot be before Publish Date");
      setError("closeDate", {
        type: "manual",
        message: "Close Date cannot be before Publish Date",
      });
      setSelectedDate(true);
    } else {
      setEndDate(newValue);
      setValue("closeDate", newValue);
      clearErrors("closeDate");
      setSelectedDate(false);
    }
  };
  const handlePublish = (e) => {
    e.preventDefault();
    const data = getValues();
    debugger;
    onSubmit(data, true);
  };

  const publishEvent = () => {
    const req = { id: publishId, type: "newsletter" };
    setPageLoading(true);
    apiService("publish", req, "post")
      .then((res) => {
        setPageLoading(false);
        if (res?.data?.responseStatus === "Success") {
          handlDiscard();
        }
      })
      .catch((err) => {
        setPageLoading(false);
        console.error(err);
      });
  };
  const handlDiscard = () => {
    reset();
    navigator("admin/tender/list");
  };
  const backBtn = () => {
    reset();
    navigator("admin/tender/list");
  };

  return (
    <main className="event_add_section">
      <div className="event_add_header mb-4">
        <div className="d-flex w-100 align-items-center">
          <div>
            <p className="back-btns mb-0" onClick={backBtn}>
              <FaArrowLeft />
              <span style={{ marginLeft: "5px" }}>Back</span>
            </p>
          </div>
          {tenderId ? (
            <div className="m-auto">
              <h4 className="font-color-black">{formData.title}</h4>
            </div>
          ) : (
            <div className="m-auto">
              <h4 className="font-color-black"> Create Tender</h4>
            </div>
          )}
        </div>
      </div>
      <p className="font-color-black">Tenders Details</p>
      <div className="">
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <div className="event_add_details_div mb-4">
            <Grid container spacing={3}>
              <Grid item lg={12} md={12} sm={12} xs={12}>
                <Grid container spacing={1}>
                  <Grid item lg={4} md={4} sm={12} xs={12} className="mb-3">
                    <div className="input_background">
                      <Controller
                        name="title"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: "Tender Title is required",
                          validate: {
                            noWhitespace: (value) =>
                              !isWhitespace(value) || "WhiteSpace not allowed",
                          },
                        }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="Tender Title *"
                            placeholder="Please Enter Tender Title"
                            fullWidth
                            type="text"
                            {...field}
                            inputProps={{ maxLength: 20 }}
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.title && errors.title.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={4} md={6} sm={12} xs={12} className="mb-3">
                    <div className="input_background">
                      <Controller
                        name="publishDate"
                        control={control}
                        rules={{ required: "Publish Date is Required" }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                              label="Publish Date *"
                              format="DD/MM/YYYY"
                              disablePast
                              value={startDate}
                              {...field}
                              sx={{ width: "100%" }}
                              onChange={(newValue) => {
                                handleStartDateChange(newValue);
                                field.onChange(newValue);
                              }}
                              renderInput={(params) => (
                                <TextField {...params} />
                              )}
                            />
                          </LocalizationProvider>
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.publishDate && errors.publishDate.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={4} md={6} sm={12} xs={12} className="mb-3">
                    <div className="input_background">
                      <Controller
                        name="closeDate"
                        control={control}
                        rules={{ required: "Close Date is Required" }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                              label="Close Date *"
                              format="DD/MM/YYYY"
                              disablePast
                              minDate={startDate || today}
                              value={endDate}
                              {...field}
                              sx={{ width: "100%" }}
                              onChange={(newValue) => {
                                handleEndDateChange(newValue);
                                field.onChange(newValue);
                              }}
                              renderInput={(params) => (
                                <TextField {...params} />
                              )}
                            />
                          </LocalizationProvider>
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.closeDate && errors.closeDate.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                </Grid>
              </Grid>
              {/* <Grid item lg={4} md={4} sm={12} xs={12}>
                <Grid container spacing={1}>
                  <Grid item lg={12} md={12} sm={12} xs={12} className="mb-3">
                    <div className="input_background">
                      <Controller
                        name="description"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: "Tender Description is required",
                          validate: {
                            noWhitespace: (value) =>
                              !isWhitespace(value) || "WhiteSpace not allowed",
                          },
                        }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="Tender Description *"
                            placeholder="Please Enter Tender Description"
                            fullWidth
                            type="text"
                            {...field}
                            inputProps={{ maxLength: 500 }}
                            multiline
                            rows={1}
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.description && errors.description.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid
                    item
                    lg={6}
                    md={6}
                    sm={12}
                    xs={12}
                    className="mb-3"
                  ></Grid>
                </Grid>
              </Grid> */}
              <Grid item lg={6} md={6} sm={12} xs={12}>
                <div className="input_background">
                  <Controller
                    name="meetingLink"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Meeting Link is required",
                      validate: (value) => {
                        const trimmedValue = value.trim();
                        if (trimmedValue === "") {
                          return "Meeting Link cannot contain only spaces";
                        }
                        const meetingLinkPattern =
                          /^(https?:\/\/)?(meet\.google\.com\/[a-zA-Z0-9-]+|zoom\.us\/[a-zA-Z0-9?&=]+|teams\.microsoft\.com\/l\/meetup-join\/[a-zA-Z0-9-?&=]+)$/;
                        return (
                          meetingLinkPattern.test(trimmedValue) ||
                          "Enter a valid meeting link (Zoom, Google Meet, or Teams)"
                        );
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Meeting Link *"
                        placeholder="Enter Meeting Link"
                        fullWidth
                        type="text"
                        {...field}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.meetingLink && errors.meetingLink.message}
                  </FormHelperText>
                </div>
              </Grid>

              <Grid item lg={6} md={6} sm={12} xs={12}>
                <Grid container spacing={1}>
                  <Grid item lg={6} md={6} sm={6} xs={6} className="mb-3">
                    <div className="input_background">
                      <Controller
                        name={`startTime`}
                        control={control}
                        rules={{ required: "Start Time is Required" }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer
                              components={["TimePicker"]}
                              fullWidth
                            >
                              <TimePicker
                                label="Start Time *"
                                format="HH:mm"
                                value={startTime}
                                {...field}
                                sx={{ width: "100%" }}
                                inputFormat="HH:mm"
                                onChange={(newValue) =>
                                  handleStartTimeFormat(newValue)
                                }
                                renderInput={(params) => (
                                  <TextField {...params} />
                                )}
                              />
                            </DemoContainer>
                          </LocalizationProvider>
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.startTime && errors.startTime.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={6} md={6} sm={6} xs={6} className="mb-3">
                    <div className="input_background">
                      <Controller
                        name={`endTime`}
                        control={control}
                        rules={{ required: "End Time is Required" }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer
                              components={["TimePicker"]}
                              fullWidth
                            >
                              <TimePicker
                                label="End Time *"
                                format="HH:mm"
                                value={endTime}
                                {...field}
                                sx={{ width: "100%" }}
                                inputFormat="HH:mm"
                                onChange={(newValue) =>
                                  handleEndTimeFormat(newValue)
                                }
                                renderInput={(params) => (
                                  <TextField {...params} />
                                )}
                              />
                            </DemoContainer>
                          </LocalizationProvider>
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.endTime && errors.endTime.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item lg={6} md={6} sm={12} xs={12}>
                <div className="input_background mb-3">
                  {getValues("fileName") ? (
                    <>
                      <label>
                        Upload NIT Document
                        <span className="text-danger ml-1">*</span>
                      </label>
                      <div>
                        <div className="row">
                          <Grid
                            item
                            lg={6}
                            md={6}
                            sm={12}
                            xs={12}
                            className="mb-3 text-center"
                          >
                            <Controller
                              name="fileName"
                              control={control}
                              defaultValue=""
                              rules={{
                                required: "Tender Document is required",
                              }}
                              render={({ field }) => (
                                <Button
                                  component="label"
                                  variant="contained"
                                  color="success"
                                  {...field}
                                  sx={{
                                    width: "90%",
                                    fontSize: "11px",
                                    textTransform: "none",
                                    padding: "8px 0px",
                                  }}
                                  fullWidth
                                  onChange={(e) =>
                                    handleFileUpload(
                                      e,
                                      "file",
                                      "fileName",
                                      "fileUrl",
                                      "file"
                                    )
                                  }
                                  startIcon={<CloudDoneIcon />}
                                  href="#file-upload"
                                >
                                  Uploaded ( Click to Change)
                                  <VisuallyHiddenInput type="file" />
                                </Button>
                              )}
                            />
                          </Grid>
                          <Grid
                            item
                            lg={6}
                            md={6}
                            sm={12}
                            xs={12}
                            className="mb-3"
                          >
                            <Button
                              className="c-pointer ml-2 preview-muibutton"
                              size="medium"
                              sx={{ width: "90%" }}
                              variant="outlined"
                              onClick={() =>
                                handleClickOpen(
                                  getValues("file"),
                                  getValues("fileUrl")
                                )
                              }
                            >
                              Preview
                            </Button>
                          </Grid>
                        </div>
                        <div>
                          <span className="font-sm d-flex  mt-1 ">
                            Maximum 5 mb allowed doc (Accepted Format: pdf)
                            <span className="text-danger">*</span>
                          </span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="form-group mt-2">
                      <Controller
                        name="fileName"
                        control={control}
                        defaultValue=""
                        rules={{ required: "NIT Document is required" }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="Upload NIT Document *"
                            placeholder="Upload NIT Document"
                            fullWidth
                            type="text"
                            {...field}
                            disabled
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.fileName && errors.fileName.message}
                      </FormHelperText>
                      <div className="d-flex align-items-center w-100 my-3">
                        <p className="font-sm">
                          Maximum 5 mb allowed doc (Accepted Format: pdf)
                        </p>
                        <label
                          className="ml-auto lbl_btn1"
                          onChange={(e) => {
                            handleFileUpload(
                              e,
                              "file",
                              "fileName",
                              "fileUrl",
                              "file"
                            );
                          }}
                          href="#file-upload"
                        >
                          <img
                            src="/images/admin/upload.png"
                            className="mr-3"
                            alt=""
                          />
                          Upload
                          <VisuallyHiddenInput type="file" />
                        </label>
                      </div>
                    </div>
                  )}
                </div>
              </Grid>
              <Grid item lg={6} md={6} sm={12} xs={12} className="mb-3">
                <div className="input_background">
                  <Controller
                    name="description"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Tender Description is required",
                      validate: {
                        noWhitespace: (value) =>
                          !isWhitespace(value) || "WhiteSpace not allowed",
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Tender Description *"
                        placeholder="Please Enter Tender Description"
                        fullWidth
                        type="text"
                        {...field}
                        inputProps={{ maxLength: 500 }}
                        multiline
                        rows={4}
                      />
                    )}
                  />
                  <FormHelperText sx={{color:'gray',textAlign:'end'}}>
                  Max 500 Characters
                  </FormHelperText>
                  <FormHelperText className="text-danger">
                    {errors.description && errors.description.message}
                  </FormHelperText>
                </div>
              </Grid>
            </Grid>
          </div>
          <div className="text-center">
            <Button className="discard-btn" onClick={() => handlDiscard()}>
              Discard
            </Button>
            <Button type="submit" className="publish-button">
              {/* {publishBtn === false ? "Save as Draft" : "Save & Publish"} */}
              Save
            </Button>
            {/* {publishBtn === false && publishId !== 0 && (
              <Button
                className="publish-button-draft"
                onClick={(e) => handlePublish(e)}
              >
                Publish
              </Button>
            )} */}
          </div>
        </form>
      </div>
      <Viewimage
        viewImage={viewImage}
        viewImageName={viewImageName}
        open={open}
        handleClose={handleClose}
      />
    </main>
  );
};

export default TendersAdd;

import { Button, FormHelperText, Grid, TextField } from "@mui/material";
import React, { useContext, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FaArrowLeft } from "react-icons/fa6";
import DataContext from "../../../context/DataContext";
import notifyService from "../../../api/notifySerivce";
import apiService from "../../../api/apiService";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import { useParams } from "react-router-dom";
import Viewimage from "../../../api/Viewimage";
import CloudDoneIcon from "@mui/icons-material/CloudDone";
const today = dayjs();

const PopupAdd = () => {
  const { id } = useParams();
  let popId;
  if (id !== undefined) {
    popId = atob(id);
  }

  const { navigator, setPageLoading, VisuallyHiddenInput, isWhitespace } =
    useContext(DataContext);
  const [formData, setFormData] = useState({});
  const [publishBtn, setPublishBtn] = useState(false);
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
    if (popId) {
      getApi(popId);
    }
  }, []);
  const [publishId, setPublishId] = useState(0);
  const getApi = (val) => {
    setPageLoading(true);
    apiService(`popup/get?id=${val}`, "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          var data = result.data;
          if (data.startDate) {
            data.startDate = dayjs(data.startDate, "YYYY-MM-DD");
          }
          if (data.endDate) {
            data.endDate = dayjs(data.endDate, "YYYY-MM-DD");
          }
          if (data.imageName) {
            data.imageUrl = data.imageName;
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
  const handleClose = () => {
    setOpen(false);
  };
  const onSubmit = (data, isPublish = false) => {
    console.log(data);
    if (data.startDate) {
      data.startDate = data.startDate.format("YYYY-MM-DD");
    }
    if (data.endDate) {
      data.endDate = data.endDate.format("YYYY-MM-DD");
    }
    if (dayjs(data.endDate).isBefore(dayjs(data.startDate))) {
      notifyService("danger", "End Date cannot be before Start Date");
      return;
    }
    if (selectedDate === true) {
      notifyService("danger", "Please select a Valid Date");
      return;
    }
    setPageLoading(true);
    apiService("popup/save", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data?.responseStatus === "Success") {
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
      notifyService("danger", "Start Date cannot be after End Date");
      setError("startDate", {
        type: "manual",
        message: "Start Date cannot be after End Date",
      });
      setSelectedDate(true);
    } else {
      setStartDate(newValue);
      setValue("startDate", newValue);
      clearErrors("startDate");
      setSelectedDate(false);
    }
  };
  const handleEndDateChange = (newValue) => {
    if (startDate && dayjs(newValue).isBefore(startDate)) {
      notifyService("danger", "End Date cannot be before Start Date");
      setError("endDate", {
        type: "manual",
        message: "End Date cannot be before Start Date",
      });
      setSelectedDate(true);
    } else {
      setEndDate(newValue);
      setValue("endDate", newValue);
      clearErrors("endDate");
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
    navigator("admin/popupmanagement/list");
  };
  const backBtn = () => {
    reset();
    navigator("admin/popupmanagement/list");
  };

  const urlPattern =
    /^(https?:\/\/)?(www\.)?([a-zA-Z0-9.-]+)\.[a-zA-Z]{2,6}(:[0-9]{1,5})?(\/.*)?$/;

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
          {popId ? (
            <div className="m-auto">
              <h4 className="font-color-black">{formData.name}</h4>
            </div>
          ) : (
            <div className="m-auto">
              <h4 className="font-color-black"> Add Popup</h4>
            </div>
          )}
        </div>
      </div>
      <p className="font-color-black">Popup Details</p>
      <div className="">
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <div className="event_add_details_div mb-4">
            <Grid container spacing={3}>
              <Grid item lg={6} md={6} sm={12} xs={12}>
                <div className="input_background mb-4">
                  <Controller
                    name="name"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Popup Title is required",
                      validate: {
                        noWhitespace: (value) =>
                          !isWhitespace(value) || "WhiteSpace not allowed",
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Popup Title *"
                        placeholder="Please Enter Popup Title"
                        fullWidth
                        type="text"
                        {...field}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.name && errors.name.message}
                  </FormHelperText>
                </div>
              </Grid>
              <Grid item lg={6} md={6} sm={12} xs={12}>
                {/* <p>Date & Time</p> */}
                <Grid container spacing={1}>
                  <Grid item lg={6} md={6} sm={6} xs={6} className="mb-3">
                    <div className="input_background">
                      <Controller
                        name="startDate"
                        control={control}
                        rules={{ required: "Start Date is Required" }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                              label="Start Date *"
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
                        {errors.startDate && errors.startDate.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={6} md={6} sm={6} xs={6} className="mb-3">
                    <div className="input_background">
                      <Controller
                        name="endDate"
                        control={control}
                        rules={{ required: "End Date is Required" }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                              label="End Date *"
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
                        {errors.endDate && errors.endDate.message}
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
              </Grid>
              <Grid item lg={6} md={6} sm={12} xs={12}>
                <div className="input_background">
                  {getValues("imageName") ? (
                    <>
                      <label>
                        Upload Popup Image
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
                              name="imageName"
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
                                      "image",
                                      "imageName",
                                      "imageUrl",
                                      "image"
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
                                  getValues("image"),
                                  getValues("imageUrl")
                                )
                              }
                            >
                              Preview
                            </Button>
                          </Grid>
                        </div>
                        <div>
                          <span className="font-sm d-flex  mt-1 ">
                            Recommended aspect ratio 1:1 <br />
                            Max size upto 5mb <br />
                            Accepted Format: jpeg, jpg, png
                            <span className="text-danger">*</span>
                          </span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="form-group mt-2">
                      <Controller
                        name="imageName"
                        control={control}
                        defaultValue=""
                        rules={{ required: "Image is required" }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="Upload Image *"
                            placeholder="Upload Image"
                            fullWidth
                            type="text"
                            {...field}
                            disabled
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.imageName && errors.imageName.message}
                      </FormHelperText>
                      <div className="d-flex align-items-center w-100 my-3">
                        <p className="font-sm">
                          Recommended aspect ratio 1:1 <br />
                          Max size upto 5mb <br />
                          Accepted Format: jpeg, jpg, png
                        </p>
                        <label
                          className="ml-auto lbl_btn1"
                          onChange={(e) => {
                            handleFileUpload(
                              e,
                              "image",
                              "imageName",
                              "imageUrl",
                              "image"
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
              <Grid item lg={6} md={6} sm={12} xs={12}>
                <div className="input_background">
                  <Controller
                    name="redirectLink"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Redirect URL is required",
                      pattern: {
                        value: urlPattern,
                        message: "Invalid URL format",
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Redirect URL *"
                        placeholder="Enter Redirect URL"
                        fullWidth
                        type="text"
                        {...field}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.redirectLink && errors.redirectLink.message}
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
              Save
            </Button>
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

export default PopupAdd;

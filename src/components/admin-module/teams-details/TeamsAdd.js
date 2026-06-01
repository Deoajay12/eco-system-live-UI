import React, { useContext, useState } from "react";
import DataContext from "../../../context/DataContext";
import { Controller, useForm } from "react-hook-form";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import apiService from "../../../api/apiService";
import cryptodecryptJS from "../../../hooks/cryptodecryptJS";
import notifyService from "../../../api/notifySerivce";
import cryptoJS from "../../../hooks/cryptoJS";
import {
  Autocomplete,
  Button,
  FormHelperText,
  Grid,
  TextField,
} from "@mui/material";
import Viewimage from "../../../api/Viewimage";
import CloudDoneIcon from "@mui/icons-material/CloudDone";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
const today = dayjs();

const TeamsAdd = ({
  setOpenTeamModal,
  teamsId,
  actions,
  listApi,
  headerLabel,
  profileUpdate,
  profileEdit,
}) => {
  const {
    validateEmail,
    setPageLoading,
    VisuallyHiddenInput,
    validatePhoneNumber,
    validateNumberonly,
    isWhitespace,
  } = useContext(DataContext);
  const [formData, setFormData] = useState({});
  const {
    handleSubmit,
    control,
    setValue,
    reset,
    getValues,
    clearErrors,
    setError,
    formState: { errors },
  } = useForm({ values: formData });
  const [open, setOpen] = useState(false);
  const [viewImage, setViewImage] = useState("");
  const [viewImageName, setViewImageName] = useState("");
  const [designationList, setDesignationList] = useState([]);
  var profileId = localStorage.getItem("id");
  useDidMountEffect(() => {
    if (actions === "update" && teamsId !== 0) {
      getApi(teamsId);
    } else if (profileUpdate === "profileUpdate") {
      getApi(profileId);
    }
    designationdropdownApi();
  }, []);
  const getApi = (val) => {
    debugger;
    setPageLoading(true);
    apiService(`team/get?id=${val}`, "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          var data = result.data;
          if (data.phone) {
            data.phone = cryptodecryptJS(data.phone);
          }
          if (data.email) {
            data.email = cryptodecryptJS(data.email);
          }
          if (data.dateOfJoining) {
            data.dateOfJoining = dayjs(data.dateOfJoining, "YYYY-MM-DD");
          }
          if (data.serviceEndDate) {
            data.serviceEndDate = dayjs(data.serviceEndDate, "YYYY-MM-DD");
          }
          if (data.dateofBirth) {
            data.dateofBirth = dayjs(data.dateofBirth, "YYYY-MM-DD");
          }
          if (data.imageName) {
            data.imageUrl = data.imageName;
          }
          if (data.designation) {
            setValue("designation", data.designation);
          }
          setFormData(data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const designationdropdownApi = () => {
    apiService(`home/designation/list`, "", "get")
      .then((result) => {
        if (result) {
          if (result.data) {
            setDesignationList(result.data.designations);
          }
        }
      })
      .catch((err) => {});
  };

  const onSubmit = (data) => {
    console.log(data);
    var getform = data;
    getform.phone = cryptoJS(data.phone);
    getform.email = cryptoJS(data.email.toLowerCase());
    if (data.dateOfJoining) {
      data.dateOfJoining = data.dateOfJoining.format("YYYY-MM-DD");
    }
    if (data.serviceEndDate) {
      data.serviceEndDate = data.serviceEndDate.format("YYYY-MM-DD");
    }
    if (data.dateofBirth) {
      data.dateofBirth = data.dateofBirth.format("YYYY-MM-DD");
    }
    if (
      data.dateOfJoining &&
      data.dateofBirth &&
      dayjs(data.dateOfJoining).isBefore(dayjs(data.dateofBirth))
    ) {
      notifyService("danger", "Date of Joining cannot be before Date of Birth");
      return;
    }
    debugger;
    if (selectedDate === true) {
      notifyService("danger", "Please select a Valid Date");
      return;
    }
    if (
      data.serviceEndDate &&
      dayjs(data.serviceEndDate).isBefore(dayjs(data.dateOfJoining))
    ) {
      notifyService(
        "danger",
        "Date Of Joining cannot be before Date Of Joining"
      );
      return;
    }
    setPageLoading(true);
    apiService("team/save", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data?.responseStatus === "Success") {
          getApi(result.data.id);
          backBtn();
          listApi();
          notifyService("success", `Successfully Saved`);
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
      const maxFileSize = 5 * 1024 * 1024;
      if (logoselecetdFile) {
        if (logoselecetdFile.size < maxFileSize) {
          var reader = new FileReader();
          var imagetype = logoselecetdFile.type;
          var imagedatatype = imagetype.split("/");
          var img_crt_type = imagedatatype[1];
          if (
            (format === "file" &&
              (img_crt_type === "jpeg" ||
                img_crt_type === "jpg" ||
                img_crt_type === "png" ||
                img_crt_type === "pdf")) ||
            (format === "image" &&
              (img_crt_type === "jpeg" ||
                img_crt_type === "jpg" ||
                img_crt_type === "png"))
          ) {
            var currentImageName = getValues(fileName);
            if (
              currentImageName &&
              currentImageName !== logoselecetdFile.name
            ) {
              notifyService(
                "success",
                "Image Updated",
                "The image has been successfully changed."
              );
            }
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
              setValue(filekey, ImageValue);
              setValue(fileName, img_name);
              setValue(fileUrl, logourl1);
              clearErrors(filekey);
              clearErrors(fileName);
              clearErrors(fileUrl);
            };
          } else {
            notifyService(
              "danger",
              "File Format Invalid",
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

  const handleClickOpen = (value, name) => {
    setViewImage(value);
    setViewImageName(name);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const handleTeamModal = () => {
    setOpenTeamModal(false);
    reset();
  };

  const backBtn = () => {
    setOpenTeamModal(false);
    reset();
  };

  const handleSelectDesignation = (value) => {
    setValue(`designation`, value);
    clearErrors(`designation`);
  };

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [selectedDate, setSelectedDate] = useState(false);
  const handleStartDateChange = (newValue) => {
    if (endDate && dayjs(newValue).isAfter(endDate)) {
      notifyService(
        "danger",
        "Date Of Joining cannot be after Service End Date"
      );
      setError("dateOfJoining", {
        type: "manual",
        message: "Date Of Joining cannot be after Service End Date",
      });
      setSelectedDate(true);
    } else {
      setStartDate(newValue);
      setEndDate(null);
      setValue("dateOfJoining", newValue);
      clearErrors("dateOfJoining");
      setSelectedDate(false);
    }
  };
  const handleEndDateChange = (newValue) => {
    if (startDate && dayjs(newValue).isBefore(startDate)) {
      notifyService(
        "danger",
        "Service End Date cannot be before Date Of Joining"
      );
      setError("serviceEndDate", {
        type: "manual",
        message: "Service End Date cannot be before Date Of Joining",
      });
      setSelectedDate(true);
    } else {
      setEndDate(newValue);
      setValue("serviceEndDate", newValue);
      clearErrors("serviceEndDate");
      setSelectedDate(false);
    }
  };

  const linkedInPattern =
    /^https?:\/\/(www\.)?linkedin\.com\/in\/[A-Za-z0-9-]+\/?$/;

  const onError = (event) => {
    console.log("error Data:", event);
    notifyService(
      "danger",
      "Submit Failed",
      "Please check the mandatory fields"
    );
  };
  const validateNumber = (value) => {
    if (!/^\d{1,4}$/.test(value)) {
      return "Sequence Number must contain only numbers and can have 1 to 4 digits";
    }
  };
  return (
    <main className="event_add_section">
      <p className="font-color-black">{headerLabel} Details</p>
      <div className="">
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <div className="event_add_details_div mb-4">
            <Grid container spacing={3}>
              <Grid item lg={7} md={7} sm={12} xs={12}>
                <Grid container spacing={3}>
                  <Grid item lg={6} md={6} sm={12} xs={12}>
                    <div className="input_background mb-1">
                      <Controller
                        name="firstName"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: "First Name is required",
                          validate: {
                            noWhitespace: (value) =>
                              !isWhitespace(value) || "WhiteSpace not allowed",
                          },
                        }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="First Name *"
                            placeholder="Please Enter First Name"
                            fullWidth
                            type="text"
                            {...field}
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.firstName && errors.firstName.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={6} md={6} sm={12} xs={12}>
                    <div className="input_background mb-1">
                      <Controller
                        name="lastName"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: false,
                          // validate: {
                          //   noWhitespace: (value) =>
                          //     !isWhitespace(value) || "WhiteSpace not allowed",
                          // },
                        }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="Last Name"
                            placeholder="Please Enter Last Name"
                            fullWidth
                            type="text"
                            {...field}
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.lastName && errors.lastName.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={6} md={6} sm={12} xs={12}>
                    <div className="input_background mb-4">
                      <Controller
                        name="email"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: "Email is required",
                          validate: validateEmail,
                        }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="Email *"
                            placeholder="Please Enter Email"
                            fullWidth
                            type="text"
                            {...field}
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.email && errors.email.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={6} md={6} sm={12} xs={12}>
                    <div className="input_background mb-4">
                      <Controller
                        name="linkedIn"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: false,
                          pattern: {
                            value: linkedInPattern,
                            message: "Invalid LinkedIn URL",
                          },
                        }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="LinkedIn URL"
                            placeholder="Please Enter LinkedIn URL"
                            fullWidth
                            type="text"
                            {...field}
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.linkedIn && errors.linkedIn.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item lg={5} md={5} sm={12} xs={12}>
                {getValues("imageName") ? (
                  <>
                    <div className="input_background">
                      <p className="mb-3">
                        Upload Profile Image
                        <span className="text-danger ml-1">*</span>
                      </p>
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
                              required: "Image is required",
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
                          Recommended aspect ratio 4:3 (Px)
                          <br />
                          Max size upto 5mb <br />
                          Accepted Format: jpeg, jpg, png
                          <span className="text-danger">*</span>
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="input_background">
                    <Controller
                      name="imageName"
                      control={control}
                      defaultValue=""
                      rules={{ required: "Image is required" }}
                      render={({ field }) => (
                        <TextField
                          variant="outlined"
                          label="Upload Profile Image *"
                          placeholder="Upload Profile Image"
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
                        Recommended aspect ratio 4:3 (Px)
                        <br />
                        Max size upto 5mb <br />
                        Accepted Format: jpeg, jpg, png
                      </p>
                      <label
                        className="ml-auto lbl_btn"
                        style={{ width: "150px" }}
                        onChange={(e) =>
                          handleFileUpload(
                            e,
                            "image",
                            "imageName",
                            "imageUrl",
                            "image"
                          )
                        }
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
              </Grid>
              <Grid item lg={3} md={3} sm={12} xs={12}>
                <div className="input_background mb-4">
                  <Controller
                    name="designation"
                    control={control}
                    defaultValue=""
                    rules={{ required: "Designation is required" }}
                    render={({ field }) => (
                      <Autocomplete
                        disablePortal
                        {...field}
                        disabled={profileEdit === "profileEdit"}
                        options={designationList.map((option) => option.name)}
                        onChange={(event, newValue) =>
                          handleSelectDesignation(newValue)
                        }
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Designation *"
                            placeholder="Select Designation"
                          />
                        )}
                        fullWidth
                        margin="normal"
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.designation && errors.designation.message}
                  </FormHelperText>
                </div>
              </Grid>
              <Grid item lg={3} md={3} sm={12} xs={12}>
                <div className="input_background mb-4">
                  <Controller
                    name="phone"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Phone Number is required",
                      validate: validatePhoneNumber,
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Phone Number *"
                        placeholder="Enter Phone Number"
                        fullWidth
                        type="text"
                        {...field}
                        onKeyDown={(e) => validateNumberonly(e)}
                        inputProps={{ maxLength: 10 }}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.phone && errors.phone.message}
                  </FormHelperText>
                </div>
              </Grid>
              {/* <Grid item lg={4} md={4} sm={12} xs={12}>
                <div className="input_background mb-4">
                  <Controller
                    name="sequence"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Sequence is required",
                      validate: validateNumber,
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Sequence *"
                        placeholder="Enter Sequence"
                        fullWidth
                        type="text"
                        {...field}
                        onKeyDown={(e) => validateNumberonly(e)}
                        inputProps={{ minLength: 1, maxLength: 4 }}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.sequence && errors.sequence.message}
                  </FormHelperText>
                </div>
              </Grid> */}
              <Grid item lg={6} md={6} sm={12} xs={12} className="mb-3">
                <Grid container spacing={3}>
                  <Grid item lg={6} md={6} sm={6} xs={6} className="mb-3">
                    <div className="input_background">
                      <Controller
                        name="dateOfJoining"
                        control={control}
                        rules={{ required: "Date of Joining is Required" }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                              label="Date of Joining *"
                              format="DD/MM/YYYY"
                              value={startDate}
                              disableFuture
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
                        {errors.dateOfJoining && errors.dateOfJoining.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={6} md={6} sm={6} xs={6} className="mb-3">
                    <div className="input_background">
                      <Controller
                        name="serviceEndDate"
                        control={control}
                        rules={{ required: false }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                              label="Service End Date"
                              format="DD/MM/YYYY"
                              minDate={startDate || null}
                              value={endDate}
                              {...field}
                              sx={{ width: "100%" }}
                              disabled={profileEdit === "profileEdit"}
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
                        {errors.serviceEndDate && errors.serviceEndDate.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item lg={12} md={12} sm={12} xs={12}>
                <Grid container spacing={1}>
                  <Grid item lg={4} md={4} sm={12} xs={12} className="mb-3">
                    <div className="input_background mb-4">
                      <Controller
                        name="dateofBirth"
                        control={control}
                        rules={{ required: "Date of Birth is Required" }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                              label="Date of Birth *"
                              format="DD/MM/YYYY"
                              disableFuture
                              // value={startDate}
                              {...field}
                              sx={{ width: "100%" }}
                              onChange={(newValue) => {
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
                        {errors.dateofBirth && errors.dateofBirth.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={4} md={4} sm={12} xs={12} className="mb-3">
                    <div className="input_background mb-4">
                      <Controller
                        name="emergencyContactNo"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: "Emergency Contact No is required",
                          validate: validatePhoneNumber,
                        }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="Emergency Contact No *"
                            placeholder="Enter Emergency Contact No"
                            fullWidth
                            type="text"
                            {...field}
                            onKeyDown={(e) => validateNumberonly(e)}
                            inputProps={{ maxLength: 10 }}
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.emergencyContactNo &&
                          errors.emergencyContactNo.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={4} md={4} sm={12} xs={12} className="mb-3">
                    <div className="input_background mb-4">
                      <Controller
                        name="bloodGroup"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: "Blood Group is required",
                          validate: {
                            noWhitespace: (value) =>
                              !isWhitespace(value) || "WhiteSpace not allowed",
                            validBloodGroup: (value) =>
                              /^(A|B|AB|O)[+-]$/.test(value.toUpperCase()) ||
                              "Invalid Blood Group",
                          },
                        }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="Blood Group *"
                            placeholder="Please Enter Blood Group"
                            fullWidth
                            type="text"
                            {...field}
                            inputProps={{ maxLength: 3 }}
                          />
                        )}
                      />
                      <FormHelperText sx={{ textAlign: "right" }}>
                        (Eg:B+,O-)
                      </FormHelperText>
                      <FormHelperText className="text-danger">
                        {errors.bloodGroup && errors.bloodGroup.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item lg={12} md={12} sm={12} xs={12} className="mb-3">
                <div className="input_background mb-4">
                  <Controller
                    name="about"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: false,
                      // validate: {
                      //   noWhitespace: (value) =>
                      //     !isWhitespace(value) || "WhiteSpace not allowed",
                      // },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="About"
                        placeholder="Please Enter About"
                        fullWidth
                        type="text"
                        {...field}
                        inputProps={{ maxLength: 500 }}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.about && errors.about.message}
                  </FormHelperText>
                </div>
              </Grid>
            </Grid>
          </div>
          <div className="text-center">
            <Button className="discard-btn" onClick={() => handleTeamModal()}>
              Close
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

export default TeamsAdd;

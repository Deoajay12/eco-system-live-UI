import React, { useContext, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import CloudDoneIcon from "@mui/icons-material/CloudDone";
import {
  Autocomplete,
  Button,
  FormControl,
  FormHelperText,
  Grid,
  TextField,
} from "@mui/material";
import Viewimage from "../../../../api/Viewimage";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import apiService from "../../../../api/apiService";
import DataContext from "../../../../context/DataContext";
import notifyService from "../../../../api/notifySerivce";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
const today = dayjs();

const AdminNewLettersAdd = ({
  setOpenNewsModal,
  listApi,
  actions,
  NewsletterId,
}) => {
  const { isWhitespace, setPageLoading, VisuallyHiddenInput } =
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
    formState: { errors },
  } = useForm({ values: formData });
  useDidMountEffect(() => {
    if (actions === "update" && NewsletterId !== 0) {
      getApi(NewsletterId);
    }
    yearListApi();
  }, []);
  const [publishId, setPublishId] = useState(0);
  const getApi = (val) => {
    debugger;
    setPageLoading(true);
    apiService(`newsletter/get?id=${val}`, "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          var data = result.data;
          if (data.publish) {
            setPublishBtn(data.publish);
          }
          if (data.id) {
            setPublishId(data.id);
          }
          if (data.year) {
            setValue("year", data.year);
            setYearName(data.year);
            handleSelectYear(data.year);
          }
          if (data.month) {
            setValue("month", data.month);
          }
          if (data.imageName) {
            data.imageUrl = data.imageName;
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
  // const handleFileUpload = (event, filekey, fileName, fileUrl, format) => {
  //   if (event !== null) {
  //     if (event.target === undefined) {
  //       logoselecetdFile = event;
  //     } else {
  //       logoselecetdFile = event.target.files[0];
  //     }
  //     const maxFileSize = 50 * 1024 * 1024; // 50MB in bytes
  //     if (logoselecetdFile) {
  //       if (logoselecetdFile.size < maxFileSize) {
  //         var reader = new FileReader();
  //         var imagetype = logoselecetdFile.type;
  //         var imagedatatype = imagetype.split("/");
  //         var img_crt_type = imagedatatype[1];
  //         if (
  //           (format === "file" && img_crt_type === "pdf") ||
  //           (format === "image" &&
  //             (img_crt_type === "jpeg" ||
  //               img_crt_type === "jpg" ||
  //               img_crt_type === "png"))
  //         ) {
  //           setValue(filekey, "");
  //           setValue(fileName, "");
  //           setValue(fileUrl, "");
  //           var fileValue = logoselecetdFile;
  //           reader.readAsDataURL(logoselecetdFile);
  //           reader.onload = () => {
  //             var logourl1 = reader.result;
  //             var spl = logourl1.split(",");
  //             var ImageValue = spl[1];
  //             var img_name = fileValue.name;
  //             // setUrl(logourl1)
  //             setValue(filekey, ImageValue);
  //             setValue(fileName, img_name);
  //             setValue(fileUrl, logourl1);
  //             clearErrors(filekey);
  //             clearErrors(fileName);
  //             clearErrors(fileUrl);
  //             //
  //             // clearErrors('dpiitCertificateName')
  //           };
  //         } else {
  //           notifyService(
  //             "danger",
  //             "File Format Invalided",
  //             "Please check your file format"
  //           );
  //         }
  //       } else {
  //         notifyService(
  //           "danger",
  //           "File Size Exceeded",
  //           `Maximum file size allowed is 50 MB`
  //         );
  //       }
  //     }
  //   }
  // };
  const handleFileUpload = (event, filekey, fileName, fileUrl, format) => {
    if (event !== null) {
      if (event.target === undefined) {
        logoselecetdFile = event;
      } else {
        logoselecetdFile = event.target.files[0];
      }
  
      if (logoselecetdFile) {
        var reader = new FileReader();
        var imagetype = logoselecetdFile.type;
        var imagedatatype = imagetype.split("/");
        var img_crt_type = imagedatatype[1];
        var maxFileSize = format === "file" && img_crt_type === "pdf" ? 50 * 1024 * 1024 : 5 * 1024 * 1024;
        if (logoselecetdFile.size < maxFileSize) {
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
            `Maximum file size allowed is ${format === "file" && img_crt_type === "pdf" ? "50MB" : "5MB"}`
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
    debugger;
    setPageLoading(true);
    console.log(data);
    data.year = Number(data.year);
    data.month = (monthName + 1).toString();
    data.publish = publishBtn;
    apiService("newsletter/save", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data?.id) {
          setPublishId(result.data.id);
        }
        if (result?.data?.responseStatus === "Success") {
          handleCloseNews();
          listApi();
          if (isPublish !== true) {
            notifyService("success", `Successfully Saved`);
          }
          if (isPublish === true) {
            publishEvent();
          }
          getApi(result.data.id);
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

  const [yearName, setYearName] = useState("");
  const [yearListValue, setYearListValue] = useState([]);

  const yearListApi = () => {
    let currentYear = new Date().getFullYear();
    let yearList = [];
    for (let i = currentYear; i > 2021; i--) {
      yearList.push(i.toString());
    }
    setYearListValue(yearList);
  };

  let month = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const [monthName, setMonthName] = useState("");
  const [monthList, setMonthList] = useState(month);
  const [selectedMonth, setSelectedMonth] = useState("");

  const handleSelectYear = (value, change) => {
    debugger;
    let year = new Date().getFullYear();
    const currentMonthIndex = new Date().getMonth();
    let yearValue;

    if (typeof value === "string") {
      setMonthName(0);
      setSelectedMonth(monthList[0]);
      setValue("month", monthList[0]);
      yearValue = Number(value);
    } else {
      yearValue = value;
      setSelectedMonth(monthList[monthName]);
      setValue("month", monthList[monthName]);
    }
    setYearName(value);
    setValue("year", value);
    if (yearValue === year) {
      let filteredMonths = month.slice(0, currentMonthIndex + 1);
      setMonthList(filteredMonths);
    } else {
      setMonthList(month);
    }
    clearErrors("year");
    clearErrors("month");
  };

  const handleSelectMonth = (e, value) => {
    debugger;
    const index = month.indexOf(value);
    setSelectedMonth(value);
    setMonthName(index);
    setValue("month", value);
    clearErrors("month");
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
          handleCloseNews();
          listApi();
          notifyService("success", `Successfully Saved and Published`);
        }
      })
      .catch((err) => {
        setPageLoading(false);
        console.error(err);
      });
  };
  const handleCloseNews = () => {
    reset();
    setOpenNewsModal(false);
  };
  return (
    <main className="event_add_section">
      <p className="font-color-black">Newsletter Details</p>
      <div className="">
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <div className="event_add_details_div mb-4">
            <Grid container spacing={3}>
              <Grid item lg={6} md={6} sm={12} xs={12}>
                <div className="input_background mb-4">
                  <Controller
                    name="title"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Newsletter Title is required",
                      validate: {
                        noWhitespace: (value) =>
                          !isWhitespace(value) || "Whitespace not allowed",
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Newsletter Title *"
                        placeholder="Please Enter Newsletter Title"
                        fullWidth
                        type="text"
                        {...field}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.title && errors.title.message}
                  </FormHelperText>
                </div>
              </Grid>
              <Grid item lg={6} md={6} sm={12} xs={12}>
                <div className="input_background">
                  {getValues("imageName") ? (
                    <>
                      <label>
                        Upload Newsletter Banner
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
                                required: "Newsletter Banner is required",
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
                          <span className="font-sm mt-1 ">
                            Recommended Size 265 X 350 (px) <br /> Maximum 5mb
                            allowed doc (Accepted Format: jpeg, jpg, png)
                            <span className="text-danger">*</span>
                          </span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div>
                      <Controller
                        name="imageName"
                        control={control}
                        defaultValue=""
                        rules={{ required: "Newsletter Banner is required" }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="Upload Newsletter Banner *"
                            placeholder="Upload Image "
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
                          Recommended Size 265 X 350 (px)
                          <br />
                          Max size upto 5mb <br />
                          Accepted Format: jpeg, jpg, png
                        </p>
                        <label
                          className="ml-auto lbl_btn"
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
                </div>
              </Grid>
              <Grid item lg={6} md={6} sm={12} xs={12}>
                <div className="input_background">
                  {getValues("fileName") ? (
                    <>
                      <label>
                        Upload Newsletter Document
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
                                required: "Newsletter Document is required",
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
                            Maximum 50 mb allowed doc (Accepted Format: pdf)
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
                        rules={{ required: "Newsletter Document is required" }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="Upload Newsletter Document *"
                            placeholder="Upload Newsletter Document "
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
                          Maximum 50 mb allowed doc (Accepted Format: pdf)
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
                <Grid container spacing={1}>
                  <Grid item lg={6} md={6} sm={6} xs={6}>
                    <div className="input_background">
                      <Controller
                        name="year"
                        control={control}
                        defaultValue=""
                        rules={{ required: "Year is required" }}
                        render={({ field }) => (
                          <Autocomplete
                            disableClearable
                            disablePortal
                            value={yearName}
                            options={yearListValue}
                            onChange={(e, selectedOptions) => {
                              field.onChange(selectedOptions);
                              handleSelectYear(selectedOptions);
                            }}
                            renderInput={(params) => (
                              <TextField {...params} label="Year *" fullWidth />
                            )}
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.year && errors.year.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={6} md={6} sm={6} xs={6}>
                    <div className="input_background">
                      <Controller
                        name="month"
                        control={control}
                        defaultValue=""
                        rules={{ required: "Month is required" }}
                        render={({ field }) => (
                          <Autocomplete
                            disableClearable
                            disablePortal
                            value={field.value}
                            options={monthList}
                            onChange={(e, selectedOptions) => {
                              field.onChange(selectedOptions);
                              handleSelectMonth(e, selectedOptions);
                            }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label="Month *"
                                fullWidth
                              />
                            )}
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.month && errors.month.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </div>
          <div className="text-center">
            <Button className="discard-btn" onClick={() => handleCloseNews()}>
              Close
            </Button>
            <Button type="submit" className="publish-button">
              {publishBtn === false ? "Save as Draft" : "Save & Publish"}
            </Button>
            {publishBtn === false && publishId !== 0 && (
              <Button
                className="publish-button-draft"
                onClick={(e) => handlePublish(e)}
              >
                Publish
              </Button>
            )}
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

export default AdminNewLettersAdd;

import {
  Autocomplete,
  Button,
  Checkbox,
  FormHelperText,
  Grid,
  TextField,
} from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import notifyService from "../../../api/notifySerivce";
import CloudDoneIcon from "@mui/icons-material/CloudDone";
import DataContext from "../../../context/DataContext";
import Viewimage from "../../../api/Viewimage";
import apiService from "../../../api/apiService";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";

const ProjectAdd = ({
  setOpenmodal,
  listApi,
  projectId,
  actions,
  setOpenprojectmodal,
  getprojApi,
  values,
}) => {
  const [open, setOpen] = useState(false);
  const [viewImage, setViewImage] = useState("");
  const [viewImageName, setViewImageName] = useState("");
  const [tabDetails, setTabDetails] = useState([]);
  const [publishId, setPublishId] = useState(0);
  const [tabDetailsList, setTabDetailsList] = useState([]);

  const { setPageLoading, VisuallyHiddenInput, isWhitespace } =
    useContext(DataContext);

  useDidMountEffect(() => {
    if (actions === "update" && projectId !== 0) {
      getApi(projectId);
    }
  }, []);

  useDidMountEffect(() => {
    servicelist();
  }, []);
  const [formData, setFormData] = useState({});
  const [publishBtn, setPublishBtn] = useState(false);
  const {
    handleSubmit,
    control,
    clearErrors,
    getValues,
    setValue,
    reset,
    formState: { errors },
  } = useForm({ values: formData });
  const getApi = (val) => {
    setPageLoading(true);
    apiService(`project/get?id=${val}`, "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          var data = result.data;
          if (data.team) {
            setValue(
              "team",
              data.team.map((team) => team.name)
            );
          }
          if (data.logoName) {
            data.fileUrl = data.logoName;
          }
          if (data.publish) {
            setPublishBtn(data.publish);
          }
          if (data.id) {
            setPublishId(data.id);
          }
          if (data.serviceId) {
            setValue("service", data.serviceName);
            setValue("serviceId", data.serviceId);
          }

          setFormData(data);
          reset(data);
        }
      })
      .catch((err) => {
        setPageLoading(false);
        console.log("Error during API call: ", err);
      });
  };

  const servicelist = () => {
    apiService(`home/services?serviceName=`, "", "get")
      .then((result) => {
        if (result && result.data) {
          setTabDetailsList(result.data);
          if (result.data.length > 0 && result.data[0].projects) {
            setTabDetails(result.data[0].name);
          }
        }
      })
      .catch((err) => {});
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
  // let logoselecetdFile = "";
  // const handleFileUpload = (event, filekey, fileName, fileUrl, format) => {
  //   if (event !== null) {
  //     if (event.target === undefined) {
  //       logoselecetdFile = event;
  //     } else {
  //       logoselecetdFile = event.target.files[0];
  //     }
  //     const maxFileSize = 5 * 1024 * 1024; // 5MB in bytes
  //     if (logoselecetdFile) {
  //       if (logoselecetdFile.size < maxFileSize) {
  //         var reader = new FileReader();
  //         var imagetype = logoselecetdFile.type;
  //         var imagedatatype = imagetype.split("/");
  //         var img_crt_type = imagedatatype[1];
  //         if (
  //           (format === "file" &&
  //             (img_crt_type === "jpeg" ||
  //               img_crt_type === "jpg" ||
  //               img_crt_type === "png" ||
  //               img_crt_type === "pdf")) ||
  //           (format === "image" &&
  //             (img_crt_type === "jpeg" ||
  //               img_crt_type === "jpg" ||
  //               img_crt_type === "png"))
  //         ) {
  //           var currentImageName = getValues(fileName);
  //           if (
  //             currentImageName &&
  //             currentImageName !== logoselecetdFile.name
  //           ) {
  //             notifyService(
  //               "success",
  //               "Image Updated",
  //               "The image has been successfully changed."
  //             );
  //           }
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
  //           `Maximum file size allowed is 5 MB`
  //         );
  //       }
  //     }
  //   }
  // };
  const handleClickOpen = (value, name) => {
    setViewImage(value);
    setViewImageName(name);
    setOpen(true);
  };

  // const handlePublish = (e) => {
  //   e.preventDefault();
  //   handleSubmit((data) => {
  //     debugger;
  //     onSubmit(data, true);
  //   }, onError)();
  // };

  const handlePublish = (e) => {
    e.preventDefault();
    const data = getValues();

    onSubmit(data, true);
  };

  const publishProject = () => {
    const req = { id: publishId, type: "project" };
    setPageLoading(true);
    apiService("publish", req, "post")
      .then((res) => {
        setPageLoading(false);
        if (res?.data?.id) {
          setPublishId(res.data.id);
        }
        if (res?.data?.responseStatus === "Success") {
          handleBlogModal();
          listApi();
          notifyService("success", `Successfully Saved and Published`);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const onSubmit = (data, isPublish = false) => {
    setPageLoading(true);
    delete data.fileUrl;
    data.publish = publishBtn;
    const payload = {
      ...data,
      serviceId: getValues("serviceId"),
    };
    apiService("project/save", payload, "post")
      .then((result) => {
        setPageLoading(false);
        debugger;
        console.log(isPublish);

        if (result && result.data && result.data.responseStatus === "Success") {
          handleBlogModal();
          if (values !== "get") {
            listApi();
          }
          debugger;
          if (result?.data?.id) {
            setPublishId(result.data.id);
          }
          if (isPublish === true) {
            publishProject();
          }
          debugger;
          if (values === "get") {
            getprojApi(projectId);
            backBtn();
            if (!isPublish) {
              notifyService("success", `Successfully Saved`);
            }
          } else {
            notifyService("success", `Successfully Saved`);
          }
          getApi(result.data.id);
        }
      })
      .catch((err) => {
        setPageLoading(false);
        console.log("Error during API call: ", err);
      });
  };

  // const onSubmit = (data,isPublish = false) => {
  //   setPageLoading(true);
  //   console.log(data);
  //   delete data.fileUrl;
  //   data.publish = publishBtn;

  //   const payload = {
  //     ...data,
  //     serviceId: getValues("serviceId"),
  //   };

  //   apiService("project/save", payload, "post")
  //     .then((result) => {
  //       setPageLoading(false);
  //       if (result?.data?.responseStatus === "Success") {
  //         if (values === "get") {
  //           getprojApi(projectId);
  //           backBtn();
  //           if (isPublish !== true) {
  //             notifyService("success", `Successfully Saved`);
  //           }
  //           if (isPublish === true) {
  //             publishProject();
  //             backBtn();
  //           }
  //         } else {
  //           listApi();
  //           getApi(result.data.id)
  //           notifyService("success", `Successfully Saved`);

  //         }
  //       }
  //     })
  //     .catch((err) => {
  //       setPageLoading(false);
  //       console.log("Error during API call: ", err);
  //     });
  // };
  const onError = (event) => {
    console.log("error Data:", event);
    notifyService(
      "danger",
      "Submit Failed",
      "Please check the mandatory fields"
    );
  };
  const backBtn = () => {
    reset();
    if (values === "get") {
      setOpenprojectmodal(false);
    } else {
      setOpenmodal(false);
    }
  };
  const handleservice = (value) => {
    const selectedService = tabDetailsList.find(
      (service) => service.name === value
    );
    if (selectedService) {
      setValue("service", selectedService.name);
      setValue("serviceId", selectedService.id); // Store the corresponding service ID
      clearErrors("service");
    }
  };

  const handleBlogModal = () => {
    reset();
    if (values === "get") {
      setOpenprojectmodal(false);
    } else {
      setOpenmodal(false);
    }
  };
  const handleClose = () => {
    setOpen(false);
  };
  const urlPattern =
    /^(https?:\/\/)?([\dA-Za-z.-]+)\.([A-Za-z.]{2,6})([\/\w.-]*)*\/?$/;

  const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
  const checkedIcon = <CheckBoxIcon fontSize="small" />;
  return (
    <div className="container" style={{ padding: "20px" }}>
      <p className="font-color-black text-center">
        {publishId !== 0 ? " Project Details" : "Project Details"}
      </p>

      <form className="signin-form" onSubmit={handleSubmit(onSubmit, onError)}>
        <Grid container spacing={2}>
          {/* Project Name */}
          <Grid item xs={12} md={6} lg={6} xl={6}>
            <div className="input_background">
              <Controller
                name="name"
                control={control}
                defaultValue=""
                rules={{
                  required: "Project name is required",
                  validate: {
                    noWhitespace: (value) =>
                      !isWhitespace(value) || "WhiteSpace not allowed",
                  },
                }}
                render={({ field }) => (
                  <TextField
                    variant="outlined"
                    label="Project Name*"
                    placeholder="Please Enter Project Name"
                    fullWidth
                    error={!!errors.name}
                    helperText={errors.name?.message}
                    {...field}
                  />
                )}
              />
            </div>
          </Grid>

          {/* Redirect Link */}
          <Grid item xs={12} md={6} lg={6} xl={6}>
            <div className="input_background">
              <Controller
                name="redirectPath"
                control={control}
                defaultValue=""
                rules={{
                  required: "Redirect URL is required",
                  validate: {
                    noWhitespace: (value) =>
                      !isWhitespace(value) || "WhiteSpace not allowed",
                  },
                  pattern: {
                    value: urlPattern,
                    message: "Invalid URL format",
                  },
                }}
                render={({ field }) => (
                  <TextField
                    variant="outlined"
                    label="Redirect Link*"
                    placeholder="Please Enter Redirect Link"
                    fullWidth
                    error={!!errors.redirectPath}
                    helperText={errors.redirectPath?.message}
                    {...field}
                  />
                )}
              />
            </div>
          </Grid>
          <Grid item sm={12} md={6} lg={6}>
            <div className="input_background">
              <Controller
                sx={{ width: "600" }}
                name="service"
                control={control}
                defaultValue=""
                rules={{ required: "Service is required" }}
                render={({ field }) => (
                  <Autocomplete
                    disableClearable
                    disablePortal
                    {...field}
                    options={
                      Array.isArray(tabDetailsList)
                        ? tabDetailsList.map((service) => service.name)
                        : []
                    }
                    onChange={(event, value) => {
                      if (value) {
                        handleservice(value);
                      }
                    }}
                    renderInput={(params) => (
                      <TextField {...params} label="Service* " />
                    )}
                  />
                )}
              />
              <FormHelperText className="text-danger">
                {errors.service && errors.service.message}
              </FormHelperText>
            </div>
          </Grid>

          <Grid item xs={12} md={6} lg={6} xl={6}>
            <div className="input_background">
              {getValues("logoName") ? (
                <>
                  <label>
                    Upload Project Document{" "}
                    <span className="text-danger">*</span>
                  </label>
                  <Grid container spacing={2} alignItems="center">
                    <Grid
                      item
                      xs={12}
                      md={6}
                      display="flex"
                      justifyContent="center"
                    >
                      <Controller
                        name="logo"
                        control={control}
                        defaultValue=""
                        rules={{ required: "Tender Document is required" }}
                        render={({ field }) => (
                          <Button
                            component="label"
                            variant="contained"
                            color="success"
                            {...field}
                            sx={{
                              width: "90%",
                              fontSize: "11px",
                              padding: "8px 0px",
                            }}
                            fullWidth
                            onChange={(e) =>
                              handleFileUpload(
                                e,
                                "logo",
                                "logoName",
                                "fileUrl",
                                "image"
                              )
                            }
                            // onChange={(e) =>
                            //   handleFileUpload(
                            //     e,
                            //     "logo",
                            //     "logoName",
                            //     "fileUrl",
                            //     "logo"
                            //   )
                            // }
                            startIcon={<CloudDoneIcon />}
                          >
                            Uploaded (Click to Change)
                            <VisuallyHiddenInput type="file" />
                          </Button>
                        )}
                      />
                    </Grid>
                    <Grid
                      item
                      xs={12}
                      md={6}
                      display="flex"
                      justifyContent="center"
                    >
                      <Button
                        sx={{ width: "90%" }}
                        variant="outlined"
                        onClick={() =>
                          handleClickOpen(
                            getValues("logo"),
                            getValues("fileUrl")
                          )
                        }
                      >
                        Preview
                      </Button>
                    </Grid>
                  </Grid>
                  <span className="font-sm d-flex mt-1">
                    Maximum 5 MB allowed (Accepted Format: jpeg, jpg, png)
                    <span className="text-danger">*</span>
                  </span>
                </>
              ) : (
                <div className="form-group mt-2">
                  <Controller
                    name="logo"
                    control={control}
                    defaultValue=""
                    rules={{ required: "Logo is required" }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Upload Logo *"
                        placeholder="Logo Document"
                        fullWidth
                        {...field}
                        disabled
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.logo?.message}
                  </FormHelperText>
                  <div className="d-flex align-items-center w-100 my-3">
                    <p className="font-sm">
                      Maximum 5 MB allowed (Accepted Format: jpeg, jpg, png)
                    </p>
                    <label
                      className="ml-auto lbl_btn1"
                      // onChange={(e) =>
                      //   handleFileUpload(
                      //     e,
                      //     "logo",
                      //     "logoName",
                      //     "fileUrl",
                      //     "logo"
                      //   )
                      // }
                      onChange={(e) =>
                        handleFileUpload(
                          e,
                          "logo",
                          "logoName",
                          "fileUrl",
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

          {/* Project Description */}
          <Grid item xs={12}>
            <div className="input_background">
              <Controller
                name="brief"
                control={control}
                defaultValue=""
                rules={{
                  required: "Description is required",
                  validate: {
                    noWhitespace: (value) =>
                      !isWhitespace(value) || "WhiteSpace not allowed",
                  },
                }}
                render={({ field }) => (
                  <TextField
                    variant="outlined"
                    label="Project Description*"
                    placeholder="Please Enter Project Description"
                    fullWidth
                    multiline
                    minRows={4} // Minimum height
                    maxRows={8} // Ma
                    error={!!errors.brief}
                    helperText={errors.brief?.message}
                    {...field}
                  />
                )}
              />
            </div>
          </Grid>
        </Grid>

        {/* Buttons */}
        <Grid
          container
          justifyContent="center"
          spacing={2}
          sx={{ marginTop: "20px" }}
        >
          <div className="text-center">
            <Button className="discard-btn" onClick={() => handleBlogModal()}>
              Discard
            </Button>
            <Button type="submit" className="publish-button">
              {publishBtn === false ? "Save as Draft" : "Save & Publish"}
            </Button>
            {publishBtn === false && publishId !== 0 && (
              <Button className="publish-button-draft" onClick={handlePublish}>
                Publish
              </Button>
            )}
          </div>
        </Grid>
      </form>
      <Viewimage
        viewImage={viewImage}
        viewImageName={viewImageName}
        open={open}
        handleClose={handleClose}
      />
    </div>
  );
};

export default ProjectAdd;

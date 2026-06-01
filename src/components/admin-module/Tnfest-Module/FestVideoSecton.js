import React, { useContext, useEffect, useState } from "react";
import { Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, FormHelperText, Grid, TextField } from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import notifyService from "../../../api/notifySerivce";
import DataContext from "../../../context/DataContext";
import ReactPlayer from "react-player";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css"; // Import the styles
import { getApiResponse, handleDataVersion } from "../../../utils/helper";
import apiService from "../../../api/apiService";
import { useNavigate } from "react-router-dom";
const FestVideoSecton = () => {
  const { setPageLoading, VisuallyHiddenInput, toolbarOptions } =
    useContext(DataContext);
  const [formData, setFormData] = useState({});
  const [openPublishModal, setOpenPublishModal] = useState(false);
  const navigator = useNavigate();
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
    setValue,
    getValues,
    clearErrors,
  } = useForm({
    values: formData,
  });
  useEffect(() => {
    getApi();
  }, []);
  const [overAllData, setOverAllData] = useState({});
  const [sectionData, setSectionData] = useState([]);
  const getApi = () => {
    setPageLoading(true);
    apiService("page/get", "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result.data) {
          const data = getApiResponse(result.data);
          setSectionData(data.sectionData);
          setFormData(data.videoData);
        }
        setOverAllData(result.data);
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
  const handlePublish = () => {
    let req = {
      live: true,
    };
    setPageLoading(true);
    apiService("page/publish", req, "put")
      .then((result) => {
        setPageLoading(false);
        if (result?.data?.responseStatus === "Success") {
          getApi();
        }
      })
      .catch((err) => {});
  };
  const handleOpenModal = () => {
    handlePublish();
    setOpenPublishModal(true);
  };
  const handleCloseModal = () => {
    setOpenPublishModal(false);
  };
  const handlePreview = () => {
    navigator("/admin/page/preview");
  };
  const onSubmit = (data) => {
    let response = data;
    response.images = [
      {
        id: 1,
        image: data.videoThumbnail,
        imageName: data.videoThumbnailImageName,
      },
    ];
    delete response.videoThumbnail;
    delete response.videoThumbnailUrl;
    delete response.videoThumbnailImageName;
    response.id = 3;
    let req;
    if (!overAllData.json) {
      req = {
        id: overAllData.id,
        pageName: overAllData.pageName,
        redirectionPath: overAllData.redirectionPath,
        json: {
          sections: [response],
        },
      };
    } else {
      req = { ...overAllData }; // Create a shallow copy of `overAllData`
      let val = handleDataVersion(sectionData, response);
      req.json = { ...req.json }; // Create a shallow copy of `req.json`
      req.json.sections = val; // Now you can safely modify `sections`
    }
    console.log(req);
    setPageLoading(true);
    apiService(`page/save`, req, "post")
      .then((result) => {
        setPageLoading(false);
        if (result.data.responseStatus === "Success") {
          getApi();
        }
      })
      .catch((err) => {});
  };

  const handleURLValue = (value) => {
    if (value) {
      const videoId = value.split("v=")[1];
      //   console.log(videoId);
      setValue(`videoSrc`, videoId);
      clearErrors(`videoSrc`);
    }
  };
  const handleContentChange = (value) => {
    if (value !== "<p><br></p>") {
      setValue("description", value);
      clearErrors("description");
    } else {
      setValue("description", "");
      setError("description", {
        message: "Description is required",
      });
    }
  };
  return (
    <Box>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid
          container
          direction="row"
          alignItems="flex-start"
          justifyContent="flex-start"
          spacing={2}
        >
          <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>
            <div className="input_background mb-3">
              <Controller
                name="heading"
                control={control}
                defaultValue=""
                rules={{ required: "Heading is Required" }}
                render={({ field }) => (
                  <TextField {...field} label="Heading" fullWidth />
                )}
              />
              <FormHelperText className="text-danger">
                {errors.heading && errors.heading.message}
              </FormHelperText>
            </div>
            <div className="input_background mb-3">
              <Grid
                container
                direction="row"
                alignItems="center"
                justifyContent="flex-start"
                spacing={2}
              >
                <Grid item xl={8} lg={8} md={8} sm={12} xs={12}>
                  <div>
                    <Controller
                      name="videoThumbnailImageName"
                      control={control}
                      defaultValue=""
                      rules={{ required: "Thumbnail is required" }}
                      render={({ field }) => (
                        <TextField
                          variant="outlined"
                          label="Upload Video Thumbnail *"
                          placeholder="Upload Video Thumbnail"
                          fullWidth
                          type="text"
                          {...field}
                          disabled
                          size="small"
                        />
                      )}
                    />
                    <FormHelperText className="text-danger">
                      {errors.videoThumbnailImageName &&
                        errors.videoThumbnailImageName.message}
                    </FormHelperText>
                    <div className="d-flex align-items-center w-100 my-3">
                      <p className="font-sm">
                        Recommended Image Size 314 X 157 (Px)
                        <br />
                        Max size upto 5mb <br />
                        Accepted Format: jpeg, jpg, png
                      </p>
                      <label
                        className="ml-auto lbl_btn"
                        onChange={(e) =>
                          handleFileUpload(
                            e,
                            "videoThumbnail",
                            "videoThumbnailImageName",
                            "videoThumbnailUrl",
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
                </Grid>
                <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                  <Grid className="text-center">
                    <img
                      src={
                        getValues(`videoThumbnailUrl`)
                          ? getValues(`videoThumbnailUrl`)
                          : "/images/product-image.png"
                      }
                      alt=""
                      className="banner-sml img-fluid"
                    />
                  </Grid>
                </Grid>
              </Grid>
            </div>
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>
            <div className="input_background  mb-3">
              <Controller
                name="videoSrc"
                control={control}
                defaultValue=""
                rules={{ required: "Video is Required" }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Video Source"
                    fullWidth
                    onInput={(e) => handleURLValue(e.target.value)}
                  />
                )}
              />
              <FormHelperText className="text-danger">
                {errors.videoSrc && errors.videoSrc.message}
              </FormHelperText>
            </div>
            <div className="input_background  mb-3">
              <ReactPlayer
                url={`https://www.youtube.com/watch?v=${getValues(`videoSrc`)}`}
                controls
                width="100%"
                height="160px"
              />
            </div>
          </Grid>
        </Grid>
        <Grid
          container
          direction="row"
          alignItems="flex-start"
          justifyContent="flex-start"
          spacing={2}
        >
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12}>
            <div className="input_background">
              <Controller
                name="description"
                control={control}
                defaultValue=""
                rules={{ required: "Description is Required" }}
                render={({ field }) => (
                  <ReactQuill
                    {...field}
                    theme="snow"
                    value={field.value}
                    modules={toolbarOptions}
                    onChange={(content, delta, source, editor) => {
                      handleContentChange(content);
                      field.onChange(content);
                    }}
                    placeholder="Enter your Description"
                    fullWidth
                    type="text"
                    multiline
                    // style={{ minHeight: '150px' }}
                  />
                )}
              />
              <FormHelperText className="text-danger">
                {errors.description && errors.description.message}
              </FormHelperText>
            </div>
          </Grid>
        </Grid>
        <Box sx={{ textAlign: "end" }}>
          <Button
            variant="contained"
            color="primary"
            type="submit"
          >
            Save
          </Button>
          <Button
            variant="contained"
            color="success"
            sx={{ ml: 2 }}
            onClick={() => handleOpenModal()}
          >
            Publish
          </Button>
        </Box>
      </form>
      <Dialog
        open={openPublishModal}
        maxWidth={"sm"}
        fullWidth
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          <center>
            <img
              src="/images/session_exp/successGIF.gif"
              alt=""
              className="alert-image"
            />
          </center>
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <h4 className="text-center p-2">
              Your Thiruvizha Site is Published Successfully
            </h4>
          </DialogContentText>
        </DialogContent>
        <DialogActions className="d-flex justify-content-center mt-2 mb-2">
          <Button className="discard-btn" onClick={() => handleCloseModal()}>
            Close
          </Button>
          <Button className="publish-button" onClick={() => handlePreview()}>
            Preview
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default FestVideoSecton;

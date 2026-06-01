import React, { useContext, useState } from "react";
import Viewimage from "../../../../api/Viewimage";
import notifyService from "../../../../api/notifySerivce";
import apiService from "../../../../api/apiService";
import cryptoJS from "../../../../hooks/cryptoJS";
import cryptodecryptJS from "../../../../hooks/cryptodecryptJS";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import { Controller, useForm } from "react-hook-form";
import DataContext from "../../../../context/DataContext";
import { Button, FormHelperText, Grid, TextField } from "@mui/material";
import { FaInfoCircle } from "react-icons/fa";
import CloudDoneIcon from "@mui/icons-material/CloudDone";

const AdminBlogAdd = ({ setOpenBlogModal, BlogId, listApi, actions }) => {
  const linkedInPattern =
    /^https?:\/\/(www\.)?linkedin\.com\/in\/[A-Za-z0-9-]+\/?$/;
  //   authorLinkedin
  const { validateEmail, setPageLoading, VisuallyHiddenInput, isWhitespace } =
    useContext(DataContext);
  const [formData, setFormData] = useState({});
  const {
    handleSubmit,
    control,
    setValue,
    reset,
    getValues,
    clearErrors,
    formState: { errors },
  } = useForm({ values: formData });
  const [publishBtn, setPublishBtn] = useState(false);
  useDidMountEffect(() => {
    if (actions === "update" && BlogId !== 0) {
      getApi(BlogId);
    }
  }, []);
  const [publishId, setPublishId] = useState(0);
  const getApi = (val) => {
    setPageLoading(true);
    apiService(`blog/get?id=${val}`, "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          var data = result.data;
          data.authorEmail = cryptodecryptJS(data.authorEmail);
          if (data.imageName) {
            data.imageUrl = data.imageName;
          }
          if (data.authorImageName) {
            data.authorImageUrl = data.authorImageName;
          }
          if (data.publish) {
            setPublishBtn(data.publish);
          }
          if (data.id) {
            setPublishId(data.id);
          }
          setFormData(data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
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

  const onSubmit = (data, isPublish = false) => {
    setPageLoading(true);
    console.log(data);
    data.authorEmail = cryptoJS(data.authorEmail);
    data.publish = publishBtn;
    apiService("blog/save", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data?.id) {
          setPublishId(result.data.id);
        }
        if (result?.data?.responseStatus === "Success") {
          handleBlogModal();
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
  const handlePublish = (e) => {
    e.preventDefault();
    const data = getValues();
    debugger;
    onSubmit(data, true);
  };
  const publishEvent = () => {
    const req = { id: publishId, type: "blog" };
    setPageLoading(true);
    apiService("publish", req, "post")
      .then((res) => {
        setPageLoading(false);
        if (res?.data?.responseStatus === "Success") {
          handleBlogModal();
          listApi();
          notifyService("success", `Successfully Saved and Published`);
        }
      })
      .catch((err) => {
        setPageLoading(false);
        console.error(err);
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
  const handleBlogModal = () => {
    reset();
    setOpenBlogModal(false);
  };
  return (
    <main className="event_add_section">
      <p className="font-color-black">Blog Details</p>
      <div className="">
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <div className="event_add_details_div mb-4">
            <Grid container spacing={3}>
              <Grid item lg={7} md={7} sm={12} xs={12}>
                <div className="input_background mb-4">
                  <Controller
                    name="title"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Blog Title is required",
                      validate: {
                        noWhitespace: (value) =>
                          !isWhitespace(value) ||
                          "Whitespace not allowed",
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Blog Title *"
                        placeholder="Please Enter Blog Title"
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
                <div className="input_background mb-4">
                  <Controller
                    name="readingTime"
                    control={control}
                    defaultValue=""
                    rules={{ required: false }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Reading Time"
                        placeholder="Please Enter Reading Time"
                        fullWidth
                        type="text"
                        {...field}
                        // onKeyDown={(e) => validateNumberonly(e)}
                      />
                    )}
                  />
                  <FormHelperText>
                    <FaInfoCircle style={{ color: "darkgray" }} /> Eg: 2 Hrs or
                    Mins
                  </FormHelperText>
                  <FormHelperText className="text-danger">
                    {errors.readingTime && errors.readingTime.message}
                  </FormHelperText>
                </div>
              </Grid>
              <Grid item lg={5} md={5} sm={12} xs={12}>
                {getValues("imageName") ? (
                  <>
                    <div className="input_background">
                      <p className="mb-3">
                        Uploaded Blog Banner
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
                            rules={{ required: "Blog Banner is required" }}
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
                          Recommended Image Size 1192 X 300 (Px)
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
                      rules={{ required: "Blog Banner is required" }}
                      render={({ field }) => (
                        <TextField
                          variant="outlined"
                          label="Upload Blog Banner *"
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
                        Recommended Image Size 1192 X 300 (Px)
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
              <Grid item lg={7} md={7} sm={12} xs={12}>
                <div className="input_background mb-4">
                  <Controller
                    name="author"
                    control={control}
                    defaultValue=""
                    rules={{ required: "Author Name is required" }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Author Name *"
                        placeholder="Please Enter Author Name"
                        fullWidth
                        type="text"
                        {...field}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.author && errors.author.message}
                  </FormHelperText>
                </div>
                <Grid container spacing={3}>
                  <Grid item lg={6} md={6} sm={12} xs={12}>
                    <div className="input_background mb-4">
                      <Controller
                        name="authorEmail"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: "Author Email is required",
                          validate: validateEmail,
                        }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="Author Email *"
                            placeholder="Please Enter Author Email"
                            fullWidth
                            type="text"
                            {...field}
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.authorEmail && errors.authorEmail.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={6} md={6} sm={12} xs={12}>
                    <div className="input_background mb-4">
                      <Controller
                        name="authorLinkedin"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: false,
                          pattern: {
                            value: linkedInPattern,
                            message: "Invalid linkedIn URL",
                          },
                        }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="Author linkedIn"
                            placeholder="Please Enter Author linkedIn"
                            fullWidth
                            type="text"
                            {...field}
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.authorLinkedin && errors.authorLinkedin.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item lg={5} md={5} sm={12} xs={12}>
                {getValues("authorImageName") ? (
                  <>
                    <div className="input_background">
                      <p className="mb-3">
                        Uploaded Author Image{" "}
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
                            name="authorImageName"
                            control={control}
                            defaultValue=""
                            rules={{ required: "Author Image is required" }}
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
                                    "authorImage",
                                    "authorImageName",
                                    "authorImageUrl",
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
                                getValues("authorImage"),
                                getValues("authorImageUrl")
                              )
                            }
                          >
                            Preview
                          </Button>
                        </Grid>
                      </div>
                      <div>
                        <span className="font-sm d-flex  mt-1 ">
                          Recommended aspect ratio 4:3 <br />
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
                      name="authorImageName"
                      control={control}
                      defaultValue=""
                      rules={{ required: "Author Image is required" }}
                      render={({ field }) => (
                        <TextField
                          variant="outlined"
                          label="Upload Author Image *"
                          placeholder="Upload Image"
                          fullWidth
                          type="text"
                          {...field}
                          disabled
                        />
                      )}
                    />
                    <FormHelperText className="text-danger">
                      {errors.authorImageName && errors.authorImageName.message}
                    </FormHelperText>
                    <div className="d-flex align-items-center w-100 my-3">
                      <p className="font-sm">
                        Recommended aspect ratio 4:3 <br />
                        Max size upto 5mb <br />
                        Accepted Format: jpeg, jpg, png
                      </p>
                      <label
                        className="ml-auto lbl_btn"
                        style={{ width: "150px" }}
                        onChange={(e) =>
                          handleFileUpload(
                            e,
                            "authorImage",
                            "authorImageName",
                            "authorImageUrl",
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
              <Grid item lg={12} md={12} sm={12} xs={12}>
                <div className="input_background mb-4">
                  <Controller
                    name="description"
                    control={control}
                    defaultValue=""
                    rules={{ required: "Blog Description is required" }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Blog Description *"
                        placeholder="Please Enter Blog Description"
                        fullWidth
                        type="text"
                        {...field}
                        multiline
                        rows={6}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.description && errors.description.message}
                  </FormHelperText>
                </div>
              </Grid>
            </Grid>
          </div>
          <div className="text-center">
            <Button className="discard-btn" onClick={() => handleBlogModal()}>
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

export default AdminBlogAdd;

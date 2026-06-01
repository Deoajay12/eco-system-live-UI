import React, { useContext, useState } from "react";
import Viewimage from "../../../../api/Viewimage";
import notifyService from "../../../../api/notifySerivce";
import apiService from "../../../../api/apiService";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import { Controller, useForm } from "react-hook-form";
import DataContext from "../../../../context/DataContext";
import { Button, FormHelperText, Grid, TextField } from "@mui/material";

const AdminGalleryAdd = ({
  setOpenGalleryModal,
  galleryId,
  listApi,
  actions,
}) => {
  const { setPageLoading, isWhitespace } = useContext(DataContext);
  const [formData, setFormData] = useState({});
  const [publishBtn, setPublishBtn] = useState(false);
  const {
    handleSubmit,
    control,
    reset,
    getValues,
    formState: { errors },
  } = useForm({ values: formData });
  useDidMountEffect(() => {
    if (actions === "update" && galleryId !== undefined) {
      getApi(galleryId);
    }
  }, []);
  const [publishId, setPublishId] = useState(0);
  const getApi = (val) => {
    setPageLoading(true);
    apiService(`gallery/video/get?id=${val}`, "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          var data = result.data;
          setFormData(data);
          if (data.publish) {
            setPublishBtn(data.publish);
          }
          if (data.id) {
            setPublishId(data.id);
          }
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
  const onSubmit = (data, isPublish = false) => {
    setPageLoading(true);
    console.log(data);
    data.publish = publishBtn;
    apiService("gallery/video/save", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data?.id) {
          setPublishId(result.data.id);
        }
        if (result?.data?.responseStatus === "Success") {
          handleCloseGallery();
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
  const handlePublish = (e) => {
    e.preventDefault();
    const data = getValues();
    debugger;
    onSubmit(data, true);
  };

  const publishEvent = () => {
    const req = { id: publishId, type: "galleryvideo" };
    setPageLoading(true);
    apiService("publish", req, "post")
      .then((res) => {
        setPageLoading(false);
        if (res?.data?.responseStatus === "Success") {
          handleCloseGallery();
          listApi();
          notifyService("success", `Successfully Saved and Published`);
        }
      })
      .catch((err) => {
        setPageLoading(false);
        console.error(err);
      });
  };
  const handleCloseGallery = () => {
    reset();
    setOpenGalleryModal(false);
  };
  return (
    <main className="event_add_section">
      <p className="font-color-black">Gallery Videos Details</p>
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
                      required: "Gallery Title is required",
                      validate: {
                        noWhitespace: (value) =>
                          !isWhitespace(value) ||
                          "Whitespace not allowed",
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Gallery Title *"
                        placeholder="Please Enter Gallery Title"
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
                  <Controller
                    name="redirectlink"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Gallery Video URL is required",
                      pattern: {
                        value:
                          /^(https?\:\/\/)?(www\.)?(youtube\.com\/(?:[^\/\n\s]+\/\S+\/|\S+\/videos?\/|\S+\/)?(?:v|e(?:mbed)?)?\/?([a-zA-Z0-9_-]{11})(\S+)?)|^(https?\:\/\/)?(www\.)?youtu\.be\/([a-zA-Z0-9_-]{11})(\S+)?$/,
                        message: "Invalid Gallery Video URL",
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Gallery Video URL *"
                        placeholder="Please Enter Gallery Video URL"
                        fullWidth
                        type="text"
                        {...field}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.redirectlink && errors.redirectlink.message}
                  </FormHelperText>
                </div>
              </Grid>
            </Grid>
          </div>
          <div className="text-center">
            <Button
              className="discard-btn"
              onClick={() => handleCloseGallery()}
            >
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

export default AdminGalleryAdd;

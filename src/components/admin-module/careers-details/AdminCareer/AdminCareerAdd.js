import React, { useContext, useState } from "react";
import apiService from "../../../../api/apiService";
import notifyService from "../../../../api/notifySerivce";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import { Controller, useForm } from "react-hook-form";
import DataContext from "../../../../context/DataContext";
import {
  Button,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Grid,
  Radio,
  RadioGroup,
  TextField,
} from "@mui/material";
import ReactQuill from "react-quill";
import { formats } from "../../event-details/EditorToolbar";

const AdminCareerAdd = ({ actions, careerId, setOpenCareerModal, listApi }) => {
  const { navigator, setPageLoading, toolbarOptions, isWhitespace } =
    useContext(DataContext);
  const [formData, setFormData] = useState({});
  const {
    handleSubmit,
    control,
    setValue,
    reset,
    getValues,
    watch,
    clearErrors,
    formState: { errors },
  } = useForm({ values: formData });
  useDidMountEffect(() => {
    if (actions === "update" && careerId !== 0) {
      getApi(careerId);
    }
  }, []);
  const [publishId, setPublishId] = useState(0);
  const getApi = (val) => {
    setPageLoading(true);
    apiService(`career/job/get?id=${val}`, "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          var data = result.data;
          // data.jobTime = data.jobTime === true ? "Full Time" : "Part Time";
          if (data.jobTime) {
            setValue("jobTime", data.jobTime);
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
  const onSubmit = (data) => {
    setPageLoading(true);
    console.log(data);
    apiService("career/job/save", data, "post")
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
    const req = { id: publishId, type: "newsletter" };
    setPageLoading(true);
    apiService("publish", req, "post")
      .then((res) => {
        setPageLoading(false);
        if (res?.data?.responseStatus === "Success") {
          // handlDiscard();
        }
      })
      .catch((err) => {
        setPageLoading(false);
        console.error(err);
      });
  };
  const handleFilter = (value) => {
    setValue("jobTime", value);
    clearErrors("jobTime");
  };
  const handleCloseCareer = () => {
    reset();
    setOpenCareerModal(false);
  };
  const backBtn = () => {
    reset();
    setOpenCareerModal(false);
  };
  const [content, setContent] = useState("");
  const handleContentChange = (value) => {
    setContent(value);
    setValue("description", value, { shouldValidate: true });
  };
  const urlPattern =
    /^(https?:\/\/)?(www\.)?([a-zA-Z0-9.-]+)\.[a-zA-Z]{2,6}(:[0-9]{1,5})?(\/.*)?$/;
  return (
    <main className="event_add_section">
      <p className="font-color-black">Job Details</p>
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
                      required: "Job title is required",
                      validate: {
                        noWhitespace: (value) =>
                          !isWhitespace(value) || "WhiteSpace not allowed",
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Job title *"
                        placeholder="Please Enter Job title"
                        fullWidth
                        type="text"
                        inputProps={{ maxLength: 75 }}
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
              <Grid item lg={6} md={6} sm={12} xs={12}>
                <div className="input_background mb-4">
                  <Controller
                    name="location"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Location is required",
                      validate: {
                        noWhitespace: (value) =>
                          !isWhitespace(value) || "Whitespace not allowed",
                        noSpecialChars: (value) =>
                          /^[a-zA-Z0-9 ]*$/.test(value) ||
                          "Special characters are not allowed",
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Location *"
                        placeholder="Enter Location Details"
                        fullWidth
                        type="text"
                        inputProps={{ maxLength: 75 }}
                        {...field}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.location && errors.location.message}
                  </FormHelperText>
                </div>
              </Grid>
              <Grid item lg={6} md={6} sm={12} xs={12}>
                <div className="input_background">
                  <p>
                    Job Type <span className="text-danger">*</span>
                  </p>
                  <Controller
                    name="jobTime"
                    control={control}
                    defaultValue=""
                    rules={{ required: "Job Type is required" }}
                    render={({ field }) => (
                      <FormControl>
                        <RadioGroup
                          row
                          {...field}
                          onChange={(e) => handleFilter(e.target.value)}
                        >
                          <FormControlLabel
                            value="Full Time"
                            control={<Radio />}
                            label="Full Time"
                          />
                          <FormControlLabel
                            value="Part Time"
                            control={<Radio />}
                            label="Part Time"
                          />
                        </RadioGroup>
                      </FormControl>
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.jobTime && errors.jobTime.message}
                  </FormHelperText>
                </div>
              </Grid>
              <Grid item lg={12} md={12} sm={12} xs={12}>
                <div className="input_background mb-4">
                  <FormLabel shrink="true" className="input_Lable">
                    Job Description <span className="text-danger">*</span>{" "}
                  </FormLabel>
                  <Controller
                    name="description"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Job Description is required",
                      validate: (value) => {
                        const strippedValue = value
                          .replace(/<[^>]*>/g, "")
                          .trim();
                        return (
                          strippedValue !== "" || "Job Description is required"
                        );
                      },
                    }}
                    render={({ field }) => (
                      <ReactQuill
                        theme="snow"
                        value={content}
                        modules={toolbarOptions}
                        formats={formats}
                        onChange={(content, delta, source, editor) => {
                          handleContentChange(content);
                          field.onChange(content);
                        }}
                        placeholder="Please Enter Job Description"
                        fullWidth
                        type="text"
                        {...field}
                        multiline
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
            <Button className="discard-btn" onClick={() => handleCloseCareer()}>
              Close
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
      <viewImage
        viewImage={viewImage}
        viewImageName={viewImageName}
        open={open}
        handleClose={handleClose}
      />
    </main>
  );
};

export default AdminCareerAdd;

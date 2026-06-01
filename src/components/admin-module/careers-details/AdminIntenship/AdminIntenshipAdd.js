import React, { useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import DataContext from "../../../../context/DataContext";
import { useState } from "react";
import apiService from "../../../../api/apiService";
import notifyService from "../../../../api/notifySerivce";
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

const AdminIntenshipAdd = ({
  listApi,
  setOpenIntenModal,
  intenshipId,
  actions,
}) => {
  const { setPageLoading, isWhitespace, toolbarOptions } =
    useContext(DataContext);
  const [formData, setFormData] = useState({});
  const {
    handleSubmit,
    control,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { errors },
  } = useForm({ values: formData });
  useDidMountEffect(() => {
    if (actions === "update" && intenshipId !== 0) {
      getApi(intenshipId);
    }
  }, []);
  const [publishId, setPublishId] = useState(0);
  const getApi = (val) => {
    setPageLoading(true);
    apiService(`career/internship/get?id=${val}`, "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          var data = result.data;
          data.paid = data.paid === true ? "true" : "false";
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
    debugger;
    setPageLoading(true);
    console.log(data);
    apiService("career/internship/save", data, "post")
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
    setValue("paid", value);
    clearErrors("paid");
  };
  const handleCloseInten = () => {
    reset();
    setOpenIntenModal(false);
  };
  const backBtn = () => {
    reset();
    setOpenIntenModal(false);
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
      <p className="font-color-black">Internship Details</p>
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
                      required: "Internship title is required",
                      validate: {
                        noWhitespace: (value) =>
                          !isWhitespace(value) || "WhiteSpace not allowed",
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Internship title *"
                        placeholder="Please Enter Internship title"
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
                <div className="input_background">
                  <p>
                    Paid Type <span className="text-danger">*</span>
                  </p>
                  <Controller
                    name="paid"
                    control={control}
                    defaultValue=""
                    rules={{ required: "Paid Type is required" }}
                    render={({ field }) => (
                      <FormControl>
                        <RadioGroup
                          row
                          {...field}
                          onChange={(e) => handleFilter(e.target.value)}
                        >
                          <FormControlLabel
                            value={"true"}
                            control={<Radio />}
                            label="Paid"
                          />
                          <FormControlLabel
                            value={"false"}
                            control={<Radio />}
                            label="Unpaid"
                          />
                        </RadioGroup>
                      </FormControl>
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.paid && errors.paid.message}
                  </FormHelperText>
                </div>
              </Grid>
              <Grid item lg={12} md={12} sm={12} xs={12}>
                <div className="input_background mb-4">
                  <FormLabel shrink="true" className="input_Lable">
                    Internship Description{" "}
                    <span className="text-danger">*</span>{" "}
                  </FormLabel>
                  <Controller
                    name="description"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Internship Description is required",
                      validate: (value) => {
                        const strippedValue = value
                          .replace(/<[^>]*>/g, "")
                          .trim();
                        return (
                          strippedValue !== "" ||
                          "Internship Description is required"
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
                        placeholder="Please Enter Internship Description"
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
            <Button className="discard-btn" onClick={() => handleCloseInten()}>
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

export default AdminIntenshipAdd;

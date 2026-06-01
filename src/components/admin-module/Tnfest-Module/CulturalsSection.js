import React, { useContext, useEffect, useState } from "react";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import {
  TextField,
  Button,
  Grid,
  Box,
  IconButton,
  FormHelperText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import { AddCircle } from "@mui/icons-material";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import notifyService from "../../../api/notifySerivce";
import DataContext from "../../../context/DataContext";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Viewimage from "../../../api/Viewimage";
import apiService from "../../../api/apiService";
import { getApiResponse, handleDataVersion } from "../../../utils/helper";
import { useNavigate } from "react-router-dom";

const CulturalsSection = () => {
  const { setPageLoading, VisuallyHiddenInput } = useContext(DataContext);
  const [openPublishModal, setOpenPublishModal] = useState(false);
   const navigator = useNavigate();
  const [formData, setFormData] = useState({
    culturals: [
      { id: 1, culturalImage: "", culturalImageName: "", culturalImageUrl: "" },
    ],
  });
  const {
    handleSubmit,
    control,
    getValues,
    setValue,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm({ values: formData });
  const {
    fields: culturalsFields,
    append: culturalsAppend,
    remove: culturalsRemove,
  } = useFieldArray({
    control,
    name: "culturals",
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
          setFormData(data.culturalData);
        }
        setOverAllData(result.data);
      })
      .catch((err) => {});
  };

  if (culturalsFields.length < 1) {
    culturalsAppend();
  }
  let logoselecetdFile = "";
  const handleFileUpload = (
    event,
    filekey,
    profileName,
    profileUrl,
    arrayName,
    index
  ) => {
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
            img_crt_type === "jpeg" ||
            img_crt_type === "jpg" ||
            img_crt_type === "png"
          ) {
            var fileValue = logoselecetdFile;
            reader.readAsDataURL(logoselecetdFile);
            reader.onload = () => {
              var logourl1 = reader.result;
              var spl = logourl1.split(",");
              var ImageValue = spl[1];
              var img_name = fileValue.name;
              if (arrayName !== "") {
                setValue(`${arrayName}.${index}.${filekey}`, ImageValue);
                setValue(`${arrayName}.${index}.${profileName}`, img_name);
                setValue(`${arrayName}.${index}.${profileUrl}`, logourl1);
              } else {
                setValue(filekey, ImageValue);
                setValue(profileName, img_name);
                setValue(profileUrl, logourl1);
              }
              clearErrors(filekey);
              clearErrors(profileName);
              clearErrors(profileUrl);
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
    handlePublish()
    setOpenPublishModal(true);
  };
  const handleCloseModal = () => {
    setOpenPublishModal(false);
  };
  const handlePreview = () => {
    navigator("/admin/page/preview");
  };
  const handleAddfield = (id) => {
    culturalsAppend({
      id: id + 1,
      culturalImage: "",
      culturalImageName: "",
      culturalImageUrl: "",
    });
  };
  const handleDelete = (index) => {
    culturalsRemove(index);
  };
  const onSubmit = (data) => {
    let response = data;
    let imgPush = [];
    response.culturals.forEach((cultural, index) => {
      if (cultural.culturalImageName) {
        imgPush.push({
          id: index + 1,
          image: cultural.culturalImage,
          imageName: cultural.culturalImageName,
        });
      }
      delete cultural.culturalImage;
      delete cultural.culturalImageName;
      delete cultural.culturalImageUrl;
    });
    response.images = imgPush;
    response.id = 5;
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
  return (
    <Box>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid
          container
          direction="row"
          alignItems="center"
          justifyContent="flex-start"
          spacing={2}
        >
          {culturalsFields.map((item, index) => (
            <Grid
              item
              xl={6}
              lg={6}
              md={6}
              sm={12}
              xs={12}
              className=" mb-3"
              key={item.id}
            >
              <Grid className="menuDiv">
                <Grid
                  container
                  direction="row"
                  alignItems="center"
                  justifyContent="flex-start"
                  spacing={2}
                >
                  <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                    <div className="form-group mt-2">
                      <Controller
                        name={`culturals.${index}.name`}
                        control={control}
                        defaultValue=""
                        rules={{ required: "Name is required" }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="Name *"
                            placeholder="Enter Name"
                            fullWidth
                            type="text"
                            {...field}
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.culturals?.[index]?.name &&
                          errors.culturals?.[index]?.name.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item xl={8} lg={8} md={8} sm={12} xs={12}>
                    <div className="form-group file-name mt-2 " key={index}>
                      <div className="form-group mt-2">
                        <Controller
                          name={`culturals.${index}.culturalImageName`}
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
                          {errors.culturals?.[index]?.culturalImageName &&
                            errors.culturals?.[index]?.culturalImageName
                              .message}
                        </FormHelperText>
                        <div className="d-flex align-items-center w-100 my-3">
                          <p className="font-sm">
                            Recommended aspect ratio 4:3 <br />
                            Max size upto 5mb <br />
                            Accepted Format: jpeg, jpg, png
                          </p>
                          <label
                            className="ml-auto lbl_btn"
                            onChange={(e) =>
                              handleFileUpload(
                                e,
                                "culturalImage",
                                "culturalImageName",
                                "culturalImageUrl",
                                "culturals",
                                index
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
                    </div>
                  </Grid>
                  <Grid item xl={4} lg={4} md={4} sm={12} xs={12}>
                    <Grid className="text-center">
                      <img
                        src={
                          getValues(`culturals.${index}.culturalImageUrl`)
                            ? getValues(`culturals.${index}.culturalImageUrl`)
                            : "/images/product-image.png"
                        }
                        alt=""
                        className="banner-sml img-fluid"
                      />
                    </Grid>
                  </Grid>
                </Grid>
                {culturalsFields.length > 1 && (
                  <Box
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                  >
                    <IconButton
                      color="secondary"
                      onClick={() => handleDelete(index)}
                    >
                      <DeleteForeverIcon
                        sx={{
                          fontSize: "16px",
                          cursor: "pointer",
                          // marginLeft: "5px",
                          color: "red",
                        }}
                      />
                    </IconButton>
                  </Box>
                )}
              </Grid>
            </Grid>
          ))}
        </Grid>
        <Box sx={{ textAlign: "end", marginTop: "20px" }}>
          <Button
            startIcon={<AddCircleIcon />}
            onClick={() => handleAddfield(culturalsFields.length)}
          >
            Add More
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ ml: 2 }}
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
         <h4 className="text-center p-2">Your Thiruvizha Site is Published Successfully</h4>
       </DialogContentText>
     </DialogContent>
     <DialogActions className="d-flex justify-content-center mt-2 mb-2">
       <Button
         className="discard-btn"
         onClick={() => handleCloseModal()}
       >
         Close
       </Button>
       <Button
         className="publish-button"
         onClick={() => handlePreview()}
       >
         Preview
       </Button>
     </DialogActions>
   </Dialog>
    </Box>
  );
};

export default CulturalsSection;

import React, { useContext, useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormHelperText,
  Grid,
  TextField,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import DataContext from "../../../context/DataContext";
import { getApiResponse, handleDataVersion } from "../../../utils/helper";
import apiService from "../../../api/apiService";
import notifyService from "../../../api/notifySerivce";
import { useNavigate } from "react-router-dom";

const AddressSection = () => {
  const { setPageLoading, VisuallyHiddenInput } = useContext(DataContext);
  const [formData, setFormData] = useState({});
  const [openPublishModal, setOpenPublishModal] = useState(false);
   const navigator = useNavigate();
  const {
    control,
    handleSubmit,
    getValues,
    setValue,
    clearErrors,
    formState: { errors },
    watch,
  } = useForm({ values: formData });
  const mapLink = watch("mapLink", "");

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
          setFormData(data.addressData);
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
    handlePublish()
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
        image: data.addressImage,
        imageName: data.addressImageName,
      },
    ];
    delete response.addressImage;
    delete response.addressImageUrl;
    delete response.addressImageName;
    response.id = 7;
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
  const [mapOpen, setMapOpen] = useState(false);
  const handleModalOpen = () => {
    setMapOpen(true);
  };
  const handleModalClose = () => {
    setMapOpen(false);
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
                name="title"
                control={control}
                defaultValue=""
                rules={{ required: "Title is required" }}
                render={({ field }) => (
                  <TextField
                    variant="outlined"
                    label="Title *"
                    placeholder="Enter Title"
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
            <div className="input_background mb-3">
              <Controller
                name="description"
                control={control}
                defaultValue=""
                rules={{ required: "Description is Required" }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Description *"
                    fullWidth
                    multiline
                    rows={4}
                  />
                )}
              />
              <FormHelperText className="text-danger">
                {errors.description && errors.description.message}
              </FormHelperText>
            </div>
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>
            <div className="input_background mb-3">
              <Controller
                name="venue"
                control={control}
                defaultValue=""
                rules={{ required: "Venue is required" }}
                render={({ field }) => (
                  <TextField
                    variant="outlined"
                    label="Venue *"
                    placeholder="Enter Venue Details"
                    fullWidth
                    type="text"
                    {...field}
                  />
                )}
              />
              <FormHelperText className="text-danger">
                {errors.venue && errors.venue.message}
              </FormHelperText>
            </div>
            <div className="input_background mb-3">
              <Controller
                name="address"
                control={control}
                defaultValue=""
                rules={{ required: "Address is required" }}
                render={({ field }) => (
                  <TextField
                    variant="outlined"
                    label="Address *"
                    placeholder="Please Enter Address"
                    fullWidth
                    type="text"
                    {...field}
                    multiline
                    rows={4}
                    error={Boolean(errors.address && errors.address)}
                  />
                )}
              />
              <FormHelperText className="text-danger">
                {errors.address && errors.address.message}
              </FormHelperText>
            </div>
          </Grid>
          <Grid item lg={6} md={6} sm={12} xs={12}>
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
                      name="addressImageName"
                      control={control}
                      defaultValue=""
                      rules={{ required: "Address Image is required" }}
                      render={({ field }) => (
                        <TextField
                          variant="outlined"
                          label="Upload Address Image *"
                          placeholder="Upload Address Image"
                          fullWidth
                          type="text"
                          {...field}
                          disabled
                          size="small"
                        />
                      )}
                    />
                    <FormHelperText className="text-danger">
                      {errors.addressImageName &&
                        errors.addressImageName.message}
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
                            "addressImage",
                            "addressImageName",
                            "addressImageUrl",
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
                        getValues(`addressImageUrl`)
                          ? getValues(`addressImageUrl`)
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
            <div className="input_background mb-3">
              <Controller
                name="mapLink"
                control={control}
                defaultValue=""
                rules={{ required: "Map Link is required" }}
                render={({ field }) => (
                  <TextField
                    variant="outlined"
                    label="Map Link *"
                    placeholder="Enter Map Destination link"
                    fullWidth
                    type="text"
                    {...field}
                  />
                )}
              />
              <FormHelperText
                onClick={() => handleModalOpen()}
                style={{
                  textDecoration: "underline",
                  color: "blue",
                  cursor: "pointer",
                }}
              >
                Click here to get a googlemap link
              </FormHelperText>
              <FormHelperText className="text-danger">
                {errors.mapLink && errors.mapLink.message}
              </FormHelperText>
            </div>
            <div className="input_background mb-3">
              {mapLink ? (
                <div
                  className="map"
                  dangerouslySetInnerHTML={{
                    __html: mapLink,
                  }}
                ></div>
              ) : (
                <div className="map">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=YOUR_DEFAULT_MAP"
                    width="400"
                    height="300"
                    style={{ border: 0 }}
                    allowfullscreen=""
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              )}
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
        fullWidth={true}
        maxWidth={"sm"}
        open={mapOpen}
        onClose={handleModalClose}
      >
        <DialogContent sx={{ padding: "30px 50px" }}>
          <div>
            <h4>Step to get a google map link</h4>
            <ul>
              <li className="mb-2">Open Google Map & Select your location.</li>
              <li className="mb-2">
                Click a share button & select 'Embed a map'.
              </li>
              <li>
                Click a 'COPY HTML' & Paste your Google Map Link to Maplink.
              </li>
            </ul>
            <div className="text-center">
              <span
                style={{ color: "#2260FF", cursor: "pointer" }}
                onClick={handleModalClose}
              >
                Back
              </span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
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

export default AddressSection;

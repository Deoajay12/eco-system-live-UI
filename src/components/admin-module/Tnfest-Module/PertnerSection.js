import React, { useCallback, useContext, useEffect, useState } from "react";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import {
  TextField,
  Button,
  Grid,
  Box,
  IconButton,
  FormHelperText,
  DialogTitle,
  Dialog,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { useDropzone } from "react-dropzone";
import apiService from "../../../api/apiService";
import { getApiResponse, handleDataVersion } from "../../../utils/helper";
import DataContext from "../../../context/DataContext";
import { useNavigate } from "react-router-dom";

const ImageDropzone = ({ onDrop, error }) => {
  const { getRootProps, getInputProps } = useDropzone({
    accept: "image/*",
    multiple: true,
    onDrop,
  });

  return (
    <div>
      <div
        {...getRootProps({
          className: "dropzone",
        })}
      >
        <input {...getInputProps()} />
        <p>Drag & drop images here, or click to select *</p>
      </div>

      {error && (
        <FormHelperText className="text-danger">{error.message}</FormHelperText>
      )}
    </div>
  );
};

const PartnerSection = () => {
  const { setPageLoading } = useContext(DataContext);
  const [formData, setFormData] = useState({
    partners: [{ name: "", images: [] }],
  });
  const {
    handleSubmit,
    control,
    setValue,
    clearErrors,
    watch,
    formState: { errors },
  } = useForm({ values: formData });

  const {
    fields: partnersFields,
    append: partnersAppend,
    remove: partnersRemove,
  } = useFieldArray({
    control,
    name: "partners",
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
          setFormData(data.partnersData);
          console.log(data.partnersData);
        }
        setOverAllData(result.data);
      })
      .catch((err) => {});
  };
  const watchPartners = watch("partners");

  const handleDrop = useCallback(
    (acceptedFiles, partnerIndex) => {
      const newImages = [];

      acceptedFiles.forEach((file) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
          const logourl1 = reader.result;
          const spl = logourl1.split(",");
          const ImageValue = spl[1]; // Extracting Base64 data
          const img_name = file.name;

          const newImage = {
            image: ImageValue,
            imageName: img_name,
            imageUrl: URL.createObjectURL(file), // Blob URL for preview
            // imageBase64: ImageValue, // Base64 image data
          };

          // Ensure state updates after FileReader loads
          setValue(`partners.${partnerIndex}.images`, [
            ...watchPartners[partnerIndex].images,
            newImage,
          ]);
          clearErrors(`partners.${partnerIndex}.images`);
        };
      });
    },
    [watchPartners, setValue]
  );

  const removeImage = (partnerIndex, imageIndex) => {
    setValue(
      `partners.${partnerIndex}.images`,
      watchPartners[partnerIndex].images.filter((_, i) => i !== imageIndex)
    );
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
  const [openPublishModal, setOpenPublishModal] = useState(false);
   const navigator = useNavigate();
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
    let imgPush = [];
    response.partners.forEach((partner, mainIndex) => {
      if (partner.images.length > 0) {
        partner.images.forEach((list, index) => {
          if (list.imageName) {
            imgPush.push({
              id: index + 1,
              image: list.image,
              imageName: list.imageName,
              imageType: mainIndex + 1,
            });
          }
        });
        delete partner.images;
      }
    });
    response.images = imgPush;
    response.id = 9;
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
        <Grid container spacing={2}>
          {partnersFields.map((partner, index) => (
            <Grid item xl={6} lg={6} md={6} sm={12} xs={12} key={partner.id}>
              <Grid className="menuDiv">
                <div className="form-group mt-2">
                  <Controller
                    name={`partners.${index}.name`}
                    control={control}
                    rules={{ required: "Name is required" }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Partner Name *"
                        fullWidth
                        {...field}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.partners?.[index]?.name?.message}
                  </FormHelperText>
                </div>

                <Grid>
                  <Controller
                    name={`partners.${index}.images`}
                    control={control}
                    rules={{
                      validate: (images) =>
                        images.length > 0 ? true : "Image is required",
                    }}
                    render={({ field }) => (
                      <ImageDropzone
                        onDrop={(files) => handleDrop(files, index)}
                        error={errors.partners?.[index]?.images}
                      />
                    )}
                  />
                </Grid>
                <Grid className="my-3">
                  <Grid container spacing={2}>
                    {watchPartners[index]?.images?.map((img, imgIndex) => (
                      <Grid
                        item
                        key={imgIndex}
                        xl={4}
                        lg={6}
                        md={4}
                        sm={6}
                        xs={6}
                      >
                        <Grid className="pertnerimgdiv">
                          <img
                            src={img.imageUrl}
                            alt={img.imageName}
                            className="banner-sml img-fluid"
                          />
                          <Grid className="hover_delete_div">
                            <IconButton
                              size="small"
                              className="hover_delete_btn"
                              // sx={{
                              //   background: "rgba(255, 255, 255, 0.7)",
                              // }}
                              onClick={() => removeImage(index, imgIndex)}
                            >
                              <DeleteForeverIcon color="error" />
                            </IconButton>
                          </Grid>
                        </Grid>
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
                {partnersFields.length > 1 && (
                  <Grid className="text-center">
                    <IconButton
                      color="secondary"
                      onClick={() => partnersRemove(index)}
                    >
                      <DeleteForeverIcon color="error" />
                    </IconButton>
                  </Grid>
                )}
              </Grid>
            </Grid>
          ))}
        </Grid>
        <Box sx={{ textAlign: "end", mt: 2 }}>
          <Button
            startIcon={<AddCircleIcon />}
            onClick={() => partnersAppend({ name: "", images: [] })}
          >
            Add Partner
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

export default PartnerSection;

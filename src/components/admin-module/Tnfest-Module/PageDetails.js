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
  Typography,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import DataContext from "../../../context/DataContext";
import "react-quill/dist/quill.snow.css"; // Import the styles
import { getApiResponse, handleDataVersion } from "../../../utils/helper";
import apiService from "../../../api/apiService";
import { useNavigate } from "react-router-dom";

const PageDetails = () => {
  const { setPageLoading, VisuallyHiddenInput } = useContext(DataContext);
  const [formData, setFormData] = useState({});
   const [openPublishModal, setOpenPublishModal] = useState(false);
   const navigator = useNavigate();
  const {
    control,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm({
    values: formData,
  });
  useEffect(() => {
    getApi();
  }, []);
  // const [overAllData, setOverAllData] = useState({});
  // const [sectionData, setSectionData] = useState([]);
  const getApi = () => {
    setPageLoading(true);
    apiService("page/get", "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result.data) {
          // const data = getApiResponse(result.data);
          // setSectionData(data.sectionData);
          setFormData(result.data);
        }
        // setOverAllData(result.data);
      })
      .catch((err) => {});
  };

  const onSubmit = (data) => {
    // let response = data;
    // console.log(response);
    setPageLoading(true);
    apiService(`page/save`, data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data?.responseStatus === "Success") {
          getApi();
        }
      })
      .catch((err) => {});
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
  return (
    <>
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
                name="pageName"
                control={control}
                defaultValue=""
                rules={{ required: "Page Name is Required" }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Page Name"
                    fullWidth
                    placeholder="Enter Page Name"
                  />
                )}
              />
              <FormHelperText className="text-danger">
                {errors.pageName && errors.pageName.message}
              </FormHelperText>
            </div>
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>
            <div className="input_background mb-3">
              <Controller
                name="redirectionPath"
                control={control}
                defaultValue=""
                rules={{ required: "Redirect Name is Required" }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Redirect Name"
                    placeholder="Enter Redirect Name"
                    fullWidth
                  />
                )}
              />
              <FormHelperText className="text-danger">
                {errors.redirectionPath && errors.redirectionPath.message}
              </FormHelperText>
            </div>
          </Grid>
        </Grid>
        <Box sx={{ textAlign: "end" }}>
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
    </Box>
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
   </>
  );
};

export default PageDetails;

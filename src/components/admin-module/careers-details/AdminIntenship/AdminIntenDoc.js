import {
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
import React, { useContext, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import apiService from "../../../../api/apiService";
import DataContext from "../../../../context/DataContext";
import notifyService from "../../../../api/notifySerivce";

const AdminIntenDoc = ({ setOpenIntenDocModal, link, listApi }) => {
  const { navigator, setPageLoading } = useContext(DataContext);
  const [formData, setFormData] = useState({});
  const [openDialog, setOpenDialog] = useState(false);
  const {
    handleSubmit,
    control,
    reset,
    getValues,
    formState: { errors },
  } = useForm({ values: formData });
  const onSubmit = (data) => {
    handleOpenDialog();
  };
  const save = () => {
    var redirectLink = getValues("redirectLink");
    const req = { redirectLink, type: "Internship" };
    debugger;
    setPageLoading(true);
    apiService("internship/url/save", req, "post")
      .then((res) => {
        setPageLoading(false);
        if (res?.data?.responseStatus === "Success") {
          backBtn();
          handleCloseDialog();
          listApi();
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
  const handleCloseInten = () => {
    reset();
    setOpenIntenDocModal(false);
  };
  const backBtn = () => {
    reset();
    setOpenIntenDocModal(false);
  };
  const handleOpenDialog = () => {
    setOpenDialog(true);
  };
  const handleCloseDialog = () => {
    setOpenDialog(false);
  };
  const urlPattern =
    /^(https?:\/\/)?(www\.)?([a-zA-Z0-9.-]+)\.[a-zA-Z]{2,6}(:[0-9]{1,5})?(\/.*)?$/;
  return (
    <main className="event_add_section">
      <p className="font-color-black">Google Form Link URL</p>
      <div className="">
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <div className="event_add_details_div mb-4">
            <Grid container spacing={2}>
              <Grid item lg={12} md={12} sm={12} xs={12}>
                <div className="input_background">
                  <Controller
                    name="redirectLink"
                    control={control}
                    defaultValue={link}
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
            </Grid>
          </div>
          <div className="text-center">
            <Button className="discard-btn" onClick={() => handleCloseInten()}>
              Close
            </Button>
            <Button type="submit" className="publish-button">
              Save
            </Button>
          </div>
          <Dialog
            open={openDialog}
            onClose={handleCloseDialog}
            maxWidth={"sm"}
            fullWidth
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogTitle id="alert-dialog-title">
              <center>
                <img
                  src="/images/session_exp/tick2.gif"
                  alt=""
                  className="success-image"
                />
              </center>
            </DialogTitle>
            <DialogContent>
              <DialogContentText id="alert-dialog-description">
                <h4 className="text-center p-3">Are you sure ?</h4>
              </DialogContentText>
            </DialogContent>
            <DialogActions className="d-flex justify-content-center mb-2">
              <Button
                className="remove-api-modal-cancel"
                onClick={handleCloseDialog}
              >
                Cancel
              </Button>
              <Button
                className="remove-api-modal-confirm"
                onClick={() => save()}
              >
                Update
              </Button>
            </DialogActions>
          </Dialog>
        </form>
      </div>
    </main>
  );
};

export default AdminIntenDoc;

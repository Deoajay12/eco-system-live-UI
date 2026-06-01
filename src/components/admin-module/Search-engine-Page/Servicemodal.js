import { Autocomplete, Button, Checkbox, Grid, TextField } from "@mui/material";
import React, { useContext, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import notifyService from "../../../api/notifySerivce";
import apiService from "../../../api/apiService";
import DataContext from "../../../context/DataContext";
const Servicemodal = ({
  setOpenServiceModal,
  ServicelistApi,
  listData,
  setListData,
  servicelistData,
  setServiceListData,
  exploreDetailssId,
  exploreId,
}) => {
  const { setPageLoading, isWhitespace } = useContext(DataContext);

  const backBtn = () => {
    reset();
    setOpenServiceModal(false);
  };
  const onSubmit = (data) => {
    debugger;
    console.log(data);
    const payload = {
      ...data,
      // exploreDetailsId: exploreDetailssId,
    };
    setPageLoading(true);
    apiService("search/engine/service/save", payload, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data?.responseStatus === "Success") {
          notifyService("success", `Successfully Saved`);
          backBtn();
          ServicelistApi();
        }
      })
      .catch((err) => {
        setPageLoading(false);
        console.log("Error during API call: ", err);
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
  const {
    handleSubmit,
    control,
    setValue,
    getValues,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm();

  const handleMilestoneModal = () => {
    reset();
    setOpenServiceModal(false);
  };
  return (
    <Grid>
      <Grid>
        <div className="container" style={{ padding: "20px" }}>
          <p className="font-color-black text-center">Add Looking For</p>
          <form
            className="signin-form"
            onSubmit={handleSubmit(onSubmit, onError)}
          >
            <Grid item xs={12} sm={12} lg={12} md={12}>
              <div className="input_background">
                <Grid>
                  <Controller
                    name="serviceName"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Looking For Field is required",
                      validate: {
                        noWhitespace: (value) =>
                          !isWhitespace(value) || "WhiteSpace not allowed",
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Enter Looking For *"
                        placeholder="Please Enter Looking For"
                        fullWidth
                        type="text"
                        error={!!errors.serviceName}
                        helperText={errors.serviceName?.message}
                        {...field}
                        inputProps={{ maxLength: 60 }}
                      />
                    )}
                  />
                </Grid>
              </div>
            </Grid>
            <Grid
              container
              justifyContent="center"
              spacing={2}
              sx={{ marginTop: "20px" }}
            >
              <div className="text-center">
                <Button
                  className="discard-btn"
                  onClick={() => handleMilestoneModal()}
                >
                  Discard
                </Button>
                <Button type="submit" className="publish-button">
                  Save
                </Button>
              </div>
            </Grid>
          </form>
        </div>
      </Grid>
    </Grid>
  );
};
export default Servicemodal;

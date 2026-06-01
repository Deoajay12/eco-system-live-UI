import { Autocomplete, Button, Checkbox, Grid, TextField } from "@mui/material";
import React, { useContext, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import notifyService from "../../../api/notifySerivce";
import apiService from "../../../api/apiService";
import DataContext from "../../../context/DataContext";
const Whoiammodel = ({ setOpenModal, listApi1 }) => {
  const { setPageLoading, isWhitespace } = useContext(DataContext);

  const backBtn = () => {
    reset();
    setOpenModal(false);
  };
  const onSubmit = (data) => {
    debugger;
    setPageLoading(true);
    console.log(data);

    const payload = {
      ...data,
    };

    console.log("Payload being sent: ", payload);

    apiService("search/engine/persona/save", payload, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data?.responseStatus === "Success") {
          notifyService("success", `Successfully Saved`);
          backBtn();
          listApi1();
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
    setOpenModal(false);
  };
  return (
    <Grid>
      <Grid>
        <div className="container" style={{ padding: "20px" }}>
          <p className="font-color-black text-center">Add Who I Am</p>
          <form
            className="signin-form"
            onSubmit={handleSubmit(onSubmit, onError)}
          >
            <Grid item xs={12} sm={12} lg={12} md={12}>
              <div className="input_background">
                <Grid>
                  <Controller
                    name="persona"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "I am Field is required",
                      validate: {
                        noWhitespace: (value) =>
                          !isWhitespace(value) || "WhiteSpace not allowed",
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label=" Enter Who I Am *"
                        placeholder="Please Enter Who I Am"
                        fullWidth
                        type="text"
                        inputProps={{ maxLength: 60 }}
                        error={!!errors.persona}
                        helperText={errors.persona?.message}
                        {...field}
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
export default Whoiammodel;

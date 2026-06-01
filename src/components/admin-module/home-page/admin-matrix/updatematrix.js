import React, { useContext, useState } from "react";
import { Button, FormHelperText, Grid, TextField } from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import DataContext from "../../../../context/DataContext";
import notifyService from "../../../../api/notifySerivce";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import apiService from "../../../../api/apiService";

const Updatematrix = () => {
  const [dashboardData, setDashboardData] = useState({});
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({ values: dashboardData });
  const { validateNumberonly, setPageLoading } = useContext(DataContext);
  useDidMountEffect(() => {
    dashboardApi();
  }, []);

  const dashboardApi = () => {
    apiService("home/matrix", "", "unauthget")
      .then((result) => {
        if (
          result &&
          result.data &&
          result.data.response.responseStatus === "Success"
        ) {
          setDashboardData(result.data);
        }
      })
      .catch((err) => {});
  };
  const onSubmit = (data) => {
    setPageLoading(true);
    apiService("home/matrix/save", data, "post").then((res) => {
      setPageLoading(false);
      if (res && res.data && res.data.responseStatus === "Success") {
        notifyService("success", "Success", "");
      }
    });
  };
  const onError = (event) => {
    console.log(event);
    notifyService(
      "danger",
      "Submit Failed",
      "Please check the mandatory fields"
    );
  };
  const handleChange = (e, onChange) => {
    let value = e.target.value.replace(/^0+/, ""); // Remove leading zeros
    if (value === "") value = "0"; // If empty, default to "0"
    if (value.length <= 8) {
      onChange(value); // Update form state
    }
  };
  
  return (
    <div>
      {/* <div className="sec-clrk border rounded bg-white  p-3">
        <div>
          <h5 className="fw-bold mt-2" style={{ color: "#0061D4" }}>
            Update Matrix
          </h5>
        </div>
      </div> */}
      <form onSubmit={handleSubmit(onSubmit, onError)}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12} md={6} lg={6}>
            <div className="input_background">
              <Controller
                name="recognisedStartups"
                control={control}
                defaultValue=""
                rules={{
                  required: "Recognised Startups is required",
                  maxLength: {
                    value: 8,
                    message: "Maximum 8 characters allowed",
                  },
                }}
                render={({ field: { onChange, value, ...rest } }) => (
                  <TextField
                    variant="outlined"
                    label="Recognised Startups"
                    placeholder="Please Enter Recognised Startups"
                    fullWidth
                    type="text"
                    {...rest}
                    value={value} // Ensure controlled value
                    inputProps={{ maxLength: 8 }}
                    onKeyDown={(e) => validateNumberonly(e)}
                    onChange={(e) => {
                      let val = e.target.value.replace(/^0+/, ""); // Remove leading zeros
                      if (val === "") val = "0"; // If empty after removing zeros, set to "0"
                      onChange(val); // Update form state
                    }}
                  />
                )}
              />

              <FormHelperText className="text-danger">
                {errors.recognisedStartups && errors.recognisedStartups.message}
              </FormHelperText>
            </div>
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={6}>
            <div className="input_background">
              <Controller
                name="incubationCentres"
                control={control}
                defaultValue=""
                rules={{
                  required: "Incubation Centers is required",
                  maxLength: {
                    value: 8,
                    message: "Maximum 8 characters allowed",
                  },
                }}
                render={({ field }) => (
                  <TextField
                    variant="outlined"
                    label="Incubation Centers"
                    placeholder="Please Enter Incubation Centers"
                    fullWidth
                    type="text"
                    {...field}
                    inputProps={{ maxLength: 8 }}
                    onKeyDown={(e) => validateNumberonly(e)}
                    onChange={(e) => handleChange(e, field.onChange)}
                  />
                )}
              />
              <FormHelperText className="text-danger">
                {errors.incubationCentres && errors.incubationCentres.message}
              </FormHelperText>
            </div>
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={6}>
            <div className="input_background">
              <Controller
                name="portfolioStartups"
                control={control}
                defaultValue=""
                rules={{
                  required: "Portfolio Startups is required",
                  maxLength: {
                    value: 8,
                    message: "Maximum 8 characters allowed",
                  },
                }}
                render={({ field }) => (
                  <TextField
                    variant="outlined"
                    label="Portfolio Startups"
                    placeholder="Please Enter Portfolio Startups"
                    fullWidth
                    type="text"
                    {...field}
                    inputProps={{ maxLength: 8 }}
                    onKeyDown={(e) => validateNumberonly(e)}
                    onChange={(e) => handleChange(e, field.onChange)}
                  />
                )}
              />
              <FormHelperText className="text-danger">
                {errors.portfolioStartups && errors.portfolioStartups.message}
              </FormHelperText>
            </div>
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={6}>
            <div className="input_background">
              <Controller
                name="sectors"
                control={control}
                defaultValue=""
                rules={{
                  required: "Sectors is required",
                  maxLength: {
                    value: 8,
                    message: "Maximum 8 characters allowed",
                  },
                }}
                render={({ field }) => (
                  <TextField
                    variant="outlined"
                    label="Sectors"
                    placeholder="Please Enter Sectors"
                    fullWidth
                    type="text"
                    {...field}
                    inputProps={{ maxLength: 8 }}
                    onKeyDown={(e) => validateNumberonly(e)}
                    onChange={(e) => handleChange(e, field.onChange)}
                  />
                )}
              />
              <FormHelperText className="text-danger">
                {errors.sectors && errors.sectors.message}
              </FormHelperText>
            </div>
          </Grid>
        </Grid>
        <Grid
          container
          justifyContent="center"
          spacing={2}
          sx={{ marginTop: "20px" }}
        >
          <div className="text-center">
            <Button type="submit" className="publish-button">
              update
            </Button>
          </div>
        </Grid>
      </form>
    </div>
  );
};
export default Updatematrix;

import {
  Autocomplete,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputAdornment,
  Radio,
  RadioGroup,
  TextField,
} from "@mui/material";
import React, { useContext, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import DataContext from "../../../../context/DataContext";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import apiService from "../../../../api/apiService";

const Moreinfocoreteam = () => {
  const {
    navigator,
    validateEmail,
    validateNumberonly,
    setPageLoading,
    handleNextClick,
  } = useContext(DataContext);
  const [formData, setFormData] = useState({});
  const {
    handleSubmit,
    control,
    setValue,
    watch,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({ values: formData });
  var id = localStorage.getItem("id");
  useDidMountEffect(() => {
    handleNextClick(75);

    if (id !== null) {
      getApi();
    }

    dropdownApi();
  }, []);
  const [startupStages, setStartupStages] = useState([]);
  const dropdownApi = () => {
    apiService(`admin/dropdownvalues/get?key=${"stages"}`, "", "unauthget")
      .then((result) => {
        if (result) {
          if (result.data) {
            if (result.data.dropDownValues) {
              var dropDown = result.data.dropDownValues;
              setStartupStages(dropDown.values);
            }
          }
        }
      })
      .catch((err) => {});
  };
  const getApi = () => {
    var id = localStorage.getItem("id");
    apiService(`coreteamregn/get?id=${id}`, "", "get")
      .then((result) => {
        if (result && result.data) {
          var data = result.data;
          setFormData(data);
        }
      })
      .catch((err) => {});
  };
  const onSubmit = (data) => {
    console.log("Form Data:", data);
    apiService("coreteamregn/save", data, "post")
      .then((result) => {
        if (result.data.responseStatus === "Success") {
          // navigator('/coreteam/founder')
          console.log("sucess");
        }
      })
      .catch((err) => {});
    // navigator('/coreteam/documents')
  };
  const onError = (event) => {
    console.log("error Data:", event);
  };
  const NatureofEntity = ["test1", "test2"];
  const roleval = localStorage.getItem("role");
  return (
    <div>
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <div className="signup-data_div">
            <div className="forms-title d-flex">
              <p>
                Organization Info {`>`}{" "}
                <span className="path_sapn">More Info</span>
              </p>
              <p className="ml-auto">
                <span className="count_num">5</span>/5
              </p>
            </div>
            <div className="signup_box_div mt-4">
              <form onSubmit={handleSubmit(onSubmit, onError)}>
                <Grid container spacing={1}>
                  <Grid item lg={12} md={12} sm={12} xs={12} className="mb-3">
                    <div>
                      <div className="my-3">
                        <Controller
                          name="about"
                          control={control}
                          defaultValue=""
                          rules={{ required: "About is required" }}
                          render={({ field }) => (
                            <TextField
                              id="outlined-multiline-static"
                              label="Brief About *"
                              fullWidth
                              multiline
                              {...field}
                              rows={4}
                              defaultValue=""
                              error={Boolean(errors.briefAbout && errors.briefAbout)}
                            />
                          )}
                        />
                        <FormHelperText className="text-danger">
                          {errors.briefAbout && errors.briefAbout.message}
                        </FormHelperText>
                      </div>
                    </div>
                  </Grid>
                  <Grid
                    item
                    lg={12}
                    md={12}
                    sm={12}
                    xs={12}
                    className="text-center"
                  >
                    <button className="next-btn" type="submit">
                      Next
                    </button>
                  </Grid>
                </Grid>
              </form>
            </div>
          </div>
        </Grid>
      </Grid>
    </div>
  );
};

export default Moreinfocoreteam;

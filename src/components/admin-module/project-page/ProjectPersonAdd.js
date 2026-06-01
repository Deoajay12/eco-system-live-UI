import { Autocomplete, Button, Checkbox, FormHelperText, Grid, TextField } from "@mui/material";
import React, { useContext, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import notifyService from "../../../api/notifySerivce";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import apiService from "../../../api/apiService";
import DataContext from "../../../context/DataContext";
import { useParams } from "react-router-dom";
import cryptoJS from "../../../hooks/cryptoJS";
const ProjectPersonAdd = ({
  setOpenpersonModal,
  projectId,
  projectmilData,
  formData,
  getApi,
}) => {
  debugger
  const [form12Data, setForm12Data] = useState([]);
  const { setPageLoading } = useContext(DataContext);
  const { id } = useParams();
  let projId;
  if (id !== undefined) {
    projId = atob(id);
  }

  useDidMountEffect(() => {
    if (projId !== undefined) {
      valuesgetApi(projId);
    }
  }, []);
  const valuesgetApi = (val) => {
    apiService(`team/coreteam/list?projectId=${val}`, "", "get")
      .then((result) => {
        if (result && result.data.coreTeams) {
          setForm12Data(result.data.coreTeams);
        }
      })
      .catch((err) => { });
  };
  const handleteam = (value) => {
    const selectedname = form12Data.find(
      (coreTeams) => coreTeams.name === value
    );
    if (selectedname) {
      setValue("team", selectedname.name);
      setValue("id", selectedname.id);
      clearErrors("team");
    }
  };
  const backBtn = () => {
    reset();
    setOpenpersonModal(false);
  };
  // const onSubmit = (data) => {
  //   setPageLoading(true);
  //   console.log(data);
  //   delete data.fileUrl;
  //   let teamIds = [];
  //   let emails = [];
  //   if (Array.isArray(data.team)) {
  //     teamIds = form12Data
  //       .filter((team) => data.team.includes(team.name))
  //       .map((team) => team.id);
  //   }
  //   if (Array.isArray(data.team)) {
  //     emails = form12Data
  //       .filter((team) => data.team.includes(team.name))
  //       .map((team) => team.email);
  //   }
  //   if (formData === "Open Innovation Platform") {
  //     var encry = cryptoJS("OIN")
  //   }
  //   const payload = {
  //     teamId: teamIds,
  //     emails: emails,
  //     portal: encry,
  //     role: data.role,
  //     projectId: Number(projId),
  //   };

  //   console.log("Payload being sent: ", payload);
  //   debugger
  //   apiService("project/team/save", payload, "post")
  //     .then((result) => {
  //       setPageLoading(false);
  //       if (result?.data?.responseStatus === "Success") {
  //         notifyService("success", `Successfully Saved`);
  //         getApi(projId);
  //         backBtn();
  //       }
  //     })
  //     .catch((err) => {
  //       setPageLoading(false);
  //       console.log("Error during API call: ", err);
  //     });
  // };
  const onSubmit = (data) => {
  setPageLoading(true);
  console.log(data);
  delete data.fileUrl;

  let teamIds = [];
  let teamDetails = [];

  if (Array.isArray(data.team)) {
    const selectedTeams = form12Data.filter((team) =>
      data.team.includes(team.name)
    );

    teamIds = selectedTeams.map((team) => team.id);

    teamDetails = selectedTeams.map((team) => ({
      email: cryptoJS(team.email),
      name: team.name,
      phone: cryptoJS(team.phone),
    }));
  }

  let portalEncrypted = "";
  if (formData === "Open Innovation Platform") {
    portalEncrypted = cryptoJS("OIN");
  }

  const payload = {
    teamId: teamIds,
    team: teamDetails,
    portal: portalEncrypted,
    role: data.role || "",
    projectId: Number(projId),
  };

  console.log("Payload being sent: ", payload);
  debugger;
  apiService("project/team/save", payload, "post")
    .then((result) => {
      setPageLoading(false);
      if (result?.data?.responseStatus === "Success") {
        notifyService("success", `Successfully Saved`);
        getApi(projId);
        backBtn();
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
    setOpenpersonModal(false);
  };
  const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
  const checkedIcon = <CheckBoxIcon fontSize="small" />;
  const getDesignationOptions = () => {
    if (formData === "Open Innovation Platform") {
      return ["Project Management Team", "Admin"];
    }
    else if (formData === "Catalyst") {
      return ["Admin"];
    }
  };
  const handleSelectDesignation = (value) => {
    setValue("role", value);
    clearErrors("role");
  }
  return (
    <Grid>
      <Grid>
        <div className="container" style={{ padding: "20px" }}>
          <p className="font-color-black text-center">Add Team Member</p>
          <form
            className="signin-form"
            onSubmit={handleSubmit(onSubmit, onError)}
          >
            <Grid item xs={12} sm={12} lg={12} md={12}>
              <div className="input_background">
                <Grid>
                  <Controller
                    name="team"
                    control={control}
                    rules={{ required: "Team member name is required" }}
                    render={({ field }) => (
                      <Autocomplete
                        multiple
                        id="checkboxes-tags-demo"
                        options={form12Data.map((option) => option.name)}
                        disableCloseOnSelect
                        value={Array.isArray(field.value) ? field.value : []}
                        onChange={(event, value) => {
                          field.onChange(value);
                          if (value) {
                            handleteam(value);
                          }
                        }}
                        renderOption={(props, option, { selected }) => (
                          <li {...props} key={option}>
                            <Checkbox
                              icon={icon}
                              checkedIcon={checkedIcon}
                              style={{ marginRight: 8 }}
                              checked={selected}
                            />
                            {option}
                          </li>
                        )}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Team member *"
                            placeholder="Select Team member"
                            error={!!errors.team}
                            helperText={errors.team?.message}
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
              </div>
            </Grid>
            {formData === "Open Innovation Platform" && (
            <Grid item xs={12} sm={12} md={6} lg={3} xl={3}>
              <div className="input_background">
                <Controller
                  name="role"
                  control={control}
                  defaultValue=""
                  rules={{ required: "Designation is required" }}
                  render={({ field }) => (
                    <Autocomplete
                      disableClearable
                      disablePortal
                      {...field}
                      options={getDesignationOptions()}
                      onChange={(e, selectedOptions) =>
                        handleSelectDesignation(selectedOptions)
                      }
                      renderInput={(params) => (
                        <TextField {...params} label="Designation *" error={Boolean(errors.designation && errors.designation)} />
                      )}
                    />
                  )}
                />
                <FormHelperText className="text-danger">
                  {errors.designation && errors.designation.message}
                </FormHelperText>
              </div>
            </Grid>
            )}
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
export default ProjectPersonAdd;

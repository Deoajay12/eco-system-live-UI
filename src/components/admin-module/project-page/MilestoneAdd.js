import {
  Grid,
  TextField,
  Button,
  FormHelperText,
  Checkbox,
  Autocomplete,
  FormLabel,
} from "@mui/material";
import React, { useContext, useState } from "react";
import { Controller, useForm, useFieldArray } from "react-hook-form";
import notifyService from "../../../api/notifySerivce";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import DataContext from "../../../context/DataContext";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import apiService from "../../../api/apiService";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import dayjs from "dayjs";
const MilestoneAdd = ({
  setOpenModal,
  listApi,
  projId,
  projectmilId,
  actions,
  formData,
}) => {
  debugger;
  const {
    setPageLoading,
    VisuallyHiddenInput,
    isWhitespace,
    validatePhoneNumber,
    validateNumberonly,
  } = useContext(DataContext);
  var role = localStorage.getItem("role");
  const [formMilData, setFormMilData] = useState({
    attachments: [
      {
        id: 0,
        file: "",
        fileName: "",
        fileURL: "",
      },
    ],
  });

  const {
    handleSubmit,
    control,
    setValue,
    getValues,
    reset,
    clearErrors,
    formState: { errors },
  } = useForm({
    values: formMilData,
  });

  const {
    fields: photosFields,
    append: photosAppend,
    remove: photosRemove,
  } = useFieldArray({
    control,
    name: "attachments",
  });
  const [roleData, setRoleData] = useState(false);
  const [roleassData, setRoleassData] = useState(false);
  const [dataTeam, setDataTeam] = useState();

  useDidMountEffect(() => {
    if (actions === "update" && projectmilId !== 0) {
      debugger;
      getApi(projectmilId);
      if (role === "PROJECT-LEAD") {
        setRoleData(true);
      }
      if (role === "PROJECT-ASSOCIATE") {
        setRoleassData(true);
      }
    }
    if (actions === "add") {
      setRoleData(false);
      setRoleassData(false);
    }
  }, []);
  const [data1, setData1] = useState(false);
  const [data2, setData2] = useState([]);
  const getApi = (val) => {
    debugger;
    setPageLoading(true);
    apiService(`milestone/get?id=${val}`, "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          var data = result.data;

          if (result.data.dueDate) {
            const tomorrow = dayjs(result.data.dueDate, "YYYY/MM/DD");
            result.data.dueDate = tomorrow;
          }
          if (data.teamId) {
            setData2(data.teamId);
            setData1(true);
          }
          if (data.team) {
            setDataTeam(data.team);
          }
          if (
            !Array.isArray(data.attachments) ||
            data.attachments.length === 0
          ) {
            data.attachments = [
              {
                id: 0,
                file: "",
                fileName: "",
                fileURL: "",
              },
            ];
          } else {
            // If attachments exist, ensure fileURL is set
            data.attachments.forEach((element) => {
              if (element.fileName && !element.fileURL) {
                element.fileURL = element.fileName;
              }
            });
            data.attachments.push({
              id: 0,
              file: "",
              fileName: "",
              fileURL: "",
            });
          }

          debugger;
          if (Array.isArray(data.team) && data.team.length > 0) {
            const selectedTeam = formData?.team?.filter((item) =>
              data.team.some((selected) => selected.name === item.name)
            );
            setInvestTicketSizeValue(selectedTeam);
            // setValue("team", selectedTeam || []);
          } else {
            setValue("team", []);
          }

          setFormMilData(data);
        }
      })
      .catch((err) => {
        console.log(err);
        setPageLoading(false);
      });
  };
  const handleteam = (value) => {
    if (Array.isArray(formData)) {
      const selectedMembers = formData.filter(
        (team) => value.includes(team.name) // Find the selected team by name
      );
      if (selectedMembers.length > 0) {
        const selectedTeam = selectedMembers.map((team) => ({
          name: team.name,
          id: team.id, // Keep the ID
        }));
        setValue("team", selectedTeam); // Set both 'name' and 'id' in the 'team' field
        clearErrors("team");
      }
    }
  };
  const addPhotoDetails = () => {
    photosAppend({
      id: 0,
      file: "",
      fileName: "",
      fileURL: "",
    });
  };
  const deletePhotos = (index) => {
    var id = getValues(`attachments.${index}.id`);
    if (id !== 0 && id !== undefined) {
      apiService(`milestone/attachement/remove?id=${id}`, "", "delete")
        .then((result) => {
          if (result && result.data) {
            photosRemove(index);
          }
        })
        .catch((err) => {});
    } else {
      photosRemove(index);
    }
  };
  let logoselecetdFile = "";
  const handleFileUpload = (
    event,
    filekey,
    fileName,
    fileURL,
    arrayName,
    index
  ) => {
    if (photosFields.length <= 5) {
      let selectedFile = event.target.files[0];

      if (selectedFile) {
        if (selectedFile.size > 5 * 1024 * 1024) {
          notifyService(
            "danger",
            "File Size Exceeded",
            "Maximum file size allowed is 5MB."
          );
          return;
        }
      }
      if (event !== null) {
        if (event.target === undefined) {
          logoselecetdFile = event;
        } else {
          logoselecetdFile = event.target.files[0];
        }
        if (logoselecetdFile) {
          var reader = new FileReader();
          var imagetype = logoselecetdFile.type;
          var imagedatatype = imagetype.split("/");
          var img_crt_type = imagedatatype[1];
          if (img_crt_type === "pdf") {
            var fileValue = logoselecetdFile;
            reader.readAsDataURL(logoselecetdFile);
            reader.onload = () => {
              var logourl1 = reader.result;
              var spl = logourl1.split(",");
              var ImageValue = spl[1];
              var img_name = fileValue.name;
              if (arrayName !== "") {
                setValue(`${arrayName}.${index}.${filekey}`, ImageValue);
                setValue(`${arrayName}.${index}.${fileName}`, img_name);
                setValue(`${arrayName}.${index}.${fileURL}`, logourl1);
                clearErrors(`${arrayName}.${index}.${filekey}`);
                clearErrors(`${arrayName}.${index}.${fileName}`);
                clearErrors(`${arrayName}.${index}.${fileURL}`);
              } else {
                setValue(filekey, ImageValue);
                setValue(fileName, img_name);
                setValue(fileURL, logourl1);
                clearErrors(filekey);
                clearErrors(fileName);
                clearErrors(fileURL);
              }
              addPhotoDetails();
            };
          } else {
            notifyService(
              "danger",
              "File Format Invalid",
              "Please check your file format"
            );
          }
        }
      }
    } else {
      notifyService("danger", "", "Only 5 Attachments are allowed");
    }
  };
  const onSubmit = (data) => {
    debugger;
    setPageLoading(true);
    let teamIds = [];
    if (Array.isArray(data?.team)) {
      teamIds = data.team
        .map((member) => member?.id)
        .filter((id) => id !== undefined && id !== "");
    }
    if (data.dueDate) {
      data.dueDate = data.dueDate.format("YYYY-MM-DD");
    }
    if (data1 === true && investTicketSizeValue1 === false) {
      data.teamId = data2;
    } else {
      data.teamId = teamIds;
    }

    data.projectId = Number(projId);
    data.target = parseFloat(data.target) || 0;
    data.targetAchieved = parseFloat(data.targetAchieved) || 0;
    data.percent =
      data.targetAchieved !== 0 && data.target !== 0
        ? Math.round((data.targetAchieved / data.target) * 100)
        : 0;

    apiService("milestone/save", data, "post")
      .then((result) => {
        setPageLoading(false);

        // if (result?.data?.responseStatus === "Success") {
        //   handleMilestoneModal();
        //   listApi();
        //   if (actions === "update" && projectmilId !== 0) {
        //     getApi(projectmilId);
        //   }

        //   notifyService("success", `Successfully Saved`);
        // }
        if (result?.data?.responseStatus === "Success") {
          

          // 🔁 Delete removed team members
          if (deletedTeamIds.length > 0 && projectmilId) {
            deletedTeamIds.forEach((id) => {
              apiService(
                `milestone/team/remove?id=${id}&milestoneId=${projectmilId}`,
                "",
                "delete"
              )
                .then((result) => {
                  if (result?.data?.responseStatus === "Success") {
                    console.log(`Deleted team member ${id}`);
                    listApi();   
                  }
                })
                .catch((err) => {
                  console.error(`Failed to delete team member ${id}:`, err);
                });
            });
          }
          // if (actions === "update" && projectmilId !== 0) {
          //   getApi(projectmilId);
          // }
          listApi();           
          handleMilestoneModal();           
          notifyService("success", `Successfully Saved`);
        }
        // close form
         
         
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
  const handleViewFile = (fileURL) => {
    if (fileURL.startsWith("data:application/pdf;base64,")) {
      const byteCharacters = atob(fileURL.split(",")[1]);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const fileBlob = new Blob([byteArray], { type: "application/pdf" });

      const fileURLObject = URL.createObjectURL(fileBlob);
      window.open(fileURLObject, "_blank");
    } else {
      window.open(fileURL, "_blank");
    }
  };

  const handleMilestoneModal = () => {
    reset();
    setOpenModal(false);
  };
  const [investTicketSizeValue, setInvestTicketSizeValue] = useState([]);
  const [investTicketSizeValue1, setInvestTicketSizeValue1] = useState(false);
  // const handleSelectTicketSize = (value) => {
  //   debugger
  //   setInvestTicketSizeValue(value);
  //   setInvestTicketSizeValue1(true);
  //   setValue("team", value);
  //   clearErrors("team");
  // };

  // const handleSelectTicketSize = (selectedOptions) => {
  //   debugger;
  //   if (selectedOptions.length === 0) {
  //     clearErrors("team");
  //     notifyService("danger", "At least one team member is required.");
  //     return;
  //   }
  //   var removedMembers = investTicketSizeValue.filter(
  //     (member) =>
  //       !selectedOptions.map((selected) => selected.id).includes(member.id)
  //   );
  //   setInvestTicketSizeValue(selectedOptions);
  //   setInvestTicketSizeValue1(true);
  //   setValue("team", selectedOptions);
  //   clearErrors("team");
  //   if (data2 && data2.length > 0) {
  //     removedMembers.forEach((member) => {
  //       handleDeleteTeam(member.id);
  //     });
  //   }
  // };
  const handleSelectTicketSize = (selectedOptions) => {
    if (selectedOptions.length === 0) {
      notifyService("danger", "At least one team member is required.");
      return;
    }

    const removedMembers = investTicketSizeValue.filter(
      (member) => !selectedOptions.some((selected) => selected.id === member.id)
    );

    const removedIds = removedMembers.map((member) => member.id);
    setDeletedTeamIds((prev) => [...new Set([...prev, ...removedIds])]); // prevent duplicates

    setInvestTicketSizeValue(selectedOptions);
    setInvestTicketSizeValue1(true);
    setValue("team", selectedOptions);
    clearErrors("team");
  };
  const [deletedTeamIds, setDeletedTeamIds] = useState([]);
  const handleDeleteTeam = (id) => {
    debugger;
    apiService(
      `milestone/team/remove?id=${id}&milestoneId=${projectmilId}`,
      "",
      "delete"
    )
      .then((result) => {
        if (result?.data?.responseStatus === "Success") {
          // listApi();
          // getApi(projectmilId);
        }
      })
      .catch((err) => {});
  };

  const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
  const checkedIcon = <CheckBoxIcon fontSize="small" />;

  return (
    <div className="container" style={{ padding: "20px" }}>
      <p className="font-color-black text-center">Milestone Details</p>

      <form className="signin-form" onSubmit={handleSubmit(onSubmit, onError)}>
        <Grid container spacing={2} sx={{ padding: 2 }}>
          {/* Title Field */}
          <Grid item xs={12} sm={12} lg={6} md={6}>
            <div className="input_background">
              <Controller
                name="title"
                control={control}
                defaultValue=""
                rules={{
                  required: "Milestone Title is required",
                  validate: {
                    noWhitespace: (value) =>
                      !isWhitespace(value) || "WhiteSpace not allowed",
                  },
                }}
                render={({ field }) => (
                  <TextField
                    variant="outlined"
                    label="Milestone Title *"
                    placeholder="Please Enter Milestone Title"
                    fullWidth
                    type="text"
                    {...field}
                    disabled={roleData === true || roleassData === true}
                    // inputProps={{
                    //   readOnly: role === "PROJECT-LEAD" ? false: true,
                    //   disabled: role === "PROJECT-LEAD"? false: true
                    // }}
                  />
                )}
              />
              <FormHelperText className="text-danger">
                {errors.title && errors.title.message}
              </FormHelperText>
            </div>
          </Grid>
          <Grid item xs={12} sm={12} lg={6} md={6}>
            <div className="input_background">
              <Controller
                name="team"
                control={control}
                defaultValue={[]}
                rules={{ required: "Team Member is required" }}
                render={({ field }) => (
                  <Autocomplete
                    disableClearable
                    disablePortal
                    disableCloseOnSelect
                    multiple
                    {...field}
                    options={formData?.team || []}
                    disabled={roleData === true || roleassData === true}
                    getOptionLabel={(option) => option.name || ""}
                    isOptionEqualToValue={(option, value) =>
                      option.id === value.id
                    }
                    value={investTicketSizeValue}
                    onChange={(e, selectedOptions) =>
                      handleSelectTicketSize(selectedOptions)
                    }
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Team Members*"
                        error={!!errors.team}
                        helperText={errors.team?.message}
                        disabled={roleData === true || roleassData === true}
                      />
                    )}
                    renderOption={(props, option, { selected }) => (
                      <li {...props}>
                        <Checkbox
                          icon={icon}
                          checkedIcon={checkedIcon}
                          style={{ marginRight: 8 }}
                          checked={selected}
                          disabled={roleData === true || roleassData === true}
                        />
                        {option.name}
                      </li>
                    )}
                  />
                )}
              />

              {/* <FormHelperText className="fnt-sm c-blue">
              Select one or more
            </FormHelperText> */}
              {/* <FormHelperText className="text-danger">
                {errors.investTicketSize && errors.investTicketSize.message}
              </FormHelperText> */}
            </div>
          </Grid>

          <Grid item xs={12} sm={12} lg={6} md={6}>
            <div className="input_background">
              <Controller
                name="target"
                control={control}
                defaultValue=""
                rules={{
                  required: "Target is required",
                  validate: {
                    noWhitespace: (value) =>
                      !isWhitespace(value) || "Whitespace not allowed",
                  },
                }}
                render={({ field }) => (
                  <TextField
                    variant="outlined"
                    label="Target Value*"
                    placeholder="Please Enter target value"
                    fullWidth
                    type="text"
                    {...field}
                    onKeyDown={(e) => validateNumberonly(e)}
                    disabled={roleData === true || roleassData === true}
                    inputProps={{
                      maxLength: 10,
                    }}
                  />
                )}
              />
              <FormHelperText className="text-danger">
                {errors.target && errors.target.message}
              </FormHelperText>
            </div>
          </Grid>

          <Grid item xs={12} sm={12} lg={6} md={6}>
            <div className="input_background">
              <Controller
                name="targetAchieved"
                control={control}
                defaultValue=""
                rules={{
                  required: "Target Achieved is required",
                  validate: {
                    noWhitespace: (value) =>
                      !isWhitespace(value) || "Whitespace not allowed",
                    lessThanTarget: (value) => {
                      const targetValue = getValues("target"); // Get target value
                      if (
                        value &&
                        targetValue &&
                        parseFloat(value) > parseFloat(targetValue)
                      ) {
                        return "Target Achieved cannot be greater than Target";
                      }
                      return true;
                    },
                  },
                }}
                render={({ field }) => (
                  <TextField
                    variant="outlined"
                    label="Target Achieved*"
                    placeholder="Please Enter Target Achieved"
                    fullWidth
                    type="text"
                    {...field}
                    onKeyDown={(e) => validateNumberonly(e)}
                    // inputProps={{
                    //   maxLength: 10,
                    //   readOnly: role === "PROJECT-LEAD" ? false : true,
                    // }}
                    // disabled={role === "PROJECT-LEAD"}
                    inputProps={{
                      maxLength: 10,
                      // readOnly: role === "PROJECT-LEAD"
                    }}
                  />
                )}
              />
              <FormHelperText className="text-danger">
                {errors.targetAchieved && errors.targetAchieved.message}
              </FormHelperText>
            </div>
          </Grid>

          <Grid item lg={6} md={6} sm={12} xs={12}>
            <div className="input_background">
              <Controller
                name="dueDate"
                control={control}
                rules={{ required: "Due Date is Required" }}
                render={({ field }) => (
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      label="Due Date *"
                      format="YYYY/MM/DD"
                      disablePast
                      {...field}
                      sx={{ width: "100%" }}
                      onChange={(newValue) => {
                        field.onChange(newValue);
                      }}
                      disabled={roleData === true || roleassData === true}
                      renderInput={(params) => <TextField {...params} />}
                    />
                  </LocalizationProvider>
                )}
              />
              <FormHelperText className="text-danger">
                {errors.dueDate && errors.dueDate.message}
              </FormHelperText>
            </div>
          </Grid>
          <Grid item lg={6} md={6} sm={12} xs={12}>
            <div className="input_background">
              <div className="form-group m-0">
                <div className="d-flex align-items-center mb-3">
                  <FormLabel shrink="true" className="input_Lable">
                    <span className="thick-blue">
                      Attachments Maximum 5 MB allowed (Accepted Format: PDF)
                    </span>
                  </FormLabel>
                </div>
                <div className="row">
                  {photosFields.map((field, index) => (
                    <div
                      key={index}
                      className="col-lg-3 col-md-4 col-sm-6 col-12"
                    >
                      {index < 5 && (
                        <Controller
                          name={`attachments.${index}.file`}
                          control={control}
                          defaultValue=""
                          rules={{ required: false }}
                          render={({ field }) => (
                            <>
                              <Button
                                component="label"
                                size="small"
                                className="imgupload_div"
                                fullWidth
                                disabled={
                                  roleData === true || roleassData === true
                                }
                                onChange={(e) => {
                                  handleFileUpload(
                                    e,
                                    `file`,
                                    `fileName`,
                                    `fileURL`,
                                    `attachments`,
                                    index
                                  );
                                }}
                              >
                                {getValues(`attachments.${index}.fileName`) ? (
                                  <div>
                                    <PictureAsPdfIcon
                                      onClick={() =>
                                        handleViewFile(
                                          getValues(
                                            `attachments.${index}.fileURL`
                                          )
                                        )
                                      }
                                    />
                                  </div>
                                ) : (
                                  <div className="disPhotos">
                                    <VisuallyHiddenInput
                                      type="file"
                                      disabled={
                                        roleData === true ||
                                        roleassData === true
                                      }
                                    />
                                    <img
                                      src="/images/Attachment.png"
                                      className="no_logo"
                                      alt={`attachments.${index}.fileName`}
                                      style={{
                                        width: "67px",
                                        objectFit: "contain",
                                      }}
                                    />
                                  </div>
                                )}
                              </Button>

                              {getValues(`attachments.${index}.fileURL`) && (
                                <div className="text-center">
                                  <DeleteForeverIcon
                                    color="error"
                                    style={{
                                      cursor:
                                        role === "PROJECT-LEAD"
                                          ? "not-allowed"
                                          : "pointer",
                                    }}
                                    onClick={() => {
                                      if (
                                        !(
                                          roleData === true ||
                                          roleassData === true
                                        )
                                      ) {
                                        deletePhotos(index);
                                      }
                                    }}
                                  />
                                </div>
                              )}
                            </>
                          )}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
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
  );
};

export default MilestoneAdd;

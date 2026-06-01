import { Accordion, AccordionSummary, Autocomplete, Button, Checkbox, FormControlLabel, FormHelperText, FormLabel, Grid, InputAdornment, TextField } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import DataContext from "../../../../context/DataContext";
import apiService from "../../../../api/apiService";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import AccordionDetails from "@mui/material/AccordionDetails";
import { MuiFileInput } from "mui-file-input";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import notifyService from "../../../../api/notifySerivce";
import Viewimage from "../../../../api/Viewimage";

const FounderDetailsEcosystem = ({url,navigate}) => {
  const { navigator, validateEmail, validateNumberonly, setPageLoading, validatePhoneNumber, handleNextClick, VisuallyHiddenInput } = useContext(DataContext);
  const [formData, setFormData] = useState({});
  const { handleSubmit, control, setValue, getValues, watch, setError, clearErrors, formState: { errors },} = useForm({ values: formData });
  const {
    fields: founderFields,
    append: founderAppend,
    remove: founderRemove,
  } = useFieldArray({
    control,
    name: "founder",
  });

  const [expanded, setExpanded] = useState(founderFields.length ? "panel0" : "");
  useDidMountEffect(() => {
    if (founderFields.length === 1) {
      setExpanded("panel0");
    }
  }, [founderFields]);
  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  useDidMountEffect(() => {
    handleNextClick(98);
    getApi();
    DesignationApi()
  }, []);
  const [designation, setDesignation] = useState([]);
  let designationsValue
  const DesignationApi = () => {
    apiService(`home/designation/list`, "", "get")
      .then((result) => {
        
        if (result) {
          if (result.data) {
            setDesignation(result.data.designations);
            designationsValue = result.data.designations
          }
        }
      })
      .catch((err) => { });
  };
  const getApi = () => {
    setPageLoading(true)
    var id = localStorage.getItem("id");
    var type = localStorage.getItem('type')
    if (
      roleval === "MEDIA-AGENCY" ||
      roleval === "BLOGGER-INFLUENCER" ||
      roleval === "NGO"
    ) {
      apiService(`userprofile/get?persona=${type}&userid=${id}`, "", "get")
      .then((result) => {
        setPageLoading(false)
        if (result && result.data) {
          var data = result.data;
          if (data.founder) {
            data.founder.forEach(element => {
              var designationId = Number(element.designation)
              
              if (designationsValue) {
                designationsValue.forEach(value => {
                  if (value.id === designationId) {
                    element.designation = value.name
                    
                  }
                });
              }

            });
          }
          setFormData(data);
        }
      })
        .catch((err) => { });
    }
  };
  const founderDetailsRemove = (index) => {
    var id = getValues(`founder.${index}.id`);
    if (id !== 0) {
      apiService(`founder/remove?id=${id}`, '', 'delete').then((result) => {
        if (result && result.data) {
          founderRemove(index);
          getApi()
        }
      }).catch((err) => {
      });
    } else {
      founderRemove(index);
    }

  };
  const addFounderBtn = () => {
    
    founderAppend({
      id: 0,
      type: localStorage.getItem("role"),
      name: "",
      email: "",
      phone: "",
      gender: "",
      designation: "",
      file: "",
      fileName: "",
      imageURL: "",
    });
    // setExpanded(`panel${founderFields.length}`);
  };
  const handleSelectDesignation = (value, index) => {
    // 
    setValue(`founder.${index}.designation`, value);
    clearErrors(`founder.${index}.designation`);
    // 
  };
 
  const handleGender = (value, index) => {
    setValue(`founder.${index}.gender`, value)
    clearErrors(`founder.${index}.gender`)
  }
  const roleval = localStorage.getItem("role");
  const linkedInPattern =
    /^https?:\/\/(www\.)?linkedin\.com\/in\/[A-Za-z0-9-]+\/?$/;
    const onSubmit = (data) => {
      if(data.founder){
      data.founder.forEach(element => {
        var name = element.designation
        designation.forEach(value => {
          if (value.name === name) {
            element.designation = value.id
          }
        });
      });
    }
    data.profileUpdated = true
      apiService(`userprofile/save`, data, "post")
        .then((result) => {
          if (result.data.responseStatus === "Success") {
            localStorage.setItem("id", result.data.id);
            navigator(navigate);
            // if (roleval === 'MEDIA-AGENCY' || roleval === 'BLOGGER-INFLUENCER' || roleval === 'NGO') {
            // }
          }
        })
        .catch((err) => { });
    };
    const onError = (event) => {
      console.log("error Data:", event);
    };
    const [open, setOpen] = useState(false);
    const [viewImage, setViewImage] = useState("");
    const [viewImageName, setViewImageName] = useState("");
    const handleClickOpen = (value, name) => {
      setViewImage(name);
      setViewImageName(value);
      setOpen(true);
    };
    let logoselecetdFile = "";
    const handleFileUpload = (event, filekey, profileName, arrayName, index) => {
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
          if (
            img_crt_type === "jpeg" ||
            img_crt_type === "jpg" ||
            img_crt_type === "png"
          ) {
            var fileValue = logoselecetdFile;
            reader.readAsDataURL(logoselecetdFile);
            reader.onload = () => {
              var logourl1 = reader.result;
              var spl = logourl1.split(",");
              var ImageValue = spl[1];
              var img_name = fileValue.name;
              if (arrayName !== "") {
                setValue(`${arrayName}.${index}.${filekey}`, ImageValue);
                setValue(`${arrayName}.${index}.${profileName}`, img_name);
              } else {
                setValue(filekey, ImageValue);
                setValue(profileName, img_name);
              }
              clearErrors(filekey);
              clearErrors(profileName);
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
    };
    const handleClose = () => {
      setOpen(false);
    };
  return (
    <div>
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <div className="signup-data_div">
            <div className="forms-title d-flex">
              <p>
                Team Info {`>`}{" "}
                <span className="path_sapn">Founder Details</span>
              </p>
              <p className="ml-auto">
                <span className="count_num">1</span>/1
                
              </p>
            </div>
            <div className="signup_box_div mt-4">
              <form onSubmit={handleSubmit(onSubmit, onError)}>
                {roleval === "MEDIA-AGENCY" ||
                  roleval === "BLOGGER-INFLUENCER" ||
                  roleval === "NGO" ? (
                  <>
                    <Grid container spacing={1}>
                      <Grid
                        item
                        lg={12}
                        md={12}
                        sm={12}
                        xs={12}
                        className="mb-3"
                      >
                        {founderFields.length ? (
                          <>
                            <div className="text-right mb-3">
                              <Button
                                variant="outlined"
                                onClick={() => addFounderBtn()}
                              >
                                + Founder
                              </Button>
                            </div>
                            {founderFields.map((field, index, type) => (
                              <Accordion
                                key={index}
                                expanded={expanded === `panel${index}`}
                                onChange={handleChange(`panel${index}`)}
                              >
                                <AccordionSummary
                                  aria-controls="panel1d-content"
                                  id={`panel${index}d-header`}
                                >
                                  <div className="d-flex w-100 align-item-center justify-content-between">
                                    <h5>
                                      {field.name ? field.name : `Add Founder`}
                                    </h5>
                                    {founderFields.length !== 1 && (
                                      <Button
                                        className="red_btn"
                                        onClick={() =>
                                          founderDetailsRemove(index)
                                        }
                                      >
                                        <DeleteForeverIcon />
                                      </Button>
                                    )}
                                  </div>
                                </AccordionSummary>
                                <AccordionDetails>
                                  <Grid container spacing={1}>
                                    <Grid
                                      item
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                      className="mb-3"
                                    >
                                      <Controller
                                        name={`founder.${index}.name`}
                                        control={control}
                                        defaultValue=""
                                        rules={{
                                          required: "Founder Name is required",
                                        }}
                                        render={({ field }) => (
                                          <TextField
                                            variant="outlined"
                                            label="Founder Name *"
                                            placeholder="Enter Founder Name"
                                            fullWidth
                                            type="text"
                                            {...field}
                                          />
                                        )}
                                      />
                                      <FormHelperText className="text-danger">
                                        {errors.founder?.[index]?.name &&
                                          errors.founder?.[index]?.name.message}
                                      </FormHelperText>
                                    </Grid>
                                    <Grid
                                      item
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                      className="mb-3"
                                    >
                                      <Controller
                                        name={`founder.${index}.linkedin`}
                                        control={control}
                                        defaultValue=""
                                        rules={{
                                          required: "LinkedIn is required",
                                          pattern: {
                                            value: linkedInPattern,
                                            message:
                                              "Invalid LinkedIn profile URL",
                                          },
                                        }}
                                        render={({ field }) => (
                                          <TextField
                                            variant="outlined"
                                            label="LinkedIn"
                                            placeholder="Enter LinkedIn"
                                            fullWidth
                                            type="text"
                                            // error={Boolean(errors.founder?.[index]?.linkedin)}
                                            {...field}
                                          />
                                        )}
                                      />
                                      <FormHelperText className="text-danger">
                                        {errors.founder?.[index]?.linkedin &&
                                          errors.founder?.[index]?.linkedin
                                            .message}
                                      </FormHelperText>
                                    </Grid>
                                    <Grid
                                      item
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                      className="mb-3"
                                    >
                                      <Controller
                                        name={`founder.${index}.email`}
                                        control={control}
                                        defaultValue=""
                                        rules={{
                                          required: "Mail ID is required",
                                          validate: validateEmail,
                                        }}
                                        render={({ field }) => (
                                          <TextField
                                            variant="outlined"
                                            label="Mail ID *"
                                            placeholder="Enter Mail ID"
                                            fullWidth
                                            type="text"
                                            {...field}
                                          />
                                        )}
                                      />
                                      <FormHelperText className="text-danger">
                                        {errors.founder?.[index]?.email &&
                                          errors.founder?.[index]?.email
                                            .message}
                                      </FormHelperText>
                                    </Grid>
                                    <Grid
                                      item
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                      className="mb-3"
                                    >
                                      <Controller
                                        name={`founder.${index}.phone`}
                                        control={control}
                                        defaultValue=""
                                        rules={{
                                          required: "Phone Number is required",
                                          validate: validatePhoneNumber,
                                        }}
                                        render={({ field }) => (
                                          <TextField
                                            variant="outlined"
                                            label="Phone Number *"
                                            placeholder="Enter Phone Number"
                                            fullWidth
                                            type="text"
                                            {...field}
                                            onKeyDown={(e) =>
                                              validateNumberonly(e)
                                            }
                                            inputProps={{ maxLength: 10 }}
                                          />
                                        )}
                                      />
                                      <FormHelperText className="text-danger">
                                        {errors.founder?.[index]?.phone &&
                                          errors.founder?.[index]?.phone
                                            .message}
                                      </FormHelperText>
                                    </Grid>
                                    <Grid
                                      item
                                      lg={6}
                                      md={6}
                                      sm={12}
                                      xs={12}
                                      className="mb-3"
                                    >
                                      <Controller
                                        name={`founder.${index}.designation`}
                                        control={control}
                                        defaultValue=""
                                        rules={{ required: true }}
                                        render={({
                                          field,
                                          fieldState: { error },
                                        }) => (
                                          <Autocomplete
                                            {...field}
                                            options={designation.map(
                                              (option) => option.name
                                            )}
                                            onChange={(event, newValue) =>
                                              handleSelectDesignation(newValue, index)
                                            }
                                            renderInput={(params) => (
                                              <TextField
                                                {...params}
                                                label="Designation *"
                                                placeholder="Select Designation"
                                                error={!!error}
                                                helperText={
                                                  error
                                                    ? "Designation is required"
                                                    : ""
                                                }
                                              />
                                            )}
                                            fullWidth
                                            margin="normal"
                                          />
                                        )}
                                      />
                                      <FormHelperText className="text-danger">
                                        {errors.founder?.[index]?.designation &&
                                          errors.founder?.[index]?.designation
                                            .message}
                                      </FormHelperText>
                                    </Grid>
                                    <Grid
                                  item
                                  lg={6}
                                  md={6}
                                  sm={12}
                                  xs={12}
                                  className="mb-3"
                                >
                                  <FormLabel shrink="true" className='input_Lable'>Gender <span className='text-blue'>*</span></FormLabel>
                                  <Controller name={`founder.${index}.gender`} control={control} defaultValue="" rules={{ required: true }}
                                    render={({ field }) =>
                                      <div className='p-relative gender_input'>
                                        <span className={getValues(`founder.${index}.gender`) === 'Male' ? 'genderspan genderAct' : 'genderspan'} onClick={() => { handleGender('Male', index) }}>
                                          <img src='/images/male.png' className='sml_img' alt='' />
                                        </span>
                                        <span className={getValues(`founder.${index}.gender`) === 'Female' ? 'genderspan genderAct' : 'genderspan'} onClick={() => { handleGender('Female', index) }}>
                                          <img src='/images/female.png' className='sml_img' alt='' />
                                        </span>
                                        <span className={getValues(`founder.${index}.gender`) === 'Trans' ? 'genderspan genderAct' : 'genderspan'} onClick={() => { handleGender('Trans', index) }}>
                                          <img src='/images/trang.png' className='sml_img' alt='' />
                                        </span>
                                      </div>
                                    } />
                                  <FormHelperText className="text-danger">
                                    {errors.founder?.[index]?.gender && `Gender is required`}
                                  </FormHelperText>
                                  {/* <Controller
                                    name={`founder.${index}.gender`}
                                    control={control}
                                    defaultValue=""
                                    rules={{ required: true }}
                                    render={({
                                      field: { onChange, value },
                                      fieldState: { error },
                                    }) => (
                                      <Autocomplete
                                        options={gender}
                                        getOptionLabel={(option) => option}
                                        defaultValue={[]}
                                        value={value || []}
                                        onChange={(event, newValue) =>
                                          onChange(newValue)
                                        }
                                        renderInput={(params) => (
                                          <TextField
                                            {...params}
                                            label="Gender *"
                                            placeholder="Select Gender"
                                            error={!!error}
                                            helperText={
                                              error ? "Gender is required" : ""
                                            }
                                          />
                                        )}
                                        fullWidth
                                        margin="normal"
                                      />
                                    )}
                                  />
                                  <FormHelperText className="text-danger">
                                    {errors.founder?.[index]?.gender &&
                                      errors.founder?.[index]?.message}
                                  </FormHelperText> */}
                                </Grid>
                                <Grid
                                  item
                                  lg={12}
                                  md={12}
                                  sm={12}
                                  xs={12}
                                  className="mb-3"
                                >
                                  <div
                                    className="form-group file-name mt-2"
                                    key={index}
                                  >
                                    {/* <Controller
                                      name={`founder.${index}.profile`}
                                      control={control}
                                      defaultValue=""
                                      rules={{
                                        required: false,
                                      }}
                                      render={({ field }) => (
                                        <MuiFileInput
                                          {...field}
                                          //   value={getValues(`founder.${index}.fileName`)}
                                          onChange={(e) =>
                                            handleFileUpload(
                                              e,
                                              "profile",
                                              "profileName",
                                              "profileUrl",
                                              "founder",
                                              index,
                                              setLogoValue
                                            )
                                          }
                                          value={logoValue}
                                          variant="outlined"
                                          fullWidth
                                          label={`Founder Logo`}
                                          placeholder="Upload Founder Logo"
                                        />
                                      )}
                                    />
                                    <FormHelperText className="text-danger">
                                      {errors.pitchdeck &&
                                        errors.pitchdeck[index]?.message}
                                    </FormHelperText>
                                    <div>
                                      <p className="file-name-move">
                                        {getValues(
                                          `founder.${index}.profileName`
                                        )}
                                      </p>
                                      <span className="font-sm">
                                        Maximum 5 mb allowed doc (Accepted
                                        Formet jpeg,jpg,png){" "}
                                      </span>
                                    </div> */}
                                    {getValues(`founder.${index}.profileUrl`) ? (

                                      <Grid container>
                                        <Grid item lg={7} md={7} sm={12} xs={12} className="mb-3">
                                          <Controller
                                            name={`founder.${index}.profile`}
                                            control={control}
                                            defaultValue=""
                                            rules={{ required: false }}
                                            render={({ field }) => (
                                              <Button
                                                component="label"
                                                variant="contained"
                                                {...field}
                                                fullWidth
                                                onChange={(e) =>
                                                  handleFileUpload(
                                                    e,
                                                    "profile",
                                                    "profileName",
                                                    "founder",
                                                    index,
                                                  )
                                                }
                                                startIcon={<CloudUploadIcon />}
                                                href="#file-upload"
                                              // disabled={readyOnlyValue}
                                              >
                                                Change
                                                <VisuallyHiddenInput type="file" />
                                              </Button>
                                            )}
                                          />
                                          <div>
                                            <span className="font-sm d-flex  mt-1 ">
                                              Maximum 5 mb allowed doc (Accepted Format: jpeg, jpg, png)
                                              <span className="text-danger">*</span>
                                            </span>
                                          </div>
                                        </Grid>
                                        <Grid item lg={5} md={5} sm={12} xs={12} className="mb-3">
                                          <Button
                                            className="view_doc_btn_document c-pointer"

                                            size="medium"
                                            variant="outlined"
                                            onClick={() =>
                                              handleClickOpen(
                                                getValues(`founder.${index}.profileUrl`),
                                                getValues(`founder.${index}.profile`)
                                              )
                                            }
                                          >
                                            Preview
                                          </Button>
                                        </Grid>
                                      </Grid>
                                    ) : (
                                      <div className="form-group mt-2">
                                        <Controller
                                          name={`founder.${index}.profile`}
                                          control={control}
                                          defaultValue=""
                                          rules={{ required: false }}
                                          render={({ field }) => (
                                            <MuiFileInput
                                              {...field}
                                              onChange={(e) =>
                                                handleFileUpload(
                                                  e,
                                                  "profile",
                                                  "profileName",
                                                  // "profileUrl",
                                                  "founder",
                                                  index,
                                                  // setLogoValue
                                                )
                                              }
                                              // value={logoValue}
                                              variant="outlined"
                                              fullWidth
                                              label="Upload Founder Logo"
                                              placeholder="Upload Founder Logo"
                                            />
                                          )}
                                        />
                                        {/* <FormHelperText className="text-danger">
                                          {errors.companyLogo && errors.companyLogo.message}
                                        </FormHelperText> */}
                                        <div>
                                          <p className="file-name-move">
                                            {getValues(
                                              `founder.${index}.profileName`
                                            )}
                                          </p>
                                          <span className="font-sm">
                                            Maximum 5 mb allowed (Accepted Format: jpeg, jpg, png){" "}
                                            <span className="text-danger">*</span>
                                          </span>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </Grid>
                                  </Grid>
                                </AccordionDetails>
                              </Accordion>
                            ))}
                          </>
                        ) : (
                          <div className="p-5 text-center">
                            <Button
                              variant="outlined"
                              onClick={() => addFounderBtn()}
                            >
                              + Founder
                            </Button>
                          </div>
                        )}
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
                          Save
                        </button>
                      </Grid>
                    </Grid>
                  </>
                ) : (
                  <></>
                )}
              </form>
            </div>
          </div>
        </Grid>
      </Grid>
      <Viewimage
        viewImage={viewImage}
        viewImageName={viewImageName}
        open={open}
        handleClose={handleClose}
      />
    </div>
  );
};

export default FounderDetailsEcosystem;

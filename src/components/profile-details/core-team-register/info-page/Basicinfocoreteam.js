import {
  Autocomplete,
  FormHelperText,
  Grid,
  InputAdornment,
  TextField,
} from "@mui/material";
import React, { useContext, useState } from "react";

import { Controller, useForm } from "react-hook-form";
import DataContext from "../../../../context/DataContext";
import apiService from "../../../../api/apiService";
import cryptoJS from "../../../../hooks/cryptoJS";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import { MuiFileInput } from "mui-file-input";
import notifyService from "../../../../api/notifySerivce";

const Basicinfocoreteam = () => {
  var id = localStorage.getItem("id");
  const {
    navigator,
    validateEmail,
    yearListApi,
    yearListValue,
    setPageLoading,
    handleNextClick,
    validatePhoneNumber,
    validateNumberonly,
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

  useDidMountEffect(() => {
    handleNextClick(50);
    // yearListApi()
    dropdownApi();
    HandlingdropdownApi();
    designationdropdownApi();

    if (id !== null) {
      getApi();
    }
  }, []);
  const [natureEntities, setNatureEntities] = useState([]);
  const [sectors, setSectors] = useState([]);
  const [handlingProject, setHandlingProject] = useState([]);
  const [designationList, setDesignationList] = useState([]);
  const [sectorsValues, setSectorsValues] = useState([]);
  const [selectedValues, setSelectedValues] = useState([]);
  const [projectValues, setProjectValues] = useState([]);
  const [designationValues, setDesignationValues] = useState([]);
  const [projectSelectedValues, setProjectSelectedValues] = useState([]);
  var id = localStorage.getItem("id");
  const getApi = () => {
    apiService(`coreteamregn/get?id=${id}`, "", "get")
      .then((result) => {
        if (result && result.data) {
          var data = result.data;
          setFormData(data);
          if (data.sector) {
            setSelectedValues(data.sector);
          }
          if (data.projectsHandling) {
            setProjectSelectedValues(data.projectsHandling);
          }
          if (data.designation) {
            setDesignationValues(data.designation);
          }
        }
      })
      .catch((err) => {});
  };
  const dropdownApi = () => {
    apiService(`home/sector/list`, "", "get")
      .then((result) => {
        if (result) {
          if (result.data) {
            if (result.data) {
              var values = result.data.sectors;

              setSectors(values);
            }
          }
        }
      })
      .catch((err) => {});
  };
  const HandlingdropdownApi = () => {
    apiService("home/service/list", "", "get")
      .then((result) => {
        if (result) {
          if (result.data) {
            if (result.data) {
              var values = result.data.services;

              setHandlingProject(values);
            }
          }
        }
      })
      .catch((err) => {});
  };
  const designationdropdownApi = () => {
    apiService("home/designation/list", "", "get")
      .then((result) => {
        if (result) {
          if (result.data) {
            if (result.data) {
              var values = result.data.designations;

              setDesignationList(values);
            }
          }
        }
      })
      .catch((err) => {});
  };

  const [logoValue, setLogoValue] = useState(null);
  // const [pitchdeckName, setPitchDeckName] = useState(null)
  // const [pitchDeckURL, setPitchDeckURL] = useState(null)
  // const inputRef = useRef(null);
  let logoselecetdFile = "";
  const handleFileUpload = (event, filekey, fileName, setdata) => {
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
          img_crt_type === "jpg" ||
          img_crt_type === "png" ||
          img_crt_type === "jpeg"
        ) {
          setValue(filekey, "");
          setValue(fileName, "");
          // setName('')
          // setUrl('')
          if (event.target === undefined) {
            setdata(event);
          } else {
            setdata(event.target.files[0]);
          }
          var fileValue = logoselecetdFile;
          reader.readAsDataURL(logoselecetdFile);
          reader.onload = () => {
            var logourl1 = reader.result;
            var spl = logourl1.split(",");
            var ImageValue = spl[1];
            var img_name = fileValue.name;
            // setUrl(logourl1)
            setValue(filekey, ImageValue);
            setValue(fileName, img_name);
            // setName(img_name)
            clearErrors(filekey);
            clearErrors(fileName);
          };
        } else {
          notifyService(
            "danger",
            "File Format Invalided",
            "Please check your file format"
          );
        }
      }
    } else {
      // setValue(filekey, "")
      // setValue(fileName, "")
      // setName('')
      // setUrl('')
      // inputRef.current.value = '';
    }
  };
  const [sectorId, setSectorId] = useState();

  const [sectorValue, setSectorValue] = useState();
  const onSubmit = (data) => {
    console.log("Form Data:", data);
    
    let ids = [];

    const selectedDesignation = designationList.find(
      (designation) => designation.name === data.designation
    );
    const designationIdString = selectedDesignation ? selectedDesignation.id.toString() : null;

    
    data?.sector?.forEach((name) => {
      sectors?.forEach((val) => {
        if (name === val?.name) {
          ids?.push({ name, id: val.id.toString() });
        }
      });
    });

    // from element object getting id
    const getIds = ids.map((val) => val.id);
    // we spread data for getting payload(sectorIds)

    let projectHandlingIds = data.projectsHandling
      .map((name) => {
        const project = handlingProject.find((val) => val.service === name);
        return project ? project.id.toString() : null;
      })
      .filter((id) => id !== null);

    const payload = {
      ...data,
      sectorIds: getIds,
      projectsHandlingIds: projectHandlingIds,
      designationId: designationIdString,
    };
    
    apiService("coreteamregn/save", payload, "post")
      .then((result) => {
        if (result.data.responseStatus === "Success") {
          // localStorage.setItem("id", result.data.id);
          navigator("/coreteam/address");
        }
      })
      .catch((err) => {});
  };
  const onError = (event) => {
    console.log("error Data:", event);
  };
  const NatureofEntity = ["test1", "test2"];

  // const handleSector=(value)=>{
  //   console.log(value,"multi")
  //   setValue('sector',value)
  //   setSelectedValues(value)
  //   setSectorsValues(value)

  // }
  const [selectOption, setSelectOption] = useState();

  const handleSelectSector = (value) => {
    
    setValue("sector", value);

    clearErrors();
    setSelectedValues(value);
    
  };
  const handleSelectProject = (value) => {
    
    setValue("projectsHandling", value);

    clearErrors();
    setProjectSelectedValues(value);
    
  };
  const handleDesignation = (value) => {
    
    setValue("designation", value);

    clearErrors();
    setDesignationValues(value);
    
  };

  return (
    <div>
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <div className="signup-data_div">
            <div className="forms-title d-flex">
              <p>
                Organization Info {`>`}{" "}
                <span className="path_sapn">Basic Info</span>
              </p>
              <p className="ml-auto">
                <span className="count_num">1</span>/5
              </p>
            </div>
            <div className="signup_box_div mt-4">
              <form onSubmit={handleSubmit(onSubmit, onError)}>
                <Grid container spacing={1}>
                  <Grid item lg={12} md={12} sm={12} xs={12} className="mb-3">
                    <Controller
                      name="name"
                      control={control}
                      defaultValue=""
                      rules={{ required: "Full Name is required" }}
                      render={({ field }) => (
                        <TextField
                          variant="outlined"
                          label="Full Name *"
                          placeholder="Enter Full Name"
                          fullWidth
                          type="text"
                          {...field}
                          error={errors.name && errors.name}
                        />
                      )}
                    />
                    <FormHelperText className="text-danger">
                      {errors.name && errors.name.message}
                    </FormHelperText>
                  </Grid>
                  <Grid item lg={12} md={12} sm={12} xs={12} className="mb-3">
                    {/* <Controller
                      name="designation"
                      control={control}
                      defaultValue=""
                      rules={{ required: "Designation is required" }}
                      render={({ field }) => (
                        <TextField
                          variant="outlined"
                          label="Designation *"
                          placeholder="Enter Designation"
                          fullWidth
                          type="text"
                          {...field}
                        />
                      )}
                    />
                    <FormHelperText className="text-danger">
                      {errors.designation && errors.designation.message}
                    </FormHelperText> */}
                    <Controller
                      name="designation"
                      control={control}
                      defaultValue=""
                      rules={{ required: "Designation is Required" }}
                      render={({ field }) => (
                        <Autocomplete
                          // multiple={true}
                          {...field}
                          options={designationList.map((list) => list.name)}
                          // getOptionLabel={(option) => option}
                          // defaultValue={[]}
                          // value={value || []}
                          value={designationValues}
                          onChange={(e, selectedOption) =>
                            handleDesignation(selectedOption)
                          }
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              label="Designation *"
                              placeholder="Seletct Designation"
                              error={Boolean(errors.designation && errors.designation)}
                              // helperText={error ? "Designation is required" : ""}
                            />
                          )}
                          fullWidth
                          margin="normal"
                        />
                      )}
                    />
                    <FormHelperText className="text-danger ml-0">
                      {errors.designation && errors.designation.message}
                    </FormHelperText>
                  </Grid>
                  <Grid item lg={12} md={12} sm={12} xs={12} className="mb-3">
                    <Controller
                      name="email"
                      control={control}
                      defaultValue=""
                      rules={{
                        required: "Mail Id is required",
                        validate: validateEmail,
                      }}
                      render={({ field }) => (
                        <TextField
                          variant="outlined"
                          label=" Mail Id *"
                          placeholder="Enter Mail Id"
                          fullWidth
                          type="text"
                          {...field}
                          error={Boolean(errors.email && errors.email)}
                        />
                      )}
                    />
                    <FormHelperText className="text-danger">
                      {errors.email && errors.email.message}
                    </FormHelperText>
                  </Grid>
                  <Grid item lg={12} md={12} sm={12} xs={12} className="mb-3">
                    <Controller
                      name="phoneNumber"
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
                          onKeyDown={(e) => validateNumberonly(e)}
                          inputProps={{ maxLength: 10 }}
                          error={Boolean(
                            errors.phoneNumber && errors.phoneNumber
                          )}
                        />
                      )}
                    />
                    <FormHelperText className="text-danger">
                      {errors.phoneNumber && errors.phoneNumber.message}
                    </FormHelperText>
                  </Grid>
                  <Grid item lg={12} md={12} sm={12} xs={12} className="mb-3">
                    {/* <Controller
                      name="sector"
                      control={control}
                      defaultValue=""
                      rules={{ required: true }}
                      render={({field, fieldState: { error }}) => (
                        <Autocomplete
                        {...field}
                        multiple={true}
                          disablePortal
                          id="combo-box-demo"
                          options={sectors.map((option) => option.name)}
                          onChange={(event, newValue) => handleSelectSector(newValue)}
                          value={selectOption}
                          renderInput={(params) => (
                            <TextField
                             
                              {...params}
                              label="Sector *"
                              placeholder="Select Sector"
                              error={!!error}
                              helperText={error ? "Sector is required" : ""}
                            />
                          )}
                          fullWidth
                          margin="normal"
                        />
                      )}
                    />
                    <FormHelperText className="text-danger ml-0">
                      {errors.sector && errors.sector.message}
                    </FormHelperText> */}
                    <Controller
                      name="sector"
                      control={control}
                      defaultValue=""
                      rules={{ required: true }}
                      render={({ field }) => (
                        <Autocomplete
                          {...field}
                          multiple
                          options={sectors.map((list) => list.name)}
                          // getOptionLabel={(option) => option.name}
                          // defaultValue={[]}
                          value={selectedValues}
                          onChange={(e, selectedOption) =>
                            handleSelectSector(selectedOption)
                          }
                          renderInput={(params) => (
                            <TextField
                              // value={selectedValues}
                              {...params}
                              label=" Sector *"
                              placeholder="Select Sector"
                              error={Boolean(errors.sector && errors.sector)}
                             
                            />
                          )}
                          fullWidth
                          margin="normal"
                        />
                      )}
                    />
                    <FormHelperText className="text-danger">
                      {errors.sector && "Select Focus is required"}
                    </FormHelperText>
                  </Grid>
                  <Grid item lg={12} md={12} sm={12} xs={12} className="mb-3">
                    <Controller
                      name="projectsHandling"
                      control={control}
                      defaultValue=""
                      rules={{ required: "Project is Required" }}
                      render={({ field }) => (
                        <Autocomplete
                          {...field}
                          multiple={true}
                          options={handlingProject.map((list) => list.service)}
                          // getOptionLabel={(option) => option}
                          value={projectSelectedValues}
                          onChange={(e, selectedOption) =>
                            handleSelectProject(selectedOption)
                          }
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              label="Project *"
                              placeholder="Seletct Project"
                              error={Boolean(errors.projectsHandling && errors.projectsHandling)}
                              // helperText={errors ? "Project is required" : ""}
                            />
                          )}
                          fullWidth
                          margin="normal"
                        />
                      )}
                    />
                    <FormHelperText className="text-danger ml-0">
                      {errors.projectsHandling &&
                        errors.projectsHandling.message}
                    </FormHelperText>
                  </Grid>
                  {/* <Grid item lg={12} md={12} sm={12} xs={12} className='mb-3'>
                    <div className="form-group mt-2">
                      <Controller name="companyLogo" control={control} defaultValue="" rules={{ required: 'Company Logo is required' }}
                        render={({ field }) =>
                          <MuiFileInput
                            {...field}
                            onChange={(e) => handleFileUpload(e, "companyLogo", "companyLogoName", setLogoValue)}
                            value={logoValue}
                            variant='outlined'
                            fullWidth
                            label="Company Logo *"
                            placeholder='Upload your Company Logo' />
                        } />
                      <FormHelperText className='text-danger'>{errors.companyLogo && errors.companyLogo.message}</FormHelperText>
                      <div>
                        <span className='font-sm'>Maximum 5 mb allowed (Accepted Formet jpeg,jpg,png) <span className='text-danger'>*</span></span>
                      </div>
                    </div>
                  </Grid> */}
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
export default Basicinfocoreteam;

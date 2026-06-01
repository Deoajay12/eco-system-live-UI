import {
  Autocomplete,
  Button,
  FormHelperText,
  Grid,
  TextField,
  FormLabel,
  Divider,
  InputAdornment,
  Box,
} from "@mui/material";
import React, { useContext, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import dayjs from "dayjs";
import { DemoContainer, DemoItem } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { MobileDatePicker } from "@mui/x-date-pickers/MobileDatePicker";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { StaticDatePicker } from "@mui/x-date-pickers/StaticDatePicker";
import DataContext from "../../../context/DataContext";
import notifyService from "../../../api/notifySerivce";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { FaArrowLeft } from "react-icons/fa6";
import Checkbox from "@mui/material/Checkbox";
import { useNavigate } from "react-router-dom";
import apiService from "../../../api/apiService";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import TodayIcon from "@mui/icons-material/Today";
import SearchableDropdown from "../event-details/SearchableDropdown";

const AdminSupportRaiseTicket = ({ name, createdfor }) => {
  debugger;
  const {
    VisuallyHiddenInput,
    setPageLoading,
    validateNumberonly,
    isWhitespace,
  } = useContext(DataContext);
  const navigator = useNavigate();
  let useId = localStorage.getItem("id");
  let Persona = localStorage.getItem("type");
  let roles = localStorage.getItem("role");
  const {
    handleSubmit,
    control,
    setValue,
    getValues,
    reset,
    clearErrors,
    formState: { errors },
  } = useForm({
    values: {
      attachments: [
        {
          id: 0,
          file: "",
          fileName: "",
          imageURL: "",
        },
      ],
    },
  });
  const {
    fields: photosFields,
    append: photosAppend,
    remove: photosRemove,
  } = useFieldArray({
    control,
    name: "attachments",
  });
  const [isIndividualChecked, setIsIndividualChecked] = useState(false);
  const handleCheckboxChange = () => {
    setIsIndividualChecked(!isIndividualChecked);
  };
  useDidMountEffect(() => {
    listCateApi();
    // groupListApi()
    serviceApi();
  }, []);
  const [categories, setCategories] = useState([]);
  const listCateApi = () => {
    apiService(`home/services?serviceName=`, "", "unauthget")
      .then((result) => {
        if (result && result.data) {
          setCategories(result.data);
        }
      })
      .catch((err) => {});
  };

  const [groupNameList, setGroupNameList] = useState([]);
  const groupListApi = () => {
    setGroupNameList([]);
    apiService("support/group/list", "", "get")
      .then((result) => {
        if (result && result.data && result.data.responsemodelList) {
          setGroupNameList(result.data.responsemodelList);
        }
      })
      .catch((err) => {});
  };
  const [checkedList, setCheckedList] = useState([]);
  const [indexValue, setIndexValue] = useState([]);
  const handleCheckGroup = (e, index, name) => {
    const { value, checked } = e.target;
    var num = Number(value);
    if (checked) {
      setCheckedList([...checkedList, value * 1]);
      setIndexValue([indexValue, index]);
      setSelectAnyOne(false);
    } else {
      setIndexValue((indexValue) =>
        indexValue.filter((item) => item !== index)
      );
      setCheckedList((checkedList) =>
        checkedList.filter((item) => item !== num)
      );
      if (checkedList.length === 0) {
        setCheckedList([]);
        setSelectAnyOne(true);
      } else {
        setSelectAnyOne(false);
      }
    }
    if (name === "Individual") {
      setIsIndividualChecked(!isIndividualChecked);
    }
  };
  const [isOpen, setIsOpen] = useState(false);
  const handleOffParticipantDropDown = (options) => {
    setIsOpen(false);
    var val = options;
    if (val !== "") {
      setValue("individualUserId", val.roleId);
      clearErrors("individualUserId");
    }
  };
  const [selectedCategory, setSelectedCategory] = useState(null);
  const handleSelect = (event, value) => {
    setValue("categoryName", value);
    clearErrors("categoryName");
    setSelectedCategory(value);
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
      if (event !== null) {
        if (event.target === undefined) {
          logoselecetdFile = event;
        } else {
          logoselecetdFile = event.target.files[0];
        }
        const maxFileSize = 5 * 1024 * 1024;
        if (logoselecetdFile) {
          if (logoselecetdFile.size < maxFileSize) {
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
                // setValue(filekey, ImageValue)
                // setValue(fileName, img_name)
                // setValue(fileURL, logourl1)
                if (arrayName !== "") {
                  setValue(`${arrayName}.${index}.${filekey}`, ImageValue);
                  setValue(`${arrayName}.${index}.${fileName}`, img_name);
                  setValue(`${arrayName}.${index}.${fileURL}`, logourl1);
                } else {
                  setValue(filekey, ImageValue);
                  setValue(fileName, img_name);
                  setValue(fileURL, logourl1);
                }
                clearErrors(filekey);
                clearErrors(fileName);
                clearErrors(fileURL);
                addPhotoDetails();
              };
            } else {
              notifyService(
                "danger",
                "File Format Invalid",
                "Please check your file format"
              );
            }
          } else {
            notifyService(
              "danger",
              "File Size Exceeded",
              `Maximum file size allowed is 5 MB`
            );
          }
        }
      }
    } else {
      notifyService("danger", "", "Only 5 Attachments are allowed");
    }
  };
  const addPhotoDetails = () => {
    photosAppend({
      id: 0,
      file: "",
      fileName: "",
      imageURL: "",
    });
  };
  const deletePhotos = (index) => {
    photosRemove(index);
  };
  const [selectAnyOne, setSelectAnyOne] = useState(false);
  const [assigneId, setAssigneId] = useState();
  const [createdId, setCreatedId] = useState();
  const [projectsId, setProjectsId] = useState();
  const onSubmit = (data) => {
    debugger;
    // if (checkedList.length > 0) {
    setPageLoading(true);
    // const categoryId = data.categoryName.id;
    // delete data.categoryName;
    // data.categoryId = categoryId;
    if (projectsId) {
      data.projectId = projectsId;
    }
    data.assignedUserId = assigneId;
    if (data.assignedUserName) {
      delete data.assignedUserName;
    }

    delete data.searchString;
    data.createdFor = createdId;
    debugger;

    // data.supportGroupIds = checkedList;
    const trimmedArray = trimEmptyObjects(data.attachments);
    data.attachments = trimmedArray;
    data.status = 1;
    data.type = name === "startup" ? 0 : 1;
    apiService("support/ticket/create", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result.data.responseStatus === "Success") {
          handleClear();
          handleCreate();
        }
      })
      .catch((err) => {});
    // } else {
    //   setSelectAnyOne(true)
    // }
  };

  const [service, setService] = useState([]);
  const [service1, setService1] = useState([]);
  const serviceApi = () => {
    apiService(`home/services?serviceName=`, "", "get")
      .then((result) => {
        if (result && result.data) {
          var projects = [];
          var projects1 = [];
          result.data.forEach((element) => {
            if (element.projects) {
              element.projects.forEach((project) => {
                projects.push(project.name);
                projects1.push(project);
              });
            }
          });
          setService1(projects1);
          setService(projects);
        }
      })
      .catch((err) => {
        console.error("Error fetching services:", err);
      });
  };
  const trimEmptyObjects = (arr) => {
    return arr.filter((obj) => obj.fileName !== "");
  };
  const onError = (error) => {
    console.log(error);
    if (checkedList.length === 0) {
      setSelectAnyOne(true);
    }
    notifyService("danger", "Error", "Please check mandatory fields");
  };
  const handleClear = () => {
    photosRemove();
    reset();
    // setSelectedCategory(null);
    setSelectedService(null);
    setSelectedOption(null);
    setSelectedAssign(null);
    setAssigneId(null);
    setCreatedId(null);
    // handleBackBtn()
  };
  const handleBackBtn = () => {
    navigator(`/admin/support/${name}/list`);
  };

  const handleCreate = () => {
    if(name === "team"){
    navigator("/admin/support/team/list");
  }else{
    navigator("/admin/support/startup/list");
  }
  };

  const [filteredOptions, setFilteredOptions] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [selectedOption, setSelectedOption] = useState(null);

  // Handle search input change
  const handleSearchChange = (event, value) => {
    const trimmedValue = value.trim();
    setSearchValue(value);

    if (trimmedValue !== "") {
      var req = {
        searchString: trimmedValue,
      };

      // Fetch filtered options based on search query
      apiService("user/search", req, "post")
        .then((result) => {
          if (result && result.data && result.data.responsemodelList) {
            setFilteredOptions(result.data.responsemodelList);
          }
        })
        .catch((err) => {
          console.error(err);
        });
    } else {
      setFilteredOptions([]);
    }
  };

  // Handle option selection
  const handleOptionSelect = (option) => {
    if (option) {
      setSelectedOption(option);
      setAssigneId(option.id);
      setValue("assignedUserName", option);
      clearErrors("assignedUserName");
      debugger;
    } else {
      setSelectedOption(null);
      setAssigneId(null);
      setValue("assignedUserName", null);
      clearErrors("assignedUserName");
      debugger;
    }
  };

  const [filterAssign, setFilterAssign] = useState([]);
  const [searchAssignValue, setSearchAssignValue] = useState("");
  const [selectedAssign, setSelectedAssign] = useState(null);

  const handleAssignSearch = (event, value) => {
    const trimmedAssignValue = value.trim();
    setSearchAssignValue(value);
    if (trimmedAssignValue !== "") {
      var req = {
        searchString: trimmedAssignValue,
      };
      apiService("user/details/search", req, "post")
        .then((result) => {
          if (result && result.data && result.data.userDetails) {
            setFilterAssign(result.data.userDetails);
          }
        })
        .catch((err) => {
          console.error(err);
        });
    } else {
      setFilterAssign([]);
    }
  };

  const handleOptionAssign = (option) => {
    if (option) {
      setSelectedAssign(option);
      setCreatedId(option.id);
      setValue("searchString", option);
      clearErrors("searchString");
    } else {
      setSelectedAssign(null);
      setCreatedId(null);
      setValue("searchString", null);
      clearErrors("searchString");
    }
  };

  const [selectedService, setSelectedService] = useState(null);
  const handleSelectService = (value) => {
    debugger;
    if (value !== "" && value !== null) {
      var project = service1.find((option) => option.name === value);
      setProjectsId(project.id);
      setValue("projectName", value);
      clearErrors("projectName");
      setSelectedService(value);
    } else {
      setProjectsId();
      setValue("projectName", "");
      clearErrors("projectName");
      setSelectedService("");
    }
  };

  return (
    <div>
      <div className="support-form-div mt-3">
        <div className="allticket-list">
          <Button className="back-btnss" onClick={handleBackBtn}>
            <FaArrowLeft />
            <span style={{ marginLeft: "5px" }}>Back</span>
          </Button>
        </div>
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <Grid
            container
            direction="row"
            alignItems="flex-start"
            justifyContent="center"
            spacing={5}
          >
            {/* <Grid item xs={12} sm={12}>
            
          </Grid> */}

            {/* <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>

              <div className="choose-group-div1">
                <div className="sup-title ">
                  <h4 className="mb-4">Choose Group to raise support</h4>
                  <div className="left-side-supp-div">
                    {
                      groupNameList.length > 0 && groupNameList.map((list, index) => (
                        <div className="suppo-lef-list">
                          <div>
                            <p className="mb-0">{list.name} </p>
                          </div>
                          <div>
                            <Checkbox
                              item={list}
                              value={list.id}
                              checked={checkedList.includes(list.id)}
                              onChange={e => handleCheckGroup(e, index, list.name)}
                              sx={{
                                "& .MuiSvgIcon-root": { fontSize: 22 },
                                "&.Mui-checked": { color: "#1C2655" },
                              }}
                            />
                          </div>
                        </div>
                      ))
                    }

                    {isIndividualChecked && (
                      <div>
                        <div className="support-title-field ">
                          <SearchableDropdown isOpen={isOpen} setIsOpen={setIsOpen} handleOffDropDown={handleOffParticipantDropDown} lblName="Search Individual Name" />
                         
                        </div>
                      
                      </div>
                    )}
                    <FormHelperText className="text-danger">
                      {errors.name && errors.name.message}
                    </FormHelperText>
                    {
                      selectAnyOne === true && (
                        <FormHelperText className="text-danger">
                          Select any one Group is required
                        </FormHelperText>
                      )
                    }
                  </div>
                </div>
            
              </div>
            </Grid> */}
            <Grid
              item
              xs={12}
              sm={12}
              md={8}
              lg={8}
              xl={8}
              sx={{ marginLeft: "10px" }}
            >
              <div className="choose-group-div2">
                <div className="sup-title mb-5">
                  <h4>Raise Support Ticket</h4>
                </div>

                <div className="support-title-field ">
                  <Controller
                    name="queryTitle"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Support Title is required",
                      validate: {
                        noWhitespace: (value) =>
                          !isWhitespace(value) || "Please Enter a valid Title",
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        placeholder="Please Enter Support Title"
                        fullWidth
                        type="text"
                        label="Support Title *"
                        {...field}
                        inputProps={{ maxLength: 120 }}
                      />
                    )}
                  />
                  <FormHelperText
                    style={{ color: "darkgray", textAlign: "end" }}
                  >
                    Max 120 Characters
                  </FormHelperText>
                  <FormHelperText className="text-danger">
                    {errors.queryTitle && errors.queryTitle.message}
                  </FormHelperText>
                </div>
                {/* <div className="support-title-field">
                  <Controller
                    name="categoryName"
                    control={control}
                    defaultValue=""
                    rules={{ required: "Support Category is required" }}
                    render={({ field }) => (
                      <Autocomplete
                        disableClearable
                        disablePortal
                        {...field}
                        value={selectedCategory}
                        onChange={handleSelect}
                        // options={categories}
                        options={categories.map((option) => option.name)}
                        // getOptionLabel={(option) => option.category}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            placeholder="Choose Support Category "
                            label="Support Category *"
                          />
                        )}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger m-0">
                    {errors.categoryName && errors.categoryName.message}
                  </FormHelperText>
                </div> */}
                {!selectedOption && (
                  <div className="support-title-field">
                    <Controller
                      name="projectName"
                      control={control}
                      defaultValue=""
                      rules={{ required: "Support Project is required" }}
                      render={({ field }) => (
                        <Autocomplete
                          disablePortal
                          {...field}
                          value={selectedService}
                          onChange={(event, value) =>
                            handleSelectService(value)
                          }
                          options={service}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              placeholder="Choose Support Project"
                              label="Support Project *"
                            />
                          )}
                        />
                      )}
                    />
                    <FormHelperText className="text-danger m-0">
                      {errors.projectName && errors.projectName.message}
                    </FormHelperText>
                  </div>
                )}
                {!selectedService && name === "team" && (
                  <div className="support-title-field">
                    <Controller
                      name="assignedUserName"
                      control={control}
                      defaultValue=""
                      rules={{ required: "Assign To is required" }}
                      render={({ field }) => (
                        <div>
                          <Autocomplete
                            {...field}
                            options={filteredOptions}
                            getOptionLabel={(option) => option.firstName || ""}
                            onChange={(event, value) =>
                              handleOptionSelect(value)
                            }
                            noOptionsText={
                              searchValue
                                ? "No matching results"
                                : "Type to search"
                            }
                            inputValue={searchValue}
                            onInputChange={handleSearchChange}
                            value={selectedOption || null}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                placeholder="Search Name"
                                fullWidth
                                label="Assign To *"
                                variant="outlined"
                              />
                            )}
                          />
                          <FormHelperText className="text-danger">
                            {errors.assignedUserName &&
                              errors.assignedUserName.message}
                          </FormHelperText>
                        </div>
                      )}
                    />
                  </div>
                )}
                {name !== "team" && (
                  <div className="support-title-field">
                    <Controller
                      name="searchString"
                      control={control}
                      defaultValue=""
                      rules={{
                        required:
                          "Name or Smartcard ID or Email is required",
                      }}
                      render={({ field }) => (
                        <div>
                          <Autocomplete
                            {...field}
                            options={filterAssign}
                            getOptionLabel={(option) => option.name || ""}
                            onChange={(event, value) =>
                              handleOptionAssign(value)
                            }
                            inputValue={searchAssignValue}
                            onInputChange={handleAssignSearch}
                            value={selectedAssign || null}
                            noOptionsText={
                              searchValue
                                ? "No matching results"
                                : "Type to search"
                            }
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                placeholder="Search by Name or Smartcard ID or Email"
                                fullWidth
                                label="Search by Name or Smartcard ID or Email *"
                                variant="outlined"
                              />
                            )}
                          />
                          <FormHelperText className="text-danger">
                            {errors.searchString && errors.searchString.message}
                          </FormHelperText>
                        </div>
                      )}
                    />
                  </div>
                )}
                <div className="support-title-field">
                  <Controller
                    name="queryDesc"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Support Description is required",
                      validate: {
                        noWhitespace: (value) =>
                          !isWhitespace(value) ||
                          "Please enter a valid Description",
                        maxLength: (value) =>
                          value.length <= 500 || "Max 500 characters",
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        id="outlined-multiline-static"
                        placeholder="Please Enter Support Description"
                        fullWidth
                        multiline
                        {...field}
                        rows={6}
                        defaultValue=""
                        label="Support Description *"
                        inputProps={{ maxLength: 500 }}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.queryDesc && errors.queryDesc.message}
                  </FormHelperText>
                </div>

                {/* <div className='input_background mb-4'>
                  <Box sx={{ maxHeight: '500px' }}>
                    <SearchableDropdown isOpen={isOpen} setIsOpen={setIsOpen} handleOffDropDown={handleOffParticipantDropDown} lblName="Search Name" />
                  </Box>

                  {
                      checkValue === true && (
                        <FormHelperText className="text-danger">
                          Name is required
                        </FormHelperText>
                      )
                    }

                </div> */}
                <div className="support-title-field">
                  {/* <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DemoItem>
                    <DatePicker
                      defaultValue={dayjs("2022-04-17")}
                      label="Set Duration"
                    />
                  </DemoItem>
                </LocalizationProvider> */}
                  {/* <Controller
                    // name={`duration`}
                    name="duration"
                    control={control}
                    defaultValue=""
                    rules={{ required: "Duration is required" }}
                    render={({ field }) => (
                      <TextField
                        placeholder="Please Enter Duration Days"
                        fullWidth
                        {...field}
                        label="Set Duration (Days)"
                        onKeyDown={(e) => validateNumberonly(e)}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <TodayIcon />
                            </InputAdornment>
                          ),
                          maxLength: 3
                        }}
                      />
                    )}
                  /> */}
                  <Controller
                    name="duration"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Duration is required",
                      maxLength: {
                        value: 3,
                        message: "Maximum 3 digits allowed",
                      },
                      pattern: {
                        value: /^[0-9]+$/,
                        message: "Only numbers are allowed",
                      },
                    }}
                    render={({ field, fieldState: { error } }) => (
                      <TextField
                        {...field}
                        placeholder="Please Enter Duration Days"
                        fullWidth
                        label="Set Duration (Days) *"
                        onKeyDown={(e) => validateNumberonly(e)}
                        inputProps={{
                          maxLength: 3,
                        }}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <TodayIcon />
                            </InputAdornment>
                          ),
                        }}
                      />
                    )}
                  />

                  <FormHelperText className="text-danger">
                    {errors.duration && errors.duration.message}
                  </FormHelperText>
                </div>
                <div className="photo-attach-field">
                  <div className="form-group m-0 ">
                    <div className="d-flex align-items-center mb-3">
                      <FormLabel shrink="true" className="input_Lable">
                        <span className="thick-blue">
                          {" "}
                          Attachments (Optional) Maximum 5 mb allowed doc
                          (Accepted Format: jpeg, jpg, png)
                        </span>
                      </FormLabel>
                    </div>

                    <div className="d-flex">
                      {photosFields.map((field, index) => (
                        <div key={index}>
                          {index < 5 && (
                            <Controller
                              name={`attachments.${index}.imageURL`}
                              control={control}
                              defaultValue=""
                              rules={{
                                required: false,
                              }}
                              render={({ field }) => (
                                <>
                                  <Button
                                    {...field}
                                    fullWidth
                                    className="imgupload_div"
                                    component="label"
                                    size="small"
                                    onChange={(e) =>
                                      handleFileUpload(
                                        e,
                                        "file",
                                        "fileName",
                                        "imageURL",
                                        "attachments",
                                        index
                                      )
                                    }
                                  >
                                    {getValues(
                                      `attachments.${index}.imageURL`
                                    ) ? (
                                      <>
                                        <div className="">
                                          <img
                                            src={getValues(
                                              `attachments.${index}.imageURL`
                                            )}
                                            className="vehicle_logo"
                                            alt={`attachments.${index}.fileName`}
                                            style={{
                                              width: "67px",
                                              height: "67px",
                                              objectFit: "contain",
                                              border: "1px solid gainsboro",
                                              borderRadius: " 5px",
                                            }}
                                          />
                                        </div>
                                      </>
                                    ) : (
                                      <div className="disPhotos">
                                        <VisuallyHiddenInput type="file" />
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
                                    <div></div>
                                  </Button>
                                  {getValues(
                                    `attachments.${index}.imageURL`
                                  ) && (
                                    <div className="text-center">
                                      <DeleteForeverIcon
                                        color="error"
                                        style={{ cursor: "pointer" }}
                                        onClick={() => deletePhotos(index)}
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
                <div className="sup-act-btns text-center mt-3">
                  <Button className="clear-btn-query" onClick={handleClear}>
                    Clear
                  </Button>
                  <Button className="create-btn-query ml-3" type="submit">
                    Create
                  </Button>
                </div>
              </div>
            </Grid>
          </Grid>
        </form>
      </div>
    </div>
  );
};

export default AdminSupportRaiseTicket;

import {
  Autocomplete,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Grid,
  Menu,
  MenuItem,
  Radio,
  RadioGroup,
  Switch,
  TextField,
} from "@mui/material";
import React, { useContext, useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
// import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import { FaArrowLeft } from "react-icons/fa6";
import DataContext from "../../../context/DataContext";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { DatePicker, TimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import notifyService from "../../../api/notifySerivce";
import apiService from "../../../api/apiService";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import axios from "axios";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchableDropdown from "./SearchableDropdown";
import { useParams } from "react-router-dom";
import cryptodecryptJS from "../../../hooks/cryptodecryptJS";
import cryptoJS from "../../../hooks/cryptoJS";
import Viewimage from "../../../api/Viewimage";
import { FaInfoCircle } from "react-icons/fa";
import ReactQuill from "react-quill";
import { formats } from "./EditorToolbar";
import CloudDoneIcon from "@mui/icons-material/CloudDone";

const today = dayjs();
const tomorrow = dayjs().add(0, "day");
const AdminEventAdd = ({ listApi }) => {
  const urlPattern =
    /^(https?:\/\/)?(www\.)?([a-zA-Z0-9.-]+)\.[a-zA-Z]{2,6}(:[0-9]{1,5})?(\/.*)?$/;
  const { id } = useParams();
  let eventId;
  if (id !== undefined) {
    eventId = atob(id);
  }
  const {
    navigator,
    validateNumberonly,
    setPageLoading,
    VisuallyHiddenInput,
    toolbarOptions,
    isWhitespace,
    validateEmail,
    linkedInPattern,
    validatePhoneNumber,
  } = useContext(DataContext);

  const [formData, setFormData] = useState({});
  const [publishBtn, setPublishBtn] = useState(false);
  const {
    handleSubmit,
    control,
    setValue,
    reset,
    clearErrors,
    getValues,
    setError,
    formState: { errors },
  } = useForm({ values: formData, mode: "onChange" });
  useDidMountEffect(() => {
    getEventCategoryList();
    getEventServiceList();
    getParsonaList();
    dropdownApi();
    userNameEmailGet();
    if (eventId) {
      getApi(eventId);
    }
  }, []);
  const [searchAble, setSearchAble] = useState(false);
  useDidMountEffect(() => {
    setSearchAble(true);
  }, [searchAble]);
  const [district, setDistrict] = useState([]);
  const dropdownApi = () => {
    const req = {
      lang: "ENG",
    };
    apiService(`home/district/list1`, req, "post")
      .then((result) => {
        if (result && result.data && result.data.districts) {
          var values = result.data.districts;
          setDistrict(values);
        }
      })
      .catch((err) => {});
  };
  const handleSelectDistrict = (value) => {
    setValue("district", value);
    clearErrors("district");
  };
  const [publishId, setPublishId] = useState(0);
  const getApi = (val) => {
    setPageLoading(true);
    apiService(`event/get?id=${val}`, "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result && result.data) {
          var data = result.data;
          data.paid = data.paid === true ? "paid" : "free";
          data.feedTop = data.feedTop === true ? "true" : "false";
          data.eventType = data.eventType === "open" ? "open" : "closed";
          if (data.id) {
            setPublishId(data.id);
          }
          if (data.imageName) {
            data.imageUrl = data.imageName;
          }
          if (data.startDate) {
            data.startDate = dayjs(data.startDate, "YYYY-MM-DD");
          }
          if (data.endDate) {
            data.endDate = dayjs(data.endDate, "YYYY-MM-DD");
          }

          data.registrationEndDate = dayjs(
            data.registrationEndDate,
            "YYYY-MM-DD"
          );
          if (data.startTime) {
            data.startTime = dayjs(data.startTime, "HH:mm");
          }
          if (data.endTime) {
            data.endTime = dayjs(data.endTime, "HH:mm");
          }
          if (data.managementTeam) {
            data.managementTeam.forEach((element) => {
              if (element.email) {
                element.email = element.email;
              }
            });
          }
          if (data.publish) {
            setPublishBtn(data.publish);
          }

          if (data.mode === "Offline") {
            data.venueId = data.venue;
            getVenusNameList();
          }
          if (data.amount == 0) {
            data.amount = "";
          }
          // data.paid = data.paid === true ? true : false
          setFormData(data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const formatDateTime = (dateString) => {
    return dayjs(dateString).format("DD/MM/YYYY HH:mm");
  };
  const handleEventMode = (value) => {
    setValue("mode", value);
    setValue("venue", "");
    setValue("mapLink", "");
    setValue("district", "");
    setValue("meetLink", "");
    clearErrors("mode");
    if (value === "Offline") {
      getVenusNameList();
    }
  };
  const handleFeeMode = (value) => {
    setValue("paid", value);
    clearErrors("paid");
    if (value === "free") {
      setValue("amount", "");
      clearErrors("amount");
    }
  };

  const handleTypeMode = (value) => {
    setValue("eventType", value);
    clearErrors("eventType");
  };

  const handleFeedMode = (value) => {
    setValue("feedTop", value);
    clearErrors("feedTop");
  };

  // const [startdate, setStartDate] = useState(null)
  const handleStartDateFormat = (newValue) => {
    setStartDate(newValue);
    setValue("startDate", newValue);
    clearErrors("startDate");
    // const datePart = newValue.format('YYYY-MM-DD');
  };
  // const [enddate, setEndDate] = useState(null)
  const handleEndDateFormat = (newValue) => {
    setEndDate(newValue);
    setValue("endDate", newValue);
    clearErrors("endDate");
    // const datePart = newValue.format('YYYY-MM-DD');
  };

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [registrationDate, setregistrationDate] = useState(null);
  const [selectedDate, setSelectedDate] = useState(false);
  const handleStartDateChange = (newValue) => {
    if (endDate && dayjs(newValue).isAfter(endDate)) {
      notifyService("danger", "Start Date cannot be after End Date");
      setError("startDate", {
        type: "manual",
        message: "Start Date cannot be after End Date",
      });
      setSelectedDate(true);
    } else {
      setStartDate(newValue);
      setValue("startDate", newValue);
      clearErrors("startDate");
      setSelectedDate(false);
    }
  };

  const handleEndDateChange = (newValue) => {
    if (startDate && dayjs(newValue).isBefore(startDate)) {
      notifyService("danger", "End Date cannot be before Start Date");
      setError("endDate", {
        type: "manual",
        message: "End Date cannot be before Start Date",
      });
      setSelectedDate(true);
    } else {
      setEndDate(newValue);
      setValue("endDate", newValue);
      clearErrors("endDate");
      setSelectedDate(false);
    }
  };
  const [seachValue, setSearchValue] = useState("");
  const handleRegistrationDateChange = (newValue) => {
    if (endDate && dayjs(newValue).isAfter(endDate)) {
      notifyService("danger", "Registration Date cannot be after End Date");
      setError("registrationEndDate", {
        type: "manual",
        message: "Registration Date cannot be after End Date",
      });
      setSelectedDate(true);
    } else {
      setregistrationDate(newValue);
      setValue("registrationEndDate", newValue);
      clearErrors("registrationEndDate");
      setSelectedDate(false);
    }
  };

  const [regdate, setRegdate] = useState(null);
  const handleRegDateFormat = (newValue) => {
    const today = dayjs();

    // if (dayjs(newValue).isBefore(today, 'day')) {
    //   setError('registrationEndDate', {
    //     type: 'manual',
    //     message: 'Registration End Date cannot be in the past',
    //   });
    // } else {
    setRegdate(newValue);
    setValue("registrationEndDate", newValue);
    clearErrors("registrationEndDate");
    // }
  };

  const [startTime, setStartTime] = useState(null);
  const handleStartTimeFormat = (newValue) => {
    setStartTime(newValue);
    setValue("startTime", newValue);
    clearErrors("startTime");
  };
  const [endTime, setEndTime] = useState(null);
  const handleEndTimeFormat = (newValue) => {
    if (
      startDate &&
      endDate &&
      dayjs(startDate).isSame(dayjs(endDate), "day")
    ) {
      if (
        startTime &&
        (dayjs(newValue).isBefore(startTime) ||
          dayjs(newValue).isSame(startTime))
      ) {
        notifyService(
          "danger",
          "End Time cannot be the same as or before Start Time on the same date"
        );
        setError("endTime", {
          type: "manual",
          message: "End Time cannot be the same as or before Start Time",
        });
        return;
      }
    }
    setEndTime(newValue);
    setValue("endTime", newValue);
    clearErrors("endTime");
  };

  const [open, setOpen] = useState(false);
  const [viewImage, setViewImage] = useState("");
  const [viewImageName, setViewImageName] = useState("");
  const handleClickOpen = (value, name) => {
    setViewImage(value);
    setViewImageName(name);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  let logoselecetdFile = "";
  const handleFileUpload = (event, filekey, fileName, fileUrl, format) => {
    if (event !== null) {
      if (event.target === undefined) {
        logoselecetdFile = event;
      } else {
        logoselecetdFile = event.target.files[0];
      }
      const maxFileSize = 5 * 1024 * 1024; // 5MB in bytes
      if (logoselecetdFile) {
        if (logoselecetdFile.size < maxFileSize) {
          var reader = new FileReader();
          var imagetype = logoselecetdFile.type;
          var imagedatatype = imagetype.split("/");
          var img_crt_type = imagedatatype[1];
          if (
            (format === "file" &&
              (img_crt_type === "jpeg" ||
                img_crt_type === "jpg" ||
                img_crt_type === "png" ||
                img_crt_type === "pdf")) ||
            (format === "image" &&
              (img_crt_type === "jpeg" ||
                img_crt_type === "jpg" ||
                img_crt_type === "png"))
          ) {
            var currentImageName = getValues(fileName);
            if (
              currentImageName &&
              currentImageName !== logoselecetdFile.name
            ) {
              notifyService(
                "success",
                "Image Updated",
                "The image has been successfully changed."
              );
            }
            setValue(filekey, "");
            setValue(fileName, "");
            setValue(fileUrl, "");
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
              setValue(fileUrl, logourl1);
              clearErrors(filekey);
              clearErrors(fileName);
              clearErrors(fileUrl);
              //
              // clearErrors('dpiitCertificateName')
            };
          } else {
            notifyService(
              "danger",
              "File Format Invalided",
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
  };
  const [eventCategoryList, setEventCategoryList] = useState([
    "category 1",
    "category 2",
  ]);
  const getEventCategoryList = () => {
    apiService(`home/category/list?type=${"event"}`, "", "unauthget")
      .then((result) => {
        if (result && result.data && result.data.categories) {
          setEventCategoryList(result.data.categories);
        }
      })
      .catch((err) => {});
  };
  const handleSelectEventCategory = (value) => {
    setValue("category", value);
    clearErrors("category");
  };

  const [eventServiceList, setEventServiceList] = useState([]);
  const getEventServiceList = () => {
    apiService(`home/service/list`, "", "unauthget")
      .then((result) => {
        if (result && result.data && result.data.services) {
          setEventServiceList(result.data.services);
        }
      })
      .catch((err) => {});
  };
  const handleSelectEventService = (value) => {
    setValue("service", value);
    clearErrors("service");
  };

  const [eventVenueList, setEventVenueList] = useState([]);
  const getVenusNameList = () => {
    apiService(`venue/list`, {}, "post")
      .then((result) => {
        if (result && result.data && result.data.venues) {
          let data = [];
          result.data.venues.forEach((element) => {
            data.push(element);
          });
          const val = {
            id: 0,
            name: "Add Venue",
            location: "",
            pincode: "",
            mapLink: "",
          };
          data.push(val);
          setEventVenueList(data);
        } else {
          let data = [];
          const val = {
            id: 0,
            name: "Add Venue",
            location: "",
            pincode: "",
            mapLink: "",
          };
          data.push(val);
          setEventVenueList(data);
        }
      })
      .catch((err) => {});
  };
  const handleSelectEventVenue = (value) => {
    var data = eventVenueList.filter((list) => list.name === value);

    setValue("venueId", data[0].name);
    clearErrors("venueId");
    setValue("location", data[0].location);
    clearErrors("location");
    setValue("pincode", data[0].pincode);
    clearErrors("pincode");
    setValue("mapLink", data[0].mapLink);
    clearErrors("mapLink");
  };
  const [participantRoleList, setParticipantRoleList] = useState([]);
  const getParsonaList = () => {
    axios
      .get("/json/profiledetails.json", "")
      .then((result) => {
        if (result.data) {
          setParticipantRoleList(result.data);
        }
      })
      .catch((err) => {});
  };

  const [fullWidth, setFullWidth] = React.useState(true);
  const [maxWidth, setMaxWidth] = React.useState("sm");
  const [mapOpen, setMapOpen] = useState(false);
  const handleModalOpen = () => {
    setMapOpen(true);
  };
  const handleModalClose = () => {
    setMapOpen(false);
  };
  // const participantRoleLists = [
  //   { id: 1, name: "Aadukalam", email: "test1@gmail.com" },
  //   { id: 2, name: "Coffee w Collector", email: "test2@gmail.com" },
  //   { id: 3, name: "Hackathons", email: "test3@gmail.com" },
  // ];
  const [participantRoleLists, setParticipantRoleLists] = useState([]);
  const userNameEmailGet = () => {
    setPageLoading(true);
    apiService(`user/details/list`, "", "get")
      .then((result) => {
        setPageLoading(false);
        setParticipantRoleLists(result.data.userDetails);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const onSubmit = (data, isPublish = false) => {
    const today = dayjs();
    const isStartDateValid =
      data.startDate &&
      (data.startDate.isSame(today, "day") || data.startDate.isAfter(today));
    const isEndDateValid =
      data.endDate &&
      (data.endDate.isSame(today, "day") ||
        data.endDate.isAfter(data.startDate));
    if (data.managementTeam) {
      data.managementTeam.forEach((ele) => {
        if (ele.email) {
          ele.email = cryptoJS(ele.email.toLowerCase());
          console.log(ele.email, "email");
        }
      });
    }
    if (data.startDate) {
      data.startDate = data.startDate.format("YYYY-MM-DD");
    }
    if (data.endDate) {
      data.endDate = data.endDate.format("YYYY-MM-DD");
    }
    if (data.registrationEndDate) {
      data.registrationEndDate = data.registrationEndDate.format("YYYY-MM-DD");
    }
    if (data.startTime) {
      data.startTime = data.startTime.format("HH:mm");
    }
    if (data.endTime) {
      data.endTime = data.endTime.format("HH:mm");
    }
    if (
      data.registrationEndDate &&
      data.endDate &&
      dayjs(data.registrationEndDate).isAfter(dayjs(data.endDate))
    ) {
      notifyService(
        "danger",
        "Registration end date cannot be greater than the event end date."
      );
      return;
    }
    var cateValue = eventCategoryList.filter(
      (list) => list.category === data.category
    );
    data.categoryId = cateValue[0].id;
    data.paid = data.paid === "paid" ? true : false;
    data.feedTop = data.feedTop === "true" ? true : false;
    data.eventType = data.eventType === "open" ? "open" : "closed";
    data.publish = publishBtn;
    console.log(data);
    if (selectedDate === true) {
      notifyService("danger", "Please select a Valid Date");
      return;
    }
    if (data.endDate && dayjs(data.endDate).isBefore(dayjs(data.startDate))) {
      notifyService("danger", "End Date cannot be before Start Date");
      return;
    }
    if (data.startDate === data.endDate && data.startTime && data.endTime) {
      if (
        dayjs(data.endTime, "HH:mm").isBefore(dayjs(data.startTime, "HH:mm")) ||
        dayjs(data.endTime, "HH:mm").isSame(dayjs(data.startTime, "HH:mm"))
      ) {
        notifyService(
          "danger",
          "End Time must be after Start Time when both dates are the same."
        );
        return;
      }
    }

    if (data.mapLink) {
      data.mapLink = data.mapLink
        .replace(/ width="[^"]*"/g, "")
        .replace(/ height="[^"]*"/g, "");
    }
    setPageLoading(true);
    apiService("event/save", data, "post")
      .then((result) => {
        debugger;
        setPageLoading(false);
        if (result?.data?.id) {
          setPublishId(result.data.id);
        }
        if (result && result.data && result.data.responseStatus === "Success") {
          debugger;
          if (isPublish == true) {
            publishEvent();
          }
          if (isPublish == false) {
            notifyService("success", `Successfully Saved`);
          }

          getApi(result.data.id);
          handlDiscard();
          listApi();
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  // const handlePublish = (e) => {
  //   e.preventDefault();
  //   const data = getValues();
  //   ;
  //   onSubmit(data, true);
  // };

  const handlePublish = (e) => {
    e.preventDefault();
    handleSubmit((data) => {
      onSubmit(data, true);
    }, onError)();
  };

  const publishEvent = () => {
    const req = { id: publishId, type: "event" };
    setPageLoading(true);
    apiService("publish", req, "post")
      .then((res) => {
        setPageLoading(false);
        if (res?.data?.id) {
          setPublishId(res.data.id);
        }
        if (res?.data?.responseStatus === "Success") {
          handlDiscard();
          listApi();
          notifyService("success", `Successfully Saved and Published`);
        }
      })
      .catch((err) => {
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
  const handlDiscard = () => {
    reset();
    navigator("admin/event/list");
  };
  // const backBtn = () => {
  //   reset()
  //   navigator('admin/event/list')
  // }

  const [content, setContent] = useState("");
  const handleContentChange = (value) => {
    setContent(value);
    setValue("description", value, { shouldValidate: true });
  };

  const {
    fields: participantFields,
    append: participantrAppend,
    remove: participantRemove,
  } = useFieldArray({
    control,
    name: "specialParticipants",
  });
  if (participantFields.length === 0) {
    participantrAppend();
  }

  const {
    fields: managementFields,
    append: managementAppend,
    remove: managementRemove,
  } = useFieldArray({
    control,
    name: "managementTeam",
  });
  if (managementFields.length === 0) {
    managementAppend();
  }
  const addParticipantBtn = () => {
    participantrAppend({
      id: 0,
      name: "",
      email: "",
      organization: "",
      phone: "",
      linkedIn: "",
    });
  };
  const [isOpen, setIsOpen] = useState(false);
  const handleOffParticipantDropDown = (options) => {
    setIsOpen(false);
    var val = options;
    if (val !== "") {
      var getFrom = getValues("specialParticipants");
      if (getFrom.length === 1 && getFrom[0].name === "") {
        setValue(`specialParticipants.${0}.id`, 0);
        setValue(`specialParticipants.${0}.userId`, val.id);
        setValue(`specialParticipants.${0}.name`, val.firstName);
        setValue(`specialParticipants.${0}.organization`, val.organizationName);
        setValue(`specialParticipants.${0}.role`, val.persona);
        setValue(`specialParticipants.${0}.linkedIn`, val.linkedIn);
      } else {
        participantrAppend({
          id: 0,
          userId: val.id,
          name: val.firstName,
          organization: val.organizationName,
          role: val.persona,
          linkedIn: val.linkedIn,
        });
      }
    }
  };
  const handleSelectParticipantRole = (value, index) => {
    setValue(`specialParticipants.${index}.role`, value);
    clearErrors(`specialParticipants.${index}.role`);
  };
  const handleParticipantDelete = (index) => {
    var id = getValues(`specialParticipants.${index}.id`);

    if (id !== 0 && id !== undefined) {
      apiService(`event/participantes/remove?id=${id}`, "", "delete").then(
        (result) => {
          if (result && result.data) {
            notifyService("success", `Successfully Deleted`);
            participantRemove(index);
            var Teams = getValues();
            setFormData(Teams);
          }
        }
      );
    } else {
      participantRemove(index);
      var Teams = getValues();
      setFormData(Teams);
    }
  };

  const addManagementBtn = () => {
    managementAppend({
      id: 0,
      userId: 0,
      name: "",
      email: "",
      role: "",
    });
  };
  const [isManOpen, setIsManOpen] = useState(false);
  const handleOffManagementDropDown = (options) => {
    setIsManOpen(false);
    var val = options;

    if (val !== "" && val.id !== "") {
      var getFrom = getValues("managementTeam");
      var emaildecrypt = cryptodecryptJS(val.email);
      if (getFrom.length === 1 && getFrom[0].name === "") {
        setValue(`managementTeam.${0}.id`, 0);
        setValue(`managementTeam.${0}.userId`, val.id);
        setValue(`managementTeam.${0}.name`, val.firstName);
        setValue(`managementTeam.${0}.email`, emaildecrypt);
        setValue(`managementTeam.${0}.role`, val.role);
      } else {
        managementAppend({
          id: 0,
          userId: val.id,
          name: val.firstName,
          email: emaildecrypt,
          role: val.role,
        });
      }
    }
  };
  const handleSelectManagementTeamRole = (value, index) => {
    setValue(`managementTeam.${index}.role`, value);
    clearErrors(`managementTeam.${index}.role`);
  };

  // const handleSelectManagementTeamMail = (value, index) => {
  //   setValue(`managementTeam.${index}.email`, value);
  //   clearErrors(`managementTeam.${index}.email`);
  // }

  const [selectedParticipant, setSelectedParticipant] = useState({});
  const [selected, setSelected] = useState("");

  // const handleSelectManagementTeamName = (selectedOption, index) => {
  //   if (!selectedOption) {
  //     setSelectedParticipant(prev => {
  //       const updated = { ...prev };
  //       delete updated[index];
  //       return updated;
  //     });
  //     setValue(`managementTeam.${index}.name`, "");
  //     setValue(`managementTeam.${index}.email`, "");
  //     return;
  //   }

  //   setSelectedParticipant(prev => ({ ...prev, [index]: selectedOption }));
  //   setValue(`managementTeam.${index}.name`, selectedOption.name);
  //   setValue(`managementTeam.${index}.email`, selectedOption.email); // set email directly
  //   clearErrors(`managementTeam.${index}.email`)
  // };
  const handleSelectManagementTeamName = (selectedOption, index) => {
    debugger;
    if (!selectedOption) {
      setSelectedParticipant((prev) => {
        const updated = { ...prev };
        delete updated[index];
        return updated;
      });

      setValue(`managementTeam.${index}.userId`, "");
      setValue(`managementTeam.${index}.name`, "");
      setValue(`managementTeam.${index}.email`, "");
      return;
    }

    setSelectedParticipant((prev) => ({ ...prev, [index]: selectedOption }));

    setValue(`managementTeam.${index}.userId`, selectedOption.id);
    setValue(`managementTeam.${index}.name`, selectedOption.name); // <-- Include name
    setValue(`managementTeam.${index}.email`, selectedOption.email);
    clearErrors(`managementTeam.${index}.email`);
  };

  const handleSelectManagementTeamMail = (selectedEmail, index) => {
    setValue(`managementTeam.${index}.email`, selectedEmail);
  };
const [openDelModal, setOpenDelModal] = useState(false)
const [openDelIndex, setOpenDelIndex] = useState(0)
const [openDelId, setOpenDelId] = useState(null); 

  const handleManagementModal = (index) => {
    var id = getValues(`managementTeam.${index}.id`);
    setOpenDelIndex(index)
    setOpenDelId(id)
    if (id !== 0 && id !== undefined) {
      setOpenDelModal(true)
    } else {
      managementRemove(index);
      var Teams = getValues();
      setFormData(Teams);
    }
  };
  const handleDelCloseModal = () =>{
    setOpenDelModal(false)
   }
  const handleManagementDelete = () => {
    if (openDelId  !== 0 && openDelId  !== undefined) {
      apiService(`event/management/remove?id=${openDelId }`, "", "delete").then(
        (result) => {
          if (result && result.data) {
            notifyService("success", `Successfully Deleted`);
            handleDelCloseModal()
            managementRemove(openDelIndex);
            var Teams = getValues();
            setFormData(Teams);
            debugger
            
          }
        }
      );
  };
}
  return (
    <main className="event_add_section">
      <div className="event_add_header mb-4">
        <div className="d-flex w-100 align-items-center">
          <div>
            <p className="back-btns mb-0" onClick={handlDiscard}>
              <FaArrowLeft />
              <span style={{ marginLeft: "5px" }}>Back</span>
            </p>
          </div>
          {eventId ? (
            <div className="m-auto">
              <h4 className="font-color-black">{formData.title}</h4>
            </div>
          ) : (
            <div className="m-auto">
              <h4 className="font-color-black"> Create Event</h4>
            </div>
          )}
        </div>
      </div>
      <p className="font-color-black">Event Details</p>
      <div className="">
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <div className="event_add_details_div mb-4">
            <Grid container spacing={3}>
              <Grid item lg={4} md={4} sm={12} xs={12} className="mb-3">
                <div className="input_background">
                  <Controller
                    name="title"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Event Title is required",
                      validate: {
                        noWhitespace: (value) =>
                          !isWhitespace(value) || "WhiteSpace not allowed",
                      },
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Event Title *"
                        placeholder="Please Enter Event Title"
                        fullWidth
                        type="text"
                        {...field}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.title && errors.title.message}
                  </FormHelperText>
                </div>
                {/* <div className='input_background mb-4'>
                  <Controller
                    name="description"
                    control={control}
                    defaultValue=""
                    rules={{ required: "Event Description is required" }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Event Description *"
                        placeholder="Please Enter Event Description"
                        fullWidth
                        type="text"
                        {...field}
                        multiline
                        rows={4}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.description && errors.description.message}
                  </FormHelperText>
                </div> */}
              </Grid>
              <Grid item lg={4} md={4} sm={12} xs={12} className="mb-3">
                <div className="input_background">
                  <Controller
                    name="mode"
                    control={control}
                    defaultValue=""
                    rules={{ required: "Event Mode is required" }}
                    render={({ field }) => (
                      <FormControl>
                        <FormLabel> Choose Event Mode *</FormLabel>
                        <RadioGroup
                          row
                          {...field}
                          onChange={(e) => handleEventMode(e.target.value)}
                        >
                          <FormControlLabel
                            value={"Online"}
                            control={<Radio />}
                            label="Online"
                          />
                          <FormControlLabel
                            value={"Offline"}
                            control={<Radio />}
                            label="Offline"
                          />
                        </RadioGroup>
                      </FormControl>
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.mode && errors.mode.message}
                  </FormHelperText>
                </div>
              </Grid>
              <Grid item lg={4} md={4} sm={12} xs={12} className="mb-3">
                <div className="input_background">
                  <Controller
                    name="eventType"
                    control={control}
                    defaultValue=""
                    rules={{ required: "Registration Type is required" }}
                    render={({ field }) => (
                      <FormControl>
                        <FormLabel>Registration Type *</FormLabel>
                        <RadioGroup
                          row
                          {...field}
                          onChange={(e) => handleTypeMode(e.target.value)}
                        >
                          <FormControlLabel
                            value={"open"}
                            control={<Radio />}
                            label="Open for ALL"
                          />
                          <FormControlLabel
                            value={"closed"}
                            control={<Radio />}
                            label="Requires Approval"
                          />
                        </RadioGroup>
                      </FormControl>
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.eventType && errors.eventType.message}
                  </FormHelperText>
                </div>
              </Grid>
              <Grid item lg={6} md={6} sm={12} xs={12} className="mb-3">
                <div className="input_background">
                  {getValues("imageName") ? (
                    <>
                      <label>
                        Upload Event Banner
                        <span className="text-danger ml-1">*</span>
                      </label>
                      <div className="row">
                        <Grid
                          item
                          lg={6}
                          md={6}
                          sm={12}
                          xs={12}
                          className="mb-3 text-center"
                        >
                          <Controller
                            name="imageName"
                            control={control}
                            defaultValue=""
                            rules={{ required: "Event Banner is required" }}
                            render={({ field }) => (
                              <Button
                                component="label"
                                variant="contained"
                                color="success"
                                {...field}
                                sx={{
                                  width: "90%",
                                  fontSize: "11px",
                                  textTransform: "none",
                                  padding: "8px 0px",
                                }}
                                onChange={(e) =>
                                  handleFileUpload(
                                    e,
                                    "image",
                                    "imageName",
                                    "imageUrl",
                                    "image"
                                  )
                                }
                                startIcon={<CloudDoneIcon />}
                                href="#file-upload"
                              >
                                Uploaded ( Click to Change)
                                <VisuallyHiddenInput type="file" />
                              </Button>
                            )}
                          />
                        </Grid>
                        <Grid
                          item
                          lg={6}
                          md={6}
                          sm={12}
                          xs={12}
                          className="mb-3"
                        >
                          <Button
                            className="c-pointer ml-2 preview-muibutton"
                            size="medium"
                            sx={{ width: "90%" }}
                            variant="outlined"
                            onClick={() =>
                              handleClickOpen(
                                getValues("image"),
                                getValues("imageUrl")
                              )
                            }
                          >
                            Preview
                          </Button>
                        </Grid>
                      </div>
                      <div>
                        <span
                          className="fn-12   mt-1 "
                          style={{ fontSize: "12px" }}
                        >
                          Recommended Pixel ( 1920 X 1080) Max size upto 5mb
                          Accepted Format: jpeg, jpg, png
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="form-group mt-2">
                      <Controller
                        name="imageName"
                        control={control}
                        defaultValue=""
                        rules={{ required: "Event Banner is required" }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="Upload Event Banner *"
                            placeholder="Upload Image "
                            fullWidth
                            type="text"
                            {...field}
                            disabled
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.imageName && errors.imageName.message}
                      </FormHelperText>
                      <div className="d-flex align-items-center w-100 my-3">
                        <p className="font-sm">
                          Recommended Pixel ( 1920 X 1080) <br />
                          Max size upto 5mb <br />
                          Accepted Format: jpeg, jpg, png
                        </p>
                        <label
                          className="ml-auto lbl_btn1"
                          onChange={(e) => {
                            handleFileUpload(
                              e,
                              "image",
                              "imageName",
                              "imageUrl",
                              "image"
                            );
                          }}
                          href="#file-upload"
                        >
                          <img
                            src="/images/admin/upload.png"
                            className="mr-3"
                            alt=""
                          />
                          Upload
                          <VisuallyHiddenInput type="file" />
                        </label>
                      </div>
                    </div>
                  )}
                </div>
              </Grid>
              <Grid item lg={6} md={6} sm={12} xs={12} className="mb-3">
                <Grid container spacing={1}>
                  <Grid item lg={6} md={6} sm={6} xs={6} className="mb-3">
                    {/* <div className='input_background'>
                      <Controller
                        name={`startDate`}
                        control={control}
                        rules={{ required: false }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={['DatePicker']} fullWidth>
                              <DatePicker label="Start Date" format="DD/MM/YYYY"
                                minDate={today}
                                value={startdate}
                                {...field}
                                sx={{ width: "100%" }}
                                inputFormat="DD/MM/YYYY"
                                onChange={(newValue) => handleStartDateFormat(newValue)}
                                renderInput={(params) => <TextField {...params} />}
                              />
                            </DemoContainer>
                          </LocalizationProvider>
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.startDate &&
                          errors.startDate.message}
                      </FormHelperText>
                    </div> */}
                    <div className="input_background">
                      <Controller
                        name="startDate"
                        control={control}
                        rules={{ required: "Start Date is Required" }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                              label="Start Date *"
                              format="DD/MM/YYYY"
                              disablePast
                              value={startDate}
                              {...field}
                              sx={{ width: "100%" }}
                              onChange={(newValue) => {
                                handleStartDateChange(newValue);
                                field.onChange(newValue);
                              }}
                              renderInput={(params) => (
                                <TextField {...params} />
                              )}
                            />
                          </LocalizationProvider>
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.startDate && errors.startDate.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={6} md={6} sm={6} xs={6} className="mb-3">
                    {/* <div className='input_background'>
                      <Controller
                        name={`endDate`}
                        control={control}
                        rules={{ required: false }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={['DatePicker']} fullWidth>
                              <DatePicker label="End Date" format="DD/MM/YYYY"
                                minDate={startdate ? startdate : today}
                                value={enddate}
                                {...field}
                                sx={{ width: "100%" }}
                                inputFormat="DD/MM/YYYY"
                                onChange={(newValue) => handleEndDateFormat(newValue)}
                                renderInput={(params) => <TextField {...params} />}
                              />
                            </DemoContainer>
                          </LocalizationProvider>
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.endDate &&
                          errors.endDate.message}
                      </FormHelperText>
                    </div> */}
                    <div className="input_background">
                      <Controller
                        name="endDate"
                        control={control}
                        rules={{ required: false }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                              label="End Date"
                              format="DD/MM/YYYY"
                              disablePast
                              minDate={startDate || today}
                              value={endDate}
                              {...field}
                              sx={{ width: "100%" }}
                              onChange={(newValue) => {
                                handleEndDateChange(newValue);
                                field.onChange(newValue);
                              }}
                              renderInput={(params) => (
                                <TextField {...params} />
                              )}
                            />
                          </LocalizationProvider>
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.endDate && errors.endDate.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={6} md={6} sm={6} xs={6} className="mb-3">
                    <div className="input_background">
                      <Controller
                        name={`startTime`}
                        control={control}
                        rules={{ required: "Start Time is Required" }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer
                              components={["TimePicker"]}
                              fullWidth
                            >
                              <TimePicker
                                label="Start Time *"
                                format="HH:mm"
                                value={startTime}
                                {...field}
                                sx={{ width: "100%" }}
                                inputFormat="HH:mm"
                                onChange={(newValue) =>
                                  handleStartTimeFormat(newValue)
                                }
                                renderInput={(params) => (
                                  <TextField {...params} />
                                )}
                              />
                            </DemoContainer>
                          </LocalizationProvider>
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.startTime && errors.startTime.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={6} md={6} sm={6} xs={6} className="mb-3">
                    <div className="input_background">
                      <Controller
                        name={`endTime`}
                        control={control}
                        rules={{ required: false }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer
                              components={["TimePicker"]}
                              fullWidth
                            >
                              <TimePicker
                                label="End Time "
                                format="HH:mm"
                                value={endTime}
                                {...field}
                                sx={{ width: "100%" }}
                                inputFormat="HH:mm"
                                onChange={(newValue) =>
                                  handleEndTimeFormat(newValue)
                                }
                                renderInput={(params) => (
                                  <TextField {...params} />
                                )}
                              />
                            </DemoContainer>
                          </LocalizationProvider>
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.endTime && errors.endTime.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid item lg={6} md={6} sm={6} xs={6} className="mb-3">
                    {/* <div className='input_background'>
                      <Controller
                        name={`registrationEndDate`}
                        control={control}
                        rules={{ required: 'Registration End Date is required' }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={['DatePicker']} fullWidth>
                              <DatePicker label="Registration End Date *" format="DD/MM/YYYY"
                              disablePast={true}
                                value={regdate}
                                {...field}
                                InputProps={{
                                  readOnly: true,
                                }}
                                sx={{ width: "100%" }}
                                inputFormat="DD/MM/YYYY"
                                onChange={(newValue) => handleRegDateFormat(newValue)}
                                renderInput={(params) => <TextField {...params} />}
                              />
                            </DemoContainer>
                          </LocalizationProvider>
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.registrationEndDate && errors.registrationEndDate.message}
                      </FormHelperText>
                    </div> */}
                    <div className="input_background">
                      <Controller
                        name="registrationEndDate"
                        control={control}
                        rules={{
                          required: "Registration End Date is Required",
                        }}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                              label="Registration End Date *"
                              format="DD/MM/YYYY"
                              disablePast
                              minDate={today}
                              maxDate={endDate || null}
                              value={registrationDate || endDate}
                              {...field}
                              sx={{ width: "100%" }}
                              onChange={(newValue) => {
                                handleRegistrationDateChange(newValue);
                                field.onChange(newValue);
                              }}
                              renderInput={(params) => (
                                <TextField {...params} />
                              )}
                            />
                          </LocalizationProvider>
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.registrationEndDate &&
                          errors.registrationEndDate.message}
                      </FormHelperText>
                    </div>
                  </Grid>
                  <Grid
                    item
                    lg={6}
                    md={6}
                    sm={12}
                    xs={12}
                    className="mb-3"
                  ></Grid>
                </Grid>
              </Grid>
              <Grid item lg={4} md={4} sm={12} xs={12} className="mb-3">
                <div className="input_background">
                  <Controller
                    name="paid"
                    control={control}
                    defaultValue=""
                    rules={{ required: "Fee Status is required" }}
                    render={({ field }) => (
                      <FormControl>
                        <FormLabel> Registration Fee *</FormLabel>
                        <RadioGroup
                          row
                          {...field}
                          onChange={(e) => handleFeeMode(e.target.value)}
                        >
                          <FormControlLabel
                            value={"free"}
                            control={<Radio />}
                            label="Free"
                          />
                          <FormControlLabel
                            value={"paid"}
                            control={<Radio />}
                            label="Paid"
                          />
                        </RadioGroup>
                      </FormControl>
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.paid && errors.paid.message}
                  </FormHelperText>
                </div>
              </Grid>
              {getValues("paid") === "paid" ? (
                <Grid item lg={4} md={4} sm={12} xs={12} className="mb-3">
                  <div className="input_background mb-4">
                    <Controller
                      name="amount"
                      control={control}
                      defaultValue=""
                      rules={{
                        required: "Registration amount is required",
                        validate: (value) =>
                          value > 0 ||
                          "Registration amount must be greater than 0",
                      }}
                      render={({ field }) => (
                        <TextField
                          variant="outlined"
                          label="Registration Amount *"
                          placeholder="Enter Registration Amount"
                          fullWidth
                          type="text"
                          {...field}
                          onKeyDown={(e) => validateNumberonly(e)}
                          inputProps={{ maxLength: 8 }}
                        />
                      )}
                    />
                    <FormHelperText>
                      <FaInfoCircle style={{ color: "darkgray" }} /> Please
                      note: We do not collect any payments for paid events,
                      kindly include payment details in the event description
                      box provided.
                    </FormHelperText>
                    <FormHelperText className="text-danger">
                      {errors.amount && errors.amount.message}
                    </FormHelperText>
                  </div>
                </Grid>
              ) : (
                <></>
              )}
              <Grid item lg={4} md={4} sm={12} xs={12} className="mb-3">
                <div className="input_background">
                  <Controller
                    name="category"
                    control={control}
                    defaultValue=""
                    rules={{ required: "Event Category is required" }}
                    render={({ field }) => (
                      <Autocomplete
                        disableClearable
                        disablePortal
                        {...field}
                        options={eventCategoryList.map((name) => name.category)}
                        onChange={(e, selectedOptions) =>
                          handleSelectEventCategory(selectedOptions)
                        }
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Choose Event Category *"
                          />
                        )}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.category && errors.category.message}
                  </FormHelperText>
                </div>
              </Grid>
              {/* <Grid item lg={4} md={4} sm={12} xs={12}>
                <div className="input_background">
                  <Controller
                    name="redirectUrl"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Redirect URL is required ",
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
                        // inputProps={{ readOnly: readyOnlyValue }}
                        // error={Boolean(errors.url && errors.url)}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.redirectUrl && errors.redirectUrl.message}
                  </FormHelperText>
                </div>
              </Grid> */}
              <Grid item lg={4} md={4} sm={12} xs={12} className="mb-3">
                <div className="input_background">
                  <Controller
                    name="feedTop"
                    control={control}
                    defaultValue=""
                    rules={{ required: "Top Feed is required" }}
                    render={({ field }) => (
                      <FormControl>
                        <FormLabel>Top Feed *</FormLabel>
                        <RadioGroup
                          row
                          {...field}
                          onChange={(e) => handleFeedMode(e.target.value)}
                        >
                          <FormControlLabel
                            value={"true"}
                            control={<Radio />}
                            label="Yes"
                          />
                          <FormControlLabel
                            value={"false"}
                            control={<Radio />}
                            label="No"
                          />
                        </RadioGroup>
                      </FormControl>
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.feedTop && errors.feedTop.message}
                  </FormHelperText>
                </div>
              </Grid>

              {/* <Grid item lg={8} md={8} sm={12} xs={12} className="mb-3">
                <div className='input_background'>
                  <Controller
                    name="type"
                    control={control}
                    defaultValue=""
                    rules={{ required: 'Event type is required' }}
                    render={({ field }) => (
                      <FormControl>
                        <FormLabel> Choose Event type </FormLabel>
                        <RadioGroup row  {...field} >
                          <FormControlLabel value={'Startup / Enablers Event'} control={<Radio />} label="Startup / Enablers Event" />
                          <FormControlLabel value={'Team Event'} control={<Radio />} label="Team Event (eg. Internal Team Meetings  / Commitee meeting) " />
                        </RadioGroup>
                      </FormControl>
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.type && errors.type.message}
                  </FormHelperText>
                </div>
              </Grid> */}
              <Grid item lg={12} md={12} sm={12} xs={12} className="mb-3">
                <Grid container spacing={1}></Grid>
              </Grid>
            </Grid>
            {getValues("mode") !== "" && (
              <>
                {getValues("mode") !== "Online" && (
                  <p className="font-color-gray">Venue details</p>
                )}
                <Grid container spacing={3}>
                  {getValues("mode") === "Online" ? (
                    <>
                      <Grid item lg={5} md={5} sm={12} xs={12} className="mb-3">
                        <p className="font-color-gray">
                          Online Meeting Details
                        </p>
                        <div className="input_background mb-3">
                          <Controller
                            name="meetLink"
                            control={control}
                            defaultValue=""
                            rules={{
                              required: "Zoom / Other Meet Link  is required ",
                              validate: (value) => {
                                const trimmedValue = value.trim();
                                if (trimmedValue === "") {
                                  return "Zoom cannot contain only spaces";
                                }
                                const meetingLinkPattern =
                                  /^(https?:\/\/)?(meet\.google\.com\/[a-zA-Z0-9-]+|zoom\.us\/[a-zA-Z0-9?&=]+|teams\.microsoft\.com\/l\/meetup-join\/[a-zA-Z0-9-?&=]+)$/;
                                return (
                                  meetingLinkPattern.test(trimmedValue) ||
                                  "Enter a valid meeting link (Zoom / Other Meet Link)"
                                );
                              },
                            }}
                            render={({ field }) => (
                              <TextField
                                variant="outlined"
                                label="Zoom / Other Meet Link *"
                                placeholder="Enter meeting Link"
                                fullWidth
                                type="text"
                                {...field}
                              />
                            )}
                          />
                          <FormHelperText className="text-danger">
                            {errors.meetLink && errors.meetLink.message}
                          </FormHelperText>
                        </div>
                      </Grid>
                    </>
                  ) : (
                    <>
                      {/* <Grid item lg={3} md={3} sm={12} xs={12} className="mb-3">
                            <div className='input_background'>
                              <Controller
                                name="venueId"
                                control={control}
                                defaultValue=""
                                rules={{ required: "Venue is required" }}
                                render={({ field }) => (
                                  <Autocomplete
                                    disableClearable
                                    disablePortal
                                    {...field}
                                    options={eventVenueList.map((val => val.name ? val.name : []))}
                                    onChange={(e, selectedOptions) =>
                                      handleSelectEventVenue(selectedOptions)
                                    }
                                    renderInput={(params) => (
                                      <TextField {...params} label="Venue *" />
                                    )}
                                  />
                                )}
                              />
                              <FormHelperText className="text-danger">
                                {errors.venueId && errors.venueId.message}
                              </FormHelperText>
                            </div>
                          </Grid>
                          {
                            getValues('venueId') === 'Add Venue' && (
                              <Grid item lg={3} md={3} sm={12} xs={12} className="mb-3">
                                <div className='input_background'>
                                  <Controller
                                    name="venue"
                                    control={control}
                                    defaultValue=""
                                    rules={{ required: "Venue is required" }}
                                    render={({ field }) => (
                                      <TextField
                                        variant="outlined"
                                        label="Venue Name *"
                                        placeholder="Enter Venue Name"
                                        fullWidth
                                        type="text"
                                        {...field}
                                      />
                                    )}
                                  />
                                  <FormHelperText className="text-danger">
                                    {errors.venue && errors.venue.message}
                                  </FormHelperText>
                                </div>
                              </Grid>
                            )
                          } */}

                      <Grid item lg={6} md={6} sm={12} xs={12} className="mb-3">
                        <Grid container spacing={1}>
                          <Grid item lg={6} md={6} sm={12} xs={12}>
                            <div className="input_background">
                              <Controller
                                name="venue"
                                control={control}
                                defaultValue=""
                                rules={{ required: "Venue is required" }}
                                render={({ field }) => (
                                  <TextField
                                    variant="outlined"
                                    label="Venue *"
                                    placeholder="Enter Venue Details"
                                    fullWidth
                                    type="text"
                                    {...field}
                                  />
                                )}
                              />
                              <FormHelperText className="text-danger">
                                {errors.venue && errors.venue.message}
                              </FormHelperText>
                            </div>
                          </Grid>
                          <Grid item lg={6} md={6} sm={12} xs={12}>
                            <div className="input_background">
                              <Controller
                                name="district"
                                control={control}
                                defaultValue=""
                                rules={{ required: "District is required" }}
                                render={({ field }) => (
                                  <Autocomplete
                                    {...field}
                                    disablePortal
                                    options={district.map(
                                      (option) => option.name
                                    )}
                                    onChange={(event, newValue) =>
                                      handleSelectDistrict(newValue)
                                    }
                                    renderInput={(params) => (
                                      <TextField
                                        {...params}
                                        label="District *"
                                        placeholder="Select District"
                                      />
                                    )}
                                    fullWidth
                                    margin="normal"
                                  />
                                )}
                              />
                              <FormHelperText className="text-danger">
                                {errors.district && errors.district.message}
                              </FormHelperText>
                            </div>
                          </Grid>
                          {/* <Grid item lg={6} md={6} sm={12} xs={12}>
                                <div className='input_background'>
                                  <Controller
                                    name="pincode"
                                    control={control}
                                    defaultValue=""
                                    rules={{ required: "Pincode is required" }}
                                    render={({ field }) => (
                                      <TextField
                                        variant="outlined"
                                        label="Pincode *"
                                        placeholder="Enter Pincode "
                                        fullWidth
                                        type="text"
                                        {...field}
                                        onKeyDown={(e) => validateNumberonly(e)}
                                        inputProps={{ maxLength: 6, minLength: 6 }}
                                      />
                                    )}
                                  />
                                  <FormHelperText className="text-danger">
                                    {errors.pincode && errors.pincode.message}
                                  </FormHelperText>
                                </div>
                              </Grid> */}
                        </Grid>
                      </Grid>
                      <Grid item lg={5} md={5} sm={12} xs={12} className="mb-3">
                        <div className="input_background">
                          <Controller
                            name="mapLink"
                            control={control}
                            defaultValue=""
                            rules={{
                              required: "Map Link is required",
                              // pattern: {
                              //   value:
                              //     /<iframe\s+src="https:\/\/www\.google\.com\/maps\/embed\?pb=.*?"\s+width="\d+"\s+height="\d+"\s+style=".*?"\s+allowfullscreen=""\s+loading="lazy"\s+referrerpolicy="no-referrer-when-downgrade"><\/iframe>/,
                              //   message: "Invalid Map Link",
                              // },
                            }}
                            render={({ field }) => (
                              <TextField
                                variant="outlined"
                                label="Map Link *"
                                placeholder="Enter Map Destination link"
                                fullWidth
                                type="text"
                                {...field}
                              />
                            )}
                          />
                          <FormHelperText
                            onClick={() => handleModalOpen()}
                            style={{
                              textDecoration: "underline",
                              color: "blue",
                              cursor: "pointer",
                            }}
                          >
                            Step to get a google map link
                          </FormHelperText>
                          <FormHelperText className="text-danger">
                            {errors.mapLink && errors.mapLink.message}
                          </FormHelperText>
                        </div>
                      </Grid>
                      {/* {
                            getValues('venueId') === 'Add Venue' && (
                              <Grid item lg={4} md={6} sm={6} xs={12}>
                                <div className='input_background mb-4'>
                                  <Controller
                                    name="saveAddress"
                                    control={control}
                                    defaultValue=""
                                    rules={{ required: false }}
                                    render={({ field }) => (
                                      <FormControl>
                                        <FormGroup row  {...field}>
                                          <FormControlLabel control={<Switch />} label="Save to Address Book" />
                                        </FormGroup>
                                      </FormControl>
                                    )}
                                  />
                                  <FormHelperText className="text-danger">
                                    {errors.saveAddress && errors.saveAddress.message}
                                  </FormHelperText>
                                </div>
                              </Grid>
                            )
                          } */}
                    </>
                  )}
                </Grid>
              </>
            )}
            <div className="mb-4">
              <div className="special_title_header d-flex align-items-center mb-3">
                <p className="font-color-black mb-0">Special Participants</p>
                {/* <div className='ml-3'>
                <SearchableDropdown isOpen={isOpen} setIsOpen={setIsOpen} handleOffDropDown={handleOffParticipantDropDown}  lblName="Search Name" />
              </div> */}
                <div className="ml-auto">
                  <Button className="add_icon_btn" onClick={addParticipantBtn}>
                    + Add
                  </Button>
                </div>
              </div>
              <div className="event_add_details_div">
                {participantFields.map((field, index) => (
                  <Grid
                    key={field.id}
                    container
                    spacing={3}
                    alignItems={"center"}
                    className="mb-3"
                  >
                    <Grid item lg={3} md={3} sm={6} xs={12}>
                      <div className="input_background">
                        <Controller
                          name={`specialParticipants.${index}.name`}
                          control={control}
                          defaultValue=""
                          rules={{
                            required: false,
                            // validate: {
                            //   noWhitespace: (value) =>
                            //     !isWhitespace(value) ||
                            //     "WhiteSpace not allowed",
                            // },
                          }}
                          render={({ field }) => (
                            <TextField
                              variant="outlined"
                              label="Name"
                              placeholder="Enter Full Name "
                              fullWidth
                              type="text"
                              {...field}
                            />
                          )}
                        />
                        <FormHelperText className="text-danger">
                          {errors.specialParticipants?.[index]?.name &&
                            errors.specialParticipants?.[index]?.name.message}
                        </FormHelperText>
                      </div>
                    </Grid>
                    <Grid item lg={3} md={3} sm={6} xs={12}>
                      <div className="input_background">
                        <Controller
                          name={`specialParticipants.${index}.email`}
                          control={control}
                          defaultValue=""
                          rules={{
                            required: false,
                            // validate: validateEmail,
                          }}
                          render={({ field }) => (
                            <TextField
                              variant="outlined"
                              label="Mail Id"
                              placeholder="Enter Mail ID"
                              fullWidth
                              type="text"
                              {...field}
                            />
                          )}
                        />
                        <FormHelperText className="text-danger">
                          {errors.specialParticipants?.[index]?.email &&
                            errors.specialParticipants?.[index]?.email.message}
                        </FormHelperText>
                      </div>
                    </Grid>
                    <Grid item lg={3} md={3} sm={6} xs={12}>
                      <Controller
                        name={`specialParticipants.${index}.phone`}
                        control={control}
                        defaultValue=""
                        rules={{
                          required: false,
                          // validate: validatePhoneNumber,
                        }}
                        render={({ field }) => (
                          <TextField
                            variant="outlined"
                            label="Phone Number"
                            placeholder="Enter Phone Number"
                            fullWidth
                            type="text"
                            {...field}
                            onKeyDown={(e) => validateNumberonly(e)}
                            inputProps={{ maxLength: 10 }}
                            error={
                              errors.founders?.[index]?.phone &&
                              errors.founders?.[index]?.phone
                            }
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.specialParticipants?.[index]?.phone &&
                          errors.specialParticipants?.[index]?.phone.message}
                      </FormHelperText>
                    </Grid>
                    <Grid item lg={3} md={3} sm={6} xs={12}>
                      <div className="input_background">
                        <Controller
                          name={`specialParticipants.${index}.linkedIn`}
                          control={control}
                          defaultValue=""
                          rules={{
                            required: false,
                            // pattern: {
                            //   value: linkedInPattern,
                            //   message: "Invalid linkedIn URL"
                            // }
                          }}
                          render={({ field }) => (
                            <TextField
                              variant="outlined"
                              label="linkedIn"
                              placeholder="linkedIn Link"
                              fullWidth
                              type="text"
                              {...field}
                            />
                          )}
                        />
                        {/* <FormHelperText className="text-danger">
                          {errors.specialParticipants?.[index]?.linkedIn && errors.specialParticipants?.[index]?.linkedIn.message}
                        </FormHelperText> */}
                      </div>
                    </Grid>

                    <Grid item lg={3} md={3} sm={6} xs={12}>
                      <div className="input_background">
                        <Controller
                          name={`specialParticipants.${index}.organization`}
                          control={control}
                          defaultValue=""
                          rules={{
                            required: false,
                            // validate: {
                            //   noWhitespace: (value) =>
                            //     !isWhitespace(value) || "WhiteSpace not allowed",
                            // },
                          }}
                          render={({ field }) => (
                            <TextField
                              variant="outlined"
                              label="Organization"
                              placeholder="Enter Organization Name"
                              fullWidth
                              type="text"
                              {...field}
                            />
                          )}
                        />
                        {/* <FormHelperText className="text-danger">
                          {errors.specialParticipants?.[index]?.organization && errors.specialParticipants?.[index]?.organization.message}
                        </FormHelperText> */}
                      </div>
                    </Grid>
                    {/* <Grid item lg={2} md={2} sm={6} xs={12}>
                    <div className='input_background'>
                      <Controller
                        name={`specialParticipants.${index}.role`}
                        control={control}
                        defaultValue=""
                        rules={{ required: "Role is required" }}
                        render={({ field }) => (
                          <Autocomplete
                            disableClearable
                            disablePortal
                            {...field}
                            options={participantRoleList.map((val => val.profileType))}
                            onChange={(e, selectedOptions) =>
                              handleSelectParticipantRole(selectedOptions, index)
                            }
                            renderInput={(params) => (
                              <TextField {...params} label="Role *" />
                            )}
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.specialParticipants?.[index]?.role && errors.specialParticipants?.[index]?.role.message}
                      </FormHelperText>
                    </div>
                  </Grid> */}

                    <Grid item lg={1} md={1} sm={6} xs={12}>
                      <div className="text-center">
                        <DeleteIcon
                          onClick={() => handleParticipantDelete(index)}
                          sx={{ color: "red", cursor: "pointer" }}
                        />
                      </div>
                    </Grid>
                  </Grid>
                ))}
              </div>
            </div>
            <div className="mb-4">
              <div className="special_title_header d-flex align-items-center mb-3">
                <p className="font-color-black">
                  Event Management & Coordinator(s)
                </p>
                {/* <div className='ml-3'>
                  <SearchableDropdown isOpen={isManOpen} setIsOpen={setIsManOpen} handleOffDropDown={handleOffManagementDropDown} setSearchValue={setSearchValue} seachValue={seachValue} lblName="Search By Name" setSearchAble={setSearchAble}/>
                </div> */}
                <div className="ml-auto">
                  <Button className="add_icon_btn" onClick={addManagementBtn}>
                    + Add
                  </Button>
                </div>
              </div>
              <div className="event_add_details_div">
                {managementFields.map((field, index) => (
                  <Grid
                    key={field.id}
                    container
                    spacing={3}
                    alignItems={"center"}
                    className="mb-3"
                  >
                    <Grid item lg={3} md={3} sm={6} xs={12}>
                      <div className="input_background">
                        {/* <Controller
                          name={`managementTeam.${index}.name`}
                          control={control}
                          defaultValue=""
                          rules={{ required: "Name is required" }}
                          render={({ field }) => (
                            <Autocomplete
                              disableClearable
                              disablePortal
                              {...field}
                              options={participantRoleList.map((val => val.profileType))}
                              onChange={(e, selectedOptions) =>
                                handleSelectManagementTeamName(selectedOptions, index)
                              }
                              renderInput={(params) => (
                                <TextField {...params} label="Name *" />
                              )}
                            />
                          )}
                        /> */}
                        {/* <Controller
                          name={`managementTeam.${index}.name`}
                          control={control}
                          defaultValue=""
                          rules={{ required: "Name is required" }}
                          render={({ field, fieldState }) => (
                            <Autocomplete
                              disableClearable
                              disablePortal
                              options={participantRoleLists}
                              getOptionLabel={(option) => option?.name || ""}
                              value={participantRoleLists.find(p => p.name === field.value) || null}
                              onChange={(e, selectedOption) => {
                                field.onChange(selectedOption?.name || "");
                                handleSelectManagementTeamName(selectedOption?.name, index);
                              }}
                              renderInput={(params) => (
                                <TextField
                                  {...params}
                                  label="Name *"
                                  error={!!fieldState.error}
                                  // helperText={fieldState.error?.message}
                                />
                              )}
                            />
                          )}
                        /> */}
                        <Controller
                          name={`managementTeam.${index}.name`}
                          control={control}
                          defaultValue=""
                          rules={{ required: "Name is required" }}
                          render={({ field, fieldState }) => (
                            <Autocomplete
                              disablePortal
                              disableClearable
                              options={participantRoleLists}
                              getOptionLabel={(option) => option?.name || ""}
                              value={
                                participantRoleLists.find(
                                  (p) => p.name === field.value
                                ) || null
                              }
                              onChange={(e, selectedOption) => {
                                field.onChange(selectedOption?.name || "");
                                handleSelectManagementTeamName(
                                  selectedOption,
                                  index
                                );
                              }}
                              renderInput={(params) => (
                                <TextField
                                  {...params}
                                  label="Name *"

                                  // error={!!fieldState.error}
                                />
                              )}
                            />
                          )}
                        />

                        <FormHelperText className="text-danger">
                          {errors.managementTeam?.[index]?.name &&
                            errors.managementTeam?.[index]?.name.message}
                        </FormHelperText>
                      </div>
                    </Grid>
                    <Grid item lg={3} md={3} sm={6} xs={12}>
                      <div className="input_background">
                        {/* <Controller
                          name={`managementTeam.${index}.email`}
                          control={control}
                          defaultValue=""
                          rules={{ required: "Email is required" }}
                          render={({ field }) => (
                            <Autocomplete
                              disableClearable
                              disablePortal
                              {...field}
                              options={participantRoleList.map((val => val.profileType))}
                              onChange={(e, selectedOptions) =>
                                handleSelectManagementTeamMail(selectedOptions, index)
                              }
                              renderInput={(params) => (
                                <TextField {...params} label="Mail id *" />
                              )}
                            />
                          )}
                        /> */}
                        {/* <Controller
                          name={`managementTeam.${index}.email`}
                          control={control}
                          defaultValue=""
                          rules={{ required: "Email is required" }}
                          render={({ field }) => {
                            const encryptedEmail = selectedParticipant[index]?.email;
                            const decryptedEmail = encryptedEmail ? cryptodecryptJS(encryptedEmail) : "";

                            return (
                              <Autocomplete
                                disableClearable
                                disablePortal
                                options={decryptedEmail ? [decryptedEmail] : []} // decrypt in options
                                value={field.value || ""}
                                onChange={(e, selectedOption) =>
                                  handleSelectManagementTeamMail(selectedOption, index)
                                }
                                renderInput={(params) => (
                                  <TextField {...params} label="Mail id *" />
                                )}
                              />
                            );
                          }}
                        /> */}
                        <Controller
                          name={`managementTeam.${index}.email`}
                          control={control}
                          defaultValue=""
                          rules={{ required: "Email is required" }}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              label="Mail id *"
                              fullWidth
                              InputProps={{ readOnly: true }}
                              disabled={!selectedParticipant[index]}
                            />
                          )}
                        />

                        <FormHelperText className="text-danger">
                          {errors.managementTeam?.[index]?.email &&
                            errors.managementTeam?.[index]?.email.message}
                        </FormHelperText>
                      </div>
                    </Grid>
                    {/* <Grid item lg={2} md={2} sm={6} xs={12}>
                      <div className='input_background'>
                        <Controller
                          name={`managementTeam.${index}.role`}
                          control={control}
                          defaultValue=""
                          rules={{ required: "Role is required" }}
                          render={({ field }) => (
                            <Autocomplete
                              disableClearable
                              disablePortal
                              {...field}
                              options={participantRoleList.map((val => val.profileType))}
                              onChange={(e, selectedOptions) =>
                                handleSelectManagementTeamRole(selectedOptions, index)
                              }
                              renderInput={(params) => (
                                <TextField {...params} label="Role *" />
                              )}
                            />
                          )}
                        />
                        <FormHelperText className="text-danger">
                          {errors.managementTeam?.[index]?.role && errors.managementTeam?.[index]?.role.message}
                        </FormHelperText>
                      </div>
                    </Grid> */}
                    <Grid item lg={3} md={3} sm={6} xs={12}>
                      <div className="input_background">
                        <Controller
                          name={`managementTeam.${index}.role`}
                          control={control}
                          defaultValue=""
                          rules={{
                            required: "Responsibility is required",
                            validate: {
                              noWhitespace: (value) =>
                                !isWhitespace(value) ||
                                "WhiteSpace not allowed",
                            },
                          }}
                          render={({ field }) => (
                            <TextField
                              variant="outlined"
                              label="Responsibility *"
                              placeholder="Enter Responsibility"
                              fullWidth
                              type="text"
                              {...field}
                            />
                          )}
                        />
                        <FormHelperText className="text-danger">
                          {errors.managementTeam?.[index]?.role &&
                            errors.managementTeam?.[index]?.role.message}
                        </FormHelperText>
                      </div>
                    </Grid>
                    <Grid item lg={1} md={1} sm={6} xs={12}>
                      <div className="text-center">
                        <DeleteIcon
                          onClick={() => handleManagementModal(index)}
                          sx={{ color: "red", cursor: "pointer" }}
                        />
                      </div>
                    </Grid>
                  </Grid>
                ))}
              </div>
            </div>
            <Grid container spacing={2}>
              <Grid item lg={12} md={12} sm={12} xs={12} className="mb-3">
                <div className="input_background">
                  <FormLabel shrink="true" className="input_Lable">
                    Event Description <span className="text-danger">*</span>{" "}
                  </FormLabel>
                  <Controller
                    name="description"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Event Description is required",
                      validate: (value) => {
                        const strippedValue = value
                          .replace(/<[^>]*>/g, "")
                          .trim();
                        return (
                          strippedValue !== "" ||
                          "Event Description is Required"
                        );
                      },
                    }}
                    render={({ field }) => (
                      <ReactQuill
                        theme="snow"
                        value={content}
                        modules={toolbarOptions}
                        formats={formats}
                        onChange={(content, delta, source, editor) => {
                          handleContentChange(content);
                          field.onChange(content);
                        }}
                        placeholder="Enter Event Description"
                        fullWidth
                        type="text"
                        {...field}
                        multiline
                      />
                    )}
                  />

                  <FormHelperText className="text-danger">
                    {errors.description && errors.description.message}
                  </FormHelperText>
                </div>
              </Grid>
            </Grid>
          </div>
          <div className="text-center">
            <Button className="discard-btn" onClick={() => handlDiscard()}>
              Discard
            </Button>
            <Button type="submit" className="publish-button">
              {publishBtn === false ? "Save as Draft" : "Save & Publish"}
            </Button>
            {publishBtn === false && publishId !== 0 && (
              <Button
                className="publish-button-draft"
                onClick={(e) => handlePublish(e)}
              >
                Publish
              </Button>
            )}
          </div>
        </form>
      </div>
      <Dialog
        fullWidth={fullWidth}
        maxWidth={maxWidth}
        open={mapOpen}
        onClose={handleModalClose}
      >
        <DialogContent sx={{ padding: "30px 50px" }}>
          <div>
            <h4>Step to get a google map link</h4>
            <ul>
              <li className="mb-2">Open Google Map & Select your location.</li>
              <li className="mb-2">
                Click a share button & select 'Embed a map'.
              </li>
              <li>
                Click a 'COPY HTML' & Paste your Google Map Link to Maplink.
              </li>
            </ul>
            <div className="text-center">
              <span
                style={{ color: "#2260FF", cursor: "pointer" }}
                onClick={handleModalClose}
              >
                Back
              </span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <Dialog
        open={openDelModal}
        onClose={handleDelCloseModal}
        maxWidth={"sm"}
        fullWidth
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          <center>
            <img
              src="/images/Banner/attention.gif"
              alt=""
              className="alert-image"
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
            onClick={handleDelCloseModal}
          >
            Cancel
          </Button>
          <Button
            className="remove-api-modal-confirm"
            onClick={() => handleManagementDelete()}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <Viewimage
        viewImage={viewImage}
        viewImageName={viewImageName}
        open={open}
        handleClose={handleClose}
      />
    </main>
  );
};

export default AdminEventAdd;

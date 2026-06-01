import {
  Button,
  Grid,
  Box,
  FormHelperText,
  Autocomplete,
  FormControl,
  TextField,
  DialogTitle,
  InputAdornment,
  FormControlLabel,
  Checkbox,
  DialogActions,
  CardContent,
  Dialog,
  DialogContent,
  DialogContentText,
} from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import DataContext from "../../../../context/DataContext";
import apiService from "../../../../api/apiService";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import EditIcon from "@mui/icons-material/Edit";
import DoneOutlineIcon from "@mui/icons-material/DoneOutline";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import notifyService from "../../../../api/notifySerivce";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import cryptoJS from "../../../../hooks/cryptoJS";
import MaskDialog from "../../Mask-Dialogbox/MaskDialog";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloseIcon from "@mui/icons-material/Close";
import Qrcode from "../../startup-profile/Qr-Barcode/Qrcode";
import { useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";
import { Card, Typography } from "@mui/material";
import {
  Lightbulb as InnovationIcon,
  RocketLaunch as CatalystIcon,
  ArrowForward as ArrowIcon,
} from "@mui/icons-material";
import RedirectModal from "../../../common-pages/RedirectModal";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import ProjectRedirection from "../../../common-pages/ProjectRedirection";

const EnablersProfilePage = ({ names, path }) => {
  const {
    navigator,
    validateNumberonly,
    setPageLoading,
    VisuallyHiddenInput,
    validatePhoneNumber,
    addbtnShow,
    setAddbtnShow,
    linkedInPattern,
    validateEmail,
    roleTypes,
    getApi,
    para,
    formData,
    handleOpenEdit,
    editBtn,
    setEditBtn,
    handleEditBtn,
    editKey,
    handlemaskClickOpen,
    setEditKey,
    userProfileId,
    isWhitespace,
    showViewbtn,
    hasPrivilege,
    setShowViewbtn,
  } = useContext(DataContext);

  let type = localStorage.getItem("type");
  let token = localStorage.getItem("jwttoken");
  let email = localStorage.getItem("email");
  let lang = localStorage.getItem("lang");
  const roleval = localStorage.getItem("role");
  let OIN_URL = process.env.REACT_APP_BASE_API_URL_OIN;
  let CATALYST_URL = process.env.REACT_APP_BASE_API_URL_CATALYST;

  const [designation, setDesignation] = useState([]);
  const [gender, setGender] = useState([]);
  const { name, id } = useParams();

  const {
    handleSubmit,
    control,
    setValue,
    clearErrors,
    getValues,
    formState: { errors },
  } = useForm({ values: formData });

  const {
    fields: founderFields,
    append: founderAppend,
    remove: founderRemove,
  } = useFieldArray({
    control,
    name: "founders",
  });

  if (id !== undefined) {
    const personaId = atob(id);
    localStorage.setItem("userpersonaId", personaId);
  }
  if (name !== undefined) {
    const personaName = atob(name);
    localStorage.setItem("userpersona", personaName);
    debugger;
  }
  useDidMountEffect(() => {
    getApi();
    setEditBtn(false);
    setEditKey("");
  }, [userProfileId, showViewbtn]);

  useDidMountEffect(() => {
    if (names === "add") {
      var founder = getValues("founders");
      console.log(founder);

      if (founder === undefined) {
        founderAppend();
        setEditKey(0);
        console.log(founder, "founderempty");
      } else {
        addFounderBtn();
        console.log(founder.length, "founder");
      }
    }
    debugger;
  }, [formData]);

  useDidMountEffect(() => {
    if (userProfileId === 0) {
      DesignationApi();
      dropdownGenderApi();
    }
    if (type === "CORE-TEAM") {
      setShowViewbtn(0);
    }
  }, []);

  const DesignationApi = () => {
    apiService(`admin/dropdownvalues/get?key=${"designation"}`, "", "unauthget")
      .then((result) => {
        if (result && result.data) {
          if (result.data.dropDownValues.values) {
            setDesignation(result.data.dropDownValues.values);
          }
        }
      })
      .catch((err) => {});
  };

  const dropdownGenderApi = () => {
    apiService(`admin/dropdownvalues/get?key=${"gender"}`, "", "unauthget")
      .then((result) => {
        if (result) {
          if (result.data) {
            if (result.data.dropDownValues) {
              var dropDown = result.data.dropDownValues;
              setGender(dropDown.values);
            }
          }
        }
      })
      .catch((err) => {});
  };

  const handleSelectDesignation = (value, index) => {
    setValue(`founders.${index}.designation`, value);
    clearErrors(`founders.${index}.designation`);
  };
  const [showFull, setShowFull] = useState(false);
  const toggleReadMore = () => {
    setShowFull(!showFull);
  };
  // const fullText = "Apple Inc. is a global Apple Inc. is a globalApple Inc. is a globalApple Inc. is a global";
  const truncateText = (text, wordLimit) => {
    const words = text.split(" ");
    return words.length > wordLimit
      ? words.slice(0, wordLimit).join(" ") + "..."
      : text;
  };
  const wordLimit = 30;
  const displayText = showFull ? para : truncateText(para, wordLimit);
  const isTruncated = para.split(" ").length > wordLimit;

  const onSubmit = (data) => {
    data.phone = cryptoJS(data.phone);
    data.email = cryptoJS(data.email);

    if (data.founders) {
      data.founders.forEach((founder) => {
        if (founder.email) {
          founder.email = cryptoJS(founder.email);
        }
        if (founder.phone) {
          founder.phone = cryptoJS(founder.phone);
        }
      });
    }

    apiService("userprofile/save", data, "post")
      .then((result) => {
        if (result.data.responseStatus === "Success") {
          if (editKey === "") {
            setEditBtn(false);
          } else {
            setEditKey("");
          }
          setAddbtnShow(true);
          getApi();
        }
      })
      .catch((err) => {});
  };
  const onError = (e) => {
    console.log(e);
  };
  let logoselecetdFile = "";
  const handleFileUpload = (event, filekey, fileName, fileUrl) => {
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
            img_crt_type === "jpg" ||
            img_crt_type === "png" ||
            img_crt_type === "jpeg"
          ) {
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
  const [qrModalopen, setQrModalOpen] = useState(false);
  const [fullWidth, setFullWidth] = useState(true);
  const [maxWidth, setMaxWidth] = useState("sm");
  const [smartOpen, setSmartOpen] = useState(false);
  const availsmartopen = () => {
    setPageLoading(true);
    setSmartOpen(true);
    apiService("userprofile/smartcard/avail", "", "get")
      .then((result) => {
        setPageLoading(false);
        setTimeout(() => {
          availsmartClose();
        }, 1500);
        getApi();
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const availsmartClose = () => {
    setSmartOpen(false);
  };
  const handleClickOpen = () => {
    setQrModalOpen(true);
  };

  const handleModalClose = () => {
    setQrModalOpen(false);
  };

  const downloadBarcode = () => {
    const link = document.createElement("a");
    link.setAttribute("target", "_blank");
    link.setAttribute("href", formData.barcode);
    link.setAttribute("download", formData.barcode); // Set desired file name here
    document.body.appendChild(link);
    link.click();
    link.remove();
  };
  useEffect(() => {
    size();
  }, []);
  const [screenSize, setScreenSize] = useState(3);
  const size = () => {
    if (window.innerWidth > 1440) {
      setScreenSize(4);
    } else if (window.innerWidth <= 1440 && window.innerWidth > 1024) {
      setScreenSize(4);
    } else if (window.innerWidth <= 1024 && window.innerWidth > 992) {
      setScreenSize(2);
    } else if (window.innerWidth <= 992 && window.innerWidth > 768) {
      setScreenSize(2);
    } else if (window.innerWidth <= 768 && window.innerWidth > 575) {
      setScreenSize(2);
    } else {
      setScreenSize(1);
    }
  };
  // const founder = [
  //     {
  //         name: 'John Doe',
  //         linkedin: 'https://www.linkedin.com/in/johndoe',
  //     },
  //     {
  //         name: 'Jane Smith',
  //         linkedin: 'https://www.linkedin.com/in/janesmith',
  //     },

  // ];

  const [emailVerify, setEmailVerify] = useState(null);
  const handleEmailVerfication = (value, index) => {
    setEmailVerify(null);
    if (value.length > 3) {
      var email = value.toLowerCase();
      apiService(`founder/email/verify?email=${cryptoJS(email)}`, "", "get")
        .then((result) => {
          if (
            result &&
            result.data &&
            result.data.responseStatus === "Success"
          ) {
            setEmailVerify(true);
            setValue(`founders.${index}.emailVerify`, true);
          } else {
            setEmailVerify(false);
            notifyService("danger", "Error", result.data.responseMessage);
            setValue(`founders.${index}.emailVerify`, false);
            setValue(`founders.${index}.email`, "");
          }
        })
        .catch((err) => {
          setEmailVerify(null);
          setValue(`founders.${index}.email`, "");
          setValue(`founders.${index}.emailVerify`, null);
        });
    }
  };
  // const addFounderBtn = () => {
  //   // var founder = getValues('founders')
  //   var founder = getValues("founders") ?? [];
  //   console.log(founder, "founders");
  //   debugger;
  //   setEditKey(founder.length);

  //   founderAppend({
  //     id: 0,
  //     type: localStorage.getItem("role"),
  //     name: "",
  //     email: "",
  //     phone: "",
  //     gender: "",
  //     designation: "",
  //     profile: "",
  //     profileName: "",
  //     profileUrl: "",
  //   });
  //   setAddbtnShow(false);
  // };

  const addFounderBtn = () => {
    var founder = getValues("founders");

    if (founder) {
      setEditKey(founder.length);
    } else {
      setEditKey("");
    }

    // Check if founder is defined and has elements
    const lastFounder =
      founder && founder.length > 0 ? founder[founder.length - 1] : null;

    if (
      !lastFounder ||
      (lastFounder.id !== 0 && lastFounder.emailVerify === true)
    ) {
      founderAppend({
        id: 0,
        type: localStorage.getItem("role"),
        name: "",
        email: "",
        phone: "",
        gender: "",
        designation: "",
        profile: "",
        profileName: "",
        profileUrl: "",
        emailVerify: "",
      });
      setAddbtnShow(false);
    } else if (lastFounder.id === 0 && lastFounder.emailVerify === true) {
      founderAppend({
        id: 0,
        type: localStorage.getItem("role"),
        name: "",
        email: "",
        phone: "",
        gender: "",
        designation: "",
        profile: "",
        profileName: "",
        profileUrl: "",
        emailVerify: "",
      });
      setAddbtnShow(false);
    } else {
      notifyService("danger", "Error", "Please fill the mandatory fields");
    }
  };

  const founderDetailsRemove = (index) => {
    var id = getValues(`founders.${index}.id`);
    if (id !== 0) {
      apiService(`userprofile/founder/remove?id=${id}`, "", "delete")
        .then((result) => {
          if (result && result.data) {
            founderRemove(index);
            getApi();
            setAddbtnShow(true);
            setEditKey("");
            notifyService("success", "Success", "Sucessfully Deleted");
          }
        })
        .catch((err) => {});
    } else {
      founderRemove(index);
      setAddbtnShow(true);
      setEditKey("");
    }
  };
  let Names = localStorage.getItem("name");
  const supportPage = () => {
    const currentProf = window.location.pathname;
    localStorage.setItem("currentProf", currentProf);
    navigator(`/ecosystem/support/${Names}/add`);
  };
  const handleRedirects = (name) => {
    if (name !== undefined) {
      const fullUrl =
        name.startsWith("http://") || name.startsWith("https://")
          ? name
          : "https://" + name;
      window.open(fullUrl, "_blank");
    }
  };
  const handleRedirect = (val,tokens,encrypt) => {
    let redirectUrl;
    if (val === "OIN") {
      debugger;
      redirectUrl = `${OIN_URL}/home?token=${encodeURIComponent(tokens)}&portal=${encodeURIComponent(encrypt)}`;
    } else {
      debugger;
      redirectUrl = `${CATALYST_URL}/home?token=${encodeURIComponent(tokens)}&portal=${encodeURIComponent(encrypt)}`;
    }
    window.open(redirectUrl, "_blank", "noopener noreferrer");
    // localStorage.clear();
    // localStorage.setItem("lang", lang);
    // navigator("/");
  };
   const handleOpenModal = (val) => {
    setPageLoading(true);
    var req ={
      portal: cryptoJS(val)
    }
    apiService("generateTokenOtherPortal", req, "post")
      .then((result) => {
        setPageLoading(false);
     if (result?.data?.response?.responseStatus === "Success") {
      handleRedirect(val, result.data.token, result.data.portal);
      }
      })
      .catch((error) => {
      });
  };


 

  let location = localStorage.getItem("loc");
  let fromWhere = localStorage.getItem("fromWhere");
  const handleBackBtn = () => {
    navigator(location);
    localStorage.removeItem("loc");
    localStorage.removeItem("fromWhere");
  };
  const handleVerified = (id) => {
    var req = {
      id: id,
      verified: true,
    };
    apiService("user/manual/verify", req, "post")
      .then((result) => {
        if (result && result.data && result.data.responseStatus === "Success") {
          notifyService("success", "Success", "Profile Verified Successfully");
          getApi();
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <>
      <div>
        <div>
          {/* <Navbar /> */}

          <div className="container-fluid flu-class">
            <div className="ecosystem-prof-img common-bg2"></div>

            <div className="user-profile">
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="user-boxs">
                  <div className="first-box">
                    {type === "CORE-TEAM" && (
                      <div className="mb-2">
                        <div
                          style={{ color: "#020671", cursor: "pointer" }}
                          onClick={handleBackBtn}
                        >
                          <FaArrowLeft />
                          <span style={{ marginLeft: "5px" }}>Back</span>
                        </div>
                      </div>
                    )}
                    <div className="all-userdetails1">
                      <div className="d-flex align-items-center">
                        <div>
                          {editKey === "imageName" ? (
                            <div className="form-group mt-2">
                              <div className="logo_div">
                                <img
                                  src={getValues("imageUrl")}
                                  className="user_logo"
                                  alt={getValues("imageName")}
                                />
                                <div className="camera_icon">
                                  <Controller
                                    name="imageName"
                                    control={control}
                                    defaultValue=""
                                    rules={{ required: `logo is required` }}
                                    render={({ field }) => (
                                      <Button
                                        {...field}
                                        onChange={(e) =>
                                          handleFileUpload(
                                            e,
                                            "image",
                                            "imageName",
                                            "imageUrl"
                                          )
                                        }
                                        component="label"
                                        startIcon={<CameraAltIcon />}
                                      >
                                        <VisuallyHiddenInput type="file" />
                                      </Button>
                                    )}
                                  />
                                </div>
                                <FormHelperText className="text-danger">
                                  {errors.imageName && errors.imageName.message}
                                </FormHelperText>
                              </div>

                              <div className="img-btn-div">
                                <Button
                                  type="submit"
                                  sx={{ marginLeft: "10px" }}
                                >
                                  <DoneOutlineIcon
                                    sx={{ fontSize: "16px", cursor: "pointer" }}
                                  />
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <span>
                              {" "}
                              <img
                                className="user-brandlogo img-fluid"
                                src={
                                  formData.imageName
                                    ? formData.imageName
                                    : "/images/user.png"
                                }
                                alt="logo"
                              />
                              {editBtn === true && (
                                <EditIcon
                                  sx={{
                                    fontSize: "14px",
                                    cursor: "pointer",
                                    marginLeft: "5px",
                                  }}
                                  onClick={() => handleEditBtn("imageName")}
                                />
                              )}
                            </span>
                          )}
                        </div>
                        <div>
                          {roleTypes !== "GOVT-AGENCY" && (
                            <div className="brand-details ml-3">
                              <h4 className="font-weight-bold">
                                {editKey === "name" ? (
                                  <div className="d-inline-block">
                                    <div className="d-flex align-items-start">
                                      <div>
                                        <Controller
                                          name="name"
                                          control={control}
                                          defaultValue=""
                                          rules={{
                                            required: "Name is required",
                                            validate: {
                                              noWhitespace: (value) =>
                                                !isWhitespace(value) ||
                                                "Whitespace not allowed",
                                            },
                                          }}
                                          render={({ field }) => (
                                            <input
                                              placeholder="Enter name"
                                              type="text"
                                              {...field}
                                              className="sml-inp"
                                            />
                                          )}
                                        />
                                        <FormHelperText className="text-danger">
                                          {errors.name && errors.name.message}
                                        </FormHelperText>
                                      </div>
                                      <Button type="submit">
                                        <DoneOutlineIcon
                                          sx={{
                                            fontSize: "16px",
                                            cursor: "pointer",
                                          }}
                                        />
                                      </Button>
                                    </div>
                                  </div>
                                ) : (
                                  <span className="men-prof-name">
                                    <h4 className="font-weight-bold">
                                      {formData.name}
                                      {formData.verified === true && (
                                        <span>
                                          <img
                                            src={"/images/verified-tick.png"}
                                            alt="verified"
                                          />
                                        </span>
                                      )}
                                    </h4>
                                    {editBtn === true && (
                                      <EditIcon
                                        sx={{
                                          fontSize: "14px",
                                          cursor: "pointer",
                                          marginLeft: "5px",
                                        }}
                                        onClick={() => handleEditBtn("name")}
                                      />
                                    )}
                                  </span>
                                )}
                              </h4>
                            </div>
                          )}
                          {roleTypes === "GOVT-AGENCY" && (
                            <>
                              <div className="brand-details ml-3">
                                <h4 className="font-weight-bold">
                                  {editKey === "name" ? (
                                    <div className="d-inline-block">
                                      <div className="d-flex align-items-start">
                                        <div>
                                          <Controller
                                            name="agencyorpsuName"
                                            control={control}
                                            defaultValue=""
                                            // rules={{ required: "Agency/PSU Name is required" }}
                                            rules={{
                                              required:
                                                "Agency/PSU is required",
                                            }}
                                            render={({ field }) => (
                                              <TextField
                                                variant="outlined"
                                                label="Agency/PSU Name*"
                                                placeholder="Enter Agency/PSU Name"
                                                fullWidth
                                                type="text"
                                                {...field}
                                                error={Boolean(
                                                  errors.agencyorpsuName &&
                                                    errors.agencyorpsuName
                                                )}
                                              />
                                            )}
                                          />
                                          <FormHelperText className="text-danger">
                                            {errors.agencyorpsuName &&
                                              errors.agencyorpsuName.message}
                                          </FormHelperText>
                                        </div>
                                        <Button type="submit">
                                          <DoneOutlineIcon
                                            sx={{
                                              fontSize: "16px",
                                              cursor: "pointer",
                                            }}
                                          />
                                        </Button>
                                      </div>
                                    </div>
                                  ) : (
                                    <span className="men-prof-name">
                                      <h4 className="font-weight-bold">
                                        {formData.agencyorpsuName}
                                        {formData.verified === true && (
                                          <span>
                                            <img
                                              src={"/images/verified-tick.png"}
                                              alt="verified"
                                            />
                                          </span>
                                        )}
                                      </h4>
                                      {editBtn === true && (
                                        <EditIcon
                                          sx={{
                                            fontSize: "14px",
                                            cursor: "pointer",
                                            marginLeft: "5px",
                                          }}
                                          onClick={() => handleEditBtn("name")}
                                        />
                                      )}
                                    </span>
                                  )}
                                </h4>
                              </div>
                            </>
                          )}
                          <span style={{ fontSize: "12px", color: "gray" }}>
                            {formData.district}, {formData.state}
                          </span>
                        </div>
                      </div>

                      {/* <div className="d-flex align-items-center">
                                                <div>
                                                    <img
                                                        className="user-cardlogo"
                                                        src={"/images/debitCrd.png"}
                                                        alt="bankCards"
                                                    />
                                                </div>
                                                <div className="brand-details ml-3">
                                                    <div>
                                                        <p className="par m-0">UID No.</p>

                                                        <span
                                                            style={{
                                                                color: "#020671",
                                                                fontSize: "16px",
                                                                fontWeight: "600",
                                                                cursor: 'pointer'
                                                            }}
                                                            onClick={handleClickOpen}
                                                        >
                                                            {formData.uid}
                                                        </span>
                                                        {(userProfileId === 0) && (
                                                            <div>

                                                                {(formData.smartcardstatus === 0) && (
                                                                    <p className="avail-smart-style" onClick={() => availsmartopen()}>Avail SmartCard</p>)}
                                                                {(formData.smartcardstatus === 1) && (<p className="avail-smart-style-p">Requested</p>)}
                                                                {(formData.smartcardstatus === 2) && (<p className="avail-smart-style-p">Under Process</p>)}
                                                                {(formData.smartcardstatus === 3) && (<p className="avail-smart-style-p" style={{ color: 'green' }}>Availed</p>)}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div> */}
                      <div>
                        <div className="d-flex align-items-center justify-content-end">
                          <div className="mr-2">
                            <span style={{ fontSize: "10px" }}>
                              Engagement Level :
                              <span
                                style={{
                                  color: "#020671",
                                  fontWeight: "600",
                                  fontSize: "12px",
                                }}
                              >
                                ACE
                              </span>
                            </span>
                          </div>
                          <div>
                            <span style={{ fontSize: "10px" }}>
                              Member Since :
                              <span
                                style={{
                                  color: "#020671",
                                  fontWeight: "600",
                                  fontSize: "12px",
                                }}
                              >
                                {formData.memberSince}
                              </span>
                            </span>
                          </div>
                        </div>
                        <div className="det-flex mt-3">
                          <div className="mobile-resp">
                            <span className="ml-2" style={{ fontSize: "14px" }}>
                              {editKey === "linkedIn" ? (
                                <div className="d-inline-block">
                                  <div className="d-flex align-items-start">
                                    <div>
                                      <FormControl sx={{ width: 150 }}>
                                        <Controller
                                          name="linkedIn"
                                          control={control}
                                          defaultValue=""
                                          rules={{
                                            required: false,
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
                                              {...field}
                                            />
                                          )}
                                        />
                                        <FormHelperText className="text-danger">
                                          {errors.linkedIn &&
                                            errors.linkedIn.message}
                                        </FormHelperText>
                                      </FormControl>
                                    </div>
                                    <Button type="submit">
                                      <DoneOutlineIcon
                                        sx={{
                                          fontSize: "16px",
                                          cursor: "pointer",
                                        }}
                                      />
                                    </Button>
                                  </div>
                                </div>
                              ) : (
                                <span>
                                  <a
                                    href={formData.linkedIn}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    <img
                                      src="/images/linkedin-logo.png"
                                      alt="linkedin logo"
                                    />
                                  </a>
                                  {/* {formData.linkedIn}{" "} */}
                                  {editBtn === true && (
                                    <EditIcon
                                      sx={{
                                        fontSize: "14px",
                                        cursor: "pointer",
                                      }}
                                      onClick={() => handleEditBtn("linkedIn")}
                                    />
                                  )}
                                </span>
                              )}
                            </span>
                          </div>

                          <div className="mobile-resp">
                            <div>
                              <FaPhoneAlt
                                className="ml-2"
                                style={{
                                  color: "#020671",
                                }}
                              />
                            </div>
                            <div>
                              <span
                                className="ml-2"
                                style={{ fontSize: "14px" }}
                              >
                                {editKey === "phone" ? (
                                  <div className="d-inline-block">
                                    <div className="d-flex align-items-start">
                                      <div>
                                        <FormControl sx={{ width: 150 }}>
                                          <Controller
                                            name="phone"
                                            control={control}
                                            defaultValue=""
                                            rules={{
                                              required: `Phone is required`,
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
                                            {errors.phone &&
                                              errors.phone.message}
                                          </FormHelperText>
                                        </FormControl>
                                      </div>
                                      <Button type="submit">
                                        <DoneOutlineIcon
                                          sx={{
                                            fontSize: "16px",
                                            cursor: "pointer",
                                          }}
                                        />
                                      </Button>
                                    </div>
                                  </div>
                                ) : (
                                  <span>
                                    {" "}
                                    {/* {formData.phone}{" "} */}
                                    {showViewbtn !== 0 ? (
                                      <span className="blur_css">
                                        +91 XXXXX-XXXXX
                                      </span>
                                    ) : (
                                      <span>+91 {formData.phone}</span>
                                    )}
                                    {editBtn === true && (
                                      <EditIcon
                                        sx={{
                                          fontSize: "14px",
                                          cursor: "pointer",
                                        }}
                                        onClick={() => handleEditBtn("phone")}
                                      />
                                    )}
                                  </span>
                                )}
                              </span>
                            </div>
                          </div>
                          <div className="mobile-resp">
                            <div>
                              <MdOutlineMail
                                className="ml-2"
                                style={{
                                  color: "#020671",
                                }}
                              />
                            </div>
                            <div>
                              <span
                                className="ml-2"
                                style={{ fontSize: "14px" }}
                              >
                                {/* {formData.email} */}
                                {showViewbtn !== 0 ? (
                                  <span
                                    className="blur_css ml-2"
                                    style={{ fontSize: "14px" }}
                                  >
                                    XXXXXXXXXXX
                                  </span>
                                ) : (
                                  <span
                                    className="ml-2"
                                    style={{ fontSize: "14px" }}
                                  >
                                    {formData.email}
                                  </span>
                                )}
                              </span>
                            </div>
                          </div>
                          <div className="mobile-resp">
                            {/* <div>
                                                            <CiGlobe
                                                                className="ml-2"
                                                                style={{
                                                                    color: "#020671",
                                                                }}
                                                            />
                                                        </div> */}

                            <div>
                              <span
                                className="ml-2"
                                style={{ fontSize: "14px" }}
                              >
                                {editKey === "website" ? (
                                  <div className="d-inline-block">
                                    <div className="d-flex align-items-start">
                                      <div>
                                        <Controller
                                          name="website"
                                          control={control}
                                          defaultValue=""
                                          rules={{
                                            required: false,
                                            validate: (value) =>
                                              value === "" ||
                                              /^(https?:\/\/)?(www\.)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(:\d{1,5})?(\/\S*)?$/.test(
                                                value
                                              ) ||
                                              "Please enter valid URL",
                                          }}
                                          render={({ field }) => (
                                            <input
                                              placeholder="Enter Website"
                                              type="text"
                                              {...field}
                                              className="sml-inp"
                                            />
                                          )}
                                        />
                                        <FormHelperText className="text-danger">
                                          {errors.website &&
                                            errors.website.message}
                                        </FormHelperText>
                                      </div>
                                      <Button type="submit">
                                        <DoneOutlineIcon
                                          sx={{
                                            fontSize: "16px",
                                            cursor: "pointer",
                                          }}
                                        />
                                      </Button>
                                    </div>
                                  </div>
                                ) : (
                                  <span>
                                    <span
                                      // href={formData.website}
                                      onClick={() =>
                                        handleRedirects(formData.website)
                                      }
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      <img
                                        src="/images/icon/www.png"
                                        alt="website logo"
                                        style={{
                                          width: "100%",
                                          maxWidth: "33px",
                                          cursor: "pointer",
                                        }}
                                      />
                                    </span>
                                    {editBtn === true && (
                                      <EditIcon
                                        sx={{
                                          fontSize: "14px",
                                          cursor: "pointer",
                                        }}
                                        onClick={() => handleEditBtn("website")}
                                      />
                                    )}
                                  </span>
                                )}
                              </span>
                            </div>
                          </div>
                        </div>
                        {type === "CORE-TEAM" &&
                          fromWhere === "AdminUserList" && (
                            <>
                              {hasPrivilege("43") ? (
                                <>
                                  {formData.verified === false ? (
                                    <div className="view-con mt-3">
                                      <Button
                                        variant="outlined"
                                        className="edit-btn-profile"
                                        sx={{
                                          textTransform: "none",
                                          border: "1px solid",
                                          borderColor: "#020671",
                                          color: "#020671",
                                          padding: "6px 30px",
                                        }}
                                        onClick={() =>
                                          handleVerified(formData.userId)
                                        }
                                      >
                                        Mark as Verified
                                      </Button>
                                    </div>
                                  ) : (
                                    ""
                                  )}
                                </>
                              ) : (
                                ""
                              )}
                            </>
                          )}
                        {showViewbtn !== 0 && (
                          <div className="text-right mt-3">
                            <Button
                              variant="outlined"
                              className="edit-btn-profile"
                              sx={{
                                textTransform: "none",
                                border: "1px solid",
                                borderColor: "#020671",
                                color: "#020671",
                                padding: "6px 30px",
                              }}
                              onClick={handlemaskClickOpen}
                            >
                              View Contact
                            </Button>
                          </div>
                        )}
                        {/* {userProfileId === 0 && ( */}
                        {userProfileId === 0 && names !== "add" && (
                          <div className="profile-btn  mt-3">
                            <div className="mr-3 edit-btn-res">
                              {editBtn === false && (
                                <Button
                                  variant="outlined"
                                  className="edit-btn-profile mr-2"
                                  sx={{
                                    textTransform: "none",
                                    border: "1px solid",
                                    borderColor: "#020671",
                                    color: "#020671",
                                    padding: "6px 20px",
                                  }}
                                  onClick={handleOpenEdit}
                                >
                                  Edit Profile
                                </Button>
                              )}
                              {editBtn === true && (
                                <Button
                                  variant="outlined"
                                  className="edit-btn-profile mr-2"
                                  sx={{
                                    textTransform: "none",
                                    border: "1px solid",
                                    borderColor: "#020671",
                                    color: "#020671",
                                    padding: "6px 20px",
                                  }}
                                  type="submit"
                                >
                                  Save Profile
                                </Button>
                              )}
                              <Button
                                onClick={supportPage}
                                variant="contained"
                                sx={{
                                  color: "#fff",
                                  fontSize: "14px",
                                  background: "#020671",
                                  textTransform: "none",
                                  "&:hover": { backgroundColor: "#020671" },
                                }}
                              >
                                Raise or View Support
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="pb-5">
                    <Grid
                      container
                      direction="row"
                      alignItems="flex-start"
                      justifyContent="center"
                      spacing={5}
                    >
                      <Grid item xs={12} sm={12}>
                        <div className="mt-2">
                          <Grid
                            container
                            direction="row"
                            justifyContent="space-around"
                            alignItems="flex-start"
                            spacing={1}
                          >
                            {roleTypes !== "MEDIA-AGENCY" &&
                              roleTypes !== "EDU-INST" && (
                                <>
                                  <Grid
                                    item
                                    xs={12}
                                    sm={12}
                                    md={3}
                                    lg={3}
                                    xl={3}
                                  >
                                    <div className="profile-box1">
                                      <div>
                                        <h6 style={{ fontWeight: "600" }}>
                                          Key Highlights
                                        </h6>
                                        <ul className="p-0">
                                          {(roleTypes === "INCUBATOR" ||
                                            roleTypes === "ACCELARATOR" ||
                                            roleTypes === "BANK" ||
                                            roleTypes ===
                                              "BLOGGER-INFLUENCER" ||
                                            roleTypes === "NGO") && (
                                            <li className="d-flex align-items-start justify-content-start">
                                              <div className="key-img mt-2">
                                                <img
                                                  src="/images/FocussedSector.png"
                                                  alt="pieChart"
                                                />
                                              </div>
                                              <div className="ml-3">
                                                <span className="list-span">
                                                  Focused Sector
                                                </span>
                                                <p className="list-para">
                                                  {formData.focusedSector
                                                    ? formData.focusedSector.map(
                                                        (item, index) => (
                                                          <React.Fragment
                                                            key={index}
                                                          >
                                                            {index > 0 && ", "}
                                                            {item}
                                                          </React.Fragment>
                                                        )
                                                      )
                                                    : "Focused sectors not available"}
                                                </p>
                                              </div>
                                            </li>
                                          )}
                                          {(roleTypes === "INCUBATOR" ||
                                            roleTypes === "ACCELARATOR" ||
                                            roleTypes === "BANK" ||
                                            roleTypes === "MEDIA-AGENCY" ||
                                            roleTypes ===
                                              "BLOGGER-INFLUENCER" ||
                                            roleTypes === "NGO") && (
                                            <li className="d-flex align-items-start justify-content-start">
                                              <div className="key-img mt-2">
                                                <img
                                                  src={
                                                    "/images/PreferredStage.png"
                                                  }
                                                  alt="pieChart"
                                                />
                                              </div>
                                              <div className="ml-3">
                                                <>
                                                  <span className="list-span">
                                                    Preferred Stage
                                                  </span>
                                                </>
                                                <>
                                                  <p className="list-para">
                                                    {formData.preferredStage ? (
                                                      <>
                                                        {formData.preferredStage.map(
                                                          (item, index) => (
                                                            <React.Fragment
                                                              key={index}
                                                            >
                                                              {index > 0 &&
                                                                ", "}
                                                              {item}
                                                            </React.Fragment>
                                                          )
                                                        )}
                                                      </>
                                                    ) : (
                                                      <>-</>
                                                    )}
                                                  </p>
                                                </>
                                              </div>
                                            </li>
                                          )}
                                          {(roleTypes === "INCUBATOR" ||
                                            roleTypes === "ACCELARATOR" ||
                                            roleTypes === "BANK" ||
                                            roleTypes === "MEDIA-AGENCY" ||
                                            roleTypes ===
                                              "BLOGGER-INFLUENCER" ||
                                            roleTypes === "NGO") && (
                                            <li className="d-flex align-items-start justify-content-start">
                                              <div className="key-img mt-2">
                                                <img
                                                  src={
                                                    "/images/NatureEntity.png"
                                                  }
                                                  alt="pieChart"
                                                />
                                              </div>
                                              <div className="ml-3">
                                                <>
                                                  <span className="list-span">
                                                    Nature of Entity
                                                  </span>
                                                </>
                                                <>
                                                  <p className="list-para">
                                                    {formData.natureOfEntity
                                                      ? formData.natureOfEntity
                                                      : "-"}
                                                  </p>
                                                </>
                                              </div>
                                            </li>
                                          )}
                                          {(roleTypes === "INCUBATOR" ||
                                            roleTypes === "ACCELARATOR" ||
                                            roleTypes === "BANK" ||
                                            roleTypes === "MEDIA-AGENCY" ||
                                            roleTypes ===
                                              "BLOGGER-INFLUENCER" ||
                                            roleTypes === "NGO") && (
                                            <li className="d-flex align-items-start justify-content-start">
                                              <div className="key-img mt-2">
                                                <img
                                                  src={
                                                    "/images/AvailableFacilities.png"
                                                  }
                                                  alt="pieChart"
                                                />
                                              </div>
                                              <div className="ml-3">
                                                <>
                                                  <span className="list-span">
                                                    Available Facilities
                                                  </span>
                                                </>
                                                <>
                                                  <p className="list-para">-</p>
                                                </>
                                              </div>
                                            </li>
                                          )}
                                          {roleTypes === "ACCELARATOR" && (
                                            <li className="d-flex align-items-start justify-content-start">
                                              <div className="key-img mt-2">
                                                <img
                                                  src={
                                                    "/images/funding-ticket.png "
                                                  }
                                                  alt="pieChart"
                                                />
                                              </div>
                                              <div className="ml-3">
                                                <>
                                                  <span className="list-span">
                                                    Fund Ticket Size
                                                  </span>
                                                </>
                                                <>
                                                  <p className="list-para">
                                                    {" "}
                                                    {formData.fundingTicketSize
                                                      ? formData.fundingTicketSize
                                                      : "-"}
                                                  </p>
                                                </>
                                              </div>
                                            </li>
                                          )}
                                          {roleTypes !== "EDU-INST" && (
                                            <li className="d-flex align-items-start justify-content-start">
                                              <div className="key-img mt-2">
                                                <img
                                                  src={"/images/avability.png"}
                                                  alt="pieChart"
                                                />
                                              </div>
                                              <div className="ml-3">
                                                <>
                                                  <span className="list-span">
                                                    Incubation availability
                                                  </span>
                                                </>
                                                <>
                                                  <p className="list-para">
                                                    {" "}
                                                    {formData.available
                                                      ? formData.available
                                                      : "-"}
                                                  </p>
                                                </>
                                              </div>
                                            </li>
                                          )}
                                          {roleTypes !== "EDU-INST" && (
                                            <li className="d-flex align-items-start justify-content-start">
                                              <div className="key-img mt-2">
                                                <img
                                                  src={
                                                    "/images/incubation name.png "
                                                  }
                                                  alt="pieChart"
                                                />
                                              </div>
                                              <div className="ml-3">
                                                <>
                                                  <span className="list-span">
                                                    Incubation Name
                                                  </span>
                                                </>
                                                <>
                                                  <p className="list-para">
                                                    {" "}
                                                    {formData.incubationName
                                                      ? formData.incubationName
                                                      : "-"}
                                                  </p>
                                                </>
                                              </div>
                                            </li>
                                          )}
                                          {roleTypes === "GOVT-AGENCY" && (
                                            <li className="d-flex align-items-start justify-content-start">
                                              <div className="key-img mt-2">
                                                <img
                                                  src={
                                                    "/images/incubation name.png "
                                                  }
                                                  alt="pieChart"
                                                />
                                              </div>
                                              <div className="ml-3">
                                                <>
                                                  <span className="list-span">
                                                    Department
                                                  </span>
                                                </>
                                                <>
                                                  <p className="list-para">
                                                    {" "}
                                                    {formData.department
                                                      ? formData.department
                                                      : "-"}
                                                  </p>
                                                </>
                                              </div>
                                            </li>
                                          )}
                                          {roleTypes === "CORPORATE" && (
                                            <li className="d-flex align-items-start justify-content-start">
                                              <div className="key-img mt-2">
                                                <img
                                                  src={
                                                    "/images/incubation name.png "
                                                  }
                                                  alt="pieChart"
                                                />
                                              </div>
                                              <div className="ml-3">
                                                <>
                                                  <span className="list-span">
                                                    Industry
                                                  </span>
                                                </>
                                                <>
                                                  <p className="list-para">
                                                    {" "}
                                                    {formData.industry
                                                      ? formData.industry
                                                      : "-"}
                                                  </p>
                                                </>
                                              </div>
                                            </li>
                                          )}
                                          <li className="d-flex align-items-start justify-content-start">
                                            <div className="key-img mt-2">
                                              <img
                                                src={"/images/Year.png "}
                                                alt="pieChart"
                                              />
                                            </div>
                                            <div className="ml-3">
                                              {roleTypes !== "EDU-INST" && (
                                                <>
                                                  {" "}
                                                  <>
                                                    <span className="list-span">
                                                      Year of Registration
                                                    </span>
                                                  </>
                                                  <>
                                                    <p className="list-para">
                                                      {" "}
                                                      {formData.yearOfReg
                                                        ? formData.yearOfReg
                                                        : "-"}
                                                    </p>
                                                  </>
                                                </>
                                              )}
                                            </div>
                                          </li>
                                          {roleTypes === "CORPORATE" && (
                                            <li className="d-flex align-items-start justify-content-start">
                                              <div className="key-img mt-2">
                                                <img
                                                  src={
                                                    "/images/incubation name.png "
                                                  }
                                                  alt="pieChart"
                                                />
                                              </div>
                                              <div className="ml-3">
                                                <>
                                                  <span className="list-span">
                                                    S2C
                                                  </span>
                                                </>
                                                <>
                                                  <p className="list-para">
                                                    {" "}
                                                    {formData.interestToConductS2c
                                                      ? formData.interestToConductS2c
                                                      : "-"}
                                                  </p>
                                                </>
                                              </div>
                                            </li>
                                          )}
                                          {roleTypes === "CORPORATE" && (
                                            <li className="d-flex align-items-start justify-content-start">
                                              <div className="key-img mt-2">
                                                <img
                                                  src={
                                                    "/images/open-innovation-profile.png "
                                                  }
                                                  alt="pieChart"
                                                />
                                              </div>
                                              <div className="ml-3">
                                                <>
                                                  <span className="list-span">
                                                    Open Innovation Challenges
                                                  </span>
                                                </>
                                                <>
                                                  <p className="list-para">
                                                    {" "}
                                                    {formData.challenges
                                                      ? formData.challenges
                                                      : "-"}
                                                  </p>
                                                </>
                                              </div>
                                            </li>
                                          )}
                                          {roleTypes === "CORPORATE" && (
                                            <li className="d-flex align-items-start justify-content-start">
                                              <div className="key-img mt-2">
                                                <img
                                                  src={
                                                    "/images/csr-fund-profile.png"
                                                  }
                                                  alt="pieChart"
                                                />
                                              </div>
                                              <div className="ml-3">
                                                <>
                                                  <span className="list-span">
                                                    CSR Fund Allocation
                                                  </span>
                                                </>
                                                <>
                                                  <p className="list-para">
                                                    {" "}
                                                    {formData.csrFund
                                                      ? formData.csrFund
                                                      : "-"}
                                                  </p>
                                                </>
                                              </div>
                                            </li>
                                          )}
                                        </ul>
                                      </div>
                                    </div>
                                  </Grid>
                                </>
                              )}

                            <Grid
                              item
                              xs={12}
                              sm={12}
                              md={
                                roleTypes === "MEDIA-AGENCY" ||
                                roleTypes === "EDU-INST"
                                  ? 12
                                  : 9
                              }
                              lg={
                                roleTypes === "MEDIA-AGENCY" ||
                                roleTypes === "EDU-INST"
                                  ? 12
                                  : 9
                              }
                              xl={
                                roleTypes === "MEDIA-AGENCY" ||
                                roleTypes === "EDU-INST"
                                  ? 12
                                  : 9
                              }
                            >
                               {(roleval === "CORPORATE" || roleval === 'INCUBATOR' || roleval === "GOVT-AGENCY") && (
                              <div
                                className="profile-box2 mb-2"
                                style={{ padding: 2 }}
                              >
                                <div style={{ padding: "5px 20px" }}>
                                  <h5>Explore the Ecosystem</h5>
                                </div>
                                {(roleval === "CORPORATE" || roleval === 'INCUBATOR') && (
                                  <Grid
                                    container
                                    spacing={5}
                                    direction={"row"}
                                    justifyContent="flex-start"
                                    alignItems={"center"}
                                    sx={{ padding: 2 }}
                                  >
                                    <Grid
                                      item
                                      xs={12}
                                      sm={12}
                                      md={3}
                                      lg={3}
                                      xl={3}
                                    >
                                      {/* Open Innovation Card */}
                                      <Card
                                        sx={{
                                          background:
                                            "linear-gradient(135deg, #f5f7ff 0%, #e8ecff 100%)",
                                          borderLeft: "4px solid #4a6bff",
                                          borderRadius: "12px",
                                          cursor: "pointer",
                                          transition: "all 0.3s ease",
                                          "&:hover": {
                                            transform: "translateY(-4px)",
                                            boxShadow:
                                              "0 8px 24px rgba(74, 107, 255, 0.2)",
                                          },
                                        }}
                                        onClick={() => handleOpenModal("OIN")}
                                      >
                                        <CardContent
                                          sx={{
                                            padding: "10px 20px !important",
                                          }}
                                        >
                                          {/* Left side: Icon and Text stacked vertically */}
                                          <Box
                                            sx={{
                                              display: "flex",
                                              flexDirection: "row",
                                              alignItems: "center",
                                              justifyContent: "space-between",
                                            }}
                                          >
                                            <Box
                                              sx={{
                                                bgcolor: "#4a6bff",
                                                width: 48,
                                                height: 48,
                                                borderRadius: "12px",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                mb: 1,
                                                color: "white",
                                              }}
                                            >
                                              <InnovationIcon fontSize="medium" />
                                              
                                            </Box>
                                            <span style={{marginLeft: '5px'}}> <ArrowIcon style={{ color: "#4a6bff"}}/></span>
                                            
                                          </Box>
                                          <Typography
                                              variant="body1"
                                              sx={{
                                                color: "#2d3b6b",
                                                fontWeight: 600,
                                              }}
                                            >
                                              Open Innovation
                                            </Typography>
                                        </CardContent>
                                      </Card>
                                    </Grid>
                                    {/* <Grid
                                      item
                                      xs={12}
                                      sm={12}
                                      md={3}
                                      lg={3}
                                      xl={3}
                                    >
                                      <Card
                                        sx={{
                                          background:
                                            "linear-gradient(135deg, #fff8f5 0%, #ffede8 100%)",
                                          borderLeft: "4px solid #ff6b4a",
                                          borderRadius: "12px",
                                          cursor: "pointer",
                                          transition: "all 0.3s ease",
                                          "&:hover": {
                                            transform: "translateY(-4px)",
                                            boxShadow:
                                              "0 8px 24px rgba(255, 107, 74, 0.2)",
                                          },
                                        }}
                                        onClick={() =>
                                          handleOpenModal("CATALYST")
                                        }
                                      >
                                        <CardContent
                                          sx={{
                                            padding: "10px 20px !important",
                                          }}
                                        >
                                          <Box
                                            sx={{
                                              display: "flex",
                                              flexDirection: "row",
                                              alignItems: "center",
                                              justifyContent: "space-between",
                                            }}
                                          >
                                            <Box
                                              sx={{
                                                bgcolor: "#ff6b4a",
                                                width: 48,
                                                height: 48,
                                                borderRadius: "12px",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                mb: 1,
                                                color: "white",
                                              }}
                                            >
                                              <CatalystIcon fontSize="medium" />
                                              
                                            </Box>
                                            <span style={{marginLeft: '10px'}}><ArrowIcon style={{color: "#ff6b4a" }}/></span>
                                           
                                          </Box>

                                         <Typography
                                              variant="body1"
                                              sx={{
                                                color: "#2d3b6b",
                                                fontWeight: 600,
                                              }}
                                            >
                                              Catalyst
                                            </Typography>
                                        </CardContent>
                                      </Card>
                                    </Grid> */}
                                    {/* <Grid
                                      item
                                      xs={12}
                                      sm={12}
                                      md={3}
                                      lg={3}
                                      xl={3}
                                    >
                                      <Card
                                        sx={{
                                          background:
                                            "linear-gradient(135deg, #e6fff5 0%, #ccf5ff 100%)",
                                          borderLeft: "4px solid #00bfa5",
                                          borderRadius: "12px",
                                          cursor: "pointer",
                                          transition: "all 0.3s ease",
                                          "&:hover": {
                                            transform: "translateY(-4px)",
                                            boxShadow:
                                              "0 8px 24px rgba(0, 191, 165, 0.2)",
                                          },
                                        }}
                                        onClick={() =>
                                          handleOpenModal("TANFUND")
                                        }
                                      >
                                        <CardContent
                                          sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            padding: "10px 20px !important",
                                          }}
                                        >                                        
                                          <Box
                                            sx={{
                                              display: "flex",
                                              flexDirection: "column",
                                              alignItems: "flex-start",
                                            }}
                                          >
                                            <Box
                                              sx={{
                                                backgroundColor: "#00bfa5",
                                                width: 48,
                                                height: 48,
                                                borderRadius: "12px",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                mb: 1,
                                                color: "white",
                                              }}
                                            >
                                              <MonetizationOnIcon fontSize="medium" />
                                            </Box>
                                            <Typography
                                              variant="body1"
                                              sx={{
                                                color: "#2d3b6b",
                                                fontWeight: 600,
                                              }}
                                            >
                                              Tanfund
                                            </Typography>
                                          </Box>
                                          <Box sx={{ color: "#00bfa5" }}>
                                            <ArrowIcon />
                                          </Box>
                                        </CardContent>
                                      </Card>
                                    </Grid> */}
                                  </Grid>
                                )}

                                {roleval === "GOVT-AGENCY" && (
                                  <Grid
                                    container
                                    spacing={5}
                                    direction={"row"}
                                    justifyContent="flex-start"
                                    alignItems={"center"}
                                    sx={{ padding: 2 }}
                                  >
                                    <Grid
                                      item
                                      xs={12}
                                      sm={12}
                                      md={3}
                                      lg={3}
                                      xl={3}
                                    >
                                      {/* Open Innovation Card */}
                                      <Card
                                        sx={{
                                          background:
                                            "linear-gradient(135deg, #f5f7ff 0%, #e8ecff 100%)",
                                          borderLeft: "4px solid #4a6bff",
                                          borderRadius: "12px",
                                          cursor: "pointer",
                                          transition: "all 0.3s ease",
                                          "&:hover": {
                                            transform: "translateY(-4px)",
                                            boxShadow:
                                              "0 8px 24px rgba(74, 107, 255, 0.2)",
                                          },
                                        }}
                                        onClick={() => handleOpenModal("OIN")}
                                      >
                                        <CardContent
                                          sx={{
                                            padding: "10px 20px !important",
                                          }}
                                        >
                                          {/* Left side: Icon and Text stacked vertically */}
                                          <Box
                                            sx={{
                                              display: "flex",
                                              flexDirection: "row",
                                              alignItems: "center",
                                              justifyContent: "space-between",
                                            }}
                                          >
                                            <Box
                                              sx={{
                                                bgcolor: "#4a6bff",
                                                width: 48,
                                                height: 48,
                                                borderRadius: "12px",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                mb: 1,
                                                color: "white",
                                              }}
                                            >
                                              <InnovationIcon fontSize="medium" />
                                              
                                            </Box>
                                            <span style={{marginLeft: '5px'}}> <ArrowIcon style={{ color: "#4a6bff"}}/></span>
                                            
                                          </Box>
                                          <Typography
                                              variant="body1"
                                              sx={{
                                                color: "#2d3b6b",
                                                fontWeight: 600,
                                              }}
                                            >
                                              Open Innovation
                                            </Typography>
                                        </CardContent>
                                      </Card>
                                    </Grid>
                                  </Grid>
                                )}
                              </div>)}
                          
                              <div className="profile-box2">
                                <div className="invest-edit-abt">
                                  <div>
                                    <h5>About</h5>
                                  </div>
                                  <div>
                                    {editKey === "about" ? (
                                      <div>
                                        {" "}
                                        <Button type="submit">
                                          <DoneOutlineIcon
                                            sx={{
                                              fontSize: "16px",
                                              cursor: "pointer",
                                            }}
                                          />
                                        </Button>
                                      </div>
                                    ) : (
                                      <>
                                        {editBtn === true && (
                                          <EditIcon
                                            sx={{
                                              fontSize: "14px",
                                              cursor: "pointer",
                                              marginLeft: "5px",
                                            }}
                                            onClick={() =>
                                              handleEditBtn("about")
                                            }
                                          />
                                        )}
                                      </>
                                    )}
                                  </div>
                                </div>

                                {roleTypes === "MEDIA-AGENCY" ? (
                                  <>
                                    {editKey === "about" ? (
                                      <div className="d-inline-block">
                                        <div className="d-flex align-items-start">
                                          <div>
                                            <Controller
                                              name="organizationBrief"
                                              control={control}
                                              defaultValue=""
                                              rules={{
                                                required: `Organization Brief is required`,
                                              }}
                                              render={({ field }) => (
                                                <textarea
                                                  type="text"
                                                  {...field}
                                                  className="invest-area"
                                                  inputProps={{
                                                    maxLength: 500,
                                                  }}
                                                />
                                              )}
                                            />
                                            <FormHelperText className="text-danger">
                                              {errors.organizationBrief &&
                                                errors.organizationBrief
                                                  .message}
                                            </FormHelperText>
                                          </div>
                                        </div>
                                      </div>
                                    ) : (
                                      <p className="para">
                                        {formData.organizationBrief}
                                      </p>
                                    )}
                                  </>
                                ) : (
                                  <>
                                    {editKey === "about" ? (
                                      <div className="d-inline-block">
                                        <div className="d-flex align-items-start">
                                          <div>
                                            <Controller
                                              name="about"
                                              control={control}
                                              defaultValue=""
                                              rules={{
                                                required: "Brief is required",
                                                validate: {
                                                  noWhitespace: (value) =>
                                                    !isWhitespace(value) ||
                                                    "Whitespace not allowed",
                                                },
                                              }}
                                              render={({ field }) => (
                                                <textarea
                                                  type="text"
                                                  {...field}
                                                  className="invest-area"
                                                  maxLength={500}
                                                />
                                              )}
                                            />
                                            <FormHelperText className="text-danger">
                                              {errors.about &&
                                                errors.about.message}
                                            </FormHelperText>
                                          </div>
                                        </div>
                                      </div>
                                    ) : (
                                      <p className="para">
                                        {displayText}
                                        {isTruncated && (
                                          <span
                                            onClick={toggleReadMore}
                                            style={{
                                              cursor: "pointer",
                                              color: "#7F9AD2",
                                            }}
                                          >
                                            {showFull
                                              ? " Read Less"
                                              : " Read More..."}
                                          </span>
                                        )}
                                      </p>
                                    )}
                                  </>
                                )}
                              </div>
                              {(roleTypes === "MEDIA-AGENCY" ||
                                roleTypes === "BLOGGER-INFLUENCER" ||
                                roleTypes === "NGO") && (
                                <>
                                  {/* {(userProfileId === 0) && ( */}
                                  <div className="profile-box2 mt-2">
                                    <div className="found-add-btn-prof">
                                      <div className="d-flex align-items-start justify-content-between">
                                        <h5 style={{ fontWeight: "600" }}>
                                          Team
                                        </h5>
                                        {addbtnShow && (
                                          <div>
                                            {editBtn === true && (
                                              // userProfileId === 0 && (
                                              <div className="text-right mb-3">
                                                <Button
                                                  variant="outlined"
                                                  onClick={() =>
                                                    addFounderBtn()
                                                  }
                                                >
                                                  +
                                                </Button>
                                              </div>
                                            )}
                                          </div>
                                        )}
                                      </div>
                                    </div>

                                    <div
                                      style={{
                                        width: "100%",
                                        overflowX: "auto",
                                      }}
                                    >
                                      <table
                                        className="table"
                                        style={{
                                          width: "100%",
                                          borderCollapse: "collapse",
                                        }}
                                      >
                                        <tbody>
                                          {founderFields &&
                                            founderFields.map((field, i) => (
                                              <>
                                                {editKey === i ? (
                                                  <>
                                                    <tr key={i}>
                                                      <td
                                                        style={{
                                                          padding: "0.75rem",
                                                          verticalAlign: "top",
                                                        }}
                                                      >
                                                        <div className="d-flex align-items-center founder-profile-img">
                                                          <div>
                                                            <div className="logo_div">
                                                              <img
                                                                src={
                                                                  getValues(
                                                                    `founders.${i}.profileUrl`
                                                                  )
                                                                    ? getValues(
                                                                        `founders.${i}.profileUrl`
                                                                      )
                                                                    : "/images/user.png"
                                                                }
                                                                className="founder-logo img-fluid"
                                                                alt={"name"}
                                                              />
                                                              <div className="camera_icon">
                                                                <Controller
                                                                  name={`founders.${i}.profileUrl`}
                                                                  control={
                                                                    control
                                                                  }
                                                                  defaultValue=""
                                                                  rules={{
                                                                    required: false,
                                                                  }}
                                                                  render={({
                                                                    field,
                                                                  }) => (
                                                                    <Button
                                                                      {...field}
                                                                      onChange={(
                                                                        e
                                                                      ) =>
                                                                        handleFileUpload(
                                                                          e,
                                                                          `founders.${i}.profile`,
                                                                          `founders.${i}.profileName`,
                                                                          `founders.${i}.profileUrl`
                                                                        )
                                                                      }
                                                                      component="label"
                                                                      startIcon={
                                                                        <CameraAltIcon />
                                                                      }
                                                                    >
                                                                      <VisuallyHiddenInput type="file" />
                                                                    </Button>
                                                                  )}
                                                                />
                                                              </div>
                                                            </div>
                                                            <FormHelperText className="text-danger">
                                                              {errors
                                                                .founders?.[i]
                                                                ?.profileUrl &&
                                                                errors
                                                                  .founders?.[i]
                                                                  ?.profileUrl
                                                                  .message}
                                                            </FormHelperText>
                                                          </div>

                                                          <div className="ml-3">
                                                            <p className="list-para mb-0">
                                                              <div>
                                                                <FormControl
                                                                  sx={{
                                                                    width:
                                                                      "200px",
                                                                    marginTop:
                                                                      "5px",
                                                                  }}
                                                                >
                                                                  <Controller
                                                                    name={`founders.${i}.name`}
                                                                    control={
                                                                      control
                                                                    }
                                                                    defaultValue=""
                                                                    rules={{
                                                                      required: `Name is required`,
                                                                    }}
                                                                    render={({
                                                                      field,
                                                                    }) => (
                                                                      <TextField
                                                                        label="Name *"
                                                                        placeholder="Enter name"
                                                                        type="text"
                                                                        {...field}
                                                                        size="small"
                                                                        error={
                                                                          errors
                                                                            .founders?.[
                                                                            i
                                                                          ]
                                                                            ?.name &&
                                                                          errors
                                                                            .founders?.[
                                                                            i
                                                                          ]
                                                                            ?.name
                                                                        }
                                                                      />
                                                                    )}
                                                                  />
                                                                  <FormHelperText className="text-danger">
                                                                    {errors
                                                                      .founders?.[
                                                                      i
                                                                    ]?.name &&
                                                                      errors
                                                                        .founders?.[
                                                                        i
                                                                      ]?.name
                                                                        .message}
                                                                  </FormHelperText>
                                                                </FormControl>
                                                              </div>
                                                            </p>

                                                            <p className="paras mb-0">
                                                              <div>
                                                                <Controller
                                                                  name={`founders.${i}.designation`}
                                                                  control={
                                                                    control
                                                                  }
                                                                  defaultValue=""
                                                                  rules={{
                                                                    required: true,
                                                                  }}
                                                                  render={({
                                                                    field,
                                                                    fieldState:
                                                                      { error },
                                                                  }) => (
                                                                    <Autocomplete
                                                                      disableClearable
                                                                      size="small"
                                                                      {...field}
                                                                      options={
                                                                        designation
                                                                      }
                                                                      onChange={(
                                                                        event,
                                                                        newValue
                                                                      ) =>
                                                                        handleSelectDesignation(
                                                                          newValue,
                                                                          i
                                                                        )
                                                                      }
                                                                      renderInput={(
                                                                        params
                                                                      ) => (
                                                                        <TextField
                                                                          {...params}
                                                                          label="Designation *"
                                                                          placeholder="Select Designation"
                                                                          error={
                                                                            !!error
                                                                          }
                                                                          helperText={
                                                                            error
                                                                              ? "Designation is required"
                                                                              : ""
                                                                          }
                                                                        />
                                                                      )}
                                                                      fullWidth
                                                                      margin="normal"
                                                                      ListboxProps={{
                                                                        style: {
                                                                          textAlign:
                                                                            "left",
                                                                        },
                                                                      }}
                                                                    />
                                                                  )}
                                                                />
                                                                <FormHelperText className="text-danger">
                                                                  {errors
                                                                    .founders?.[
                                                                    i
                                                                  ]
                                                                    ?.designation &&
                                                                    errors
                                                                      .founders?.[
                                                                      i
                                                                    ]
                                                                      ?.designation
                                                                      .message}
                                                                </FormHelperText>
                                                              </div>
                                                              <div className="d-flex align-items-center">
                                                                <Controller
                                                                  name={`founders.${i}.physicallyChallenged`}
                                                                  control={
                                                                    control
                                                                  }
                                                                  defaultValue=""
                                                                  rules={{
                                                                    required: false,
                                                                  }}
                                                                  render={({
                                                                    field,
                                                                  }) => (
                                                                    <FormControlLabel
                                                                      {...field}
                                                                      control={
                                                                        <Checkbox
                                                                          value={
                                                                            field.value
                                                                          }
                                                                          checked={
                                                                            field.value
                                                                          }
                                                                        />
                                                                      }
                                                                      label="Physically Challenged"
                                                                    />
                                                                  )}
                                                                />
                                                              </div>
                                                            </p>
                                                          </div>
                                                        </div>
                                                      </td>
                                                      <td
                                                        style={{
                                                          padding: "0.75rem",
                                                          verticalAlign: "top",
                                                        }}
                                                      >
                                                        <div>
                                                          <div>
                                                            <FormControl
                                                              sx={{
                                                                width: "200px",
                                                                marginTop:
                                                                  "5px",
                                                              }}
                                                            >
                                                              <Controller
                                                                name={`founders.${i}.linkedin`}
                                                                control={
                                                                  control
                                                                }
                                                                defaultValue=""
                                                                rules={{
                                                                  required: false,
                                                                  pattern: {
                                                                    value:
                                                                      linkedInPattern,
                                                                    message:
                                                                      "Invalid LinkedIn profile URL",
                                                                  },
                                                                }}
                                                                render={({
                                                                  field,
                                                                }) => (
                                                                  <TextField
                                                                    label="LinkedIn"
                                                                    placeholder="Enter LinkedIn"
                                                                    type="text"
                                                                    {...field}
                                                                    size="small"
                                                                    error={
                                                                      errors
                                                                        .founders?.[
                                                                        i
                                                                      ]
                                                                        ?.linkedin &&
                                                                      errors
                                                                        .founders?.[
                                                                        i
                                                                      ]
                                                                        ?.linkedin
                                                                    }
                                                                  />
                                                                )}
                                                              />
                                                              <FormHelperText className="text-danger">
                                                                {errors
                                                                  .founders?.[i]
                                                                  ?.linkedin &&
                                                                  errors
                                                                    .founders?.[
                                                                    i
                                                                  ]?.linkedin
                                                                    .message}
                                                              </FormHelperText>
                                                            </FormControl>
                                                          </div>
                                                          <div>
                                                            <Controller
                                                              name={`founders.${i}.gender`}
                                                              control={control}
                                                              defaultValue=""
                                                              rules={{
                                                                required: true,
                                                              }}
                                                              render={({
                                                                field: {
                                                                  onChange,
                                                                  value,
                                                                },
                                                                fieldState: {
                                                                  error,
                                                                },
                                                              }) => (
                                                                <Autocomplete
                                                                  disableClearable
                                                                  disablePortal
                                                                  options={
                                                                    gender
                                                                  }
                                                                  getOptionLabel={(
                                                                    option
                                                                  ) => option}
                                                                  value={
                                                                    value || []
                                                                  }
                                                                  onChange={(
                                                                    event,
                                                                    newValue
                                                                  ) =>
                                                                    onChange(
                                                                      newValue
                                                                    )
                                                                  }
                                                                  size="small"
                                                                  renderInput={(
                                                                    params
                                                                  ) => (
                                                                    <TextField
                                                                      {...params}
                                                                      label="Gender *"
                                                                      placeholder="Select Gender"
                                                                      error={
                                                                        !!error
                                                                      }
                                                                      helperText={
                                                                        error
                                                                          ? "Gender is required"
                                                                          : ""
                                                                      }
                                                                    />
                                                                  )}
                                                                  margin="normal"
                                                                />
                                                              )}
                                                            />
                                                            <FormHelperText className="text-danger">
                                                              {errors
                                                                .founders?.[i]
                                                                ?.gender &&
                                                                errors
                                                                  .founders?.[i]
                                                                  ?.message}
                                                            </FormHelperText>
                                                          </div>
                                                        </div>
                                                      </td>
                                                      <td
                                                        style={{
                                                          padding: "0.75rem",
                                                          verticalAlign: "top",
                                                        }}
                                                      >
                                                        <div>
                                                          <div>
                                                            <FormControl
                                                              sx={{
                                                                width: "200px",
                                                                marginTop:
                                                                  "5px",
                                                              }}
                                                            >
                                                              <Controller
                                                                name={`founders.${i}.phone`}
                                                                control={
                                                                  control
                                                                }
                                                                defaultValue=""
                                                                rules={{
                                                                  required:
                                                                    "Phone Number is required",
                                                                  validate:
                                                                    validatePhoneNumber,
                                                                }}
                                                                render={({
                                                                  field,
                                                                }) => (
                                                                  <TextField
                                                                    variant="outlined"
                                                                    label="Phone Number *"
                                                                    placeholder="Enter Phone Number"
                                                                    fullWidth
                                                                    type="text"
                                                                    {...field}
                                                                    onKeyDown={(
                                                                      e
                                                                    ) =>
                                                                      validateNumberonly(
                                                                        e
                                                                      )
                                                                    }
                                                                    inputProps={{
                                                                      maxLength: 10,
                                                                    }}
                                                                    size="small"
                                                                    error={
                                                                      errors
                                                                        .founders?.[
                                                                        i
                                                                      ]
                                                                        ?.phone &&
                                                                      errors
                                                                        .founders?.[
                                                                        i
                                                                      ]?.phone
                                                                    }
                                                                  />
                                                                )}
                                                              />
                                                              <FormHelperText className="text-danger">
                                                                {errors
                                                                  .founders?.[i]
                                                                  ?.phone &&
                                                                  errors
                                                                    .founders?.[
                                                                    i
                                                                  ]?.phone
                                                                    .message}
                                                              </FormHelperText>
                                                            </FormControl>
                                                          </div>
                                                          <div>
                                                            <FormControl
                                                              sx={{
                                                                width: "200px",
                                                                marginTop:
                                                                  "5px",
                                                              }}
                                                            >
                                                              <Controller
                                                                name={`founders.${i}.email`}
                                                                control={
                                                                  control
                                                                }
                                                                defaultValue=""
                                                                rules={{
                                                                  required:
                                                                    "Mail ID is required",
                                                                  validate:
                                                                    validateEmail,
                                                                }}
                                                                render={({
                                                                  field,
                                                                }) => (
                                                                  <TextField
                                                                    size="small"
                                                                    variant="outlined"
                                                                    label="Mail ID *"
                                                                    placeholder="Enter Mail ID"
                                                                    fullWidth
                                                                    type="text"
                                                                    {...field}
                                                                    error={
                                                                      errors
                                                                        .founders?.[
                                                                        i
                                                                      ]
                                                                        ?.email &&
                                                                      errors
                                                                        .founders?.[
                                                                        i
                                                                      ]?.email
                                                                    }
                                                                    onInput={(
                                                                      e
                                                                    ) =>
                                                                      handleEmailVerfication(
                                                                        e.target
                                                                          .value,
                                                                        i
                                                                      )
                                                                    }
                                                                    InputProps={{
                                                                      endAdornment:
                                                                        getValues(
                                                                          `founders.${i}.emailVerify`
                                                                        ) ===
                                                                        true ? (
                                                                          <InputAdornment position="end">
                                                                            <CheckCircleIcon color="success" />
                                                                          </InputAdornment>
                                                                        ) : getValues(
                                                                            `founders.${i}.emailVerify`
                                                                          ) ===
                                                                          false ? (
                                                                          <InputAdornment position="end">
                                                                            <CloseIcon color="error" />
                                                                          </InputAdornment>
                                                                        ) : null,
                                                                    }}
                                                                  />
                                                                )}
                                                              />
                                                              <FormHelperText className="text-danger">
                                                                {errors
                                                                  .founders?.[i]
                                                                  ?.email &&
                                                                  errors
                                                                    .founders?.[
                                                                    i
                                                                  ]?.email
                                                                    .message}
                                                              </FormHelperText>
                                                            </FormControl>
                                                          </div>
                                                        </div>
                                                      </td>

                                                      <td>
                                                        {/* {(userProfileId === 0) && ( */}
                                                        {(editBtn === true ||
                                                          names === "add") && (
                                                          <div className="setEdittd">
                                                            <Button
                                                              type="submit"
                                                              sx={{
                                                                marginLeft:
                                                                  "10px",
                                                              }}
                                                              disabled={
                                                                !getValues(
                                                                  `founders.${i}.emailVerify`
                                                                )
                                                              }
                                                            >
                                                              <DoneOutlineIcon
                                                                sx={{
                                                                  fontSize:
                                                                    "16px",
                                                                  cursor:
                                                                    "pointer",
                                                                }}
                                                              />
                                                            </Button>
                                                            <DeleteForeverIcon
                                                              sx={{
                                                                fontSize:
                                                                  "16px",
                                                                cursor:
                                                                  "pointer",
                                                                marginLeft:
                                                                  "5px",
                                                                color: "red",
                                                              }}
                                                              onClick={() =>
                                                                founderDetailsRemove(
                                                                  i
                                                                )
                                                              }
                                                            />
                                                          </div>
                                                        )}
                                                      </td>
                                                    </tr>
                                                  </>
                                                ) : (
                                                  <tr key={i}>
                                                    <td
                                                      style={{
                                                        padding: "0.75rem",
                                                        verticalAlign: "top",
                                                      }}
                                                    >
                                                      <div className="d-flex align-items-center founder-profile-img">
                                                        <img
                                                          src={
                                                            field.profileUrl
                                                              ? field.profileUrl
                                                              : "/images/user.png"
                                                          }
                                                          alt="FounderImage"
                                                          className="img-fluid"
                                                        />
                                                        <div className="ml-3">
                                                          <p className="list-para mb-0">
                                                            {field.name}
                                                          </p>

                                                          <p className="paras mb-0">
                                                            {field.designation}
                                                          </p>
                                                        </div>
                                                      </div>
                                                    </td>
                                                    <td
                                                      style={{
                                                        padding: "0.75rem",
                                                        verticalAlign: "top",
                                                      }}
                                                    >
                                                      <div className="d-flex align-items-start">
                                                        <div className="mt-3 mr-2">
                                                          {field.physicallyChallenged ===
                                                            true && (
                                                            <img
                                                              src={
                                                                "/images/icon/disability.png"
                                                              }
                                                              alt="disable"
                                                              style={{
                                                                width: "100%",
                                                                maxWidth:
                                                                  "30px",
                                                              }}
                                                            />
                                                          )}
                                                        </div>
                                                        <div className="mt-3">
                                                          <a
                                                            href={
                                                              field.linkedin
                                                            }
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                          >
                                                            <img
                                                              src="/images/linkedin-logo.png"
                                                              alt="linkedin-icon"
                                                              className="linkedin-icn"
                                                            />
                                                          </a>
                                                        </div>
                                                      </div>
                                                    </td>
                                                    <td
                                                      style={{
                                                        padding: "0.75rem",
                                                        verticalAlign: "top",
                                                      }}
                                                    >
                                                      <div className="mt-2">
                                                        <div className="d-flex align-items-center table-resp">
                                                          <div>
                                                            <FaPhoneAlt
                                                              style={{
                                                                fontSize:
                                                                  "13px",
                                                                color:
                                                                  "#020671",
                                                              }}
                                                            />
                                                          </div>
                                                          <div>
                                                            {/* <span
                                                                                                                            style={{
                                                                                                                                fontSize: "13px",
                                                                                                                                paddingLeft: "5px",
                                                                                                                            }}
                                                                                                                        >
                                                                                                                            +91 {field.phone}
                                                                                                                        </span> */}
                                                            {showViewbtn !==
                                                            0 ? (
                                                              <span className="blur_css">
                                                                +91 XXXXX-XXXXX
                                                              </span>
                                                            ) : (
                                                              <span
                                                                style={{
                                                                  fontSize:
                                                                    "13px",
                                                                  paddingLeft:
                                                                    "5px",
                                                                }}
                                                              >
                                                                +91{" "}
                                                                {field.phone}
                                                              </span>
                                                            )}
                                                          </div>
                                                        </div>
                                                        <div className="d-flex align-items-center table-resp">
                                                          <MdOutlineMail
                                                            style={{
                                                              fontSize: "13px",
                                                              color: "#020671",
                                                            }}
                                                          />
                                                          <div>
                                                            {showViewbtn !==
                                                            0 ? (
                                                              <span
                                                                className="blur_css ml-2"
                                                                style={{
                                                                  fontSize:
                                                                    "14px",
                                                                }}
                                                              >
                                                                XXXXXXXXXXX
                                                              </span>
                                                            ) : (
                                                              <span
                                                                style={{
                                                                  fontSize:
                                                                    "13px",
                                                                  paddingLeft:
                                                                    "5px",
                                                                }}
                                                              >
                                                                {field.email}
                                                              </span>
                                                            )}
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </td>
                                                    <td>
                                                      {addbtnShow && (
                                                        <div>
                                                          {editBtn === true && (
                                                            <div className="setEdittd">
                                                              <EditIcon
                                                                sx={{
                                                                  fontSize:
                                                                    "16px",
                                                                  cursor:
                                                                    "pointer",
                                                                  marginLeft:
                                                                    "5px",
                                                                }}
                                                                onClick={() =>
                                                                  handleEditBtn(
                                                                    i
                                                                  )
                                                                }
                                                              />
                                                              <DeleteForeverIcon
                                                                sx={{
                                                                  fontSize:
                                                                    "16px",
                                                                  cursor:
                                                                    "pointer",
                                                                  marginLeft:
                                                                    "5px",
                                                                  color: "red",
                                                                }}
                                                                onClick={() =>
                                                                  founderDetailsRemove(
                                                                    i
                                                                  )
                                                                }
                                                              />
                                                            </div>
                                                          )}
                                                        </div>
                                                      )}
                                                      {/* )} */}
                                                    </td>
                                                  </tr>
                                                )}
                                              </>
                                            ))}
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                </>
                              )}

                              {/* )} */}
                            </Grid>
                          </Grid>
                        </div>
                      </Grid>
                    </Grid>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div>
          <Dialog
            fullWidth={fullWidth}
            maxWidth={maxWidth}
            open={smartOpen}
            onClose={availsmartClose}
          >
            <DialogContent>
              <div className="text-center">
                <img
                  src={"/images/Profile/sucess.png"}
                  alt=""
                  className="sucess-image"
                />
                <h4>Thank you for Requesting...</h4>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        {/* Qr-modal */}
        <Dialog
          fullWidth={fullWidth}
          maxWidth={maxWidth}
          open={qrModalopen}
          onClose={handleModalClose}
        >
          <DialogContent>
            <Qrcode path={path} />
          </DialogContent>
        </Dialog>
        <div>
          <MaskDialog />
        </div>      
      </div>
    </>
  );
};

export default EnablersProfilePage;

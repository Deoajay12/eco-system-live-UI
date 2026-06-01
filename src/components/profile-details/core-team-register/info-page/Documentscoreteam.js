import {
  Autocomplete,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Fab,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Grid,
  InputAdornment,
  Radio,
  RadioGroup,
  TextField,
} from "@mui/material";
import React, { useContext, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import DataContext from "../../../../context/DataContext";
import apiService from "../../../../api/apiService";
import cryptoJS from "../../../../hooks/cryptoJS";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import { MuiFileInput } from "mui-file-input";
import { Link } from "react-router-dom";
import PreviewIcon from "@mui/icons-material/Preview";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import notifyService from "../../../../api/notifySerivce";
import Viewimage from "../../../../api/Viewimage";

const Documentscoreteam = () => {
  var id = localStorage.getItem("id");
  const {
    navigator,
    validateEmail,
    validateNumberonly,
    setPageLoading,
    VisuallyHiddenInput,
    checkAlphanumeric,
    handleNextClick,
  } = useContext(DataContext);
  const [formData, setFormData] = useState({});
  const {
    handleSubmit,
    control,
    setValue,
    getValues,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({ values: formData });
  // const [checkMethod, setCheckMethod] = useState();
  useDidMountEffect(() => {
    handleNextClick(67);

    if (id !== null) {
      getApi();
    }
  }, []);
  const [checkMethod, setCheckMethod] = useState("save");
  const [pitchDeckValue, setPitchDeckValue] = useState(null);
  const [pitchDeckName, setPitchDeckName] = useState(null);
  const [pitchDeckURL, setPitchDeckURL] = useState(null);
  const [logoValue, setLogoValue] = useState(null);
  const [imageUpload, setImageUpload] = useState("");
  const [isModalOpen, setModalOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [viewImage, setViewImage] = useState("");
  const [viewImageName, setViewImageName] = useState("");
  const [fileLable, setFileLable] = useState("");

  // var pickdeck
  // const getApi = () => {
  //   var id = localStorage.getItem("id");
  //   apiService(`/coreteammemberregistration/get?id=${id}`, "", "get")
  //     .then((result) => {
  //       if (result && result.data) {
  //         var data = result.data;
  //         // pickdeck = data.pitchdeckURL
  //         
  //         // setCheckMethod(data.pitchdeckURL)
  //         if (result.data.pitchDeck) {
  //           setPitchDeckValue(result.data.pitchDeck);
  //           setPitchDeckName(result.data.pitchDeck);
  //           setPitchDeckURL(result.data.pitchdeckURL);
  //           setCheckMethod("update");
  //         }

  //         
  //         setFormData(data);
  //       }
  //     })
  //     .catch((err) => {});
  // };

  const getApi = () => {
    
    apiService(`coreteamregn/get?id=${id}`, "", "get")
      .then((result) => {
        
        if (result && result.data) {
          var data = result.data;
          setFormData(data);
          setImageUpload(data.photo);
        }
      })
      .catch((err) => {});
  };

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    
    apiService("coreteamregn/save", data, "post")
      .then((result) => {
        if (result.data.responseStatus === "Success") {
          navigator("/coreteam/moreinfo");
        }
      })
      .catch((err) => {});
  };
  const onError = (event) => {
    console.log("error Data:", event);
  };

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
  const role = localStorage.getItem("role");

  const handleClickOpen = (value, name) => {
    
    setViewImage(value);
    setViewImageName(name);

    setOpen(true);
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
                Organization Info {`>`}{" "}
                <span className="path_sapn">Documents</span>
              </p>
              <p className="ml-auto">
                <span className="count_num">4</span>/5
              </p>
            </div>
            <div className="signup_box_div mt-4">
              <form onSubmit={handleSubmit(onSubmit, onError)}>
              
                <Grid item lg={12} md={12} sm={12} xs={12} className="mb-3">
                  {imageUpload ? (
              
                    <div className="row">
                      <Grid item lg={7} md={7} sm={12} xs={12} className="mb-3">
                        <Controller
                          name="photo"
                          control={control}
                          defaultValue=""
                          rules={{ required: "pitchDeck File is required" }}
                          render={({ field }) => (
                            <Button
                              component="label"
                              variant="contained"
                              {...field}
                              fullWidth
                              onChange={(e) =>
                                handleFileUpload(
                                  e,
                                  "photo",
                                  "photoName",
                                  setLogoValue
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
                          <span className="fn-12 d-flex  mt-1 ">
                          Maximum 5 mb allowed (Accepted Format: jpeg, jpg, png)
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
                              getValues("photo"),
                              getValues("photoUrl")
                            )
                          }
                        >
                          Preview
                        </Button>
                      </Grid>
                    </div>
                  ) : (
                    <div className="form-group mt-2">
                      <Controller
                        name="photo"
                        control={control}
                        defaultValue=""
                        rules={{ required: "Photo is required" }}
                        render={({ field }) => (
                          <MuiFileInput
                            {...field}
                            onChange={(e) =>
                              handleFileUpload(
                                e,
                                "photo",
                                "photoName",
                                setLogoValue
                              )
                            }
                            value={logoValue}
                            variant="outlined"
                            fullWidth
                            label="Upload Photo *"
                            placeholder="Upload your Photo"
                            error={Boolean(errors.photo)}
                          />
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.photo && errors.photo.message}
                      </FormHelperText>
                      <div>
                      
                        <span className="font-sm">
                          Maximum 5 mb allowed (Accepted Format: jpeg, jpg, png){" "}
                          <span className="text-danger">*</span>
                        </span>
                      </div>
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
                    Next
                  </button>
                </Grid>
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
export default Documentscoreteam;

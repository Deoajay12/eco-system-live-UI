import {
  Box,
  Button,
  Dialog,
  DialogContent,
  FormHelperText,
  Grid,
  TextField,
} from "@mui/material";
import React, { useContext, useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import notifyService from "../../../../api/notifySerivce";
import DataContext from "../../../../context/DataContext";
import apiService from "../../../../api/apiService";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";

const Mapadd = ({
  handleCloseModal,
  actions,
  mapDataId1,
  mapDataId2,
  listApi,
}) => {
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useDidMountEffect(() => {
    if (actions === "update") {
      getApi();
    }
  }, []);
  const { setPageLoading, isWhitespace, validateNumberonly } =
    useContext(DataContext);
  const [formData, setFormData] = useState({});
  const {
    handleSubmit,
    control,
    setValue,
    reset,
    clearErrors,
    setError,
    formState: { errors },
  } = useForm({ values: formData });

  const getApi = () => {
    setPageLoading(true);
    apiService(`hub/admin/get?id1=${mapDataId1}&id2=${mapDataId2}`, "", "get")
      .then((res) => {
        setPageLoading(false);
        setFormData(res?.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const onSubmit = (data) => {
    console.log(data);
    if (data.inchargeUserid === 0) {
      setError("inchargeName", {
        type: "manual",
        message: "Select a valid Incharge",
      });
      return;
    }

    if (actions === "update") {
      data.id1 = mapDataId1;
      data.id2 = mapDataId2;
    }

    debugger;
    setPageLoading(true);
    apiService("hub/admin/save", data, "post")
      .then((res) => {
        setPageLoading(false);
        console.log(res);
        if (res) {
          if (res.data.responseStatus === "Success") {
            handleCloseModal();
            notifyService("success", "Success", "Saved Sucessfully");
            listApi();
            reset();
          }
        }
      })
      .catch((err) => {
        console.log(err);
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
  const [mapOpen, setMapOpen] = useState(false);
  const handleModalOpen = () => {
    setMapOpen(true);
  };
  const handleModalClose = () => {
    setMapOpen(false);
  };

  const [filteredOptions, setFilteredOptions] = useState([]);

  const [isOpen, setIsOpen] = useState(false);
  const handleSearchChange = (event) => {
    const value = event.target.value.trim();
    setValue("inchargeName", "");
    setValue("inchargeUserid", 0);
    if (value === "") {
      setIsOpen(false);
      setFilteredOptions([]);
      return;
    }

    setIsOpen(false);
    var req = { searchString: value };

    apiService("hub/user/list", req, "post")
      .then((result) => {
        if (result && result.data && result.data.userDetails) {
          setFilteredOptions(result.data.userDetails);
          setIsOpen(true);
        } else {
          setFilteredOptions([]);
        }
      })
      .catch((err) => console.error(err));
  };
  const handleOptionClick = (id, name) => {
    setValue("inchargeName", name);
    clearErrors("inchargeName");
    setValue("inchargeUserid", id);
    setIsOpen(false);
  };
  return (
    <Box>
      <form onSubmit={handleSubmit(onSubmit, onError)}>
        <Grid container spacing={3} sx={{ marginTop: "5px" }}>
          <Grid item lg={6} md={6} sm={12} xs={12}>
            <div className="input_background mb-2">
              <p>English</p>
              <div className="mb-3">
                <Controller
                  name="hub"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: "Hub is required",
                    validate: {
                      noWhitespace: (value) =>
                        !isWhitespace(value) || "Please enter valid Hub",
                      onlyEnglish: (value) =>
                        /^[A-Za-z0-9!@#$%^&*(),.?":{}|<>_\-+=\[\]\/\\;:'`~\s]*$/.test(
                          value
                        ) || "Only English letters are allowed",
                    },
                  }}
                  render={({ field }) => (
                    <TextField
                      variant="outlined"
                      label="Hub *"
                      placeholder="Please Enter Hub"
                      fullWidth
                      type="text"
                      {...field}
                      size="small"
                      disabled={actions === "update"}
                    />
                  )}
                />
                <FormHelperText className="text-danger">
                  {errors.district && errors.district.message}
                </FormHelperText>
              </div>
              <div className="mb-3">
                <Controller
                  name="description"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: "Description is required",
                    validate: {
                      noWhitespace: (value) =>
                        !isWhitespace(value) ||
                        "Please enter valid Description",
                      onlyEnglish: (value) =>
                        /^[^\u0B80-\u0BFF]+$/.test(value) ||
                        "Only English letters are allowed",
                    },
                  }}
                  render={({ field }) => (
                    <TextField
                      variant="outlined"
                      label=" Description *"
                      placeholder="Please Enter Description"
                      fullWidth
                      type="text"
                      {...field}
                      multiline
                      rows={4}
                      size="small"
                      inputProps={{ maxLength: 500 }}
                    />
                  )}
                />
                <FormHelperText className="text-danger">
                  {errors.description && errors.description.message}
                </FormHelperText>
                <FormHelperText sx={{ textAlign: "end" }}>
                  Max 500 characters.
                </FormHelperText>
              </div>
            </div>
          </Grid>
          <Grid item lg={6} md={6} sm={12} xs={12}>
            <div className="input_background mb-2">
              <p>தமிழ்</p>
              <div className="mb-3">
                <Controller
                  name="hubTamil"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: "மையம் தேவை",
                    validate: (value) => {
                      const tamilRegex =
                        /^[\u0B80-\u0BFF\s!@#$%^&*()_+=\[\]{};':"\\|,.<>/?-]*$/;

                      if (isWhitespace(value)) {
                        return "சரியான மையம் உள்ளிடவும்";
                      }

                      if (!tamilRegex.test(value)) {
                        return "தமிழ் எழுத்துக்களுக்கு மட்டுமே அனுமதி";
                      }

                      return true;
                    },
                  }}
                  render={({ field }) => (
                    <TextField
                      variant="outlined"
                      label="மையம் *"
                      placeholder="மையம் உள்ளிடவும்"
                      fullWidth
                      type="text"
                      {...field}
                      size="small"
                      disabled={actions === "update"}
                    />
                  )}
                />
                <FormHelperText className="text-danger">
                  {errors.districtTamil && errors.districtTamil.message}
                </FormHelperText>
              </div>
              <div className="mb-3">
                <Controller
                  name="tamilDescription"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: "விளக்கம் தேவை",
                    validate: (value) => {
                      const tamilRegex =
                        /^[\u0B80-\u0BFF\s!@#$%^&*()_+=\[\]{};':"\\|,.<>/?-]*$/;

                      if (isWhitespace(value)) {
                        return "சரியான விளக்கத்தை உள்ளிடவும்";
                      }

                      if (!tamilRegex.test(value)) {
                        return "தமிழ் எழுத்துக்களுக்கு மட்டுமே அனுமதி";
                      }

                      return true;
                    },
                  }}
                  render={({ field }) => (
                    <TextField
                      variant="outlined"
                      label="விளக்கம் *"
                      placeholder="தயவுசெய்து தமிழ் விளக்கத்தை உள்ளிடவும்"
                      fullWidth
                      type="text"
                      {...field}
                      multiline
                      rows={4}
                      size="small"
                      inputProps={{ maxLength: 500 }}
                    />
                  )}
                />
                <FormHelperText className="text-danger">
                  {errors.tamilDescription && errors.tamilDescription.message}
                </FormHelperText>
                <FormHelperText sx={{ textAlign: "end" }}>
                  அதிகபட்சம் 500 எழுத்துகள்.
                </FormHelperText>
              </div>
            </div>
          </Grid>
          <Grid item lg={12} md={12} sm={12} xs={12}>
            <div className="input_background">
              <p>Details</p>
              <Grid container spacing={2}>
                <Grid item lg={6} md={6} sm={12} xs={12}>
                  <div className="mb-3">
                    <Controller
                      name="startups"
                      control={control}
                      defaultValue=""
                      rules={{
                        required: "Startups is required",
                        maxLength: {
                          value: 8,
                          message: "Maximum 8 characters allowed",
                        },
                      }}
                      render={({ field }) => (
                        <TextField
                          variant="outlined"
                          label="Startups*"
                          placeholder="Please Enter Startups"
                          fullWidth
                          type="text"
                          {...field}
                          inputProps={{ maxLength: 8 }}
                          onKeyDown={(e) => validateNumberonly(e)}
                        />
                      )}
                    />
                    <FormHelperText className="text-danger">
                      {errors.startups && errors.startups.message}
                    </FormHelperText>
                  </div>
                </Grid>

                <Grid item lg={6} md={6} sm={12} xs={12}>
                  <div className="mb-3">
                    <Controller
                      name="incubationCenter"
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
                          label="Incubation Centers *"
                          placeholder="Please Enter Incubation Centers"
                          fullWidth
                          type="text"
                          {...field}
                          inputProps={{ maxLength: 8 }}
                          onKeyDown={(e) => validateNumberonly(e)}
                        />
                      )}
                    />
                    <FormHelperText className="text-danger">
                      {errors.incubationCenter &&
                        errors.incubationCenter.message}
                    </FormHelperText>
                  </div>
                </Grid>
                <Grid item lg={6} md={6} sm={12} xs={12}>
                  <div className="mb-3">
                    <Controller
                      name="englishAddress"
                      control={control}
                      defaultValue=""
                      rules={{
                        required: "Address is required",
                        validate: {
                          noWhitespace: (value) =>
                            !isWhitespace(value) ||
                            "Please enter a valid address",
                          onlyEnglish: (value) =>
                            /^[A-Za-z0-9!@#$%^&*(),.?":{}|<>_\-+=\[\]\/\\;:'`~\s–]*$/.test(
                              value
                            ) || "Only English letters are allowed",
                        },
                      }}
                      render={({ field }) => (
                        <TextField
                          variant="outlined"
                          label="Address *"
                          placeholder="Enter Address"
                          fullWidth
                          type="text"
                          {...field}
                        />
                      )}
                    />
                    <FormHelperText className="text-danger">
                      {errors.englishAddress && errors.englishAddress.message}
                    </FormHelperText>
                  </div>
                </Grid>
                <Grid item lg={6} md={6} sm={12} xs={12}>
                  <div className="mb-3">
                    <Controller
                      name="tamilAddress"
                      control={control}
                      defaultValue=""
                      rules={{
                        required: "முகவரி தேவை",
                        validate: (value) => {
                          const tamilRegex =
                            /^[\u0B80-\u0BFF\u0030-\u0039\s!@#$%^&*()_+=\[\]{};':"\\|,.<>/?\-–]*$/;

                          if (isWhitespace(value)) {
                            return "சரியான முகவரி உள்ளிடவும்";
                          }

                          if (!tamilRegex.test(value)) {
                            return "தமிழ் எழுத்துக்களுக்கு மட்டுமே அனுமதி";
                          }

                          return true;
                        },
                      }}
                      render={({ field }) => (
                        <TextField
                          variant="outlined"
                          label="முகவரி *"
                          placeholder="முகவரி"
                          fullWidth
                          type="text"
                          {...field}
                        />
                      )}
                    />
                    <FormHelperText className="text-danger">
                      {errors.tamilAddress && errors.tamilAddress.message}
                    </FormHelperText>
                  </div>
                </Grid>
                <Grid item lg={6} md={6} sm={12} xs={12} className="mb-3">
                  <Controller
                    name="mapLink"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Map Link is required",
                    }}
                    render={({ field }) => (
                      <TextField
                        variant="outlined"
                        label="Map Link *"
                        placeholder="Enter Map Link"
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
                    Steps to generate a Google Map embed link
                  </FormHelperText>
                  <FormHelperText className="text-danger">
                    {errors.mapLink && errors.mapLink.message}
                  </FormHelperText>
                </Grid>

                <Grid
                  item
                  xs={12}
                  sm={12}
                  md={6}
                  lg={6}
                  className="admin dropdata"
                  ref={dropdownRef}
                >
                  <Controller
                    name="inchargeName"
                    control={control}
                    defaultValue=""
                    rules={{
                      required: "Incharge is required",
                    }}
                    render={({ field }) => (
                      <div>
                        <TextField
                          {...field}
                          placeholder="Search by Name"
                          fullWidth
                          label="Incharge *"
                          variant="outlined"
                          onInput={handleSearchChange}
                        />
                        <FormHelperText className="text-danger">
                          {errors.inchargeName && errors.inchargeName.message}
                        </FormHelperText>
                      </div>
                    )}
                  />
                  {isOpen && (
                    <div className="dropdown-menu-map">
                      {filteredOptions.length > 0 ? (
                        filteredOptions.map((option, index) => (
                          <div
                            key={index}
                            className="dropdown-item"
                            onClick={() =>
                              handleOptionClick(option.id, option.name)
                            }
                          >
                            {option.keyName}
                          </div>
                        ))
                      ) : (
                        <div className="dropdown-item">No options found</div>
                      )}
                    </div>
                  )}
                  <FormHelperText className="text-danger">
                    {errors.service && errors.service.message}
                  </FormHelperText>
                </Grid>
              </Grid>
            </div>
          </Grid>
        </Grid>
        <div className="text-center mt-5 mb-3">
          <Button
            onClick={() => handleCloseModal()}
            className="discard-btn mr-3"
            variant="outlined"
          >
            Close
          </Button>
          <Button type="submit" variant="contained" className="publish-button">
            {actions === "update" ? "Update" : "Save"}
          </Button>
        </div>
      </form>
      <Dialog
        fullWidth={true}
        maxWidth={"sm"}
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
    </Box>
  );
};

export default Mapadd;

import React, { useContext, useEffect, useState } from "react";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import {
  TextField,
  Button,
  Grid,
  Box,
  IconButton,
  FormHelperText,
  DialogContent,
  DialogContentText,
  DialogActions,
  Dialog,
  DialogTitle,
} from "@mui/material";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import apiService from "../../../api/apiService";
import { getApiResponse, handleDataVersion } from "../../../utils/helper";
import DataContext from "../../../context/DataContext";
import { useNavigate } from "react-router-dom";

const FestNavbarAdd = () => {
  const { setPageLoading } = useContext(DataContext);
  const navigator = useNavigate();
  const [formData, setFormData] = useState({
    menus: [
      {
        id: 1,
        name: "",
        redirectLink: "",
        submenus: [],
      },
    ],
  });
  const {
    handleSubmit,
    control,
    getValues,
    formState: { errors },
  } = useForm({
    values: formData,
  });
  const {
    fields: menus,
    append: addMenu,
    remove: removeMenu,
  } = useFieldArray({
    control,
    name: "menus",
  });
  const [submenuVisible, setSubmenuVisible] = useState({});
  console.log(submenuVisible);

  const toggleSubmenu = (index, value) => {
    if (value !== true) {
      const data = getValues();
      data.menus[index].redirectLink = "";
      data.menus[index].submenus = [{ name: "", redirectLink: "" }];
      setFormData(data);
    } else {
      const data = getValues();
      data.menus[index].submenus = [];
      setFormData(data);
    }
    setSubmenuVisible((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };
  useEffect(() => {
    getApi();
  }, []);
  const [overAllData, setOverAllData] = useState({});
  const [sectionData, setSectionData] = useState([]);
  const [openPublishModal, setOpenPublishModal] = useState(false);
  const getApi = () => {
    setPageLoading(true);
    apiService("page/get", "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result.data) {
          const data = getApiResponse(result.data);
          setSectionData(data.sectionData);
          setFormData(data.navbarData);

          // Correct submenu visibility state initialization
          const newSubmenuState = {};
          data.navbarData.menus.forEach((menu, index) => {
            newSubmenuState[index] = menu.submenus.length > 0;
          });
          setSubmenuVisible(newSubmenuState);
        }
        setOverAllData(result.data);
      })
      .catch((err) => console.error(err));
  };

  // useEffect(() => {
  //   if (formData) {
  //     formData.menus.forEach((element, index) => {
  //       setSubmenuVisible((prev) => ({
  //         ...prev,
  //         [index]: element.submenus && !prev[index],
  //       }));
  //     });
  //   }
  // }, [formData]);
  const handlePublish = () => {
    let req = {
      live: true,
    };
    setPageLoading(true);
    apiService("page/publish", req, "put")
      .then((result) => {
        setPageLoading(false);
        if (result?.data?.responseStatus === "Success") {
          getApi();
        }
      })
      .catch((err) => {});
  };
  const onSubmit = (data) => {
    let response = data;
    response.id = 1;
    let req;
    if (!overAllData.json) {
      req = {
        id: overAllData.id,
        pageName: overAllData.pageName,
        redirectionPath: overAllData.redirectionPath,
        json: {
          sections: [response],
        },
      };
    } else {
      req = { ...overAllData }; // Create a shallow copy of `overAllData`
      let val = handleDataVersion(sectionData, response);
      req.json = { ...req.json }; // Create a shallow copy of `req.json`
      req.json.sections = val; // Now you can safely modify `sections`
    }
    console.log(req);
    setPageLoading(true);
    apiService(`page/save`, req, "post")
      .then((result) => {
        setPageLoading(false);
        if (result.data.responseStatus === "Success") {
          getApi();
        }
      })
      .catch((err) => {});
  };
  const handleRemoveMenu = (index) => {
    removeMenu(index);
  };
  const handlePreview = () => {
    navigator("/admin/page/preview");
  };
  const handleOpenModal = () => {
    handlePublish();
    setOpenPublishModal(true);
  };
  const handleCloseModal = () => {
    setOpenPublishModal(false);
  };
  return (
    <Box>
      {/* <TabTitle /> */}
      <form onSubmit={handleSubmit(onSubmit)}>
        {menus.map((menu, menuIndex) => (
          <Grid key={menu.id} className="menuDiv">
            <Grid
              container
              direction="row"
              alignItems="center"
              justifyContent="flex-start"
              spacing={2}
            >
              <Grid item xs={12} sm={12} md={3} lg={3} xl={3}>
                <Grid>
                  <Controller
                    control={control}
                    name={`menus.${menuIndex}.name`}
                    rules={{ required: "Name is Required" }}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Name"
                        fullWidth
                        margin="normal"
                        error={errors.menus?.[menuIndex]?.name}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {errors.menus?.[menuIndex]?.name?.message}
                  </FormHelperText>
                </Grid>
              </Grid>
              {!submenuVisible[menuIndex] && (
                <Grid item xs={12} sm={12} md={3} lg={3} xl={3}>
                  <Grid>
                    <Controller
                      control={control}
                      name={`menus.${menuIndex}.redirectLink`}
                      rules={{ required: "Link is Required" }}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          label="Redirect Link"
                          fullWidth
                          margin="normal"
                          error={errors.menus?.[menuIndex]?.redirectLink}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\s|\//g, ""); // Remove spaces and '/'
                            field.onChange(value);
                          }}
                        />
                      )}
                    />
                    <FormHelperText className="text-danger">
                      {errors.menus?.[menuIndex]?.redirectLink?.message}
                    </FormHelperText>
                  </Grid>
                </Grid>
              )}
              <Grid item xs={12} sm={12} md={3} lg={3} xl={3}>
                <Box display="flex" justifyContent="center" alignItems="center">
                  <Button
                    variant="outlined"
                    color="primary"
                    onClick={() =>
                      toggleSubmenu(menuIndex, submenuVisible[menuIndex])
                    }
                  >
                    {submenuVisible[menuIndex] ? "Hide Submenu" : "Add Submenu"}
                  </Button>
                  {menus.length > 1 && (
                    <IconButton
                      color="secondary"
                      onClick={() => handleRemoveMenu(menuIndex)}
                    >
                      <DeleteForeverIcon
                        sx={{
                          fontSize: "16px",
                          cursor: "pointer",
                          color: "red",
                        }}
                      />
                    </IconButton>
                  )}
                </Box>
              </Grid>
            </Grid>
            {submenuVisible[menuIndex] && (
              <SubmenuFieldArray
                control={control}
                menuIndex={menuIndex}
                setFormData={setFormData}
                getValues={getValues}
                errors={errors}
                openPublishModal={openPublishModal}
                handleCloseModal={handleCloseModal}
                handlePreview={handlePreview}
              />
            )}
          </Grid>
        ))}

        <Box sx={{ textAlign: "end", marginTop: "20px" }}>
          <Button
            startIcon={<AddCircleIcon />}
            onClick={() =>
              addMenu({
                id: menus.length + 1,
                name: "",
                redirectLink: "",
                submenus: [],
              })
            }
          >
            Add More
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ ml: 2 }}
          >
            Save
          </Button>
          <Button
            variant="contained"
            color="success"
            sx={{ ml: 2 }}
            onClick={() => handleOpenModal()}
          >
            Publish
          </Button>
        </Box>
      </form>
    </Box>
  );
};
const SubmenuFieldArray = ({
  control,
  menuIndex,
  setFormData,
  getValues,
  errors,
  openPublishModal,
  handleCloseModal,
  handlePreview,
}) => {
  const {
    fields: submenus,
    append: addSubmenu,
    remove: removeSubmenu,
  } = useFieldArray({
    control,
    name: `menus.${menuIndex}.submenus`,
  });
  const handleRemoveSubmenu = (index) => {
    removeSubmenu(index);
    const data = getValues();
    setFormData(data);
  };
  return (
    <>
      {submenus.length > 0 && (
        <div>
          <p>Submenus</p>
          {submenus.map((submenu, submenuIndex) => (
            <div
              key={submenu.id}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                marginBottom: "10px",
              }}
            >
              <Grid
                container
                direction="row"
                alignItems="center"
                justifyContent="flex-start"
                spacing={2}
              >
                <Grid item xs={12} sm={12} md={3} lg={3} xl={3}>
                  <Controller
                    control={control}
                    name={`menus.${menuIndex}.submenus.${submenuIndex}.name`}
                    rules={{ required: "Sub Link Name is required" }}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label="Submenu Name"
                        fullWidth
                        error={
                          errors.menus?.[menuIndex]?.submenus?.[submenuIndex]
                            ?.name
                        }
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {
                      errors.menus?.[menuIndex]?.submenus?.[submenuIndex]?.name
                        ?.message
                    }
                  </FormHelperText>
                </Grid>
                <Grid item xs={12} sm={12} md={3} lg={3} xl={3}>
                  <Controller
                    control={control}
                    name={`menus.${menuIndex}.submenus.${submenuIndex}.redirectLink`}
                    rules={{ required: "Sub Redirect Link is required" }}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        label={`Submenu ${submenuIndex + 1} Redirect Link`}
                        fullWidth
                        error={
                          errors.menus?.[menuIndex]?.submenus?.[submenuIndex]
                            ?.redirectLink
                        }
                        onChange={(e) => {
                          const value = e.target.value.replace(/\s|\//g, ""); // Remove spaces and '/'
                          field.onChange(value);
                        }}
                      />
                    )}
                  />
                  <FormHelperText className="text-danger">
                    {
                      errors.menus?.[menuIndex]?.submenus?.[submenuIndex]
                        ?.redirectLink?.message
                    }
                  </FormHelperText>
                </Grid>
                <Grid item xs={12} sm={12} md={4} lg={4} xl={4}>
                  <Button
                    variant="outlined"
                    onClick={() => addSubmenu({ name: "", redirectLink: "" })}
                    className="mr-3"
                  >
                    Add Submenu
                  </Button>
                  {submenus.length > 1 && (
                    <IconButton
                      color="secondary"
                      onClick={() => handleRemoveSubmenu(submenuIndex)}
                    >
                      <DeleteForeverIcon
                        sx={{
                          fontSize: "16px",
                          cursor: "pointer",
                          color: "red",
                        }}
                      />
                    </IconButton>
                  )}
                </Grid>
              </Grid>
            </div>
          ))}
        </div>
      )}
      <Dialog
        open={openPublishModal}
        maxWidth={"sm"}
        fullWidth
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          <center>
            <img
              src="/images/session_exp/successGIF.gif"
              alt=""
              className="alert-image"
            />
          </center>
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <h4 className="text-center p-2">
              Your Thiruvizha Site is Published Successfully
            </h4>
          </DialogContentText>
        </DialogContent>
        <DialogActions className="d-flex justify-content-center mt-2 mb-2">
          <Button className="discard-btn" onClick={() => handleCloseModal()}>
            Close
          </Button>
          <Button className="publish-button" onClick={() => handlePreview()}>
            Preview
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default FestNavbarAdd;

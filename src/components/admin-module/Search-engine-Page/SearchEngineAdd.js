import {
  Autocomplete,
  Button,
  Dialog,
  FormHelperText,
  Grid,
  TextField,
} from "@mui/material";
import React, { useContext, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import apiService from "../../../api/apiService";
import notifyService from "../../../api/notifySerivce";
import DataContext from "../../../context/DataContext";
import Whoiammodel from "./Whoiammodel";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import Servicemodal from "./Servicemodal";

const SearchEngineAdd = ({
  setOpenSerModal,
  popId,
  listApi,
  exploreDetailssId,
  exploreId,
  actions,
}) => {
  const [options, setOptions] = useState(0);
  const [openModal, setOpenModal] = useState(false);
  const [openServiceModal, setOpenServiceModal] = useState(false);
  const [page, setPage] = useState(1);
  const [newItem, setNewItem] = useState(0); // To store value from modal TextField
  const [listData, setListData] = useState([]);
  const [servicelistData, setServiceListData] = useState([]);
  const [tabDetails, setTabDetails] = useState([]);
  const [tabDetailsList, setTabDetailsList] = useState([]);
  const [formData, setFormData] = useState({});
  const {
    handleSubmit,
    control,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { errors },
  } = useForm({ values: formData });
  const { setPageLoading } = useContext(DataContext);
  const [redirectId, setRedirectId] = useState(0);
  const handleservice = (value) => {
    var redirect = tabDetailsList.filter((option) => option.name === value);
    setRedirectId(redirect[0].id);
    if (value !== "") {
      setValue("redirectPath", value);
      clearErrors("redirectPath");
    }
  };
  const handleservice1 = (value) => {
    if (value !== "") {
      setValue("persona", value);
      clearErrors("persona");

      // setNewItem(selectedPersona.exploreId);
    }
  };
  const handleservice2 = (value) => {
    if (value !== "") {
      setValue("serviceName", value);
      clearErrors("serviceName");

      // setOptions(selectedOption.exploreDetailsId);
    }
  };
  useDidMountEffect(() => {
    if (actions === "update") {
      getApi(exploreId);
    }
  }, []);

  const getApi = (exploreId) => {
    setPageLoading(true);
    apiService(`search/engine/get?id=${exploreId}`, "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          var data = result.data;
          setFormData(data);
          reset(data);
          handleservice1(data.persona);
          handleservice2(data.serviceName);
          setNewItem(data.id);
          setRedirectId(data.configId);
          setOptions(data.exploreDetailsId);
        }
      })
      .catch((err) => {
        setPageLoading(false);
        console.log("Error during API call: ", err);
      });
  };

  const onSubmit = (data) => {
    debugger;
    const selectedPersona = listData.find(
      (option) => option.persona === data.persona
    );
    const selectedOption = servicelistData.find(
      (option) => option.name === data.serviceName
    );
    debugger;
    const payload = {
      ...data,
      exploreId: selectedPersona.exploreId,
      exploreDetailsId: selectedOption.exploreDetailsId,
      configId: redirectId,
      id: exploreId,
    };

    setPageLoading(true);
    apiService("search/engine/save", payload, "post")
      .then((result) => {
        setPageLoading(false);
        if (result.data.responseStatus === "Success") {
          backBtn();
          listApi();
          notifyService("success", `Successfully Saved`);
        }
      })
      .catch((err) => {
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
  const backBtn = () => {
    reset();
    setOpenSerModal(false);
  };

  const handleOpenModal = () => {
    setOpenModal(true);
  };
  const handleOpenServiceModal = () => {
    setOpenServiceModal(true);
  };
  const handlDiscard = () => {
    reset();
    setOpenSerModal(false);
  };
  useDidMountEffect(() => {
    listApi1();
  }, [page]);

  const listApi1 = () => {
    setPageLoading(true);
    setListData([]);
    apiService("search/engine/persona/list", "", "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data?.persona) {
          setListData(result.data.persona);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };
  useDidMountEffect(() => {
    ServicelistApi();
  }, [page]);

  const ServicelistApi = () => {
    setPageLoading(true);
    setServiceListData([]);
    apiService("search/engine/service/list", "", "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data?.service) {
          setServiceListData(result.data.service);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };
  useDidMountEffect(() => {
    servicelist();
  }, []);
  const servicelist = () => {
    apiService(`home/services?serviceName=`, "", "get")
      .then((result) => {
        if (result && result.data) {
          setTabDetailsList(result.data);
          if (result.data.length > 0 && result.data[0].projects) {
            setTabDetails(result.data[0].name);
          }
        }
      })
      .catch((err) => {});
  };
  return (
    <div>
      <Grid>
        <Grid>
          <div className="container" style={{ padding: "20px" }}>
            <p className="font-color-black text-center">Search Engine</p>
            <form
              className="signin-formm"
              onSubmit={handleSubmit(onSubmit, onError)}
            >
              <Grid container spacing={2}>
                <Grid item xs={12} sm={12} lg={4} md={4} xl={4}>
                  <div className="input_background">
                    <Grid>
                      <Controller
                        name="persona"
                        control={control}
                        rules={{ required: "I am Field is required" }}
                        render={({ field }) => (
                          <>
                            <Autocomplete
                              {...field}
                              disableClearable
                              disablePortal
                              value={field.value ?? []}
                              options={[
                                ...listData.map(
                                  (option) => option.persona ?? []
                                ),
                                "Add Item",
                              ]}
                              onChange={(event, value) => {
                                if (value) {
                                  handleservice1(value);
                                }
                              }}
                              renderInput={(params) => (
                                <TextField
                                  {...params}
                                  label="I am *"
                                  variant="outlined"
                                  fullWidth
                                />
                              )}
                              renderOption={(props, option) => {
                                if (option === "Add Item") {
                                  return (
                                    <li
                                      {...props}
                                      key={option}
                                      onClick={handleOpenModal}
                                    >
                                      <Button variant="contained" fullWidth>
                                        Add
                                      </Button>
                                    </li>
                                  );
                                }
                                return (
                                  <li {...props} key={option}>
                                    {option}
                                  </li>
                                );
                              }}
                            />
                            <FormHelperText className="text-danger">
                              {errors.persona && errors.persona.message}
                            </FormHelperText>
                          </>
                        )}
                      />
                    </Grid>
                  </div>
                </Grid>
                <Grid item xs={12} sm={12} lg={4} md={4} xl={4}>
                  <div className="input_background">
                    <Grid>
                      <Controller
                        name="serviceName"
                        control={control}
                        rules={{ required: "Looking For Field is required" }}
                        render={({ field }) => (
                          <>
                            <Autocomplete
                              {...field}
                              disableClearable
                              disablePortal
                              value={field.value ?? []}
                              options={[
                                ...servicelistData.map(
                                  (option) => option.name ?? []
                                ),
                                "Add Item",
                              ]}
                              onChange={(event, value) => {
                                if (value) {
                                  handleservice2(value);
                                }
                              }}
                              renderInput={(params) => (
                                <TextField
                                  {...params}
                                  label="Looking For *"
                                  variant="outlined"
                                  fullWidth
                                />
                              )}
                              renderOption={(props, option) => {
                                if (option === "Add Item") {
                                  return (
                                    <li
                                      {...props}
                                      key={option}
                                      onClick={handleOpenServiceModal}
                                    >
                                      <Button variant="contained" fullWidth>
                                        Add
                                      </Button>
                                    </li>
                                  );
                                }
                                return (
                                  <li {...props} key={option}>
                                    {option}
                                  </li>
                                );
                              }}
                            />
                          </>
                        )}
                      />
                      <FormHelperText className="text-danger">
                        {errors.serviceName && errors.serviceName.message}
                      </FormHelperText>
                    </Grid>
                  </div>
                </Grid>
                <Grid item xs={12} sm={12} lg={4} md={4} xl={4}>
                  <div className="input_background">
                    <Controller
                      sx={{ width: "600" }}
                      name="redirectPath"
                      control={control}
                      defaultValue=""
                      rules={{ required: "Redirect Path is required" }}
                      render={({ field }) => (
                        <Autocomplete
                          {...field}
                          disableClearable
                          disablePortal
                          value={field.value ?? []}
                          options={
                            tabDetailsList &&
                            tabDetailsList.map((service) => service.name)
                          }
                          onChange={(event, value) => {
                            if (value) {
                              handleservice(value);
                            }
                          }}
                          renderInput={(params) => (
                            <TextField {...params} label="Redirect Path * " />
                          )}
                        />
                      )}
                    />
                    <FormHelperText className="text-danger">
                      {errors.redirectPath && errors.redirectPath.message}
                    </FormHelperText>
                  </div>
                </Grid>
              </Grid>

              <Grid
                container
                justifyContent="center"
                spacing={2}
                sx={{ marginTop: "60px", marginBottom: "80px" }}
              >
                <div className="text-center">
                  <Button
                    className="discard-btn"
                    onClick={() => handlDiscard()}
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

      <Dialog open={openModal} maxWidth="xs" fullWidth>
        <Whoiammodel setOpenModal={setOpenModal} listApi1={listApi1} />
      </Dialog>
      <Dialog open={openServiceModal} maxWidth="xs" fullWidth>
        <Servicemodal
          setOpenServiceModal={setOpenServiceModal}
          ServicelistApi={ServicelistApi}
          listData={listData}
          setListData={setListData}
          servicelistData={servicelistData}
          setServiceListData={setServiceListData}
          exploreDetailssId={exploreDetailssId}
          exploreId={exploreId}
        />
      </Dialog>
    </div>
  );
};

export default SearchEngineAdd;

import React, { useContext, useState } from "react";
import { styled } from "@mui/material/styles";
import InputBase from "@mui/material/InputBase";
import ToggleButton from "@mui/material/ToggleButton";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import apiService from "../../../api/apiService";
import DataContext from "../../../context/DataContext";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import {
  Autocomplete,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormHelperText,
  Grid,
  Menu,
  Pagination,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import axios from "axios";
import CustomDateRangePicker from "../../common-pages/CustomDateRangePicker";
import notifyService from "../../../api/notifySerivce";
import cryptodecryptJS from "../../../hooks/cryptodecryptJS";
import SortIcon from "@mui/icons-material/Sort";
import cryptoJS from "../../../hooks/cryptoJS";
import { Controller, useForm } from "react-hook-form";
import { TiTickOutline } from "react-icons/ti";
import { IoClose } from "react-icons/io5";
import EditIcon from "@mui/icons-material/Edit";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: "24px",
  backgroundColor: "rgb(255 255 255)",
  border: "1px solid #00000017",
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(1),
    width: "auto",
  },
}));
const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#D9D9D9",
}));
const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    [theme.breakpoints.up("sm")]: {
      width: "30ch",
      "&:focus": {
        width: "32ch",
      },
    },
  },
}));

const AdminUserList = () => {
  const navigate = useNavigate();
  const {
    navigator,
    setPageLoading,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    hasPrivilege,
    setUserProfileId,
    setUserProfileParsona,
    setShowViewbtn,
    validatePhoneNumber,
    validateNumberonly,
    validateEmail,
    isWhitespace,
    getApi,
    formData,
    setFormData,
  } = useContext(DataContext);
  let userRole = localStorage.getItem("UserDetailsRole");
  let hubIncharge = localStorage.getItem("hubIncharge");
  let AdminHubSelect = localStorage.getItem("AdminHubSelect");
  let AdminDistSelect = localStorage.getItem("AdminSelectDistrict");
  let AdminVerfied = localStorage.getItem("Adminverified");

  const [verified, setVerified] = useState(
    AdminVerfied && AdminVerfied !== "null" && AdminVerfied !== "undefined"
      ? AdminVerfied
      : "false"
  );

  const [districtName, setDistrictName] = useState(
    AdminDistSelect &&
      AdminDistSelect !== "null" &&
      AdminDistSelect !== "undefined"
      ? AdminDistSelect
      : ""
  );
  const [hubName, setHubName] = useState(
    AdminHubSelect &&
      AdminHubSelect !== "null" &&
      AdminHubSelect !== "undefined"
      ? AdminHubSelect
      : "All"
  );
  useDidMountEffect(() => {
    parsonaGet();
    hubListApi();
    setStartDate("");
    setEndDate("");
    setSearchInputValue1("");
  }, []);
  const [parsonaList, setParsonaList] = useState([]);
  const [editField, setEditField] = useState(null);

  const {
    handleSubmit,
    setValue,
    clearErrors,
    control,
    getValues,
    reset,
    formState: { errors },
  } = useForm({ values: formData });

  const parsonaGet = () => {
    setPageLoading(true);
    axios
      .get("/json/profiledetails.json", "")
      .then((result) => {
        setPageLoading(false);
        if (result.data) {
          setParsonaList(result.data);
        }
      })
      .catch((err) => {});
  };
  const [hubList, setHubList] = useState([]);
  const hubListApi = () => {
    var req = {
      lang: "ENG",
    };
    apiService(`hub/list`, req, "unauthpost").then((result) => {
      if (result && result.data && result.data.hubs) {
        let data = [];
        const val = {
          id: 0,
          name: "All",
        };
        data.push(val);
        result.data.hubs.forEach((element) => {
          data.push(element);
        });
        if (hubIncharge) {
          const matchedHub = data.find((hub) => hub.name === hubIncharge);
          if (matchedHub) {
            setHubName(matchedHub.name);
            setHubId(matchedHub.id);
            districtsdropdownApi(matchedHub.id);
            // userlistApi();
          }
        }
        if (AdminHubSelect) {
          const matchedHub = data.find((hub) => hub.name === AdminHubSelect);
          if (matchedHub) {
            setHubName(matchedHub.name);
            setHubId(matchedHub.id);
            districtsdropdownApi(matchedHub.id);
            // userlistApi();
          }
        }

        setHubList(data);
      }
    });
  };
     let usePag = localStorage.getItem('UserPagination')

  const [persona, setPersona] = useState(
    userRole && userRole !== "null" && userRole !== "undefined"
      ? userRole
      : "STARTUP"
  );
  const [searchInputValue, setSearchInputValue] = useState("");
  const [searchInputValue1, setSearchInputValue1] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState("All");
  	 const [page, setPage] = useState(
    usePag &&
      usePag !== "null" &&
      usePag !== "undefined"
      ? Number(usePag)
      : 1
  );
  const [totalPage, setTotalPage] = useState(1);
  const [sortBy, setSortBy] = useState(true);
  const [hubId, setHubId] = useState(0);
  const [districtId, setDistrictId] = useState("");
  const [activeSearch, setActiveSearch] = useState(null);

  const toggleSearch = (type) => {
    setActiveSearch((prev) => (prev === type ? null : type));
  };

  useDidMountEffect(() => {
    userlistApi();
  }, [
    persona,
    page,
    searchInputValue,
    verified,
    selectedPeriod,
    startDate,
    endDate,
    sortBy,
    hubId,
    districtId,
    searchInputValue1,
  ]);
  const [userList, setUserList] = useState([]);
  const userlistApi = () => {
    setUserList([]);
    setPageLoading(true);
    var data = {
      listSize: 10,
      pageNumber: page,
      persona: persona,
      searchString: searchInputValue,
      mailSearch: searchInputValue1,
      verified: localStorage.getItem("Adminverified"),
      period: selectedPeriod,
      startDate: startDate ? startDate + "T00:00:00.174Z" : "",
      endDate: endDate ? endDate + "T00:00:00.174Z" : "",
      sort: sortBy ? "asc" : "desc",
      hubId: hubId,
      districtId: localStorage.getItem("DistrictId"),
    };
    apiService("user/admin/list", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result) {
          if (result.data) {
            setTotalPage(result.data.totalPages);
            if (result.data.usersList) {
              setUserList(result.data.usersList);
            }
          }
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleHubName = (val) => {
    setHubName(val);
    localStorage.setItem("AdminHubSelect", val);
    localStorage.removeItem("AdminSelectDistrict");
    localStorage.removeItem("DistrictId");
    // setDistrictId("");
    setDistrictName("");
    var depValue = hubList.filter((list) => list.name === val);
    setHubId(depValue[0].id);
    districtsdropdownApi(depValue[0].id);
  };
  const [district, setDistrict] = useState([]);
  const districtsdropdownApi = (id) => {
    setDistrict([]);
    // setDistrictId("");
    const req = {
      lang: "ENG",
      hubId: id,
    };
    apiService(`home/district/hub/list`, req, "post")
      .then((result) => {
        if (result && result.data && result.data.districts) {
          setDistrict(result.data.districts);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const handleSelectDistrict = (name) => {
    setDistrictName(name);
    localStorage.setItem("AdminSelectDistrict", name);
    var value = district.filter((option) => option.name === name);
    setDistrictId(value[0].id);
    localStorage.setItem("DistrictId", value[0].id);
  };
  const handlePersonaBtn = (role) => {
    setPersona(role);
    localStorage.setItem("UserDetailsRole", role);
    setSelectedPeriod("All");
    setPage(1);
    setSortBy(true);
    // setDistrictId("");
    // setHubName( hubIncharge && hubIncharge !== "null" && hubIncharge !== "undefined"
    //   ? hubIncharge
    //   :"All");
    setHubName(
      hubIncharge && hubIncharge !== "null" && hubIncharge !== "undefined"
        ? hubIncharge
        : AdminHubSelect &&
          AdminHubSelect !== "null" &&
          AdminHubSelect !== "undefined"
        ? AdminHubSelect
        : "All"
    );
  };
  const handleVerifiBtn = (value) => {
    localStorage.setItem("Adminverified", value);
    setVerified(value);
    setPage(1);
    setStartDate("");
    setEndDate("");
  };

  const handleSelectPeriod = (value) => {
    setSelectedPeriod(value);
  };
  const handleChange = (event, value) => {
    setPage(value);
    localStorage.setItem("UserPagination", value);
  };
  const [searchInputValueemail, setSearchInputValueemail] = useState("");
  const [searchInputValuename, setSearchInputValuename] = useState("");

  const handleSearch = (e) => {
    var data = e.target.value;
    if (data !== "") {
      setSearchInputValue(e.target.value);
      setSearchInputValuename(data);
    } else {
      setSearchInputValue("");
      setSearchInputValuename("");
    }
    setSearchInputValue1("");
    setSearchInputValueemail("");
    setPage(1);
  };
  const handleSearch1 = (e) => {
    debugger;
    var data = e.target.value;
    if (data !== "") {
      setSearchInputValue1(cryptoJS(data));
      setSearchInputValueemail(data);
    } else {
      setSearchInputValue1("");
      setSearchInputValueemail("");
    }
    setSearchInputValue("");
    setSearchInputValuename("");
    setPage(1);
  };
  const [anchorElUser, setAnchorElUser] = useState(null);
  const handleOpenSortMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleSortBy = (value) => {
    setSortBy(value);
    handleCloseUserMenu();
  };
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  const handleUserPersonna = (id) => {
    navigate(`/user/profile/${btoa(id)}`);
  };
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [verifyOpenId, setVerifyOpenId] = useState();

  const verifyOpenModal = (id) => {
    setVerifyOpenId(id);
    setVerifyOpen(true);
  };
  const verifyCloseModal = () => {
    setVerifyOpen(false);
  };
  const handleVerified = () => {
    var req = {
      id: verifyOpenId,
      verified: true,
    };
    apiService("user/manual/verify", req, "post")
      .then((result) => {
        if (result && result.data && result.data.responseStatus === "Success") {
          verifyCloseModal();
          notifyService("success", "Success", "");
          userlistApi();
        }
      })
      .catch((err) => {});
  };
  const handleUserProfile = (persona, id) => {
    // console.log(id, "id");
    setUserProfileId(id);
    setUserProfileParsona(persona);
    setShowViewbtn(0);
    let loc = window.location.pathname;
    localStorage.setItem("loc", loc);
    localStorage.setItem("fromWhere", "AdminUserList");
    if (persona === "STARTUP") {
      navigator(`/startup/profile/${btoa(persona)}/${btoa(id)}`);
    } else if (persona === "ASPIRANT") {
      navigator(`/aspirant/profile/${btoa(persona)}/${btoa(id)}`);
    } else if (persona === "MENTOR") {
      navigator(`/mentor/profile/${btoa(persona)}/${btoa(id)}`);
    } else if (persona === "INNOVATOR") {
      navigator(`/innovator/profile/${btoa(persona)}/${btoa(id)}`);
    } else if (persona === "INVESTOR") {
      navigator(`/investor/profile/${btoa(persona)}/${btoa(id)}`);
    } else if (persona === "STARTUP-ECO") {
      navigator(`/ecosystem/profile/${btoa(persona)}/${btoa(id)}`);
    } else if (persona === "STARTUPS-SERVPROV") {
      navigator(`/service-provider/profile/${btoa(persona)}/${btoa(id)}`);
    }
  };

  const [delUserModal, setDelUserModal] = useState(false);
  const [delUserId, setDelUserId] = useState();
  const handleDeleteModal = (id) => {
    setDelUserModal(true);
    setDelUserId(id);
  };
  const handleDeletecloseModal = (id) => {
    setDelUserModal(false);
  };
  const handleUserDelete = () => {
    setPageLoading(true);
    apiService(`user/remove?id=${delUserId}`, "", "delete")
      .then((result) => {
        if (result?.data?.responseStatus === "Success") {
          handleDeletecloseModal();
          userlistApi();
          notifyService("success", `Successfully Deleted`);
           const itemsOnCurrentPage = userList.length;
          const isLastItemOnPage = itemsOnCurrentPage === 1;

          if (isLastItemOnPage && page > 0) {
            // If this was the last item on the page and we're not on the first page
            setPage(page - 1);
          } else {
            // Otherwise just refresh the data
            userlistApi();
          }
        }
      })
      .catch((err) => {});
  };
  const [showMetricIndex, setShowMetricIndex] = useState(null);
  const [showEditbtn, setShowEditbtn] = useState(true);

  const [userId, setUserId] = useState();
  const [userPersona, setUserPersona] = useState();
  const [openModal, setOpenModal] = useState(false);
  var role = localStorage.getItem("role");
  const handleOpenModal = (id, pers) => {
    debugger;
    setUserId(id);
    setUserPersona(pers);
    localStorage.setItem("userpersonaId", id);
    localStorage.setItem("userpersona", pers);
    debugger;
    setOpenModal(true);
    getApi();
  };
  const handleCloseModal = () => {
    setOpenModal(false);
    localStorage.removeItem("userpersonaId");
    localStorage.removeItem("userpersona");
  };
  const onSubmit = (data) => {
    data.id = userId;
    data.persona = userPersona;
    data.phone = cryptoJS(data.phone);
    data.email = cryptoJS(data.email);
    data.editedBy = "Admin";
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
    debugger;
    apiService("userprofile/save", data, "post")
      .then((result) => {
        if (result.data.responseStatus === "Success") {
          userlistApi();
          handleCloseModal();
          notifyService("success", "success", `Saved Successfully`);
          localStorage.removeItem("userpersonaId");
          localStorage.removeItem("userpersona");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div>
      <section>
        <div className="container-fluid p-0">
          <div className="double-clr1">
            <div className="tabs">
              <div className="titles">
                {parsonaList.map((role) => (
                  <button
                    key={role.profileType}
                    className={
                      persona === role.profileType
                        ? "startup-sup-btn active"
                        : "startup-sup-btn"
                    }
                    onClick={() => handlePersonaBtn(role.profileType)}
                  >
                    {role.profileName}
                  </button>
                ))}
              </div>
            </div>
            <div className="sec-clr-user">
              <div className="sec-btn-bg1">
                <Search>
                  <SearchIconWrapper>
                    <img src="/images/admin/search-black.png" alt="" />
                  </SearchIconWrapper>
                  <StyledInputBase
                    placeholder="Search by Startup Name/STN ID"
                    inputProps={{ "aria-label": "search" }}
                    onChange={handleSearch}
                    type="search"
                    value={searchInputValuename}
                  />
                </Search>
              </div>
              <div className="sec-btn-bg1">or</div>
              <div className="sec-btn-bg1">
                <Search>
                  <SearchIconWrapper>
                    <img src="/images/admin/search-black.png" alt="" />
                  </SearchIconWrapper>
                  <StyledInputBase
                    placeholder="Search Using Full Email"
                    inputProps={{ "aria-label": "search" }}
                    onChange={handleSearch1}
                    type="search"
                    value={searchInputValueemail}
                  />
                </Search>
              </div>
            </div>
            <div className="sec-clr">
              <div className="sec-btn-bg1"></div>
              <div className="sec-filters2">
                <div className="sec-btn-bg">
                  <Autocomplete
                    size="small"
                    disableClearable
                    disablePortal
                    id="combo-box-demo"
                    options={hubList.map((val) => val.name)}
                    value={hubName}
                    onChange={(e, selectedOptions) =>
                      handleHubName(selectedOptions)
                    }
                    disabled={
                      hubIncharge &&
                      hubIncharge !== "null" &&
                      hubIncharge !== "undefined"
                    }
                    className="userListDropdown"
                    renderInput={(params) => (
                      <TextField {...params} label="Choose Hub" />
                    )}
                  />
                </div>
                {hubId !== 0 && (
                  <div className="sec-btn-bg">
                    <Autocomplete
                      size="small"
                      disableClearable
                      disablePortal
                      id="combo-box-demo"
                      value={districtName}
                      options={district.map((option) => option.name)}
                      onChange={(e, selectedOptions) =>
                        handleSelectDistrict(selectedOptions)
                      }
                      className="userListDropdown"
                      renderInput={(params) => (
                        <TextField {...params} label="Choose District" />
                      )}
                    />
                  </div>
                )}

                <div className="frt-fil1">
                  <div className="all-btn-bg1">
                    <button
                      className={
                        verified === "false"
                          ? "sec-btn-1-li active"
                          : "sec-btn-1-li"
                      }
                      onClick={() => handleVerifiBtn("false")}
                    >
                      UnVerified
                    </button>
                    <button
                      className={
                        verified === "true"
                          ? "sec-btn-1-li active"
                          : "sec-btn-1-li"
                      }
                      onClick={() => handleVerifiBtn("true")}
                    >
                      Verified
                    </button>
                  </div>
                </div>
                <div>
                  <CustomDateRangePicker
                    setStartDate={setStartDate}
                    setEndDate={setEndDate}
                  />{" "}
                </div>
                <div>
                  <FormControl
                    variant="outlined"
                    size="small"
                    sx={{ width: 120 }}
                  >
                    <InputLabel id="dropdown-label">Duration</InputLabel>
                    <Select
                      labelId="dropdown-label"
                      label="Select Option"
                      value={selectedPeriod}
                      variant="outlined"
                      style={{ borderRadius: 10 }}
                      onChange={(e) => handleSelectPeriod(e.target.value)}
                    >
                      <MenuItem value={"All"}>All</MenuItem>
                      <MenuItem value={"This Week"}>This Week</MenuItem>
                      <MenuItem value={"This Month"}>This Month</MenuItem>
                    </Select>
                  </FormControl>
                </div>
                <div>
                  <ToggleButton
                    className="toggle-fil"
                    onClick={handleOpenSortMenu}
                  >
                    {/* {<img src="/images/filter icon.svg" alt="" />} */}
                    <SortIcon sx={{ color: "#000" }} />
                  </ToggleButton>
                  <Menu
                    sx={{ mt: "45px" }}
                    id="menu-appbar"
                    anchorEl={anchorElUser}
                    anchorOrigin={{
                      vertical: "top",
                      horizontal: "right",
                    }}
                    keepMounted
                    transformOrigin={{
                      vertical: "top",
                      horizontal: "right",
                    }}
                    open={Boolean(anchorElUser)}
                    onClose={handleCloseUserMenu}
                  >
                    <MenuItem onClick={() => handleSortBy(true)}>
                      <Typography
                        textAlign="center"
                        sx={{ color: sortBy === true ? "#0061D4" : "" }}
                      >
                        StartDate Ascending
                      </Typography>
                    </MenuItem>
                    <MenuItem onClick={() => handleSortBy(false)}>
                      <Typography
                        textAlign="center"
                        sx={{ color: sortBy === false ? "#0061D4" : "" }}
                      >
                        StartDate Descending
                      </Typography>
                    </MenuItem>
                  </Menu>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div
        className="table_main_div"
        // style={{ width: "105%", overflowX: "scroll" }}
      >
        {userList.length > 0 ? (
          <>
            <TableContainer component={Paper}>
              <Table
                sx={{ borderCollapse: "separate", borderSpacing: "0 10px" }}
              >
                <TableHead>
                  <TableRow className="titles1">
                    <TableCell>Startup Name</TableCell>
                    <TableCell>Profile Role</TableCell>
                    {/* <TableCell>DPIIT No.</TableCell> */}
                    <TableCell>Mail ID</TableCell>
                    <TableCell>Mobile Number</TableCell>
                    <TableCell>District</TableCell>
                    <TableCell align="center">Profile Updated</TableCell>
                    <TableCell align="center">Status</TableCell>
                    <TableCell align="center">Action</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {userList.map((list, i) => (
                    <>
                      <TableRow
                        key={i}
                        sx={{
                          position: "relative",
                          "&:after": {
                            content: '""',
                            position: "absolute",
                            top: 0,
                            bottom: 0,
                            left: 0,
                            right: 0,
                            border: "1px solid rgba(224, 224, 224, 1)",
                            borderRadius: "20px",
                            pointerEvents: "none",
                            marginBottom: "-1px",
                          },
                          "& > *": {
                            padding: "10px",
                            backgroundColor: "#fff",
                            "&:last-of-type": {
                              borderTopRightRadius: "20px",
                              borderBottomRightRadius: "20px",
                            },
                          },
                          marginBottom: "10px",
                        }}
                        className="Sup-list-user"
                      >
                        <TableCell
                          className="list-1"
                          sx={{ width: "180px !important" }}
                        >
                          {list.name ? (
                            <>
                              <span
                                title={list.name}
                                className="list-1-clr c-pointer"
                                style={{ fontSize: "12px" }}
                                onClick={() =>
                                  handleUserProfile(list.persona, list.id)
                                }
                              >
                                {list.name &&
                                  (list.name.length > 15 ? (
                                    <>{list.name.slice(0, 15)}... </>
                                  ) : (
                                    <>{list.name}</>
                                  ))}
                              </span>
                            </>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                        <TableCell>
                          <span
                            title={list.role}
                            className="list-ran"
                            style={{ fontSize: "12px" }}
                          >
                            {/* {list.role ? list.role : `-`} */}
                            {list.role &&
                              (list.role.length > 7 ? (
                                <>{list.role.slice(0, 7)}... </>
                              ) : (
                                <>{list.role}</>
                              ))}
                          </span>
                        </TableCell>
                        {/* <TableCell>
                          <span className="list-ran">
                            {list.dpiitNo ? cryptodecryptJS(list.dpiitNo) : "-"}
                          </span>
                        </TableCell> */}
                        <TableCell>
                          <span
                            className="list2-ran"
                            style={{ fontSize: "12px" }}
                          >
                            {list.email ? cryptodecryptJS(list.email) : "-"}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span
                            className="list2-ran"
                            style={{ fontSize: "12px" }}
                          >
                            {list.phone ? cryptodecryptJS(list.phone) : "-"}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span
                            className="list2-ran"
                            style={{ fontSize: "12px" }}
                          >
                            {list.district ? list.district : `-`}
                          </span>
                        </TableCell>
                        <TableCell align="center" style={{ fontSize: "12px" }}>
                          <span>
                            {list.profileUptodate === true ? "Yes" : "No"}
                          </span>
                        </TableCell>
                        <TableCell align="center">
                          {list.verified === true ? (
                            <span className="status-verified">Verified</span>
                          ) : (
                            <>
                              {hasPrivilege("43") ? (
                                <span
                                  className="markasverify c-pointer"
                                  // onClick={() => handleVerified(list.id)}
                                  onClick={() => verifyOpenModal(list.id)}
                                >
                                  Mark as Verified
                                </span>
                              ) : (
                                ""
                              )}
                            </>
                          )}
                          {/* <span className={`list-6-clr ${list.Status === "Verified" ? "status-verified" : ""
                          }`}>{list.Status}</span> */}
                        </TableCell>
                        <TableCell align="center">
                          {/* <ToggleButton
                            className="toggle-eve1"
                            onClick={() => handleUserProfile(list.persona, list.id)}
                          >
                            <img src="/images/chevron.svg" alt="" />
                          </ToggleButton> */}
                          <EditIcon
                            className="c-green c-pointer ml-2"
                            onClick={() =>
                              handleOpenModal(list.id, list.persona)
                            }
                          />
                          <Tooltip title="Delete User" arrow>
                            <DeleteIcon
                              onClick={() => handleDeleteModal(list.id)}
                              sx={{ color: "red", cursor: "pointer" }}
                            />
                          </Tooltip>
                        </TableCell>
                        {/* <span className="date mt-2 mr-3">
                          {list.formattedTime}
                        </span> */}
                      </TableRow>
                    </>
                  ))}
                </TableBody>
              </Table>
              {totalPage > 1 && (
                <div className="event-pagination">
                  <Stack spacing={2}>
                    <Pagination
                      count={totalPage}
                      page={page}
                      onChange={handleChange}
                    />
                  </Stack>
                </div>
              )}
            </TableContainer>
          </>
        ) : (
          <>
            <div className="text-center nodatacss_admin">
              <h5 className="mb-4">No Records found</h5>
              <div>
                <img
                  src="/images/blue horizontal.png"
                  alt="blue horizontal.png"
                  className="logo_dash img-fluid"
                />
              </div>
              {/* <div className='mt-5'>
                <h3 className='title_p opa'>
                  StartupTN 3.0
                </h3>
              </div> */}
            </div>
          </>
        )}
      </div>
      <Dialog
        open={openModal}
        // onClose={handleCloseModal}
        maxWidth={"md"}
        fullWidth
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogTitle id="alert-dialog-title"></DialogTitle>
          <DialogContent>
            <DialogContentText id="alert-dialog-description">
              <h4 className="text-center p-3">Edit User Details</h4>
            </DialogContentText>

            <Grid
              container
              direction="row"
              alignItems="flex-start"
              justifyContent="flex-start"
              spacing={2}
            >
              <Grid item xs={12} sm={12} md={4} lg={4}>
                <Controller
                  name="name"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: "Startup Name is required",
                    validate: {
                      noWhitespace: (value) =>
                        !isWhitespace(value) || "Whitespace not allowed",
                    },
                  }}
                  render={({ field }) => (
                    <TextField
                      variant="outlined"
                      label="Startup Name *"
                      placeholder="Enter Startup Name"
                      fullWidth
                      type="text"
                      {...field}
                      error={Boolean(errors.name && errors.name)}
                    />
                  )}
                />
                <FormHelperText className="text-danger">
                  {errors.name && errors.name.message}
                </FormHelperText>
              </Grid>
              <Grid item xs={12} sm={12} md={4} lg={4}>
                <Controller
                  name="email"
                  control={control}
                  defaultValue=""
                  rules={{
                    required: "Email Address is required",
                    validate: validateEmail,
                  }}
                  render={({ field }) => (
                    <TextField
                      variant="outlined"
                      label="Company Email Address *"
                      placeholder="Enter Company Email Address"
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
              <Grid item xs={12} sm={12} md={4} lg={4}>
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
                      label="Mobile Number *"
                      placeholder="Enter Mobile Number"
                      fullWidth
                      type="text"
                      {...field}
                      onKeyDown={(e) => validateNumberonly(e)}
                      inputProps={{ maxLength: 10 }}
                      error={Boolean(errors.phone && errors.phone)}
                    />
                  )}
                />
                <FormHelperText className="text-danger">
                  {errors.phone && errors.phone.message}
                </FormHelperText>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions className="d-flex justify-content-center mb-2">
            <Button
              className="remove-api-modal-cancel"
              onClick={handleCloseModal}
            >
              Discard
            </Button>
            <Button className="remove-api-modal-confirm" type="submit">
              Save
            </Button>
          </DialogActions>
        </form>
      </Dialog>
      <Dialog
        open={delUserModal}
        onClose={handleDeletecloseModal}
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
            className="remove-api-modal-confirm"
            onClick={handleDeletecloseModal}
          >
            Cancel
          </Button>
          <Button
            className="remove-api-modal-cancel"
            onClick={() => handleUserDelete()}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={verifyOpen}
        // onClose={handleDeletecloseModal}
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
            <h4 className="text-center p-3">
              Are you sure you want to mark this startup as verified ?
            </h4>
          </DialogContentText>
        </DialogContent>
        <DialogActions className="d-flex justify-content-center mb-2">
          <Button
            className="remove-api-modal-cancel"
            onClick={() => verifyCloseModal()}
          >
            Cancel
          </Button>
          <Button
            className="remove-api-modal-confirm"
            onClick={() => handleVerified()}
          >
            Mark as Verified
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default AdminUserList;

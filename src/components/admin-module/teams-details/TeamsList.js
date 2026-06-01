import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  InputBase,
  Paper,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Tooltip,
} from "@mui/material";
import React, { useContext, useState } from "react";
import DataContext from "../../../context/DataContext";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import apiService from "../../../api/apiService";
import notifyService from "../../../api/notifySerivce";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import TeamsAdd from "./TeamsAdd";
import cryptodecryptJS from "../../../hooks/cryptodecryptJS";
import VisibilityIcon from "@mui/icons-material/Visibility";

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
  color: "#d9d9d9",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    [theme.breakpoints.up("sm")]: {
      width: "19ch",
      "&:focus": {
        width: "20ch",
      },
    },
  },
}));

const TeamsList = () => {
  const { setPageLoading, hasPrivilege, fullScreen } = useContext(DataContext);
  const [page, setPage] = useState(0);
  const [searchInputValue, setSearchInputValue] = useState("");
  const [teamData, setTeamData] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [count, setCount] = useState(0);
  const [actions, setActions] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [teamsId, setTeamsId] = useState(0);
  const [openTeamModal, setOpenTeamModal] = useState(false);
  const [filterVal, setFilterVal] = useState(0);
  const [designationList, setDesignationList] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(null);
  useDidMountEffect(() => {
    listApi();
  }, [searchInputValue, page, rowsPerPage, filterVal]);
  useDidMountEffect(() => {
    designationdropdownApi();
  }, []);
  const listApi = () => {
    setPageLoading(true);
    setTeamData([]);
    var data = {
      listSize: rowsPerPage,
      pageNumber: page + 1,
      searchString: searchInputValue,
      designation: filterVal,
    };
    apiService("team/list", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          setCount(result.data.count);
          if (result?.data?.teamList) {
            setTeamData(result.data.teamList);
          }
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const designationdropdownApi = () => {
    apiService("home/designation/list", "", "get")
      .then((result) => {
        if (result && result.data) {
          var values = result.data.designations;
          values = [{ id: 0, name: "All" }, ...values];
          setDesignationList(values);
        }
      })
      .catch((err) => {});
  };

  // const handleDeleteTeamDetails = () => {
  //   debugger;
  //   apiService(`team/delete?id=${teamsId}`, "", "delete")
  //     .then((result) => {
  //       if (result && result.data && result.data.responseStatus === "Success") {
  //         handleCloseModal();
  //         listApi();
  //         notifyService("success", `Successfully Deleted`);
  //       }
  //     })
  //     .catch((err) => {});
  // };
  const handleDeleteTeamDetails = () => {
    apiService(`team/delete?id=${teamsId}`, "", "delete")
      .then((result) => {
        if (result && result.data && result.data.responseStatus === "Success") {
          handleCloseModal();
          notifyService("success", `Successfully Deleted`);
          debugger;
          // Calculate if we need to change pages
          const itemsOnCurrentPage = teamData.length;
          const isLastItemOnPage = itemsOnCurrentPage === 1;

          if (isLastItemOnPage && page > 0) {
            // If this was the last item on the page and we're not on the first page
            setPage(page - 1);
          } else {
            // Otherwise just refresh the data
            listApi();
          }
        }
      })
      .catch((err) => {});
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const [openViewModal, setOpenViewModal] = useState(false);
  const handleViewTeamDetails = (val) => {
    var value = teamData.find((list) => list.userId === val);
    setTeamsId(value.id);
    setSelectedTeam(value);
    setOpenViewModal(true);
  };

  const handleViewClose = () => {
    setOpenViewModal(false);
  };

  const handleEditTeamDetails = (val, id) => {
    debugger;
    setOpenTeamModal(true);
    setActions(val);
    if (val === "update") {
      setTeamsId(id);
    }
  };

  const handleDepartment = (id) => {
    setFilterVal(id);
    setPage(0);
  };

  const handleOpenModal = (id) => {
    setOpenModal(true);
    setTeamsId(id);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const handleSearch = (value) => {
    if (value.length > 3) {
      setSearchInputValue(value);
    } else {
      setSearchInputValue("");
    }
    setPage(0);
  };

  return (
    <div className="admin-event-page">
      <div className="sec-clrk">
        <div>
          {" "}
          <TablePagination
            component="div"
            count={count}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            style={{ float: "right", margin: "0px" }}
            sx={{ margin: 0 }}
          />
        </div>
        <div className="sec-filtersk">
          <div className="sec-btn-bg" style={{ padding: "15px 0px" }}>
            <Autocomplete
              size="small"
              id="combo-box-demo"
              disableClearable
              value={
                designationList.find((option) => option.id === filterVal) ||
                null
              }
              options={designationList}
              getOptionLabel={(option) => option.name}
              onChange={(e, selectedOption) => {
                handleDepartment(selectedOption ? selectedOption.id : null);
              }}
              className="meetingListDropdown"
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select Designation"
                  inputProps={{ ...params.inputProps, readOnly: true }}
                />
              )}
            />
          </div>
          <div className="search-div">
            <Search>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder={"Search by Name"}
                inputProps={{ "aria-label": "search" }}
                onChange={(e) => handleSearch(e.target.value)}
                type="search"
              />
            </Search>
          </div>
          <div>
            {hasPrivilege("128") && (
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                sx={{
                  textTransform: "none",
                  background: "#0061D4",
                  borderRadius: "10px",
                }}
                onClick={() => handleEditTeamDetails("add")}
              >
                Add Team
              </Button>
            )}
          </div>
        </div>
      </div>
      <div className="event-datas-list">
        {teamData.length > 0 ? (
          <>
            <TableContainer component={Paper}>
              <Table
                sx={{
                  borderCollapse: "separate",
                  borderSpacing: "0 10px",
                }}
              >
                <TableHead>
                  <TableRow className="titles1">
                    <TableCell>Name</TableCell>
                    <TableCell align="center">Email</TableCell>
                    <TableCell align="center">Designation</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {teamData &&
                    teamData.map((list, i) => (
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
                            cursor: "auto",
                          }}
                          className="Sup-list"
                        >
                          <TableCell>
                            <div>
                              <span>
                                {list.name ? (
                                  list.name.length > 100 ? (
                                    <>{list.name.slice(0, 80)}...</>
                                  ) : (
                                    <>{list.name}</>
                                  )
                                ) : (
                                  <>-</>
                                )}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell align="center">
                            {list.email ? cryptodecryptJS(list.email) : "-"}
                          </TableCell>
                          <TableCell align="center">
                            {list.designation ? list.designation : "-"}
                          </TableCell>
                          <TableCell align="center">
                            <Box
                              display="flex"
                              justifyContent="center"
                              alignItems="center"
                            >
                              {hasPrivilege("129") && (
                                <Tooltip title="View" arrow>
                                  <VisibilityIcon
                                    onClick={() =>
                                      handleViewTeamDetails(list.userId)
                                    }
                                    sx={{
                                      cursor: "pointer",
                                      mr: 2,
                                    }}
                                  />
                                </Tooltip>
                              )}
                              {hasPrivilege("129") && (
                                <span className="list2-ran">
                                  <Tooltip title="Edit" arrow>
                                    <EditIcon
                                      onClick={() =>
                                        handleEditTeamDetails(
                                          "update",
                                          list.userId
                                        )
                                      }
                                      sx={{ cursor: "pointer" }}
                                    />
                                  </Tooltip>
                                </span>
                              )}
                              {hasPrivilege("130") && (
                                <Tooltip title="Delete" arrow>
                                  <DeleteIcon
                                    onClick={() => handleOpenModal(list.userId)}
                                    sx={{
                                      color: "red",
                                      cursor: "pointer",
                                      ml: 2,
                                    }}
                                  />
                                </Tooltip>
                              )}
                            </Box>
                          </TableCell>
                        </TableRow>
                      </>
                    ))}
                </TableBody>
              </Table>

              <TablePagination
                component="div"
                count={count}
                page={page}
                onPageChange={handleChangePage}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                style={{ float: "left", margin: "0px" }}
                sx={{ margin: 0 }}
              />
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
            </div>
          </>
        )}
      </div>
      <Dialog open={openViewModal} maxWidth={"md"} fullWidth>
        <DialogContent className="dialog-modal">
          <DialogContentText id="alert-dialog-description">
            <div>
              <span
                style={{ color: "#2260FF", cursor: "pointer" }}
                onClick={handleViewClose}
              >
                <ArrowBackIcon /> Back
              </span>
            </div>
            {/* <h4 className="text-center mb-3">View Team Details</h4> */}
            {/* <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
                justifyContent: "center",
              }}
            >
              <img
                src={
                  selectedTeam?.imageName
                    ? selectedTeam.imageName
                    : "/images/oneTn/white-image.png"
                }
                alt="green iguana"
                style={{ width: "30%" }}
              />
              <div className="crd-lists">
                <div className="card-event-det">
                  <p style={{ fontSize: "20px" }}>
                    Name:{" "}
                    <span style={{ fontSize: "20px", wordBreak: "break-word" }}>
                      {selectedTeam?.name}
                    </span>
                  </p>
                  <p style={{ fontSize: "20px" }}>
                    Email :{" "}
                    <span style={{ fontSize: "20px" }}>
                      {selectedTeam && selectedTeam.email
                        ? cryptodecryptJS(selectedTeam.email)
                        : "-"}
                    </span>
                  </p>
                  <p style={{ fontSize: "20px" }}>
                    Designation :{" "}
                    <span style={{ fontSize: "20px" }}>
                      {selectedTeam?.designation}
                    </span>
                  </p>
                </div>
              </div>
            </div> */}
            <TableContainer
              component={Paper}
              sx={{ maxWidth: 600, margin: "auto", mt: 3 }}
            >
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell
                      align="center"
                      colSpan={2}
                      sx={{ fontWeight: "bold", fontSize: "18px" }}
                    >
                      Member Details
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell align="center" colSpan={2}>
                      <img
                        src={
                          selectedTeam?.imageName
                            ? selectedTeam.imageName
                            : "/images/white-image.png"
                        }
                        alt="green iguana"
                        style={{ width: "30%" }}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold", fontSize: "16px" }}>
                      Name
                    </TableCell>
                    <TableCell
                      sx={{ fontSize: "16px", wordBreak: "break-word" }}
                    >
                      {selectedTeam?.name}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold", fontSize: "16px" }}>
                      Email
                    </TableCell>
                    <TableCell sx={{ fontSize: "16px" }}>
                      {selectedTeam?.email
                        ? cryptodecryptJS(selectedTeam.email)
                        : "-"}
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold", fontSize: "16px" }}>
                      Designation
                    </TableCell>
                    <TableCell sx={{ fontSize: "16px" }}>
                      {selectedTeam?.designation}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </DialogContentText>
        </DialogContent>
      </Dialog>
      <Dialog
        open={openModal}
        onClose={handleCloseModal}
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
            onClick={handleCloseModal}
          >
            Cancel
          </Button>
          <Button
            className="remove-api-modal-confirm"
            onClick={() => handleDeleteTeamDetails()}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={openTeamModal} maxWidth={"lg"} fullWidth>
        <DialogContent sx={{ padding: "15px 40px" }}>
          <TeamsAdd
            listApi={listApi}
            setOpenTeamModal={setOpenTeamModal}
            teamsId={teamsId}
            actions={actions}
            headerLabel="Team"
            profileEdit={"profileAdd"}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TeamsList;

import {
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
  Tooltip,
} from "@mui/material";
import React, { useState } from "react";
import DataContext from "../../../../context/DataContext";
import { useContext } from "react";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import apiService from "../../../../api/apiService";
import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import Viewimage from "../../../../api/Viewimage";
import AdminCareerAdd from "./AdminCareerAdd";
import DeleteIcon from "@mui/icons-material/Delete";
import notifyService from "../../../../api/notifySerivce";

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

const AdminCareerList = () => {
  const { setPageLoading, setStartDate, setEndDate, hasPrivilege } =
    useContext(DataContext);
  useDidMountEffect(() => {
    setStartDate("");
    setEndDate("");
  }, []);
  const [page, setPage] = useState(0);
  const [searchInputValue, setSearchInputValue] = useState("");
  const [careerData, setCareerData] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [count, setCount] = useState(0);
  const [actions, setActions] = useState("");
  useDidMountEffect(() => {
    listApi();
  }, [searchInputValue, page, rowsPerPage]);

  const listApi = () => {
    setPageLoading(true);
    setCareerData([]);
    var data = {
      listSize: rowsPerPage,
      pageNumber: page + 1,
      searchString: searchInputValue,
    };
    apiService("career/job/admin/list", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          setCount(result.data.count);
          if (result?.data?.jobs) {
            setCareerData(result.data.jobs);
          }
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const [openModal, setOpenModal] = useState(false);
  const [openCareerModal, setOpenCareerModal] = useState(false);
  const [careerId, setCareerId] = useState(0);
  const handleEditCareerDetails = (val, id) => {
    setOpenCareerModal(true);
    setActions(val);
    if (val === "update") {
      setCareerId(id);
    }
  };
  const handleOpenModal = (id) => {
    setOpenModal(true);
    setCareerId(id);
  };
  const handleCloseModal = () => {
    setOpenModal(false);
  };
  const handleDeleteCareerDetails = () => {
    apiService(`career/job/remove?id=${careerId}`, "", "delete")
      .then((result) => {
        if (result && result.data && result.data.responseStatus === "Success") {
          handleCloseModal();
          listApi();
          notifyService("success", `Successfully Deleted`);
           const itemsOnCurrentPage = careerData.length;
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

  const handleSearch = (value) => {
    if (value.length > 3) {
      setSearchInputValue(value);
    } else {
      setSearchInputValue("");
    }
    setPage(0);
  };

  const [viewImage, setViewImage] = useState("");
  const [viewImageName, setViewImageName] = useState("");
  const [open, setOpen] = useState(false);
  const handleClickOpen = (value) => {
    // setViewImage(name);
    setViewImageName(value);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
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
          <div className="search-div">
            <Search>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder={"Search Job"}
                inputProps={{ "aria-label": "search" }}
                onChange={(e) => handleSearch(e.target.value)}
                type="search"
              />
            </Search>
          </div>
          <div>
            {hasPrivilege("103") && (
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                sx={{
                  textTransform: "none",
                  background: "#0061D4",
                  borderRadius: "10px",
                }}
                onClick={() => handleEditCareerDetails("add")}
              >
                Create Job
              </Button>
            )}
          </div>
        </div>
      </div>
      <div className="event-datas-list">
        {careerData.length > 0 ? (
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
                    <TableCell>Title</TableCell>
                    {/* <TableCell>Description</TableCell> */}
                    <TableCell align="center">Location</TableCell>
                    <TableCell align="center">Job Type</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {careerData &&
                    careerData.map((list, i) => (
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
                                {list.title ? (
                                  list.title.length > 100 ? (
                                    <>{list.title.slice(0, 80)}...</>
                                  ) : (
                                    <>{list.title}</>
                                  )
                                ) : (
                                  <>-</>
                                )}
                              </span>
                            </div>
                          </TableCell>
                          {/* <TableCell>
                            <div>
                              <span
                                dangerouslySetInnerHTML={{
                                  __html:
                                    list.description.length > 80
                                      ? list.description.slice(0, 100) + "..."
                                      : list.description,
                                }}
                              ></span>
                            </div>
                          </TableCell> */}
                          <TableCell align="center">
                            {list.location ? list.location : "-"}
                          </TableCell>
                          <TableCell align="center">
                            {list.jobTime ? list.jobTime : "-"}
                          </TableCell>
                          <TableCell align="center">
                            <Box
                              display="flex"
                              justifyContent="center"
                              alignItems="center"
                            >
                              <span className="list2-ran">
                                <Tooltip title="Edit" arrow>
                                  <EditIcon
                                    onClick={() =>
                                      handleEditCareerDetails("update", list.id)
                                    }
                                  />
                                </Tooltip>
                              </span>
                              {hasPrivilege("118") && (
                                <Tooltip title="Delete" arrow>
                                  <DeleteIcon
                                    onClick={() => handleOpenModal(list.id)}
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
              {/* <div className="mt-5">
                <h3 className="title_p opa">StartupTN 3.0</h3>
              </div> */}
            </div>
          </>
        )}
      </div>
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
            onClick={() => handleDeleteCareerDetails()}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={openCareerModal} maxWidth={"lg"} fullWidth>
        <DialogContent sx={{ padding: "15px 40px" }}>
          <AdminCareerAdd
            listApi={listApi}
            setOpenCareerModal={setOpenCareerModal}
            careerId={careerId}
            actions={actions}
          />
        </DialogContent>
      </Dialog>
      <Viewimage
        viewImage={viewImage}
        viewImageName={viewImageName}
        open={open}
        handleClose={handleClose}
      />
    </div>
  );
};

export default AdminCareerList;

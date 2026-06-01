import React, { useContext, useState } from "react";
import Viewimage from "../../../../api/Viewimage";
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
import AdminIntenshipAdd from "./AdminIntenshipAdd";
import apiService from "../../../../api/apiService";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import DataContext from "../../../../context/DataContext";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import AdminIntenDoc from "./AdminIntenDoc";
import DescriptionIcon from "@mui/icons-material/Description";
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

const AdminIntenshipList = () => {
  const { setPageLoading, setStartDate, setEndDate, hasPrivilege } =
    useContext(DataContext);
  useDidMountEffect(() => {
    setStartDate("");
    setEndDate("");
  }, []);
  const [page, setPage] = useState(0);
  const [searchInputValue, setSearchInputValue] = useState("");
  const [intenshipData, setintenshipData] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [count, setCount] = useState(0);
  const [actions, setActions] = useState("");
  const [link, setLink] = useState("");
  useDidMountEffect(() => {
    listApi();
  }, [searchInputValue, page, rowsPerPage]);

  const listApi = () => {
    setPageLoading(true);
    setintenshipData([]);
    var data = {
      listSize: rowsPerPage,
      pageNumber: page + 1,
      searchString: searchInputValue,
    };
    apiService("career/internship/list", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          setCount(result.data.count);
          setLink(result.data.link);
          if (result?.data?.internship) {
            setintenshipData(result.data.internship);
          }
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const [openModal, setOpenModal] = useState(false);
  const [openIntenModal, setOpenIntenModal] = useState(false);
  const [openIntenDocModal, setOpenIntenDocModal] = useState(false);
  const [intenshipId, setIntenshipId] = useState(0);
  const handleEditIntenDetails = (val, id) => {
    setOpenIntenModal(true);
    setActions(val);
    if (val === "update") {
      setIntenshipId(id);
    }
  };
  const handleEditIntenDocDetails = () => {
    setOpenIntenDocModal(true);
  };
  const handleOpenModal = (id) => {
    setOpenModal(true);
    setIntenshipId(id);
  };
  const handleCloseModal = () => {
    setOpenModal(false);
  };
  const handleDeleteInternDetails = () => {
    apiService(`career/internship/remove?id=${intenshipId}`, "", "delete")
      .then((result) => {
        if (result && result.data && result.data.responseStatus === "Success") {
          handleCloseModal();
          listApi();
          notifyService("success", `Successfully Deleted`);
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
    debugger;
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
                placeholder={"Search Internship"}
                inputProps={{ "aria-label": "search" }}
                onChange={(e) => handleSearch(e.target.value)}
                type="search"
              />
            </Search>
          </div>
          <div>
            {hasPrivilege("106") && (
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                sx={{
                  textTransform: "none",
                  background: "#0061D4",
                  borderRadius: "10px",
                }}
                onClick={() => handleEditIntenDetails("add")}
              >
                Create Internship
              </Button>
            )}
          </div>
          <div>
            {hasPrivilege("107") && (
              <Button
                variant="contained"
                startIcon={<DescriptionIcon />}
                sx={{
                  textTransform: "none",
                  backgroundColor: "#0c6f0e",
                  color: "#fff",
                  borderRadius: "10px",
                  padding: "8px 16px",
                  "&:hover": {
                    backgroundColor: "#0c6f0e",
                  },
                }}
                onClick={() => handleEditIntenDocDetails()}
              >
                Google Forms
              </Button>
            )}
          </div>
        </div>
      </div>
      <div className="event-datas-list">
        {intenshipData.length > 0 ? (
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
                    <TableCell align="center">Paid Type</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {intenshipData &&
                    intenshipData.map((list, i) => (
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
                            {list.paid == true ? "Paid" : "Unpaid"}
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
                                      handleEditIntenDetails("update", list.id)
                                    }
                                  />
                                </Tooltip>
                              </span>
                              {hasPrivilege("108") && (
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
            onClick={() => handleDeleteInternDetails()}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={openIntenModal} maxWidth={"lg"} fullWidth>
        <DialogContent sx={{ padding: "15px 40px" }}>
          <AdminIntenshipAdd
            listApi={listApi}
            setOpenIntenModal={setOpenIntenModal}
            intenshipId={intenshipId}
            actions={actions}
          />
        </DialogContent>
      </Dialog>
      <Dialog open={openIntenDocModal} maxWidth={"sm"} fullWidth>
        <DialogContent sx={{ padding: "15px 40px" }}>
          <AdminIntenDoc
            link={link}
            listApi={listApi}
            setOpenIntenDocModal={setOpenIntenDocModal}
            intenshipId={intenshipId}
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

export default AdminIntenshipList;

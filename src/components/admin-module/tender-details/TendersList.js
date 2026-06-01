import React, { useState, useContext } from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TablePagination,
  TableHead,
  styled,
  InputBase,
  Button,
  Box,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import DataContext from "../../../context/DataContext";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import apiService from "../../../api/apiService";
import EditIcon from "@mui/icons-material/Edit";
import Viewimage from "../../../api/Viewimage";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import notifyService from "../../../api/notifySerivce";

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

const TendersList = () => {
  const {
    navigator,
    setPageLoading,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    hasPrivilege,
  } = useContext(DataContext);
  useDidMountEffect(() => {
    setStartDate("");
    setEndDate("");
  }, []);
  const [page, setPage] = useState(0);
  const [searchInputValue, setSearchInputValue] = useState("");
  const [tenderData, setTenderData] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortBy, setSortBy] = useState(true);
  const [count, setCount] = useState(0);
  useDidMountEffect(() => {
    listApi();
  }, [searchInputValue, page, sortBy, rowsPerPage]);

  const listApi = () => {
    setPageLoading(true);
    setTenderData([]);
    var data = {
      listSize: rowsPerPage,
      pageNumber: page + 1,
      searchString: searchInputValue,
    };
    apiService("tender/admin/list", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          setCount(result.data.count);
          if (result?.data?.tenders) {
            setTenderData(result.data.tenders);
          }
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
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

  // const handleSearch = (e) => {
  //   setSearchInputValue(e.target.value);
  //   setPage(1)
  // };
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
  const handleEditTenderDetails = (id) => {
    navigator(`/admin/tender/${btoa(id)}`);
  };
  const [openModal, setOpenModal] = useState(false);
  const [tendersId, setTendersId] = useState(0);
  const handleOpenModal = (id) => {
    setOpenModal(true);
    setTendersId(id);
  };
  const handleCloseModal = () => {
    setOpenModal(false);
  };
  const handleDeleteTenderDetails = () => {
    apiService(`tender/remove?id=${tendersId}`, "", "delete")
      .then((result) => {
        if (result && result.data && result.data.responseStatus === "Success") {
          handleCloseModal();
          listApi();
          notifyService("success", `Successfully Deleted`);
           const itemsOnCurrentPage = tenderData.length;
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
  const handleTenderAdd = () => {
    navigator("/admin/tender/add");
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
                placeholder={"Search Tender"}
                inputProps={{ "aria-label": "search" }}
                onChange={(e) => handleSearch(e.target.value)}
                type="search"
              />
            </Search>
          </div>
          <div>
            {hasPrivilege("114") && (
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                sx={{
                  textTransform: "none",
                  background: "#0061D4",
                  borderRadius: "10px",
                }}
                onClick={handleTenderAdd}
              >
                Create Tender
              </Button>
            )}
          </div>
        </div>
      </div>
      <div className="event-datas-list">
        {tenderData.length > 0 ? (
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
                    <TableCell align="center">Description</TableCell>
                    <TableCell align="center">Publish Date</TableCell>
                    <TableCell align="center">Close Date</TableCell>
                    <TableCell align="center">Tender Document</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tenderData &&
                    tenderData.map((list, i) => (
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
                          <TableCell>
                            <div>
                              <span>
                                {list.description ? (
                                  list.description.length > 100 ? (
                                    <>{list.description.slice(0, 80)}...</>
                                  ) : (
                                    <>{list.description}</>
                                  )
                                ) : (
                                  <>-</>
                                )}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell align="center">
                            {list.publishDate ? list.publishDate : "-"}
                          </TableCell>
                          <TableCell align="center">
                            {list.closeDate ? list.closeDate : "-"}
                          </TableCell>
                          <TableCell align="center">
                            <span className="list-ran">
                              <img
                                src="/images/Banner/eye.gif"
                                alt="view_Document"
                                style={{ width: "100%", maxWidth: "35px" }}
                                onClick={() => handleClickOpen(list.fileName)}
                              />
                            </span>
                          </TableCell>
                          <TableCell align="center">
                            <Box
                              display="flex"
                              justifyContent="center"
                              alignItems="center"
                            >
                              <span className="list2-ran">
                                {list.closed === false ? (
                                  <Tooltip title="Edit" arrow>
                                    <EditIcon
                                      onClick={() =>
                                        handleEditTenderDetails(list.id)
                                      }
                                    />
                                  </Tooltip>
                                ) : (
                                  "-"
                                )}
                              </span>
                              {hasPrivilege("116") && (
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
      <Viewimage
        viewImage={viewImage}
        viewImageName={viewImageName}
        open={open}
        handleClose={handleClose}
      />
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
            onClick={() => handleDeleteTenderDetails()}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default TendersList;

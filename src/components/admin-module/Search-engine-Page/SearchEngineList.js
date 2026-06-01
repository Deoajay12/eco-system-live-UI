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
  DialogContentText,
  DialogContent,
  DialogActions,
} from "@mui/material";
import DataContext from "../../../context/DataContext";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import apiService from "../../../api/apiService";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import notifyService from "../../../api/notifySerivce";
import SearchEngineAdd from "./SearchEngineAdd";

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

const SearchEngineList = () => {
  const { navigator, setPageLoading, setStartDate, hasPrivilege, setEndDate } =
    useContext(DataContext);
  useDidMountEffect(() => {
    setStartDate("");
    setEndDate("");
  }, []);
  const [page, setPage] = useState(0);
  const [searchInputValue, setSearchInputValue] = useState("");
  const [popupData, setPopupData] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [sortBy, setSortBy] = useState(true);
  const [count, setCount] = useState(0);

  useDidMountEffect(() => {
    listApi();
  }, [searchInputValue, page, sortBy, rowsPerPage]);

  const listApi = () => {
    setPageLoading(true);
    setPopupData([]);
    var data = {
      listSize: rowsPerPage,
      pageNumber: page + 1,
      searchString: searchInputValue,
    };
    apiService("search/engine/admin/list", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          setCount(result.data.count);
          if (result?.data?.details) {
            setPopupData(result.data.details);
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
  const handleSearch = (value) => {
    if (value.length > 3) {
      setSearchInputValue(value);
    } else {
      setSearchInputValue("");
    }
    setPage(0);
  };

  const [openModal, setOpenModal] = useState(false);
  const [openSerModal, setOpenSerModal] = useState(false);
  const [popId, setPopId] = useState(0);
  const [exploreDetailssId, setExploreDetailssId] = useState(0);
  const [exploreId, setExploreId] = useState(0);
  const [actions, setActions] = useState("");
  const [delid, setDelid] = useState(0);

  const handleOpenModal = (id, exploreDetailsId) => {
    debugger;
    setOpenModal(true);
    setPopId(id);
    setDelid(exploreDetailsId);
  };
  // const handleEditPopDetails = (exploreId, exploreDetailsId) => {

  //   setOpenSerModal(true);
  //   setExploreId(exploreId);
  //   setExploreDetailssId(exploreDetailsId);
  // };
  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const handleDeletePopupDetails = (popId) => {
    debugger;
    apiService(
      `search/engine/remove?id=${popId}`,
      "",
      "delete"
    )
      .then((result) => {
        if (result && result.data && result.data.responseStatus === "Success") {
          handleCloseModal();
          listApi();
          notifyService("success", `Successfully Deleted`);
            const itemsOnCurrentPage = popupData.length;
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

  const handlePopupAdd = (val, exploreId, exploreDetailsId) => {
    setOpenSerModal(true);
    setActions(val);
    debugger;
    if (val === "update") {
      setExploreId(exploreId);
      setExploreDetailssId(exploreDetailsId);
    }
  };

  return (
    <div className="admin-event-page">
      <div className="sec-clrk">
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

        <div className="sec-filtersk">
          <div>
            {/* {hasPrivilege("121") && ( */}
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              sx={{
                textTransform: "none",
                background: "#0061D4",
                borderRadius: "10px",
              }}
              onClick={() => handlePopupAdd("add")}
            >
              Add Search Engine
            </Button>
            {/* )}  */}
          </div>
          <div>
            {/* {" "}
            <TablePagination
              component="div"
              count={count}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              style={{ float: "right", margin: "0px" }}
              sx={{ margin: 0 }}
            /> */}
          </div>
        </div>
      </div>
      <div className="event-datas-list">
        {popupData.length > 0 ? (
          <>
            <TableContainer
              component={Paper}
              sx={{
                maxWidth: "100%",
                overflowX: "auto",
              }}
            >
              <Table
                sx={{
                  borderCollapse: "separate",
                  borderSpacing: "0 10px",
                }}
              >
                <TableHead>
                  <TableRow className="titles1">
                    <TableCell>I am</TableCell>
                    <TableCell align="left">Looking For</TableCell>
                    <TableCell align="center">Redirect To</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {popupData &&
                    popupData.map((list, i) => (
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
                            cursor: "auto"
                          }}
                          className="Sup-list"
                        >
                          <TableCell>
                            <div style={{ marginLeft: "5px" }}>
                              {/* <span className="list-1-clr"> */}
                              {list.persona ? (
                                list.persona.length > 100 ? (
                                  <>{list.persona.slice(0, 80)}...</>
                                ) : (
                                  <>{list.persona}</>
                                )
                              ) : (
                                <>-</>
                              )}
                              {/* </span> */}
                            </div>
                          </TableCell>
                          <TableCell align="left">
                            {list.serviceName ? list.serviceName : "-"}
                          </TableCell>
                          <TableCell align="center">
                            {list.redirectPath ? list.redirectPath : "-"}
                          </TableCell>
                          <TableCell align="center">
                            <Box
                              display="flex"
                              justifyContent="center"
                              alignItems="center"
                            >
                              <span className="list2-ran">
                                {/* {hasPrivilege("123") && ( */}
                                  <Tooltip title="Edit" arrow>
                                    <EditIcon
                                      onClick={() =>
                                        handlePopupAdd(
                                          "update",
                                          list.id,
                                          list.exploreDetailsId
                                        )
                                      }
                                    />
                                  </Tooltip>
                                {/* )} */}
                              </span>
                              {/* {hasPrivilege("122") && ( */}
                                <Tooltip title="Delete" arrow>
                                  <DeleteIcon
                                    onClick={() =>
                                      handleOpenModal(
                                        list.id,
                                        list.exploreDetailsId
                                      )
                                    }
                                    sx={{
                                      color: "red",
                                      cursor: "pointer",
                                      ml: 2,
                                    }}
                                  />
                                </Tooltip>
                              {/* )} */}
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
                style={{ float: "right", margin: "0px" }}
                sx={{ margin: 0 }}
              />
            </TableContainer>
          </>
        ) : (
          <>
            <div className="text-center nodatacss_admin">
              <h5 className="mb-4">No Records Found</h5>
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
      <Dialog open={openSerModal} maxWidth="md" fullWidth>
        <DialogContent>
          <SearchEngineAdd
            setOpenSerModal={setOpenSerModal}
            exploreId={exploreId}
            actions={actions}
            exploreDetailssId={exploreDetailssId}
            listApi={listApi}
          />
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
            onClick={() => handleDeletePopupDetails(popId)}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default SearchEngineList;

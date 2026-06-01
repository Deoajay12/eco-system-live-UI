import {
  Button,
  Card,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  InputBase,
  Pagination,
  Paper,
  Stack,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
} from "@mui/material";
import React, { useContext, useState } from "react";
import DataContext from "../../../../context/DataContext";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import apiService from "../../../../api/apiService";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AdminMediaGalleryAdd from "./AdminMediaGalleryAdd";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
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

const AdminMediaGalleryList = () => {
  const {
    fullScreen,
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
  const [totalPage, setTotalPage] = useState(1);
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [selectedMediaindex, setSelectedMediaindex] = useState(0);
  const [page, setPage] = useState(1);
  const [searchInputValue, setSearchInputValue] = useState("");
  const [mediaData, setMediaData] = useState([]);
  const [actions, setActions] = useState("");
  useDidMountEffect(() => {
    listApi();
  }, [searchInputValue, page]);

  const listApi = () => {
    setPageLoading(true);
    setMediaData([]);
    var data = {
      listSize: 5,
      pageNumber: page,
      searchString: searchInputValue,
    };
    apiService("gallery/image/admin/list", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          setTotalPage(result.data.totalPages);
          if (result?.data?.galleryimages) {
            setMediaData(result.data.galleryimages);
          }
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };
  const handleChange = (event, value) => {
    setPage(value);
  };

  useDidMountEffect(() => {
    if (mediaData.length > 0) {
      setSelectedMedia(mediaData[selectedMediaindex]);
    } else {
      setSelectedMedia(null);
      setSelectedMediaindex(0);
    }
  }, [mediaData]);
  const handleMediaClick = (event, index) => {
    setSelectedMedia(event);
    setSelectedMediaindex(index);
  };

  const [opens, setOpens] = useState(false);
  const [mediasId, setMediasId] = useState(0);
  const handleViewMediaDetails = (val) => {
    setMediasId(val);
    setOpens(true);
  };
  const handleMediaClose = () => {
    setOpens(false);
  };
  const handleEditMediaDetails = (val, id) => {
    setOpenMediaModal(true);
    setActions(val);
    if (val === "update") {
      setMediasId(id);
    }
  };
  const [openModal, setOpenModal] = useState(false);
  const [openMediaModal, setOpenMediaModal] = useState(false);
  const [mediaId, setMediaId] = useState([]);
  const handleOpenModal = (id) => {
    setOpenModal(true);
    setMediaId(id);
  };
  const handleCloseModal = () => {
    setOpenModal(false);
  };
  const handleDeleteMediaDetails = () => {
    apiService(`gallery/image/delete?id=${mediaId}`, "", "delete")
      .then((result) => {
        if (result?.data?.responseStatus === "Success") {
          handleCloseModal();
          listApi();
          notifyService("success", `Successfully Deleted`);
          const itemsOnCurrentPage = mediaData.length;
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
      .catch((err) => {
        console.log(err);
      });
  };

  const handleSearch = (value) => {
    if (value.length > 3) {
      setSearchInputValue(value);
    } else {
      setSearchInputValue("");
    }
    setPage(1);
  };
  // const handleSearch = (e) => {
  //   const timerId = setTimeout(() => {
  //     setSearchInputValue(e.target.value);
  //     setPage(1);
  //   }, 1500);

  //   return () => clearTimeout(timerId);
  // };
  return (
    <div className="admin-event-page">
      <div className="sec-clrk">
        <div className="sec-filtersk ml-auto">
          <div className="search-div">
            <Search>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder={"Search Media Gallery"}
                inputProps={{ "aria-label": "search" }}
                onChange={(e) => handleSearch(e.target.value)}
                type="search"
              />
            </Search>
          </div>
          <div>
            {hasPrivilege("82") && (
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                sx={{
                  textTransform: "none",
                  background: "#0061D4",
                  borderRadius: "10px",
                }}
                onClick={() => handleEditMediaDetails("add")}
              >
                Create Media Gallery
              </Button>
            )}
          </div>
        </div>
      </div>
      <div className="event-datas-list py-5">
        {mediaData.length > 0 ? (
          <>
            <Grid
              container
              direction="row"
              alignItems="flex-start"
              justifyContent="center"
              spacing={5}
            >
              <Grid item xs={12} sm={12} md={8} lg={8} xl={8}>
                {mediaData.length > 0 && (
                  <div className="table_main_div">
                    <TableContainer component={Paper}>
                      <Table
                        sx={{
                          borderCollapse: "separate",
                          borderSpacing: "0 10px",
                        }}
                      >
                        <TableBody sx={{ position: "relative" }}>
                          {mediaData.map((list, index) => (
                            <>
                              <TableRow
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
                                key={index}
                                className={
                                  selectedMediaindex === index
                                    ? "Sup-list selected"
                                    : "Sup-list"
                                }
                                onClick={() => handleMediaClick(list, index)}
                              >
                                <TableCell>
                                  <div className="px-3">
                                    <Typography
                                      variant="h6"
                                      className="list-2-clr"
                                    >
                                      {list.title}
                                    </Typography>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="events-date-box">
                                    {list.imageName && (
                                      <img
                                        src={list.imageName}
                                        alt="Newsleter_Image"
                                        style={{
                                          width: "50px",
                                          height: "50px",
                                          objectFit: "contain",
                                        }}
                                      />
                                    )}
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div>
                                    <span
                                      className="list-2-black"
                                      style={{
                                        color:
                                          list.publish === true
                                            ? "#00AA00"
                                            : "orangered",
                                        fontWeight: "500",
                                      }}
                                    >
                                      {list.publish === true
                                        ? "Published"
                                        : "Not Published"}
                                    </span>
                                  </div>
                                </TableCell>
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
                  </div>
                )}
              </Grid>
              <Grid item xs={12} sm={12} md={4} lg={4} xl={4}>
                {selectedMedia && (
                  <Card sx={{ maxWidth: 385 }} className="card-event-list">
                    <img
                      src={
                        selectedMedia.imageName
                          ? selectedMedia.imageName
                          : "/images/oneTn/white-image.png"
                      }
                      alt="Newsleter_Image"
                      style={{ width: "100%" }}
                    />
                    <div className="crd-lists">
                      <div className="card-event-det">
                        <h6>{selectedMedia.title}</h6>
                      </div>
                    </div>
                    <div className="admin-crd-actions">
                      <button
                        className="admin-viewbtn"
                        onClick={() => handleViewMediaDetails()}
                      >
                        View
                      </button>
                      {hasPrivilege("83") && (
                        <button
                          className="ml-3 admin-editbtn "
                          onClick={() =>
                            handleEditMediaDetails("update", selectedMedia.id)
                          }
                        >
                          Edit
                        </button>
                      )}
                      {hasPrivilege("84") && (
                        <button
                          className="ml-3 admin-deletebtn"
                          onClick={() => handleOpenModal(selectedMedia.id)}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </Card>
                )}
              </Grid>
            </Grid>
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
      <Dialog
        fullScreen={fullScreen}
        fullWidth={true}
        maxWidth={"lg"}
        open={opens}
      >
        <DialogContent className="dialog-modal">
          <DialogContentText id="alert-dialog-description">
            <div>
              <span
                style={{ color: "#2260FF", cursor: "pointer" }}
                onClick={handleMediaClose}
              >
                <ArrowBackIcon /> Back
              </span>
            </div>
            <div>
              <img
                src={
                  selectedMedia?.imageName
                    ? selectedMedia.imageName
                    : "/images/oneTn/white-image.png"
                }
                alt="green iguana"
                style={{ width: "100%" }}
              />
              <div className="crd-lists">
                <div className="card-event-det">
                  <h6>{selectedMedia?.title}</h6>
                </div>
              </div>
            </div>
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
            onClick={() => handleDeleteMediaDetails()}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={openMediaModal} maxWidth={"lg"} fullWidth>
        <DialogContent sx={{ padding: "15px 40px" }}>
          <AdminMediaGalleryAdd
            listApi={listApi}
            setOpenMediaModal={setOpenMediaModal}
            mediasId={mediasId}
            actions={actions}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminMediaGalleryList;

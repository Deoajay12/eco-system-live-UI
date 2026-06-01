import React, { useContext, useState } from "react";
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
import DataContext from "../../../../context/DataContext";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import apiService from "../../../../api/apiService";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import AdminGalleryAdd from "./AdminGalleryAdd";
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

const AdminGalleryList = () => {
  const { setPageLoading, setStartDate, setEndDate, hasPrivilege } =
    useContext(DataContext);
  useDidMountEffect(() => {
    setStartDate("");
    setEndDate("");
  }, []);
  const [totalPage, setTotalPage] = useState(1);
  const [selectedGallery, setSelectedGallery] = useState(null);
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(0);
  const [page, setPage] = useState(1);
  const [searchInputValue, setSearchInputValue] = useState("");
  const [galleryData, setGalleryData] = useState([]);
  const [actions, setActions] = useState("");
  useDidMountEffect(() => {
    listApi();
  }, [searchInputValue, page]);

  const listApi = () => {
    setPageLoading(true);
    setGalleryData([]);
    var data = {
      listSize: 6,
      pageNumber: page,
      searchString: searchInputValue,
    };
    apiService("gallery/video/admin/list", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          setTotalPage(result.data.totalPages);
          if (result?.data?.galleryvideos) {
            setGalleryData(result.data.galleryvideos);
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
    if (galleryData.length > 0) {
      setSelectedGallery(galleryData[selectedGalleryIndex]);
    } else {
      setSelectedGallery(null);
      setSelectedGalleryIndex(0);
    }
  }, [galleryData]);
  const handleGalleryClick = (event, index) => {
    setSelectedGallery(event);
    setSelectedGalleryIndex(index);
  };

  const [opens, setOpens] = useState(false);
  const [galleryId, setGalleryId] = useState(null);
  const handleViewNewsletterDetails = (val) => {
    setGalleryId(val);
    setOpens(true);
  };
  const handleEditGalleryDetails = (val, id) => {
    setOpenGalleryModal(true);
    setActions(val);
    if (val === "update") {
      setGalleryId(id);
    }
  };
  const [openModal, setOpenModal] = useState(false);
  const [openGalleryModal, setOpenGalleryModal] = useState(false);
  const [galleryDelId, setGalleryDelId] = useState(0);
  const handleOpenModal = (id) => {
    debugger;
    setOpenModal(true);
    setGalleryDelId(id);
  };
  const handleCloseModal = () => {
    setOpenModal(false);
  };
  const handleDeleteGalleryDetails = () => {
    debugger;
    apiService(`gallery/video/delete?id=${galleryDelId}`, "", "delete")
      .then((result) => {
        if (result?.data?.responseStatus === "Success") {
          handleCloseModal();
          listApi();
          notifyService("success", `Successfully Deleted`);
           const itemsOnCurrentPage = galleryData.length;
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

  function getYoutubeVideoId(url) {
    const regex =
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(regex);
    return match ? match[1] : "";
  }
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
                placeholder={"Search Gallery"}
                inputProps={{ "aria-label": "search" }}
                onChange={(e) => handleSearch(e.target.value)}
                type="search"
              />
            </Search>
          </div>
          <div>
            {hasPrivilege("98") && (
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                sx={{
                  textTransform: "none",
                  background: "#0061D4",
                  borderRadius: "10px",
                }}
                onClick={() => handleEditGalleryDetails("add")}
              >
                Create Gallery
              </Button>
            )}
          </div>
        </div>
      </div>
      <div className="event-datas-list py-5">
        {galleryData.length > 0 ? (
          <div>
            {galleryData.length > 0 && (
              <Grid container direction="row" alignItems="center" spacing={2}>
                {galleryData.map((list, index) => (
                  <Grid item xs={12} sm={12} md={4} lg={4} xl={4}>
                    <Card
                      key={index}
                      sx={{ maxWidth: 385 }}
                      className="card-event-list"
                    >
                      <iframe
                        className="gallery-img img-fluid"
                        src={`https://www.youtube.com/embed/${getYoutubeVideoId(
                          list.redirectlink
                        )}`}
                      ></iframe>
                      <div className="crd-lists d-flex justify-content-between">
                        <div className="card-event-det">
                          <h6>{list.title}</h6>
                        </div>
                        <div>
                          <span
                            className="list-2-black"
                            style={{
                              color:
                                list.publish === true ? "#00AA00" : "orangered",
                              fontWeight: "500",
                            }}
                          >
                            {list.publish === true
                              ? "Published"
                              : "Not Published"}
                          </span>
                        </div>
                      </div>
                      <div className="admin-crd-actions">
                        {hasPrivilege("99") && (
                          <button
                            className="ml-3 admin-editbtn "
                            onClick={() =>
                              handleEditGalleryDetails("update", list.id)
                            }
                          >
                            Edit
                          </button>
                        )}
                        {hasPrivilege("100") && (
                          <button
                            className="ml-3 admin-deletebtn"
                            onClick={() => handleOpenModal(list.id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </Card>
                  </Grid>
                ))}
                {totalPage > 1 && (
                  <Grid item sm={12} md={12} lg={12}>
                    <div className="event-pagination">
                      <Stack spacing={2}>
                        <Pagination
                          count={totalPage}
                          page={page}
                          onChange={handleChange}
                        />
                      </Stack>
                    </div>
                  </Grid>
                )}
              </Grid>
            )}
          </div>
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
            onClick={() => handleDeleteGalleryDetails()}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={openGalleryModal} maxWidth={"lg"} fullWidth>
        <DialogContent sx={{ padding: "15px 40px" }}>
          <AdminGalleryAdd
            listApi={listApi}
            setOpenGalleryModal={setOpenGalleryModal}
            galleryId={galleryId}
            actions={actions}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminGalleryList;

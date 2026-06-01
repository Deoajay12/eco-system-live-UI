import React, { useState } from "react";
import Navbar from "../navbar-page/Navbar";
import {
  Button,
  Card,
  CardContent,
  Grid,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogContentText,
  DialogActions,
  Stack,
  Pagination,
  Container,
} from "@mui/material";
import Footer from "../footer-page/Footer";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import DataContext from "../../../context/DataContext";
import { useContext } from "react";
import apiService from "../../../api/apiService";
import useDidMountEffect from "../../../hooks/useDidMountEffect";

const Intenship = () => {
  const { setPageLoading } = useContext(DataContext);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [intenshipData, setIntenshipData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [formData, setFormData] = useState({});
  const [redirect, setRedirect] = useState("");
  useDidMountEffect(() => {
    listApi();
    getApi();
  }, [page]);
  const getApi = () => {
    setPageLoading(true);
    apiService(`internship/url/get?type=${"Internship"}`, "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          var data = result.data;
          setFormData(data);
          if (data.redirectLink) {
            setRedirect(data.redirectLink);
          }
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const listApi = () => {
    setPageLoading(true);
    setIntenshipData([]);
    var data = {
      listSize: 6,
      pageNumber: page,
    };
    apiService("career/internship/list", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          setTotalPage(result.data.totalPages);
          if (result?.data?.internship) {
            setIntenshipData(result.data.internship);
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

  const handleOpenDialog = (internship) => {
    setSelectedInternship(internship);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedInternship(null);
  };

  const handleApplyNow = (name) => {
    if (name !== undefined) {
      const fullUrl =
        name.startsWith("http://") || name.startsWith("https://")
          ? name
          : "https://" + name;
      window.open(fullUrl, "_blank");
    }
  };

  const handleRouteValue = (name) => {
    if (name !== undefined) {
      const fullUrl =
        name.startsWith("http://") || name.startsWith("https://")
          ? name
          : "https://" + name;
      window.open(fullUrl, "_blank");
    }
  };

  return (
    <>
      <Navbar />
      <div className="intenship_bgimg">
        <div className="content">
          <span className="career-text">Internship Opportunities </span>
          <h1 className="career-head">The First Step Toward Greatness! </h1>
          <div className="intenship-Join">
            <span className="inten-joins">Join Our Internship!</span>
          </div>
          <div>
            <Button
              className="intenship-txt"
              onClick={() => handleApplyNow(redirect)}
            >
              I’m Interested
            </Button>
          </div>
        </div>
      </div>
      <div className="internship_list">
        <div className="internship-para">
          <span className="internship-text">Internship at StartupTN</span>
          <h1 className="internship-head">
            The First Step Toward
            <span className="internship-state"> Greatness!</span>
          </h1>
        </div>
        <Container>
          <div className="internship-details">
            {intenshipData.length > 0 ? (
              <>
                <Grid
                  container
                  direction="row"
                  alignItems="flex-start"
                  justifyContent="flex-start"
                  spacing={5}
                >
                  {intenshipData.map((internship, index) => (
                    <Grid item xs={12} sm={12} md={4} lg={4} xl={4}>
                      <Card className="internship-card-details" key={index}>
                        <CardContent>
                          <p className="internship-card-head">
                            {internship.title ? (
                              internship.title.length > 100 ? (
                                <>{internship.title.slice(0, 80)}...</>
                              ) : (
                                <>{internship.title}</>
                              )
                            ) : (
                              <>-</>
                            )}
                          </p>

                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                            }}
                          >
                            <span className="paid-txt">
                              {internship.paid == true ? "Paid" : "Unpaid"}
                            </span>
                            <div
                              className="arrow-careers c-pointer"
                              onClick={() => handleOpenDialog(internship)}
                            >
                              <ArrowForwardIcon />
                            </div>
                          </div>
                          <div className="view-more-container">
                            <button
                              className="view-more-btn"
                              onClick={() => handleOpenDialog(internship)}
                            >
                              View More
                            </button>
                          </div>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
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
              </>
            ) : (
              <div className="text-center nodatacss_admin">

                <h5 className="mb-4">Stay Tuned for Updates</h5>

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
            )}
          </div>
        </Container>
      </div>
      <Dialog open={openDialog} maxWidth={"md"}>
        <DialogTitle>
          <h4>{selectedInternship?.title}</h4>
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            <p>
              <b>Paid Type:</b>{" "}
              <span className="card-subtext">
                {selectedInternship?.paid == true ? "Paid" : "Unpaid"}
              </span>
            </p>
            <p>
              <b>Description:</b>{" "}
              <span
                className="card-subtext"
                dangerouslySetInnerHTML={{
                  __html: selectedInternship?.description,
                }}
              ></span>
            </p>
          </DialogContentText>
        </DialogContent>
        <DialogActions className="d-flex justify-content-center mb-2">
          <Button className="discard-btn" onClick={() => handleCloseDialog()}>
            Close
          </Button>
          <Button
            type="submit"
            className="publish-button"
            onClick={() => handleRouteValue(selectedInternship?.redirectLink)}
          >
            Apply Now
          </Button>
        </DialogActions>
      </Dialog>
      <Footer />
    </>
  );
};

export default Intenship;

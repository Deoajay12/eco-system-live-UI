import {
  Button,
  CardActions,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  Pagination,
  Stack,
} from "@mui/material";
import React, { useContext, useState } from "react";
import Navbar from "../navbar-page/Navbar";
import Footer from "../footer-page/Footer";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import apiService from "../../../api/apiService";
import DataContext from "../../../context/DataContext";
import useDidMountEffect from "../../../hooks/useDidMountEffect";

const Careers = () => {
  const { setPageLoading } = useContext(DataContext);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [careerData, setCareerData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  useDidMountEffect(() => {
    listApi();
  }, [page]);
  const listApi = () => {
    setPageLoading(true);
    setCareerData([]);
    var data = {
      listSize: 6,
      pageNumber: page,
    };
    apiService("career/job/home/list", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          setTotalPage(result.data.totalPages);
          if (result?.data?.jobs) {
            setCareerData(result.data.jobs);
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

  const handleOpenDialog = (value) => {
    setSelectedCareer(value);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedCareer(null);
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
      <div className="carrers_bgimg">
        <div className="content">
          <span className="career-text">Careers</span>
          <h1 className="career-head">Be a Part of our Mission</h1>
          <p className="career-para">
            At StartupTN, we are on a mission to empower startups, drive
            innovation, and transform Tamil Nadu into a global hub for
            entrepreneurship. We believe in fostering a culture of creativity,
            collaboration, and impact, where your work truly matters.
          </p>
        </div>
      </div>

      <div className="carrers_list">
        <div className="work-para">
          <span className="work-text">Work at StartupTN</span>
          <h1 className="work-head">
            Join Hands to Empower <br />
            Startups and Build a Thriving <br />
            <span className="tamil-state">Tamil Nadu!</span>
          </h1>
        </div>
        <Container>
          <div className="internship-details">
            {careerData.length > 0 ? (
              <>
                <Grid
                  container
                  direction="row"
                  alignItems="flex-start"
                  justifyContent="flex-start"
                  spacing={5}
                >
                  {careerData.map((careers, index) => (
                    <Grid item xs={12} sm={12} md={4} lg={4} xl={4}>
                      <Card className="card-details" key={index}>
                        <CardContent>
                          <p className="card-head">
                            {careers.title ? (
                              careers.title.length > 100 ? (
                                <>{careers.title.slice(0, 80)}...</>
                              ) : (
                                <>{careers.title}</>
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
                            <span className="type-txt">{careers.jobTime}</span>
                            <div
                              className="arrow-careers c-pointer"
                              onClick={() => handleOpenDialog(careers)}
                            >
                              <ArrowForwardIcon />
                            </div>
                          </div>
                          <div className="view-more-container">
                            <button
                              className="view-more-btn"
                              onClick={() => handleOpenDialog(careers)}
                            >
                              View More
                            </button>
                          </div>
                        </CardContent>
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
                            sx={{
                              "& .MuiPaginationItem-root": {
                                color: "white",
                                "&:hover": {
                                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                                },
                                "&.Mui-selected": {
                                  backgroundColor: "white",
                                  color: "black",
                                },
                              },
                            }}
                          />
                        </Stack>
                      </div>
                    </Grid>
                  )}
                </Grid>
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
          <h4>{selectedCareer?.title}</h4>
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            <p>
              <b>Job Type:</b>{" "}
              <span className="card-subtext">{selectedCareer?.jobTime}</span>
            </p>
            <p>
              <b>Description:</b>{" "}
              <span
                className="card-subtext"
                dangerouslySetInnerHTML={{
                  __html: selectedCareer?.description,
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
            onClick={() => handleRouteValue(selectedCareer?.redirectLink)}
          >
            Apply Now
          </Button>
        </DialogActions>
      </Dialog>
      <Footer />
    </>
  );
};

export default Careers;

import {
  Button,
  Container,
  Grid,
  Table,
  TableBody,
  TableCell,
  Paper,
  TableContainer,
  TableHead,
  TableRow,
  Stack,
  Pagination,
  Tooltip,
} from "@mui/material";
import React, { useContext, useState } from "react";
import { FaArrowLeft } from "react-icons/fa6";
import Navbar from "../navbar-page/Navbar";
import Footer from "../footer-page/Footer";
import SimCardDownloadIcon from "@mui/icons-material/SimCardDownload";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import apiService from "../../../api/apiService";
import DataContext from "../../../context/DataContext";

const Tender = () => {
  const { navigator, setPageLoading } = useContext(DataContext);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [tenderData, setTenderData] = useState([]);

  useDidMountEffect(() => {
    listApi();
  }, [page]);

  const listApi = () => {
    setPageLoading(true);
    setTenderData([]);
    var data = {
      listSize: 10,
      pageNumber: page,
    };
    apiService("tender/home/list", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          setTotalPage(result.data.totalPages);
          if (result?.data?.tenders) {
            setTenderData(result.data.tenders);
          }
        }
      })
      .catch((err) => {
        console.error("Error fetching Newsletters:", err);
      });
  };

  const handleChange = (event, value) => {
    setPage(value);
  };

  const handleBackBtn = () => {
    navigator(`/`);
  };

  return (
    <>
      <Navbar />
      <div className="back-color">
        <div className="back-layer"></div>
        <div className="back-layer1"></div>
        <Grid
          container
          direction="row"
          alignItems="center"
          justifyContent="center"
        >
          <Grid item xs={12} sm={12} md={12} lg={12}>
            <Container>
              <div className="blog-details-bg">
                <div className="image-container">
                  <img
                    src="/images/usernav.jpg"
                    alt=""
                    className="img-fluid blog-res-img"
                  />
                  <div className="overlay"></div>
                </div>
                <div className="tender-head">
                  <h3>Tenders</h3>
                </div>
              </div>
            </Container>
          </Grid>
        </Grid>
        <div className="back-blog mt-2">
          <div className="allticket-list">
            <Button className="bloggingss-btnss" onClick={handleBackBtn}>
              <FaArrowLeft />
              <span style={{ marginLeft: "5px" }}>Back</span>
            </Button>
          </div>
        </div>
        <div className="my-5">
          <Grid
            container
            direction="row"
            alignItems="center"
            justifyContent="center"
          >
            <Grid item xs={12} sm={12} md={12} lg={12}>
              {tenderData.length > 0 ? (
                <>
                  <TableContainer
                    component={Paper}
                    sx={{
                      backgroundColor: "transparent",
                      boxShadow: "none",
                      width: "80%",
                      margin: "0px auto",
                    }}
                  >
                    <Table
                      sx={{
                        borderCollapse: "separate",
                        borderSpacing: "0 10px",
                      }}
                    >
                      <TableHead sx={{ position: "relative" }}>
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
                              borderRadius: "20px",
                              pointerEvents: "none",
                              marginBottom: "-1px",
                            },
                            "& > *": {
                              padding: "18px",
                              backgroundColor: "#0C0249",
                              textAlign: "center",
                              "&:first-of-type": {
                                borderTopLeftRadius: "20px",
                                borderBottomLeftRadius: "20px",
                              },
                              "&:last-of-type": {
                                borderTopRightRadius: "20px",
                                borderBottomRightRadius: "20px",
                              },
                            },
                          }}
                        >
                          <TableCell
                            sx={{ color: "white", textAlign: "center" }}
                          >
                            No
                          </TableCell>
                          <TableCell sx={{ color: "white" }}>
                            Description
                          </TableCell>
                          <TableCell
                            sx={{ color: "white", textAlign: "center" }}
                          >
                            View
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody sx={{ position: "relative" }}>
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
                                    // border: '1px solid rgba(224, 224, 224, 1)',
                                    borderRadius: "20px",
                                    pointerEvents: "none",
                                    marginBottom: "-1px",
                                  },
                                  "& > *": {
                                    // padding: '10px',
                                    backgroundColor: "#fff",
                                    "&:first-of-type": {
                                      borderTopLeftRadius: "20px",
                                      borderBottomLeftRadius: "20px",
                                    },
                                    "&:last-of-type": {
                                      borderTopRightRadius: "20px",
                                      borderBottomRightRadius: "20px",
                                    },
                                  },
                                  marginBottom: "10px",
                                  cursor: "auto",
                                }}
                                className="Sup-list-res"
                              >
                                <TableCell style={{ textAlign: "center" }}>
                                  {" "}
                                  {(page - 1) * 10 + i + 1}
                                </TableCell>
                                <TableCell style={{ textAlign: "left" }}>
                                  {list.description}
                                </TableCell>
                                <TableCell style={{ textAlign: "center" }}>
                                  <Tooltip title="Download File" arrow>
                                    <a
                                      href={list.fileName}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      <SimCardDownloadIcon
                                        style={{
                                          color: "#2b377a",
                                          cursor: "pointer",
                                        }}
                                      />
                                    </a>
                                  </Tooltip>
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
                </>
              ) : (
                <>
                  <Container>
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
                  </Container>
                </>
              )}
            </Grid>
          </Grid>
        </div>
        <div>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Tender;

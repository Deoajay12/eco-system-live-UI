import { Button, Container, Grid } from "@mui/material";
import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";
import Navbar from "../navbar-page/Navbar";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import SimCardDownloadIcon from '@mui/icons-material/SimCardDownload';
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import apiService from "../../../api/apiService";
import Footer from "../footer-page/Footer";

const PoliciesNotification = () => {
    const navigator = useNavigate();

    useDidMountEffect(() => {
        ShowgetApi()
    }, []);

    const handleBackBtn = () => {
        navigator(`/`);
    };


    const [policy, setPolicy] = useState([])
    const ShowgetApi = (value) => {
        // setPageLoading(true)
        apiService('home/policyandnotification/list', "", "get")
            .then((result) => {
                // setPageLoading(false)
                if (result && result.data) {
                    setPolicy(result && result.data && result.data.policyAndNotifications)
                }
            }).catch((err) => {

            });
    }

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
                                        src='/images/usernav.jpg'
                                        alt=""
                                        className="img-fluid blog-res-img"
                                    />
                                    <div className="overlay"></div>
                                </div>
                                <div className="tender-head">
                                    <h3>Policies & Notification</h3>
                                </div>
                            </div>
                        </Container>
                    </Grid>
                </Grid>
                <div className="back-blog">
                    <div className="allticket-list">
                        <Button className="bloggingss-btnss" onClick={handleBackBtn}>
                            <FaArrowLeft />
                            <span style={{ marginLeft: "5px" }}>Back</span>
                        </Button>
                    </div>
                </div>
                <Grid
                    container
                    direction="row"
                    alignItems="flex-start"
                    justifyContent="center"
                >
                    <Grid item xs={12} sm={12} md={12} lg={12}>
                        <div className="container my-5">
                            <TableContainer component={Paper}>
                                <Table sx={{
                                    minWidth: 300,
                                    borderCollapse: 'separate',
                                    borderSpacing: '0',
                                    '& .MuiTableCell-root': { borderLeft: 'none', borderRight: 'none', },
                                    '& .MuiTableHead-root': { borderBottom: '1px solid #ddd', },
                                    '& .MuiTableBody-root': { borderBottom: '1px solid #ddd', },
                                }} aria-label="simple table" >
                                    <TableHead>
                                        <TableRow>
                                            <TableCell style={{ color: '#2b377a', fontWeight: 'bold', fontSize: '18px' }}>No</TableCell>
                                            <TableCell style={{ color: '#2b377a', fontWeight: 'bold', fontSize: '18px' }}>Description</TableCell>
                                            <TableCell style={{ color: '#2b377a', fontWeight: 'bold', fontSize: '18px' }}>View</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {policy.length > 0 ? (
                                            policy.map((row, index) => (
                                                <TableRow key={index}>
                                                    <TableCell style={{ fontSize: '18px' }}>{row.id}</TableCell>
                                                    <TableCell style={{ fontSize: '18px' }}>{row.name}</TableCell>
                                                    <TableCell>
                                                        <a href={row.fileName} target="_blank" rel="">
                                                            <SimCardDownloadIcon style={{ color: '#2b377a', cursor: 'pointer' }} />
                                                        </a>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        ) : (
                                            <TableRow>
                                                <TableCell colSpan={4} align="center">
                                                    No reports available
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </div>
                    </Grid>
                </Grid>
            </div>

            <Footer />
        </>
    )
}

export default PoliciesNotification
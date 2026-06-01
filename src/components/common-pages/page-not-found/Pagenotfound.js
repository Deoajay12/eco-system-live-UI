import React from "react";
import "./Pagenotfound.css";
import { Link } from "react-router-dom";
import UndermaintainNavbar from "../under-maintenance-page/UndermaintainNavbar";
import { Button, Grid, Typography } from "@mui/material";

const Pagenotfound = () => {
  return (
    <>
      <main className="sesstion_404">
        <UndermaintainNavbar />
        <div className="back-layer"></div>
        <div className="back-layer1"></div>
        <div className="under-layer"></div>
        <div className="container pageCss">
          <Grid
            container
            spacing={2}
            alignItems="center"
            justifyContent="center"
          >
            <Grid item xs={12} md={6}>
              <img src="/images/404-1.gif" className="img-fluid" alt="" />
            </Grid>
            <Grid item xs={12} md={6} className="page404">
              <h1 align="center">404</h1>
              <h2 align="center">Page Not Found.</h2>
              <p align="center" className="mb-0">
                The page you are looking for does not exist.
              </p>
              <p align="center">
                But you can click the button below to go back to the homepage.
              </p>
              <Grid container justifyContent="center">
                <Link to="/" style={{ textDecoration: "none" }}>
                  <Button className="page-not-btn">Home</Button>
                </Link>
              </Grid>
            </Grid>
          </Grid>
        </div>
      </main>
    </>
  );
};

export default Pagenotfound;

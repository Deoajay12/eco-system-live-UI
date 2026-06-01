import React from "react";
import "./Eventsnotfound.css";
import { Button, Grid } from "@mui/material";
import UndermaintainNavbar from "../under-maintenance-page/UndermaintainNavbar";
import { Link } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const Eventsnotfound = () => {
  return (
    <main className="sesstion_404 pt-5">
      <UndermaintainNavbar />
      <div className="container pageCss mt-5">
        <Grid container spacing={2} alignItems="center" justifyContent="center">
          <Grid item xs={12} sm={12} md={12} lg={12}>
            <div className="text-center mt-4">
              <img
                src="/images/oops-GIF.gif"
                alt=""
                className="event-no-imag img-fluid"
              />
            </div>
            <div className="page404 mt-4">
              <h2 align="center"> Oops! Event Not Found</h2>
              <p align="center">
                The event you are looking for seems to be missing or doesn't
                exist anymore.
              </p>
              <Grid container justifyContent="center">
                <Link to="/" style={{ textDecoration: "none" }}>
                  <Button className="page-not-btn">
                    Back to Home <ArrowForwardIcon />
                  </Button>
                </Link>
              </Grid>
            </div>
          </Grid>
        </Grid>
      </div>
    </main>
  );
};

export default Eventsnotfound;

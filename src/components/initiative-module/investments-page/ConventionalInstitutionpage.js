import React from "react";

import { Button, Container, Grid } from "@mui/material";

import Navbar from "../../home-module/navbar-page/Navbar";
import { useNavigate } from "react-router-dom";

const ConventionalInstitutionpage = () => {

  const navigate = useNavigate();

  const handlenow = () => {
    navigate('/login')
  }

  return (
    <div className="smartCard-page">
      <Navbar />
      <div className="radial-back-layer">
        <div className="round-layers"></div>
        <Grid
          container
          direction="row"
          alignItems="center"
          justifyContent="center"
        >
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12}>
            <div className="banner-text">
               <div className="sm-banner-chip-texts">
                
                <span>{`Funding >  Conventional Engagement `}</span>
                <h1 className="banner-text-gradient">
                  Conventional Institutions Engagement
                </h1>
                <h6>"Your Startup's Success, Our Banking Expertise"</h6>
              </div>
            </div>
          </Grid>
        </Grid>
      </div>
      <div className="smart-card-info">
        <div className="container acce-content-sec ">
          <Grid
            container
            direction="row"
            alignItems="center"
            justifyContent="center"
            spacing={2}
            sx={{ paddingBottom: "5px" }}
          >
            <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>
              <div className="left-side-accePage">
                <h4>What is Conventional Institutions Engagement ?</h4>
                <p>
                  Aim of this includes providing specialized banking services
                  tailored to the unique needs of startups, such as offering
                  startup-friendly loan products, business accounts with
                  favorable terms, and financial advisory services.
                </p>
                {/* <div className="left-content-actions">
                  <button className="ser-viewbtn">Explore Services</button>
                </div> */}
              </div>
            </Grid>
            <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>
              <div className="smart-crd-img">
                <img
                  className="acce-imag "
                  src={"/images/startupLogo.png"}
                  alt="startup-Logo"
                />
              </div>
            </Grid>
          </Grid>
        </div>
       
        <div className="join-us-now-sec">
          <Container>
            <Grid
              container
              direction="row"
              justifyContent="center"
              alignItems="center"
            >
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12}>
                <div className="join-us-now-box">
                  <div className="join-us-now-content">
                    <h3>Conventional Institutions Engagement</h3>
                    <p>
                    StartupTN ACCELERATOR - Fuel Your Startup's Growth with Expert Guidance
                    </p>
                    <Button
                      variant="contained"
                      size="large"
                      className="join-now-btn"
                      onClick={handlenow}
                    >
                      Join us Now
                    </Button>
                  </div>
                </div>
              </Grid>
            </Grid>
          </Container>
        </div>
      </div>
    </div>
  );
};

export default ConventionalInstitutionpage;

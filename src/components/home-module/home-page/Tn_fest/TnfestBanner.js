import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
import React from 'react';
import Navbar from '../../navbar-page/Navbar';

const TnfestBanner = () => {
  return (
    <div>
      <Navbar/>
      <section
        className="fest-banner"
        style={{ backgroundImage: "url('/images/Banner/Thiruvizha Web Banner.png')" }}
      >
        <img
          className="temple-banner"
          src="/images/Banner/Thiruvizha Web Banner.png"
          alt="temple decoration"
        />

        <div className="container startup-fest">
          <h6 className="text-center text-white">
            The Largest Startup Festival in Tamil Nadu
          </h6>

          <img
            src="/images/Banner/logo-white.webp"
            alt="logo"
            className='white-start'
          />

          <p className="festiv">
            Madurai's first major startup festival is a stage for startups to showcase their innovations, products, and services.
          </p>

          <p className="editing">
            MADURAI EDITION 28,29 - SEP 2024
          </p>

          <div className="tic-bok">
            {/* <Link to="/ticket-booking" >
              <Button size="large" variant="contained" color="primary" className="booking">
                Book Now
              </Button>
            </Link> */}
              {/* <button className="button-effect"  >
              Book For Conference
                </button> */}
                {/* <button className="button-effect" >
                Book As Exhibitor
                </button> */}
          </div>
        </div>
      </section>
    </div>
  );
}

export default TnfestBanner;

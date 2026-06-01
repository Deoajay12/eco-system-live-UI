import { InputBase, TextField, alpha, styled } from "@mui/material";
import React, { useContext, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { BiSearchAlt } from "react-icons/bi";
import {
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  Grid,
} from "@mui/material";
import SupportFooter from "./SupportFooter";
// import useDidMountEffect from "../../../hooks/useDidMountEffect";
// import apiService from "../../../api/apiService";
import DataContext from "../../../../context/DataContext";
import Navbar from "../../../home-module/navbar-page/Navbar";

const SupportTicketLayout = ({ persona }) => {
  const { setSearchInputValue } = useContext(DataContext);
  const location = useLocation();
  const handleSearch = (e) => {
    setSearchInputValue(e.target.value);
  };
  const hideRaisePages = [
    "/startup/support/query/",
    "/investor/support/query/",
    "/mentor/support/query/",
    "/ecosystem/support/query/",
    "/aspirant/support/query/",
    "/service-provider/support/query/",
  ].some((path) => location.pathname.startsWith(path));
  return (
    <div
      className={
        persona === "mentor" || persona === "investor" ? "bg-color" : ""
      }
    >
      {(persona === "mentor" || persona === "investor") && <Navbar />}
      <div className="container-fluid flu-class">
        <div className="bg-img"></div>
        <div className="set_size">
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Grid item sm={12} md={8} lg={8} xl={8}>
              <div className="title">
                <h2>Support Ticket</h2>
              </div>
            </Grid>
            <Grid item sm={12} md={4} lg={4} xl={4}>
              {!hideRaisePages && (
                <div className="searchField">
                  <FormControl fullWidth sx={{ width: 300 }}>
                    <OutlinedInput
                      id="outlined-adornment-amount"
                      startAdornment={
                        <InputAdornment position="start">
                          <BiSearchAlt sx={{ fontSize: "20px" }} />
                        </InputAdornment>
                      }
                      type="search"
                      placeholder="Search By Query Title"
                      onChange={handleSearch}
                    />
                  </FormControl>
                </div>
              )}
            </Grid>
          </Grid>
        </div>
        <Outlet></Outlet>
      </div>
      <SupportFooter />
    </div>
  );
};

export default SupportTicketLayout;

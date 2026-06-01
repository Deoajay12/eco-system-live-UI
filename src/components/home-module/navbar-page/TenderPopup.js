import { Container, Grid } from "@mui/material";
import React, { useContext } from "react";
import { IoMdCloseCircle } from "react-icons/io";
import DataContext from "../../../context/DataContext";

const TenderPopup = ({ handlePopClose }) => {

  const { navigator } = useContext(DataContext);
  const handleTenderNow = () => {
    navigator("/tender");
    handlePopClose();
  };
  return (
    <div className="tender-div text-center">
      <Container>
        <div className="d-flex">
          <div className="ml-auto">
            <IoMdCloseCircle
              className="close-icon-tender"
              onClick={handlePopClose}
            />
          </div>
        </div>
        <h1 className="mb-3">Tender</h1>
        <Grid container spacing={2} justifyContent="center">
          <Grid item xs={12}>
            <div className="tender-details">
              <h4 className="mb-2">
                Selection of Event Management partner to support StartupTN for
                the Tamil Nadu Global Startup Summit (TNGSS)
              </h4>
              <div className="">
                <p className="set-gray">Pre BID Meeting</p>
                <h4 className="mb-3">11/12/2024 | 11:00 AM</h4>
                <button className="join-btn" onClick={handleTenderNow}>
                  View Details
                </button>
              </div>
            </div>
          </Grid>
        </Grid>
      </Container>
    </div>
  );
};
export default TenderPopup;
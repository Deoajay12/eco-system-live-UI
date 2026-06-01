import React from "react";
import Fest from "../../home-module/home-page/Tn_fest/Fest";
import TnfestVideo from "../../home-module/home-page/Tn_fest/TnfestVideo";
import Tnfestblog from "../../home-module/home-page/Tn_fest/Tnfestblog";
import TnEventSpeakers from "../../home-module/home-page/Tn_fest/TnEventSpeakers";
import TnfestMilestones from "../../home-module/home-page/Tn_fest/TnfestMilestones";
import TnfestThiruvizhabanner from "../../home-module/home-page/Tn_fest/TnfestThiruvizhabanner";
import TnfestForm from "../../home-module/home-page/Tn_fest/TnfestForm";
import TnFestPartner from "../../home-module/home-page/Tn_fest/TnFestPartner";
import TnFestFooter from "../../home-module/home-page/Tn_fest/TnFestFooter";
import { Box, Grid } from "@mui/material";

const PagePreview = () => {
  return (
    <Box>
      <Grid
        container
        direction="row"
        alignItems="flex-start"
        justifyContent="flex-start"
        spacing={2}
      >
        <Grid item xs={12} sm={12} md={12} lg={12} xl={12}>
          <Fest />
          <TnfestVideo />
          <Tnfestblog />
          <TnEventSpeakers />
          <TnfestMilestones />
          <TnfestThiruvizhabanner />
          <TnfestForm />
          <TnFestPartner />
          <TnFestFooter />
        </Grid>
      </Grid>
    </Box>
  );
};

export default PagePreview;

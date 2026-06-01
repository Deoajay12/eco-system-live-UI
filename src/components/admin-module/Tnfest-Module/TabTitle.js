import { Button, Grid, Typography, useMediaQuery } from "@mui/material";
import React from "react";
import { useNavigate } from "react-router-dom";
import VisibilityIcon from "@mui/icons-material/Visibility";
const TabTitle = ({ icon, name }) => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const navigater = useNavigate();
  const handlePreview = () => {
    navigater("/admin/page/preview");
  };
  return (
    <Grid sx={isMobile && { textAlign: "right" }}>
      <Typography variant="h6" className="mb-3 d-flex align-items-center">
        {icon} {name} Details
        <Button
          className="ml-auto"
          size="small"
          variant="outlined"
          onClick={() => handlePreview()}
          startIcon={<VisibilityIcon />}
        >
          Preview
        </Button>
      </Typography>
    </Grid>
  );
};

export default TabTitle;

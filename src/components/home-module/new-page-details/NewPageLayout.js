import React from "react";
import { Button, Grid } from "@mui/material";
import { Outlet, useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { PageFooter, PageNavbar } from "./components";

const NewPageLayout = ({ path }) => {
  const navigater = useNavigate();
  const handleBack = () => {
    navigater("/admin/page");
  };
  return (
    <>
      {path === "admin" && (
        <Button
          size="small"
          onClick={handleBack}
          // variant="outlined"
          startIcon={<ArrowBackIcon />}
          className="mt-3"
        >
          Back
        </Button>
      )}
      <Grid className={path === "admin" ? "pagepreviewmain" : ""}>
        <PageNavbar path={path} />
        <Outlet></Outlet>
        <PageFooter />
      </Grid>
    </>
  );
};

export default NewPageLayout;

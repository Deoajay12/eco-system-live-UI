import React, { useContext, useState } from "react";
import DataContext from "../../../context/DataContext";
import { Box, Tab } from "@mui/material";
import { TabContext, TabList, TabPanel } from "@mui/lab";
import AdminCareerList from "./AdminCareer/AdminCareerList";
import AdminIntenshipList from "./AdminIntenship/AdminIntenshipList";

const CareerLayout = () => {
  const { hasPrivilege } = useContext(DataContext);
  const [value, setValue] = useState("1");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <Box sx={{ marginTop: "10px" }}>
      <Box sx={{ width: "100%" }}>
        <TabContext value={value}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <TabList onChange={handleChange} aria-label="lab API tabs example">
              {hasPrivilege("102") && (
                <Tab
                  label="Job"
                  value="1"
                  sx={{
                    "&.Mui-selected": {
                      background: "none !important",
                      color: "#000 !important",
                      borderRadius: "0px !important",
                      borderBottom: "3px solid #083fb2 !important",
                    },
                  }}
                />
              )}
              {hasPrivilege("105") && (
                <Tab
                  label="Internship"
                  value="2"
                  sx={{
                    "&.Mui-selected": {
                      background: "none !important",
                      color: "#000 !important",
                      borderRadius: "0px !important",
                      borderBottom: "3px solid #083fb2 !important",
                    },
                  }}
                />
              )}{" "}
            </TabList>
          </Box>
          {hasPrivilege("101") && (
            <TabPanel value="1" sx={{ padding: "0px" }}>
              <AdminCareerList />
            </TabPanel>
          )}
          {hasPrivilege("105") && (
            <TabPanel value="2" sx={{ padding: "0px" }}>
              <AdminIntenshipList />
            </TabPanel>
          )}
        </TabContext>
      </Box>
    </Box>
  );
};

export default CareerLayout;

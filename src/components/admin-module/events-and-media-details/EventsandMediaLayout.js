import { TabContext, TabList, TabPanel } from "@mui/lab";
import { Box, Tab } from "@mui/material";
import React, { useEffect, useState } from "react";
import AdminMediaGalleryList from "./AdminMediaGallery/AdminMediaGalleryList";
import AdminLatestNewsList from "./AdminLatestNews/AdminLatestNewsList";
import AdminBlogList from "./AdminBlog/AdminBlogList";
import AdminNewLettersList from "./AdminNewLetters/AdminNewLettersList";
import AdminGalleryList from "./AdminGalleryVideo/AdminGalleryList";
import DataContext from "../../../context/DataContext";
import { useContext } from "react";

const EventsandMediaLayout = () => {
  const { hasPrivilege } = useContext(DataContext);
  // const [value, setValue] = useState("1");
  const [value, setValue] = useState(localStorage.getItem("selectedTab") || "1");

  useEffect(() => {
    localStorage.setItem("selectedTab", value);
  }, [value]);
  
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <Box sx={{ marginTop: "10px" }}>
      <Box sx={{ width: "100%" }}>
        <TabContext value={value}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <TabList onChange={handleChange} aria-label="lab API tabs example">
              {hasPrivilege("81") && (
                <Tab
                  label="Media Gallery"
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
              {hasPrivilege("84") && (
                <Tab
                  label="Latest News & Updates"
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
              )}
              {hasPrivilege("88") && (
                <Tab
                  label="Blogs"
                  value="3"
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
              {hasPrivilege("92") && (
                <Tab
                  label="Newsletters"
                  value="4"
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
              {hasPrivilege("96") && (
                <Tab
                  label="Gallery Videos"
                  value="5"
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
            </TabList>
          </Box>

          {hasPrivilege("81") && (
            <TabPanel value="1">
              <AdminMediaGalleryList />
            </TabPanel>
          )}
          {hasPrivilege("85") && (
            <TabPanel value="2">
              <AdminLatestNewsList />
            </TabPanel>
          )}
          {hasPrivilege("89") && (
            <TabPanel value="3">
              <AdminBlogList />
            </TabPanel>
          )}
          {hasPrivilege("93") && (
            <TabPanel value="4">
              <AdminNewLettersList />
            </TabPanel>
          )}
          {hasPrivilege("97") && (
            <TabPanel value="5">
              <AdminGalleryList />
            </TabPanel>
          )}
        </TabContext>
      </Box>
    </Box>
  );
};

export default EventsandMediaLayout;

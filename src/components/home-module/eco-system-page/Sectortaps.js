import React, { useState } from "react";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import TabPanel from "@mui/lab/TabPanel";
import TabContext from "@mui/lab/TabContext";
import { Button, Container } from "@mui/material";
import Navbar from "../navbar-page/Navbar";
import Footer from "../footer-page/Footer";
import { FaArrowLeft } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const Sectortaps = () => {
    const navigator = useNavigate();
    const [value, setValue] = useState("1");

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };
    const handleBackBtn = () => {
        navigator(`/ecosystem-info`);
      };
    return (
        <div>
            <Navbar />
            <div className="container-fluid flu-class">
                <div className="bg-img-tabss"></div>

                <div className="mt-5">
                <div className="back-blog">
          <div className="allticket-list">
            <Button className="bloggingss-btnss" onClick={handleBackBtn}>
              <FaArrowLeft />
              <span style={{ marginLeft: "5px" }}>Back</span>
            </Button>
          </div>
        </div>
                    <Box sx={{ width: "100%", typography: "body1" }}>
                        <TabContext value={value}>
                            <Container maxWidth="md">
                                <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                                    <Tabs
                                        value={value}
                                        onChange={handleChange}
                                        aria-label="basic tabs example"
                                        variant="fullWidth"
                                        textColor="inherit"

                                        // TabIndicatorProps={{
                                        //     sx: {
                                        //         borderBottom: "3px solid #083fb2",
                                        //     },
                                        // }}
                                        TabIndicatorProps={{
                                            sx: {
                                                height: 2, 
                                                backgroundColor: "#083fb2", 
                                                borderBottom: "3px solid #083fb2",  
                                                width: "100px",  
                                            },
                                        }}
                                    >
                                        <Tab
                                            label="Initiatives"
                                            value="1"
                                            className="resource-tab-style"
                                            sx={{
                                                color: value === "1" ? "#0a2a5b" : "#757575",
                                                "&:hover": {
                                                    color: "#0a2a5b",
                                                },
                                                "&.Mui-selected": {
                                                    color: "#0a2a5b",
                                                    border: '1px solid lightgray'
                                                },
                                            }}
                                        />
                                        <Tab
                                            label="Resources"
                                            value="2"
                                            className="resource-tab-style"
                                            sx={{

                                                "&:hover": {
                                                    color: "#0a2a5b",
                                                },
                                                "&.Mui-selected": {
                                                    color: "#0a2a5b",
                                                    border: '1px solid lightgray'
                                                },

                                            }}
                                        />

                                    </Tabs>
                                </Box>
                            </Container>
                            <TabPanel value="1" sx={{ padding: "16px" }}>
                           <p>content 1</p>
				
                            </TabPanel>
                            <TabPanel value="2" sx={{ padding: "16px" }}>
                            <p>content 2</p>
				
                            </TabPanel>

                        </TabContext>
                    </Box>

                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Sectortaps;

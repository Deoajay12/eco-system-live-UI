// import { Box } from "@mui/material";
// import React, { useState } from "react";
// import FestNavbarAdd from "./FestNavbarAdd";
// import FestBanner from "./FestBanner";
// import FestVideoSecton from "./FestVideoSecton";
// import Accordion from "@mui/material/Accordion";
// import AccordionSummary from "@mui/material/AccordionSummary";
// import AccordionDetails from "@mui/material/AccordionDetails";
// import Typography from "@mui/material/Typography";
// import AddressSection from "./AddressSection";
// import GallerySection from "./GallerySection";
// import AboutSection from "./AboutSection";
// import CulturalsSection from "./CulturalsSection";
// import SpeckersSection from "./SpeckersSection";
// import PertnerSection from "./PertnerSection";

// const TnfestLayout = () => {
//   const [activeAccordion, setActiveAccordion] = useState("navbar");

//   const handleAccordionChange = (panel) => {
//     setActiveAccordion((prev) => (prev === panel ? null : panel));
//   };

//   return (
//     <Box sx={{ marginTop: "10px", width: "98%" }}>
//       {/* Navbar */}
//       <Accordion
//         className="Addfundacc-bor"
//         expanded={activeAccordion === "navbar"}
//         onChange={() => handleAccordionChange("navbar")}
//       >
//         <AccordionSummary
//           aria-controls="panel1-content"
//           id="panel1-header"
//           className="Addfundacc"
//           sx={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <Typography>Navbar Section</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           <FestNavbarAdd />
//         </AccordionDetails>
//       </Accordion>
//       {/* banner */}
//       <Accordion
//         className="Addfundacc-bor"
//         expanded={activeAccordion === "banner"}
//         onChange={() => handleAccordionChange("banner")}
//       >
//         <AccordionSummary
//           aria-controls="panel2-content"
//           id="panel2-header"
//           className="Addfundacc"
//           sx={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <Typography>Banner Section</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           <FestBanner />
//         </AccordionDetails>
//       </Accordion>
//       {/* videoSection */}
//       <Accordion
//         className="Addfundacc-bor"
//         expanded={activeAccordion === "videoSection"}
//         onChange={() => handleAccordionChange("videoSection")}
//       >
//         <AccordionSummary
//           aria-controls="panel3-content"
//           id="panel3-header"
//           className="Addfundacc"
//           sx={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <Typography>Video Section</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           <FestVideoSecton />
//         </AccordionDetails>
//       </Accordion>
//       {/* aboutSection */}
//       <Accordion
//         className="Addfundacc-bor"
//         expanded={activeAccordion === "aboutSection"}
//         onChange={() => handleAccordionChange("aboutSection")}
//       >
//         <AccordionSummary
//           aria-controls="panel4-content"
//           id="panel4-header"
//           className="Addfundacc"
//           sx={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <Typography>About Section</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           <AboutSection />
//         </AccordionDetails>
//       </Accordion>
//       {/* culturalsSection */}
//       <Accordion
//         className="Addfundacc-bor"
//         expanded={activeAccordion === "culturalsSection"}
//         onChange={() => handleAccordionChange("culturalsSection")}
//       >
//         <AccordionSummary
//           aria-controls="panel4-content"
//           id="panel4-header"
//           className="Addfundacc"
//           sx={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <Typography>Culturals Section</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           <CulturalsSection />
//         </AccordionDetails>
//       </Accordion>
//       {/* speckersSection */}
//       <Accordion
//         className="Addfundacc-bor"
//         expanded={activeAccordion === "speckersSection"}
//         onChange={() => handleAccordionChange("speckersSection")}
//       >
//         <AccordionSummary
//           aria-controls="panel4-content"
//           id="panel4-header"
//           className="Addfundacc"
//           sx={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <Typography>Speckers Section</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           <SpeckersSection />
//         </AccordionDetails>
//       </Accordion>
//       {/* addressSection */}
//       <Accordion
//         className="Addfundacc-bor"
//         expanded={activeAccordion === "addressSection"}
//         onChange={() => handleAccordionChange("addressSection")}
//       >
//         <AccordionSummary
//           aria-controls="panel5-content"
//           id="panel5-header"
//           className="Addfundacc"
//           sx={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <Typography>Address Section</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           <AddressSection />
//         </AccordionDetails>
//       </Accordion>
//       {/* gallerySection */}
//       <Accordion
//         className="Addfundacc-bor"
//         expanded={activeAccordion === "gallerySection"}
//         onChange={() => handleAccordionChange("gallerySection")}
//       >
//         <AccordionSummary
//           aria-controls="panel6-content"
//           id="panel6-header"
//           className="Addfundacc"
//           sx={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <Typography>Gallery Section</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           <GallerySection />
//         </AccordionDetails>
//       </Accordion>
//       {/* pertnerSection */}
//       <Accordion
//         className="Addfundacc-bor"
//         expanded={activeAccordion === "pertnerSection"}
//         onChange={() => handleAccordionChange("pertnerSection")}
//       >
//         <AccordionSummary
//           aria-controls="panel6-content"
//           id="panel6-header"
//           className="Addfundacc"
//           sx={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <Typography>Pertner Section</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           <PertnerSection />
//         </AccordionDetails>
//       </Accordion>
//     </Box>
//   );
// };

import React, { useState } from "react";
import {
  Grid,
  Tabs,
  Tab,
  Drawer,
  IconButton,
  useMediaQuery,
  Paper,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import WebIcon from "@mui/icons-material/Web";
import {
  Dashboard as DashboardIcon,
  Image as ImageIcon,
  PlayCircle as PlayCircleIcon,
  Info as InfoIcon,
  People as PeopleIcon,
  LocationOn as LocationOnIcon,
  Groups as GroupsIcon,
  Handshake as HandshakeIcon,
} from "@mui/icons-material";

import FestNavbarAdd from "./FestNavbarAdd";
import FestBanner from "./FestBanner";
import FestVideoSecton from "./FestVideoSecton";
import AddressSection from "./AddressSection";
import GallerySection from "./GallerySection";
import AboutSection from "./AboutSection";
import CulturalsSection from "./CulturalsSection";
import SpeckersSection from "./SpeckersSection";
import PertnerSection from "./PertnerSection";
import TabTitle from "./TabTitle";
import PageDetails from "./PageDetails";
// import PagePreview from "./PagePreview";

const sections = [
  { label: "Basic Info", icon: <WebIcon />, component: <PageDetails /> },
  { label: "Navbar", icon: <DashboardIcon />, component: <FestNavbarAdd /> },
  { label: "Banner", icon: <ImageIcon />, component: <FestBanner /> },
  { label: "Video", icon: <PlayCircleIcon />, component: <FestVideoSecton /> },
  { label: "About", icon: <InfoIcon />, component: <AboutSection /> },
  { label: "Culturals", icon: <GroupsIcon />, component: <CulturalsSection /> },
  { label: "Speakers", icon: <PeopleIcon />, component: <SpeckersSection /> },
  { label: "Address", icon: <LocationOnIcon />, component: <AddressSection /> },
  { label: "Gallery", icon: <ImageIcon />, component: <GallerySection /> },
  { label: "Partners", icon: <HandshakeIcon />, component: <PertnerSection /> },
  // { label: "Preview", icon: <HandshakeIcon />, component: <PagePreview /> },
];

const TnfestLayout = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 768px)");

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
    setDrawerOpen(false);
  };

  return (
    <Grid
      sx={{
        marginTop: "10px",
        // border: "1px solid gainsboro",
        // borderRadius: "10px",
        padding: "15px 0 0 2px",
      }}
    >
      {/* <PageDetails /> */}
      <Grid
        container
        spacing={2}
        sx={{
          width: "100%",
          position: "relative",
        }}
      >
        {isMobile && (
          <IconButton
            sx={{ position: "absolute", top: 25, left: 25 }}
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        )}

        {/* Mobile Drawer */}
        <Drawer
          anchor="left"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          sx={{ "& .MuiDrawer-paper": { width: "200px" } }}
        >
          <Tabs
            orientation="vertical"
            variant="scrollable"
            value={selectedTab}
            onChange={handleTabChange}
            sx={{
              width: "100%",
              "& .MuiTab-root": { alignItems: "flex-start", textAlign: "left" },
            }}
            className="tnfestadmin"
          >
            {sections.map((section, index) => (
              <Tab
                key={index}
                icon={section.icon}
                iconPosition="start"
                label={section.label}
              />
            ))}
          </Tabs>
        </Drawer>

        {/* Desktop Tabs */}
        {!isMobile && (
          <Grid item xs={12} sm={3} md={2}>
            <Paper elevation={3} sx={{ height: "100%", borderRadius: "10px" }}>
              <Tabs
                orientation="vertical"
                variant="scrollable"
                value={selectedTab}
                onChange={handleTabChange}
                sx={{
                  borderRight: 1,
                  borderColor: "divider",
                  "& .MuiTab-root": {
                    alignItems: "flex-start",
                    textAlign: "left",
                  },
                }}
                className="tnfestadmin"
              >
                {sections.map((section, index) => (
                  <Tab
                    key={index}
                    icon={section.icon}
                    iconPosition="start"
                    label={section.label}
                  />
                ))}
              </Tabs>
            </Paper>
          </Grid>
        )}

        {/* Content Section */}
        <Grid item xs={12} sm={9} md={10}>
          <Paper elevation={3} sx={{ padding: 2, borderRadius: "10px" }}>
            <TabTitle
              name={sections[selectedTab].label}
              icon={sections[selectedTab].icon}
            />
            {sections[selectedTab].component}
          </Paper>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default TnfestLayout;

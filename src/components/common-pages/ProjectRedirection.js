import { Box, Card, CardContent, Grid, Typography } from "@mui/material";
import React from "react";
import {
  Lightbulb as InnovationIcon,
  RocketLaunch as CatalystIcon,
  ArrowForward as ArrowIcon,
} from "@mui/icons-material";

const ProjectRedirection = ({ handleOpenModal }) => {
  const role = localStorage.getItem("role");
  const type = localStorage.getItem("type");

  const showOpenInnovation =
    role === "CORPORATE" ||
    role === "GOVT-AGENCY" ||
    type === "ASPIRANT" ||
    role === "RESEARCHER" ||
    role === "INNOVATOR" ||
    type === "STARTUP";

  const showCatalyst =
    role === "CORPORATE" ||
    (role !== "RESEARCHER" &&
      role !== "INNOVATOR" &&
      role !== "RANDD-AGENCY" &&
      type !== "ASPIRANT" &&
      type !== "STARTUP");

  const renderCard = ({ label, icon, bgColor, gradient, borderColor, onClick }) => (
    <Card
      sx={{
        background: gradient,
        borderLeft: `4px solid ${borderColor}`,
        borderRadius: "12px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: `0 8px 24px ${borderColor}33`,
        },
      }}
      onClick={onClick}
    >
      <CardContent
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 20px !important",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <Box
            sx={{
              bgcolor: bgColor,
              width: 48,
              height: 48,
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 1,
              color: "white",
            }}
          >
            {icon}
          </Box>
          <Typography variant="body1" sx={{ color: "#2d3b6b", fontWeight: 600 }}>
            {label}
            <span style={{ marginLeft: 8 }}>
              <ArrowIcon style={{ color: bgColor }} />
            </span>
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <div>
      {/* ✅ Only render if at least one section is visible */}
      {(showOpenInnovation || showCatalyst) && (
        <div className="profile-box2 mb-2" style={{ padding: 2 }}>
          <div style={{ padding: "5px 20px" }}>
            <h5>Explore the Ecosystem</h5>
          </div>

          <Grid container spacing={5} direction="row" alignItems="center" sx={{ padding: 2 }}>
            {showOpenInnovation && (
              <Grid item xs={12} sm={12} md={3}>
                {renderCard({
                  label: "Open Innovation",
                  icon: <InnovationIcon fontSize="medium" />,
                  bgColor: "#4a6bff",
                  gradient: "linear-gradient(135deg, #f5f7ff 0%, #e8ecff 100%)",
                  borderColor: "#4a6bff",
                  onClick: () => handleOpenModal("OIN"),
                })}
              </Grid>
            )}

            {showCatalyst && (
              <Grid item xs={12} sm={12} md={3}>
                {renderCard({
                  label: "Catalyst",
                  icon: <CatalystIcon fontSize="medium" />,
                  bgColor: "#ff6b4a",
                  gradient: "linear-gradient(135deg, #fff8f5 0%, #ffede8 100%)",
                  borderColor: "#ff6b4a",
                  onClick: () => handleOpenModal("CATALYST"),
                })}
              </Grid>
            )}
          </Grid>
        </div>
      )}
    </div>
  );
};

export default ProjectRedirection;

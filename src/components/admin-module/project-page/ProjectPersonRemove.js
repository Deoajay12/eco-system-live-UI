import React, { useState, useEffect } from "react";
import {
  Button,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  IconButton,
  Box,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { IoMdCloseCircle } from "react-icons/io";
import apiService from "../../../api/apiService";
import notifyService from "../../../api/notifySerivce";

const ProjectPersonRemove = ({
  setOpenRemoveModal,
  formData,
  projId,
  getApi,
  listApi,
}) => {
  const [teamData, setTeamData] = useState([]);

  // Fetch team data on load
  useEffect(() => {
    if (formData?.team && Array.isArray(formData.team)) {
      setTeamData(formData.team);
    }
  }, [formData]);

  // Handle member deletion
  let portalEncrypted = "";
  if (formData.name === "Open Innovation Platform") {
    portalEncrypted = "OIN"
  }
  // const handleDelete = (teamId) => {
  //   apiService(
  //     `project/team/remove?id=${teamId}&projectid=${projId}`,
  //     "",
  //     "delete"
  //   )
  //     .then((response) => {
  //       if (response?.data?.responseStatus === "Success") {
  //         getApi(projId);
  //         listApi(projId);
  //         setTeamData((prevData) =>
  //           prevData.filter((team) => team.id !== teamId)
  //         );
  //       }
  //     })
  //     .catch((error) => {
  //       console.error("Error deleting team member:", error);
  //     });
  // };

  // const handleDelete = (teamId) => {
  //   if (teamData.length <= 1) {
  //     notifyService(
  //       "info",
  //       "At least one team member should remain in the list"
  //     );
  //     return;
  //   }
  //   apiService(
  //     `project/team/remove?id=${teamId}&projectid=${projId}`,
  //     "",
  //     "delete"
  //   )
  //     .then((response) => {
  //       if (response?.data?.responseStatus === "Success") {
  //         getApi(projId);
  //         listApi(projId);
  //         setTeamData((prevData) =>
  //           prevData.filter((team) => team.id !== teamId)
  //         );
  //       }
  //     })
  //     .catch((error) => {});
  // };

  // Close the modal
  const handleDelete = (teamId) => {
    let portalEncrypted = "";

    if (formData.name === "Open Innovation Platform") {
      portalEncrypted = "OIN";
    }

    // Always include portal parameter
    const apiUrl = `project/team/remove?id=${teamId}&projectid=${projId}&portal=${portalEncrypted}`;
    debugger
    apiService(apiUrl, "", "delete")
      .then((response) => {
        if (response?.data?.responseStatus === "Success") {
          getApi(projId);
          listApi(projId);
          setTeamData((prevData) =>
            prevData.filter((team) => team.id !== teamId)
          );
        }
      })
      .catch((error) => {
        console.error("Error deleting team member:", error);
      });
  };

  const handleClose = () => {
    setOpenRemoveModal(false);
  };

  return (
    <Box p={3}>
      {/* Header with Close Button */}
      <Box
        position="relative"
        display="flex"
        justifyContent="center" // Center the text horizontally
        alignItems="center"
        mb={2}
      >
        <p className="font-color-black text-center"> Team Members</p>
        <IoMdCloseCircle
          size={28}
          color="red"
          onClick={handleClose}
          style={{
            cursor: "pointer",
            position: "absolute",
            right: 0, // Positioned to the right
          }}
        />
      </Box>

      {/* Team Table or No Data */}
      {teamData.length > 0 ? (
        <TableContainer
          component={Paper}
          elevation={3}
          sx={{
            borderRadius: 2,
            boxShadow: 3,
          }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#1976d2" }}>
                <TableCell
                  sx={{
                    color: "white",
                    fontWeight: "bold",
                    padding: "12px",
                  }}
                >
                  Name
                </TableCell>
                <TableCell
                  align="right"
                  sx={{ color: "white", fontWeight: "bold" }}
                >
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {teamData.map((row) => (
                <TableRow
                  key={row.id}
                  sx={{
                    "&:nth-of-type(even)": { backgroundColor: "#f9f9f9" },
                    "&:hover": { backgroundColor: "#e3f2fd" },
                  }}
                >
                  <TableCell>{row.name}</TableCell>
                  <TableCell align="right">
                    {teamData.length > 1 && (
                      <IconButton
                        onClick={() => handleDelete(row.id)}
                        color="error"
                        size="small"
                      >
                        <DeleteIcon />
                      </IconButton>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Box
          textAlign="center"
          mt={5}
          display="flex"
          flexDirection="column"
          alignItems="center"
        >
          <Typography variant="h6" color="textSecondary" mb={2}>
            No Records Found
          </Typography>
          <img
            src="/images/blue horizontal.png"
            alt="No Data"
            className="logo_dash"
            style={{ maxWidth: "200px", marginTop: "10px" }}
          />
        </Box>
      )}
    </Box>
  );
};

export default ProjectPersonRemove;

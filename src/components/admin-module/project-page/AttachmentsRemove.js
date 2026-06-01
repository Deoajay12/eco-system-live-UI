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
} from "@mui/material";
import { MdOutlineDelete } from "react-icons/md";
import apiService from "../../../api/apiService";
import { useForm } from "react-hook-form";
import { IoMdCloseCircle } from "react-icons/io";
const AttachmentsRemove = ({
  setOpenRemoveAttachmentModal,
  projectmilData,
  projId,
  listApi,
  setOpenpersonModal,
}) => {
  const [teamData, setTeamData] = useState([]);
  const {
    reset,
    getValues,
    formState: { errors },
  } = useForm();

  const deletePhotos = (index) => {
    var id = getValues(`attachments.${index}.id`);
    if (id !== 0 && id !== undefined) {
      apiService(`milestone/attachement/remove?id=${id}`, "", "delete")
        .then((result) => {
          if (result && result.data) {
            listApi();
          }
        })
        .catch((err) => {});
    } else {
    }
  };

  const handleMilestoneModal = () => {
    setOpenRemoveAttachmentModal(false);
  };

  useEffect(() => {
    if (
      projectmilData?.attachments &&
      Array.isArray(projectmilData.attachments)
    ) {
      setTeamData(projectmilData.attachments);
    }
  }, [projectmilData]);

  const backBtn = () => {
    reset();
    setOpenpersonModal(false);
  };

  return (
    <Grid>
      <Grid
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          paddingTop: "28px",
          paddingRight: "42px",
        }}
      >
        <Grid onClick={handleMilestoneModal}>
          <IoMdCloseCircle size={30} style={{ color: "red" }} />
        </Grid>
      </Grid>
      <div className="text-center">
        {teamData.length > 0 ? (
          <TableContainer component={Paper} sx={{ padding: "50px" }}>
            <Table
              sx={{
                minWidth: "300px",
                "& .MuiTableCell-root": {
                  padding: "12px", // Adding padding to all table cells
                },
              }}
              size="small"
              aria-label="a dense table"
            >
              <TableHead>
                <TableRow
                  sx={{
                    backgroundColor: "#1976d2", // Blue background for header
                    color: "white", // White text for header
                    "& th": {
                      fontWeight: "bold", // Bold text for header
                      padding: "12px", // Adding padding to header cells
                    },
                  }}
                >
                  <TableCell>Name</TableCell>
                  <TableCell align="right">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {teamData.map((row) => (
                  <TableRow
                    key={row.id} // Use the unique `id` for key prop
                    sx={{
                      backgroundColor: "#f5f5f5", // Light grey background for even rows

                      "&:hover": {
                        backgroundColor: "#e3f2fd", // Light blue background on hover
                      },
                    }}
                  >
                    <TableCell component="th" scope="row">
                      {row.file}
                    </TableCell>
                    <TableCell align="right">
                      <MdOutlineDelete
                        style={{ cursor: "pointer", color: "#d32f2f" }} // Red delete icon
                        onClick={() => deletePhotos(row.id)} // Handle deletion
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <div>No Attachments available</div> // Show message when no team members
        )}
      </div>
    </Grid>
  );
};

export default AttachmentsRemove;

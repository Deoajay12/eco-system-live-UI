import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  LinearProgress,
  Pagination,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import FlagCircleIcon from "@mui/icons-material/FlagCircle";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import React, { useContext, useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import MilestoneAdd from "./MilestoneAdd";
import ProjectPersonAdd from "./ProjectPersonAdd";
import apiService from "../../../api/apiService";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import DataContext from "../../../context/DataContext";
import { useParams } from "react-router-dom";
import notifyService from "../../../api/notifySerivce";
import AttachmentAdd from "./AttachmentAdd";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import ProjectPersonRemove from "./ProjectPersonRemove";
import AttachmentsRemove from "./AttachmentsRemove";
import { FaArrowLeft } from "react-icons/fa6";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import ProjectAdd from "./projectadd";
import cryptoJS from "../../../hooks/cryptoJS";
const ProjectDetails = () => {
  const { setPageLoading, hasPrivilege, navigator } = useContext(DataContext);
  const [openModal, setOpenModal] = useState(false);
  let OIN_URL = process.env.REACT_APP_BASE_API_URL_OIN;
  let CATALYST_URL = process.env.REACT_APP_BASE_API_URL_CATALYST;
  const [opendelModal, setOpendelModal] = useState(false);
  const [openpersonModal, setOpenpersonModal] = useState(false);
  const [openAttachpersonModal, setOpenAttachModal] = useState(false);
  const [openRemovepersonModal, setOpenRemoveModal] = useState(false);
  const [openRemoveAttachmentModal, setOpenRemoveAttachmentModal] = useState(false);
  const [formData, setFormData] = useState({});
  const [projectmilId, setProjectmilId] = useState(0);
  const [targetAchieved, setTargetAchieved] = useState(0);
  const [page, setPage] = useState(1);
  const [projectmilData, setProjectmilData] = useState([]);
  const [totalPage, setTotalPage] = useState(1);
  const [actions, setActions] = useState("");
  const [tendersId, setTendersId] = useState(0);
  const [projecteditId, setProjecteditId] = useState(0);
  const [openprojectmodal, setOpenprojectmodal] = useState(false);
  const [values, setValues] = useState("");
  const { id } = useParams();
  let projId;
  if (id !== undefined) {
    projId = atob(id);
  }
  useDidMountEffect(() => {
    listApi();
  }, [page]);


  useDidMountEffect(() => {
    getApi(projId);
  }, []);

  const listApi = () => {
    setPageLoading(true);
    setProjectmilData([]);
    var data = {
      listSize: 4,
      pageNumber: page,
      projectId: Number(projId),
    };
    apiService("milestone/list", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          setTotalPage(result.data.totalPages);
        }
        if (result?.data?.milestones) {
          setProjectmilData(result.data.milestones);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const getApi = (val) => {
    setPageLoading(true);
    apiService(`project/get?id=${val}`, "", "get")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          var data = result.data;
          setFormData(data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleMilestoneDetails = (val, id) => {
    setOpenModal(true);
    setActions(val);
    if (val === "update") {
      setProjectmilId(id);
    }
  };

  const handleProjectDetails = (val, value, id) => {
    setOpenprojectmodal(true);
    setActions(val);
    setValues(value);
    if (val === "update") {
      setProjecteditId(id);
    }
  };

  const handlemodalremove = (val, id) => {
    setOpenRemoveModal(true);
  };

  const handlemodalremoveAttachment = (val, id) => {
    setOpenRemoveAttachmentModal(true);
  };

  const handlePersonDetails = () => {
    setOpenpersonModal(true);
  };

  const handleAttachments = () => {
    setOpenAttachModal(true);
  };

  const handleViewFile = (fileUrl) => {
    window.open(fileUrl, "_blank");
  };

  const handleOpenModal = (id) => {
    setOpendelModal(true);
    setTendersId(id);
  };

  const handleDownload = (fileUrl, fileName) => {
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = fileName || "download";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCloseModal = () => {
    setOpendelModal(false);
  };

  const handleDeleteMilestone = () => {
    apiService(`milestone/remove?id=${tendersId}`, "", "delete")
      .then((result) => {
        if (result && result.data && result.data.responseStatus === "Success") {
          handleCloseModal();
          listApi();
          notifyService("success", `Successfully Deleted`);
          const itemsOnCurrentPage = projectmilData.length;
          const isLastItemOnPage = itemsOnCurrentPage === 1;

          if (isLastItemOnPage && page > 0) {
            // If this was the last item on the page and we're not on the first page
            setPage(page - 1);
          } else {
            // Otherwise just refresh the data
            listApi();
          }
        }
      })
      .catch((err) => { });
  };

  const handleRequestUpdate = (id) => {
    apiService(`milestone/requestupdate?id=${id}`, "", "put")
      .then((result) => {
        if (result?.data?.responseStatus === "Success") {
          notifyService("success", "Update request sent successfully!");
        } else {
          notifyService("danger", "Failed to send update request.");
        }
      })
      .catch((err) => {
        console.error("danger sending update request:", err);
        notifyService("danger", "Something went wrong.");
      });
  };

  const handleChange = (event, value) => {
    setPage(value);
  };

  const handlDiscard = () => {
    navigator("admin/project/list");
  };
  const handlegenerate = (val) => {
    setPageLoading(true);
    var req = {
      portal: cryptoJS(val)
    }
    apiService("generateTokenOtherPortal", req, "post")
      .then((result) => {
        if (result?.data?.response?.responseStatus === "Success") {
          setPageLoading(false);
          handleRedirect(val, result.data.token, result.data.portal);
        }
      })
      .catch((error) => {
      });
  };
  const handleRedirect = (val, tokens, encrypt) => {
    let redirectUrl;
    if (val === "OIN") {
      debugger;
      redirectUrl = `${OIN_URL}/home?token=${encodeURIComponent(tokens)}&portal=${encodeURIComponent(encrypt)}`;
    } else {
      debugger;
      redirectUrl = `${CATALYST_URL}/home?token=${encodeURIComponent(tokens)}&portal=${encodeURIComponent(encrypt)}`;
    }
    window.open(redirectUrl, "_blank", "noopener noreferrer");
    // localStorage.clear();
    // localStorage.setItem("lang", lang);
    // navigator("/");
  };
  return (
    <Box sx={{ paddingTop: "20px", px: 2 }}>
      {/* Header */}
      <div>
        <p className="back-btns" onClick={handlDiscard}>
          <FaArrowLeft />
          <span style={{ marginLeft: "5px" }}>Back</span>
        </p>
      </div>
      <Grid container spacing={2} className="proj-card " alignItems="center">
        <Grid item xs={12} md={6} sm={12} lg={4}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <Typography
              variant="h6"
              fontWeight="bold"
              display="flex"
              alignItems="center"
              sx={{ wordBreak: "break-word" }}
              gap={1}
            >
              <img src="/images/admin/Union.png" alt="logo" />
              {formData.name}
            </Typography>

          </Box>
        </Grid>

        {/* Right Section */}
        <Grid
          item
          xs={12}
          sm={12}
          lg={8}
          md={6}
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: { xs: "center", md: "flex-end" },
          }}
        >
          {formData.name === "Open Innovation Platform" && (
            <Button
              variant="contained"
              className="flagbutton1 mb-2"
              style={{ fontSize: "11px" }}
              onClick={() => handlegenerate("OIN")}
            >
              Take Me to Open-innovation
            </Button>
          )}
          {hasPrivilege("131") && (
            <Button
              variant="contained"
              className="flagbutton mr-2 mb-2"
              startIcon={<FlagCircleIcon />}
              onClick={() => handleMilestoneDetails("add")}
            >
              Set new Milestone
            </Button>
          )}
          {hasPrivilege("135") && (
            <Button
              variant="contained"
              className="flagbutton1 mb-2"
              startIcon={<PersonOutlineIcon />}
              onClick={() => handlePersonDetails("add")}
            >
              Add Team Member
            </Button>
          )}
          {hasPrivilege("126") && (
            <Tooltip title="Edit" arrow>
              <MoreHorizIcon
                onClick={() => handleProjectDetails("update", "get", projId)}
              />
            </Tooltip>
          )}
        </Grid>

        <Grid item xs={12}>
          <Typography
            sx={{
              marginTop: 2,
              fontSize: "16px",
              textAlign: "justify",
              paddingRight: "25px",
              wordBreak: "break-word",
            }}
          >
            {formData.brief}
          </Typography>
        </Grid>
        <Grid item xs={12} sm={12} md={7} lg={7}>
          <Box sx={{ alignContent: "center" }} className="proj-person">
            <Typography
              sx={{
                display: "flex",
                alignItems: "center",
                wordBreak: "break-word",
                gap: 1,
                padding: "5px",
              }}
            >
              <PersonOutlineIcon />
              {formData.team &&
                Array.isArray(formData.team) &&
                formData.team.length > 0 ? (
                <Typography>
                  {formData.team.map((member, index) => (
                    <span key={member.id}>
                      {member.name}
                      {index !== formData.team.length - 1 && ", "}
                    </span>
                  ))}
                </Typography>
              ) : (
                <Typography>No team members assigned.</Typography>
              )}
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={12} sm={12} md={5} lg={5}>
          {hasPrivilege("136") && (
            <Grid
              xs={12}
              sm={12}
              md={3}
              lg={3}
              sx={{ marginLeft: "20px" }}
              onClick={() => handlemodalremove(projId)}
            >
              <Tooltip title="Team Member Remove" arrow>
                <PersonRemoveIcon />
              </Tooltip>
            </Grid>
          )}
        </Grid>
      </Grid>
      <Grid xs={12} sm={12} md={12} lg={12} className="milestone-head">
        <Typography variant="h6" sx={{ marginLeft: "10px" }}>
          Milestone
        </Typography>
      </Grid>
      <Grid container spacing={3} sx={{ paddingTop: "20px", height: "auto" }} >
        {projectmilData.length > 0 ? (
          projectmilData.map((project) => {
            const percentage = parseFloat(
              ((project.targetAchieved / project.target) * 100).toFixed(2)
            );

            return (
              <Grid item xs={12} sm={12} md={6} lg={6} key={project.id}>
                <Card
                  sx={{
                    p: 2,
                    borderRadius: "12px",
                    boxShadow: 3,
                    height: "100%",
                  }}
                >
                  <CardContent>
                    {/* Title and Due Date */}
                    <Grid container alignItems="center" justifyContent="space-between">
                      <Grid item xs={12} md={8} lg={8}>
                        <Typography
                          variant="h6"
                          fontWeight="bold"
                          fontSize={17}
                          display="flex"
                          alignItems="center"
                          sx={{ wordBreak: "break-word" }}
                          gap={1}
                        >
                          <img src="/images/Vector.png" alt="flag" />{" "}
                          {project.title}
                        </Typography>
                      </Grid>
                      <Grid
                        item
                        xs={12}
                        md={4}
                        lg={4}
                        display="flex"
                        justifyContent="flex-end"
                      >
                        <Box
                          sx={{
                            backgroundColor: "#eafaf1",
                            borderRadius: "8px",
                            px: 1.5,
                            py: 0.5,
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          <CalendarMonthIcon
                            sx={{ fontSize: 14, color: "#34a853", mr: 0.5 }}
                          />
                          <Typography
                            variant="caption"
                            fontWeight="bold"
                            color="#34a853"
                          >
                            {project.dueDate}
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                    <Grid
                      container
                      alignItems="center"
                      spacing={2}
                      sx={{ marginTop: "10px" }}
                    >
                      <Box
                        item
                        xs={12}
                        sm={12}
                        md={6}
                        lg={6}
                        display="flex"
                        alignItems="center"
                        className="person-milestone"
                      >
                        <Typography
                          sx={{
                            fontSize: "14px",
                            display: "flex",
                            alignItems: "center",

                            gap: 1,
                          }}
                        >
                          <PersonOutlineIcon />
                          {project.team &&
                            Array.isArray(project.team) &&
                            project.team.length > 0 ? (
                            <Typography>
                              {project.team.map((member, index) => (
                                <span key={member.id}>
                                  {member.name}
                                  {index !== project.team.length - 1 && ", "}
                                </span>
                              ))}
                            </Typography>
                          ) : (
                            <Typography>No team members assigned.</Typography>
                          )}
                        </Typography>
                      </Box>

                      {/* File Download */}

                      {/* <Button
                        sx={{ color: "black" }}
                        startIcon={<AttachFileIcon />}
                        onClick={() =>
                          handlemodalremoveAttachment(projectmilId)
                        }
                      /> */}
                      <Grid
                        item
                        xs={12}
                        sm={12}
                        md={6}
                        lg={6}
                        display="flex"
                        justifyContent="flex-end"
                      >
                        <Typography variant="h5" fontWeight="bold">
                          {project.targetAchieved}
                          <Typography
                            component="span"
                            variant="h6"
                            color="gray"
                          >
                            /{project.target}
                          </Typography>
                        </Typography>
                      </Grid>
                    </Grid>

                    {/* Progress Bar */}
                    <Box
                      mt={1}
                      mb={2}
                      sx={{
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {percentage}%{/* Progress Bar */}
                      <LinearProgress
                        variant="determinate"
                        value={percentage}
                        sx={{
                          height: "10px",
                          width: "100%",
                          borderRadius: 5,
                          backgroundColor: "#F6F6F6",
                          "& .MuiLinearProgress-bar": {
                            backgroundColor: "#D4A500", // Change color based on progress
                          },
                        }}
                      />
                      <Typography
                        variant="body2"
                        sx={{
                          position: "absolute",
                          width: "100%",
                          textAlign: "center",
                          fontWeight: "bold",
                          fontSize: "12px",
                          color: project.percent < 50 ? "#000" : "#000", // Dynamic text color based on progress
                        }}
                      >
                        {project.percent}%
                      </Typography>
                    </Box>

                    {/* Buttons */}
                    <Box
                      display="flex"
                      flexWrap="wrap"
                      gap={1}
                      sx={{ textAlign: "center" }}
                    >
                      {hasPrivilege("132") && (
                        <Button
                          variant="outlined"
                          sx={{
                            backgroundColor: "green",
                            borderColor: "black",
                            color: "white",
                            "&:hover": {
                              backgroundColor: "green",
                            },
                          }}
                          onClick={() =>
                            handleMilestoneDetails("update", project.id)
                          }
                        >
                          Edit
                        </Button>
                      )}
                      {hasPrivilege("133") && (
                        <Button
                          className="remove-api-modal-confir"
                          // onClick={() => handleDeleteMilestone(project.id)}
                          onClick={() => handleOpenModal(project.id)}
                        >
                          Delete
                        </Button>
                      )}
                      {hasPrivilege("134") && (
                        <>
                          {project.requestUpdate === true && (
                            <Button
                              variant="contained"
                              sx={{ backgroundColor: "#0061D4" }}
                              onClick={() => handleRequestUpdate(project.id)}
                            >
                              Request Update
                            </Button>
                          )}
                        </>
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })
        ) : (
          <Grid item xs={12} sm={12} md={12} lg={12}>
            <div className="text-center nodatacss_admin">
              <h5 className="mb-4">No Records Found</h5>
              <div>
                <img
                  src="/images/blue horizontal.png"
                  alt="blue horizontal.png"
                  className="logo_dash img-fluid"
                />
              </div>
            </div>
          </Grid>
        )}
      </Grid>
      <Grid item sm={12} md={12} lg={12}>
        {totalPage > 1 && (
          <Grid item sm={12} md={12} lg={12}>
            <div className="event-pagination">
              <Stack spacing={2}>
                <Pagination
                  count={totalPage}
                  page={page}
                  onChange={handleChange}
                />
              </Stack>
            </div>
          </Grid>
        )}
      </Grid>
      <Dialog
        open={openModal}
        maxWidth="lg"
        PaperProps={{
          style: {
            position: "absolute",
            width: "85%",
            margin: 0,
            overflowY: "auto",
          },
        }}
      >
        <MilestoneAdd
          setOpenModal={setOpenModal}
          listApi={listApi}
          formData={formData}
          projId={projId}
          projectmilData={projectmilData}
          projectmilId={projectmilId}
          actions={actions}
        />
      </Dialog>
      <Dialog
        open={openpersonModal}
        maxWidth="xs"
        PaperProps={{
          style: {
            position: "absolute",
            width: "85%",
            margin: 0,
            overflowY: "auto",
          },
        }}
      >
        <ProjectPersonAdd
          formData={formData.name}
          setOpenpersonModal={setOpenpersonModal}
          listApi={listApi}
          getApi={getApi}
          projectmilData={projectmilData}
          actions={actions}
        />
      </Dialog>
      <Dialog
        open={openAttachpersonModal}
        maxWidth="xs"
        PaperProps={{
          style: {
            position: "absolute",
            width: "85%",
            margin: 0,
            overflowY: "auto",
          },
        }}
      >
        <AttachmentAdd
          setOpenAttachModal={setOpenAttachModal}
          listApi={listApi}
          projectmilId={projectmilId}
          projectmilData={projectmilData}
          targetAchieved={targetAchieved}
        />
      </Dialog>
      <Dialog
        open={openRemovepersonModal}
        maxWidth="sm"
        PaperProps={{
          style: {
            position: "absolute",
            width: "85%",
            margin: 0,
            overflowY: "auto",
          },
        }}
      >
        <ProjectPersonRemove
          setOpenRemoveModal={setOpenRemoveModal}
          formData={formData}
          getApi={getApi}
          projId={projId}
          listApi={listApi}
        />
      </Dialog>
      <Dialog
        open={openRemoveAttachmentModal}
        maxWidth="md"
        PaperProps={{
          style: {
            position: "absolute",
            width: "85%",
            margin: 0,
            overflowY: "auto",
          },
        }}
      >
        <AttachmentsRemove
          setOpenRemoveAttachmentModal={setOpenRemoveAttachmentModal}
          formData={formData}
          listApi={listApi}
          projectmilId={projectmilId}
          projId={projId}
        />
      </Dialog>
      <Dialog
        open={openprojectmodal}
        maxWidth="lg"
        PaperProps={{
          style: {
            position: "absolute",
            width: "85%",
            margin: 0,
            overflowY: "auto",
          },
        }}
      >
        <ProjectAdd
          setOpenprojectmodal={setOpenprojectmodal}
          projectId={projecteditId}
          actions={actions}
          values={values}
          getprojApi={getApi}


        />
      </Dialog>
      <Dialog
        open={opendelModal}
        onClose={handleCloseModal}
        maxWidth={"sm"}
        fullWidth
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          <center>
            <img
              src="/images/Banner/attention.gif"
              alt=""
              className="alert-image"
            />
          </center>
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <h4 className="text-center p-3">Are you sure ?</h4>
          </DialogContentText>
        </DialogContent>
        <DialogActions className="d-flex justify-content-center mb-2">
          <Button
            className="remove-api-modal-cancel"
            onClick={handleCloseModal}
          >
            Cancel
          </Button>
          <Button
            className="remove-api-modal-confirm"
            onClick={() => handleDeleteMilestone()}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProjectDetails;

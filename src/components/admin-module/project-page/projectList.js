import {
  Button,
  Dialog,
  Grid,
  InputBase,
  Pagination,
  Stack,
  styled,
  Tooltip,
} from "@mui/material";
import React, { useContext, useState } from "react";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import ProjectAdd from "./projectadd";
import DataContext from "../../../context/DataContext";
import apiService from "../../../api/apiService";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: "24px",
  backgroundColor: "rgb(255 255 255)",
  border: "1px solid #00000017",
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(1),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#d9d9d9",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    [theme.breakpoints.up("sm")]: {
      width: "19ch",
      "&:focus": {
        width: "20ch",
      },
    },
  },
}));

const ProjectList = () => {
  const { setPageLoading, hasPrivilege } = useContext(DataContext);
  const [openmodal, setOpenmodal] = useState(false);
  const [page, setPage] = useState(1);
  const [projectId, setProjectId] = useState(0);
  const [actions, setActions] = useState("");
  const [searchInputValue, setSearchInputValue] = useState("");
  const [serviceValue, setServiceValue] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [projectData, setProjectData] = useState([]);
  const [totalPage, setTotalPage] = useState(1);
  const getRandomColor = () => {
    const colors = [
      "#FF5733",
      "#33FF57",
      "#3357FF",
      "#FF33A6",
      "#A633FF",
      "#33FFF5",
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };
  useDidMountEffect(() => {
    listApi();
  }, [page, searchInputValue]);
  const listApi = () => {
    setPageLoading(true);
    setProjectData([]);
    var data = {
      listSize: 12,
      pageNumber: page,
      searchString: searchInputValue,
      // service: serviceValue,
    };
    apiService("project/list", data, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          setTotalPage(result.data.totalPages);
        }
        if (result?.data?.responsemodelList) {
          setProjectData(result.data.responsemodelList);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const handleProjectModal = () => {
    setOpenmodal(true);
  };
  const handleChange = (event, value) => {
    setPage(value);
  };
  const handleProjectDetails = (val, id) => {
    setOpenmodal(true);
    setActions(val);
    if (val === "update") {
      setProjectId(id);
    }
  };
  const navigate = useNavigate();

  const handleProjectClick = (id) => {
    navigate(`/admin/project/${btoa(id)}`);
  };

  const handleSearch = (value) => {
    if (value.length > 3) {
      setSearchInputValue(value);
    } else {
      setSearchInputValue("");
    }
    setPage(1);
  };
  return (
    <div className="container-fluid mt-4">
      <div className="sec-clrk border rounded bg-white  p-3">
        <div>
          {" "}
          <h5 className="fw-bold mt-2" style={{ color: "#0061D4" }}>
            Projects
          </h5>
        </div>
        <div className="sec-filtersk">
          <div className="search-div">
            <Search>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Search by Name"
                inputProps={{ "aria-label": "search" }}
                onChange={(e) => handleSearch(e.target.value)}
                type="search"
              />
            </Search>
          </div>
          <div>
            {hasPrivilege("125") && (
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                sx={{
                  textTransform: "none",
                  background: "#0061D4",
                  borderRadius: "10px",
                }}
                onClick={() => handleProjectDetails("add")}
              >
                Add Project
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="container">
        {projectData.length > 0 ? (
          <>
            <div className="row">
              {projectData &&
                projectData.map((project, i) => (
                  <div
                    key={i}
                    className="col-lg-3 col-md-6 col-sm-12 col-xs-12 mb-3"
                  >
                    <div className="folder-card">
                      <img
                        src={"/images/admin/Group 16.png"}
                        alt="Folder Tab"
                        className="folder-tab-image"
                      />
                      <div className="folder-header">
                        <div
                          className="project-logo-placeholder"
                          style={{
                            backgroundColor: getRandomColor(),
                            width: "24px",
                            height: "24px",
                            borderRadius: "25%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          {" "}
                          <div
                            className="project-logo-placeholder"
                            style={{
                              backgroundColor: "white",
                              width: "8px",
                              height: "8px",
                              borderRadius: "25%",
                              display: "flex",

                              justifyContent: "center",
                              alignItems: "center",
                            }}
                          >
                            {" "}
                          </div>{" "}
                        </div>
                        <h6
                          style={{
                            fontSize: "16px",
                            cursor: "pointer",
                            wordBreak: "break-word",
                          }}
                          onClick={() => handleProjectClick(project.id)}
                        >
                          {project.name ? (
                            project.name.length > 12 ? (
                              <>{project.name.slice(0, 12)}...</>
                            ) : (
                              <>{project.name}</>
                            )
                          ) : (
                            <>-</>
                          )}
                        </h6>
                      </div>
                      <p className="folder-date">{project.date}</p>
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <span
                            className="list-2-black"
                            style={{
                              color:
                                project.publish === true
                                  ? "#00AA00"
                                  : "orangered",
                              fontWeight: "500",
                            }}
                          >
                            {project.publish === true
                              ? "Published"
                              : "Not Published"}
                          </span>
                        </div>
                        <div>
                          {hasPrivilege("126") && (
                            <div className="">
                              <Tooltip title="Edit">
                                <MoreHorizIcon
                                  className=""
                                  onClick={() =>
                                    handleProjectDetails("update", project.id)
                                  }
                                  style={{ cursor: "pointer" }}
                                />
                              </Tooltip>
                              {/* <span className="tooltip-text">Edit</span> */}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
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
          </>
        ) : (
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
        )}
      </div>

      <Dialog
        open={openmodal}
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
          setOpenmodal={setOpenmodal}
          listApi={listApi}
          projectId={projectId}
          actions={actions}
        />
      </Dialog>
    </div>
  );
};

export default ProjectList;

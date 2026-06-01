import {
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TableBody,
  Typography,
  Stack,
  Pagination,
} from "@mui/material";
import React, { useContext, useState } from "react";
import DataContext from "../../../../context/DataContext";
import useDidMountEffect from "../../../../hooks/useDidMountEffect";
import apiService from "../../../../api/apiService";
import AdminSupportFilters from "../AdminSupportFilters";
import notifyService from "../../../../api/notifySerivce";

const StartupSupportList = () => {
  let ReadStatus = localStorage.getItem("supportStatus");
  const {
    navigator,
    getSupportStatus,
    supportType,
    setSupportType,
    readStatus,
    setReadStatus,
    setPageLoading,
    searchSupportInputValue,
    selectedSupportPeriod,
    setSearchSupportInputValue,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    sortBy,
    setSortBy,
    setSelectedSupportPeriod,
  } = useContext(DataContext);
  useDidMountEffect(() => {
    setSupportType("All Support");
    setReadStatus(
      ReadStatus && ReadStatus !== "null" && ReadStatus !== "undefined"
        ? ReadStatus
        : 0
    );
    setStartDate("");
    setSearchSupportInputValue("");
    setEndDate("");
    setSelectedSupportPeriod("All");
    setSortBy(false);
  }, []);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  // useDidMountEffect(() => {
  //   if (
  //     roles !== "CHIEF-EXECUTIVE-OFFICER" ||
  //     roles !== "SUPER-ADMIN" ||
  //     roles !== "VICE-PRESIDENT" ||
  //     roles !== "ASSOCIATE-VICE-PRESIDENT"  ||
  //     roles !== "PROJECT-LEAD" ||
  //     roles !== "PROJECT-ASSOCIATE"
  //   ) {
  //     CorelistApi();
  //   } else {
  //     listApi();
  //   }
  // }, [
  //   page,
  //   supportType,
  //   readStatus,
  //   searchSupportInputValue,
  //   selectedSupportPeriod,
  //   startDate,
  //   endDate,
  //   sortBy,
  // ]);
  useDidMountEffect(() => {
    if (roles === "PROJECT-LEAD" || roles === "PROJECT-ASSOCIATE") {
      CorelistApi();
    } else {
      listApi();
    }
  }, [
    page,
    supportType,
    readStatus,
    searchSupportInputValue,
    selectedSupportPeriod,
    startDate,
    endDate,
    sortBy,
  ]);
  const [supportList, setSupportList] = useState([]);
  let useId = localStorage.getItem("id");
  let Persona = localStorage.getItem("type");
  let roles = localStorage.getItem("role");
  const [startupSupport, setStartupSupport] = useState({});
  const [startupName, setStartupName] = useState("startup");
  const listApi = () => {
    setPageLoading(true);
    setSupportList([]);
    var req = {
      listSize: 12,
      pageNumber: page,
      // supportType: supportType,
      status: readStatus,
      searchString: searchSupportInputValue,
      period: selectedSupportPeriod,
      type: 0,
      startDate: startDate ? startDate + "T00:00:00.174Z" : "",
      endDate: endDate ? endDate + "T00:00:00.174Z" : "",
      sort: sortBy ? "asc" : "desc",
    };
    setStartupSupport(req);
    apiService("support/ticket/admin/list", req, "post")
      .then((result) => {
        setPageLoading(false);
        if (result && result.data) {
          setTotalPage(result.data.totalPages);
          if (result.data.responseDTOList) {
            setSupportList(result.data.responseDTOList);
          }
        }
      })
      .catch((err) => {});
  };
  const CorelistApi = () => {
    setPageLoading(true);
    setSupportList([]);
    var req = {
      userId: Number(useId),
      listSize: 12,
      pageNumber: page,
      // supportType: supportType,
      status: readStatus,
      searchString: searchSupportInputValue,
      period: selectedSupportPeriod,
      type: 0,
      startDate: startDate ? startDate + "T00:00:00.174Z" : "",
      endDate: endDate ? endDate + "T00:00:00.174Z" : "",
      sort: sortBy ? "asc" : "desc",
    };
     setStartupSupport(req);
    apiService("support/ticket/core/list", req, "post")
      .then((result) => {
        setPageLoading(false);
        if (result && result.data) {
          setTotalPage(result.data.totalPages);
          if (result.data.responseDTOList) {
            setSupportList(result.data.responseDTOList);
          }
        }
      })
      .catch((err) => {});
  };
  const handleChange = (event, value) => {
    setPage(value);
  };
  const handleStatusSave = (supportId) => {
    setPageLoading(true);
    var req = {
      id: supportId,
      status: 2,
    };

    apiService("support/ticket/status/save", req, "post").then((res) => {
      setPageLoading(false);
      if (res) {
        if (res.data.responseStatus === "Success") {
          if (roles === "PROJECT-LEAD" || roles === "PROJECT-ASSOCIATE") {
            CorelistApi();
          } else {
            listApi();
          }
          notifyService("success", " Success", "Ticket Opened Successfully");
        }
      }
    });
  };
  // const handleDetails = (id) => {
  //   handleStatusSave(id)
  //   navigator(`/admin/support/startup/${btoa(id)}`);
  // };
  const handleDetails = (id, status) => {
    if (status === 1) {
      handleStatusSave(id);
    }
    navigator(`/admin/support/startup/${btoa(id)}`);
  };

  return (
    <>
      <AdminSupportFilters
        name={"startup"}
        startupSupport={startupSupport}
        setStartupSupport={setStartupSupport}
        startupName={startupName}
        setStartupName={setStartupName}
        supportList={supportList}
        setSupportList={setSupportList}
        setPage={setPage}
      />
      <div className="table_main_div">
        {supportList.length > 0 ? (
          <TableContainer component={Paper} sx={{ overflowX: "visible" }}>
            <Table sx={{ borderCollapse: "separate", borderSpacing: "0 10px" }}>
              <TableHead>
                <TableRow className="bar">
                  <TableCell>Ticket No.</TableCell>
                  <TableCell>Organization Name</TableCell>
                  <TableCell>Query Title</TableCell>
                  <TableCell>Project</TableCell>
                  <TableCell>Created By</TableCell>
                  <TableCell align="left">Due Date</TableCell>
                  <TableCell align="center">Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody sx={{ position: "relative" }}>
                {supportList.map((list, i) => (
                  <>
                    <TableRow
                      sx={{
                        position: "relative",
                        "&:after": {
                          content: '""',
                          position: "absolute",
                          top: 0,
                          bottom: 0,
                          left: 0,
                          right: 0,
                          border: "1px solid rgba(224, 224, 224, 1)",
                          borderRadius: "20px",
                          pointerEvents: "none",
                          marginBottom: "-1px",
                        },
                        "& > *": {
                          padding: "10px",
                          backgroundColor: "#fff",
                          "&:last-of-type": {
                            borderTopRightRadius: "20px",
                            borderBottomRightRadius: "20px",
                          },
                        },
                        marginBottom: "10px",
                      }}
                      key={i}
                      className="Sup-list-adm"
                    >
                      <TableCell className="list-1">
                        <span
                          className="list-1-clr c-pointer"
                          onClick={() => handleDetails(list.id, list.status)}
                        >
                          {list.ticketNo}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Typography variant="h6" className="list-2-clr">
                          {/* {list.organizationName} */}
                          {list.organizationName ? (
                            list.organizationName.length > 10 ? (
                              <span title={list.organizationName}>
                                {list.organizationName.slice(0, 10)}...
                              </span>
                            ) : (
                              <span title={list.organizationName}>
                                {list.organizationName}
                              </span>
                            )
                          ) : (
                            <>-</>
                          )}
                        </Typography>
                        <div className="list-2-dflex">
                          <span className="list-2-grey">User Profile:</span>
                          <span className="list-2-black">
                            {list.persona ? list.persona : "-"}
                          </span>
                        </div>
                        {/* <div>
                            <span className="list-2-grey">Smartcard ID:</span>
                            <span className="list-2-black">{list.smartCardNumber}</span>
                          </div> */}
                      </TableCell>
                      <TableCell>
                        <b>
                          {list.queryTitle ? (
                            list.queryTitle.length > 10 ? (
                              <span title={list.queryTitle}>
                                {list.queryTitle.slice(0, 10)}...
                              </span>
                            ) : (
                              <span title={list.queryTitle}>
                                {list.queryTitle}
                              </span>
                            )
                          ) : (
                            <>-</>
                          )}
                        </b>
                      </TableCell>
                      <TableCell>
                        {/* {list.projectName ? (
                          <span className="list-4-clr">
                            {list.projectName ?? "-"}
                          </span>
                        ) : (
                          "-"
                        )} */}
                        {list.projectName ? (
                          list.projectName.length > 7 ? (
                            <span
                              className="list-4-clr"
                              title={list.projectName}
                            >
                              {list.projectName.slice(0, 7)}...
                            </span>
                          ) : (
                            <span
                              className="list-4-clr"
                              title={list.projectName}
                            >
                              {list.projectName}
                            </span>
                          )
                        ) : (
                          "-"
                        )}
                      </TableCell>
                      <TableCell>
                        {/* {list.user ? (
                          <span className="list-4-clr">{list.user ?? "-"}</span>
                        ) : (
                          "-"
                        )} */}
                        {list.user ? (
                          list.user.length > 7 ? (
                            <span className="list-4-clr" title={list.user}>
                              {list.user.slice(0, 7)}...
                            </span>
                          ) : (
                            <span className="list-4-clr" title={list.user}>
                              {list.user}
                            </span>
                          )
                        ) : (
                          "-"
                        )}
                      </TableCell>
                      <TableCell>
                        {list.dueDate ? (
                          <span
                            className={`list-5-clr set-${list.dueDateColor}`}
                          >
                            {list.dueDate ?? "-"}
                          </span>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                      <TableCell align="center">
                        {/* <span className='list-6-clr'>{getSupportStatus(list.status)}</span> */}
                        <span className="list2-ran">
                          {/* {list.status === 0 && (
                            <p className="list-5-clr-smcr">Not assigned</p>
                          )}
                          {list.status === 1 && (
                            <p className="list-6-clr-smcr">Assigned</p>
                          )} */}
                          {list.status === 1 && (
                            <p className="list-6-clr-smcr">Assigned</p>
                          )}
                          {list.status === 2 && (
                            <p className="list-6-clr-team">Inprogress</p>
                          )}
                          {list.status === 3 && (
                            <p className="list-5-clr-smc">Resolved</p>
                          )}
                          {list.status === 4 && (
                            <p className="list-5-clr-smc">Closed</p>
                          )}
                        </span>
                      </TableCell>
                      {/* <span className="date mt-2 mr-3">
                        {list.creationTime}
                      </span> */}
                    </TableRow>
                  </>
                ))}
              </TableBody>
            </Table>
            {totalPage > 1 && (
              <div className="event-pagination">
                <Stack spacing={2}>
                  <Pagination
                    count={totalPage}
                    page={page}
                    onChange={handleChange}
                  />
                </Stack>
              </div>
            )}
          </TableContainer>
        ) : (
          <div className="text-center nodatacss_admin">
            <h5 className="mb-4">No Records found</h5>
            <div>
              <img
                src="/images/blue horizontal.png"
                alt="blue horizontal.png"
                className="logo_dash img-fluid"
              />
            </div>
            {/* <div className="mt-5">
              <h3 className="title_p opa">StartupTN 3.0</h3>
            </div> */}
          </div>
        )}
      </div>
    </>
  );
};

export default StartupSupportList;

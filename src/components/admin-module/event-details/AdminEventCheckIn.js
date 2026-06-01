import {
  Button,
  Checkbox,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
import React, { useContext, useEffect, useMemo, useState } from "react";
import ExcelToMail from "../common-page/ExcelToMail";
import DataContext from "../../../context/DataContext";
import useDidMountEffect from "../../../hooks/useDidMountEffect";
import apiService from "../../../api/apiService";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import notifyService from "../../../api/notifySerivce";

const AdminEventCheckIn = ({ eventId, activeTab }) => {
  const { setPageLoading } = useContext(DataContext);
  const [count, setCount] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);
      useEffect(() => {
        // Reset the checkboxes when the page loads
        setCheckedList([]);
        setItemsChecked(false);
    }, []);
  // const [activeTab, setActiveTab] = useState("details");
  // const handleDetails = () => {
  //     setActiveTab("details");
  // };

  // const handleRegistered = () => {
  //     setActiveTab("registered");
  // };
  const [checkedList, setCheckedList] = useState([]);
  const [itemsChecked, setItemsChecked] = useState(false);
  const [indexValue, setIndexValue] = useState([]);
  const handleCheckboxClick = (e, index) => {
    const { value, checked } = e.target;
    var num = Number(value);
    if (checked) {
      setCheckedList([...checkedList, value * 1]);
      setIndexValue([...indexValue, index]);
      sectFgs();
    } else {
      setIndexValue((indexValue) =>
        indexValue.filter((item) => item !== index)
      );
      setCheckedList((checkedList) =>
        checkedList.filter((item) => item !== num)
      );
      if (checkedList.length === 1) {
        setItemsChecked(false);
        setCheckedList([]);
      }
    }
  };
  const sectFgs = () => {
    if (details.length === indexValue.length) {
      setItemsChecked(true);
    } else {
      setItemsChecked(false);
    }
  };
  var role = localStorage.getItem("role");
  var type = localStorage.getItem("type");

  useDidMountEffect(() => {
    if (
      role === "CHIEF-EXECUTIVE-OFFICER" ||
      role === "SUPER-ADMIN" ||
      role === "VICE-PRESIDENT" ||
      type === "CORE-TEAM"
    ) {
      listApi();
    }
  }, [role, page, rowsPerPage, activeTab]);
  const [details, setDetails] = useState([]);
  const [approved, setApproved] = useState([]);
  const [checkInData, setCheckInData] = useState(false);
  const [checkInData1, setCheckInData1] = useState(false);
  const listApi = () => {
    debugger;
    setPageLoading(true);
    setDetails([]);
    var req = {
      listSize: rowsPerPage,
      pageNumber: page + 1,
      eventId: Number(eventId),
    };
    apiService("event/checkin/list", req, "post")
      .then((result) => {
        setPageLoading(false);
        if (result?.data) {
          setCount(result.data.count);
          setApproved(result.data.allApproved);
          setCheckInData(result.data.enableCheckin);
          setCheckInData1(result.data.eventActive);
          if (result?.data?.users) {
            setDetails(result.data.users);
          }
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };
  useEffect(() => {
    if (details?.length > 0) {
      const unchecked = details
        .filter((row) => row.checkin === false)
        .map((row) => row.userId);

      // Check if all checkable rows are selected
      const allSelected = unchecked.every((id) => checkedList.includes(id));

      setItemsChecked(allSelected);
    }
  }, [checkedList, details]);
  // const selectItem = (e) => {
  //     const { checked } = e.target;
  //     const collection = [];
  //     if (checked) {
  //         for (const category of details) {
  //             collection.push(category.userId);
  //         }
  //     }
  //     setCheckedList(collection);
  //     setItemsChecked(checked);
  // };
  const selectItem = (e) => {
    const { checked } = e.target;
    debugger
    let collection = [];
    if (checked) {
      collection = details
        .filter((row) => row.checkin === false)
        .map((row) => row.userId);
    }
    setCheckedList(collection);
    setItemsChecked(checked);
  };

  const [openCheckInModal, setOpenCheckInModal] = useState(false);
  const handleOpenCheckInModal = () => {
    setOpenCheckInModal(true);
  };
  const [openApproveModal, setOpenApproveModal] = useState(false);
  const handleOpenApproveModal = () => {
    setOpenApproveModal(true);
  };
  const CheckInApprove = () => {
    debugger;
    setPageLoading(true);
    var req = {
      userId: checkedList,
      eventId: Number(eventId),
      checkin: true,
    };
    apiService("event/checkin", req, "post")
      .then((res) => {
        setPageLoading(false);
        if (res?.data?.responseStatus === "Success") {
          handleCloseCheckInModal();
          listApi();
          notifyService("success", "Success", "Checkin Successfully");
        }
      })
      .catch((err) => {
        setPageLoading(false);
        console.error(err);
      });
  };
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
    setCheckedList([]);
    setItemsChecked(false);
  };
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
    setCheckedList([]);
    setItemsChecked(false);
  };
  const handleCloseCheckInModal = () => {
    setOpenCheckInModal(false);
    setCheckedList([]);
    setItemsChecked(false);
  };
  const hasUnchecked = useMemo(
    () => details.some((row) => row.checkin === false),
    [details]
  );
  return (
    <div>
      {activeTab === "registered" && (
        <Container>
          {details.length > 0 ? (
            <>
              <div className="approved-excel-btn">
                {(checkInData1 === true) ? (
                  <div>
                    <Button
                      variant="contained"
                      color="success"
                      onClick={handleOpenCheckInModal}
                      disabled={checkedList.length === 0}
                      style={{
                        padding: "3px 30px",
                        fontSize: "16px",
                        fontFamily: "Poppins",
                        textTransform: "none",
                      }}
                      startIcon={<DoneAllIcon />}
                    >
                      <span>Check In</span>
                    </Button>
                  </div>
                ):("")} 
                <ExcelToMail
                      name="checkin"
                      rowsPerPage={rowsPerPage}
                      page={page}
                      eventId={eventId}
                    />
              </div>
              <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="caption table">
                  <TableHead>
                    <TableRow>
                      <TableCell padding="checkbox">
                        {/* <Checkbox
                              color="primary"
                              checked={itemsChecked}
                              onClick={(e) => selectItem(e)}
                            /> */}
                        {hasUnchecked && (
                          <Checkbox
                            color="primary"
                            checked={itemsChecked}
                            onClick={(e) => selectItem(e)}
                          />
                        )}
                      </TableCell>
                      <TableCell align="center">#</TableCell>
                      <TableCell align="center">Name</TableCell>
                      <TableCell align="center">Email</TableCell>
                      <TableCell align="center">Phone No</TableCell>
                      {/* <TableCell align="center">
                        Event Registered Time
                      </TableCell> */}
                      <TableCell align="center">Checked In</TableCell>
                      <TableCell align="center">Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {details &&
                      details.map((row, index) => (
                        <TableRow key={index}>
                          <TableCell padding="checkbox">
                            {row.checkin === false && (
                              <Checkbox
                                item={row}
                                value={row.userId}
                                checked={checkedList.includes(row.userId)}
                                onChange={(e) => handleCheckboxClick(e, index)}
                              />
                            )}
                          </TableCell>
                          <TableCell align="center">
                            {page * rowsPerPage + index + 1}
                          </TableCell>
                          <TableCell align="center">
                            <span>{row.name ? row.name : "-"}</span>
                          </TableCell>
                          <TableCell align="center">
                            {row.email ? row.email : "-"}
                          </TableCell>
                          <TableCell align="center">
                            {row.phone ? row.phone : "-"}
                          </TableCell>
                          {/* <TableCell align="center">
                            {row.showInterestTime ? row.showInterestTime : "-"}
                          </TableCell> */}
                          <TableCell align="center">
                            <span className="list2-ran">
                              {row.checkin === false && (
                                <p className="check-out">No</p>
                              )}
                              {row.checkin === true && (
                                <p className="check-in">YES</p>
                              )}
                            </span>
                          </TableCell>
                          <TableCell align="center">
                            <span className="list2-ran">
                              {row.status === 0 && (
                                <p className="list-6-clr-smcr">Pending</p>
                              )}
                              {row.status === 1 && (
                                <p className="list-5-clr-smc">Approved</p>
                              )}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
                <TablePagination
                  component="div"
                  count={count}
                  page={page}
                  onPageChange={handleChangePage}
                  rowsPerPage={rowsPerPage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                  style={{ float: "right", margin: "0px" }}
                  sx={{ margin: 0 }}
                />
              </TableContainer>
            </>
          ) : (
            <div className="text-center nodatacss_admin">
              <h5 className="mb-4">No Record found</h5>
              <div>
                <img
                  src="/images/blue horizontal.png"
                  alt="blue horizontal.png"
                  className="logo_dash img-fluid"
                />
              </div>
            </div>
          )}
        </Container>
      )}
      <Dialog
        open={openCheckInModal}
        maxWidth={"sm"}
        fullWidth
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          <center>
            <img
              src="/images/session_exp/tick2.gif"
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
            className="remove-api-modal-confirm"
            onClick={() => CheckInApprove()}
          >
            Yes
          </Button>
          <Button
            className="remove-api-modal-cancel"
            onClick={handleCloseCheckInModal}
          >
            No
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default AdminEventCheckIn;

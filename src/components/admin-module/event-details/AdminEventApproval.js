import { Button, Checkbox, Container, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow } from '@mui/material';
import React, { useContext, useEffect, useState } from 'react'
import ExcelToMail from '../common-page/ExcelToMail';
import DataContext from '../../../context/DataContext';
import useDidMountEffect from '../../../hooks/useDidMountEffect';
import apiService from '../../../api/apiService';
import DoneAllIcon from "@mui/icons-material/DoneAll";
import notifyService from '../../../api/notifySerivce';

const AdminEventApproval = ({ eventId, activeTab }) => {
    const { setPageLoading } = useContext(DataContext);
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
      const num = Number(value);
  
      if (checked) {
          // Add to the checked list if the checkbox is checked
          setCheckedList((prev) => [...prev, num]);
          setIndexValue((prev) => [...prev, index]);
      } else {
          // Remove from the checked list if the checkbox is unchecked
          setCheckedList((prev) => prev.filter((item) => item !== num));
          setIndexValue((prev) => prev.filter((item) => item !== index));
      }
      sectFgs();
  };
  
  const sectFgs = () => {
      if (details.length === checkedList.length) {
          setItemsChecked(true);  // All checkboxes are checked
      } else {
          setItemsChecked(false);  // Not all checkboxes are checked
      }
  };
  
  const selectItem = (e) => {
      const { checked } = e.target;
      let collection = [];
  
      if (checked) {
          // Select all checkboxes when "Select All" is checked
          collection = details.map((category) => category.userId);
      } else {
          // Unselect all checkboxes when "Select All" is unchecked
          collection = [];
      }
  
      setCheckedList(collection);
      setItemsChecked(checked);  // Set "Select All" checkbox state
  };
  
    // const handleCheckboxClick = (e, index) => {
    //     const { value, checked } = e.target;
    //     var num = Number(value);
    //     if (checked) {
    //         setCheckedList([...checkedList, value * 1]);
    //         setIndexValue([...indexValue, index]);
    //         sectFgs();
    //     } else {
    //         setIndexValue((indexValue) =>
    //             indexValue.filter((item) => item !== index)
    //         );
    //         setCheckedList((checkedList) =>
    //             checkedList.filter((item) => item !== num)
    //         );
    //         if (checkedList.length === 1) {
    //             setItemsChecked(false);
    //             setCheckedList([]);
    //         }
    //     }
    // };
    // const sectFgs = () => {
    //     if (details.length === indexValue.length) {
    //         setItemsChecked(true);
    //     } else {
    //         setItemsChecked(false);
    //     }
    // };
    var role = localStorage.getItem("role");
    var type = localStorage.getItem("type");
    const [count, setCount] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [page, setPage] = useState(0);
    useDidMountEffect(() => {
        // if (
        //     role === "CHIEF-EXECUTIVE-OFFICER" ||
        //     role === "SUPER-ADMIN" ||
        //     role === "VICE-PRESIDENT"
        // ) {
        // if(type === "CORE-TEAM"){
            listApi();
        // }
    }, [ page, rowsPerPage, activeTab]);
    const [details, setDetails] = useState([]);
    const [approved, setApproved] = useState([]);
    const [checkInData, setCheckInData] = useState(false);
    const listApi = () => {
        debugger;
        setPageLoading(true);
        setDetails([]);
        var req = {
            listSize: rowsPerPage,
            pageNumber: page + 1,
            eventId: Number(eventId),
        };
        apiService("event/registered/list", req, "post")
            .then((result) => {
                setPageLoading(false);
                if (result?.data) {
                    setCount(result.data.count);
                    setApproved(result.data.allApproved);
                    setCheckInData(result.data.eventActive);
                    if (result?.data?.users) {
                        setDetails(result.data.users);
                    }
                }
            })
            .catch((err) => {
                console.error(err);
            });
    };
    const handleCloseApproveModal = () => {
        setOpenApproveModal(false);
        setCheckedList([]);
        setItemsChecked(false);
      };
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
  
    const [openCheckInModal, setOpenCheckInModal] = useState(false);
    const handleOpenCheckInModal = () => {
        setOpenCheckInModal(true);
    };
    const [openApproveModal, setOpenApproveModal] = useState(false);
    const handleOpenApproveModal = () => {
        setOpenApproveModal(true);
    };        
      const approve = () => {
        debugger;
        setPageLoading(true);
        var req = {
          userId: checkedList,
          eventId: Number(eventId),
          approve: true,
        };
        apiService("event/approve", req, "post")
          .then((res) => {
            setPageLoading(false);
            if (res?.data?.responseStatus === "Success") {
              handleCloseApproveModal();
              listApi();
              notifyService("success", "Success", "Approved Successfully");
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
    return (
        <div>
            {activeTab === "registered" && (
          <Container>
            
              {details.length > 0 ? (
                <>
                  <div className="approved-excel-btn">
                  {checkInData === true ?  (
                    <div>
                      <Button
                        variant="contained"
                        color="success"
                        onClick={handleOpenApproveModal}
                        disabled={checkedList.length === 0}
                        style={{
                          padding: "3px 30px",
                          fontSize: "16px",
                          fontFamily: "Poppins",
                          textTransform: "none",
                        }}
                        startIcon={<DoneAllIcon />}
                      >
                        <span>Approve</span>
                      </Button>
                    </div>
                     ):("")} 

                    <ExcelToMail
                      name="eventViewPage"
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
                            {approved === false && (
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
                          <TableCell align="center">
                            Event Registered Time
                          </TableCell>
                          <TableCell align="center">Status</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {details &&
                          details.map((row, index) => (
                            <TableRow key={index}>
                              <TableCell padding="checkbox">
                                {row.status === 0 && (
                                  <Checkbox
                                    item={row}
                                    value={row.userId}
                                    checked={checkedList.includes(row.userId)}
                                    onChange={(e) =>
                                      handleCheckboxClick(e, index)
                                    }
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
                              <TableCell align="center">
                                {row.showInterestTime
                                  ? row.showInterestTime
                                  : "-"}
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
                open={openApproveModal}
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
                    onClick={() => approve()}
                  >
                    Yes
                  </Button>
                  <Button
                    className="remove-api-modal-cancel"
                    onClick={handleCloseApproveModal}
                  >
                    No
                  </Button>
                </DialogActions>
              </Dialog>
      </div>
    )
}

export default AdminEventApproval
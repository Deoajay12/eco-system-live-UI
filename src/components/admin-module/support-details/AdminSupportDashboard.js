import React, { useContext, useState, useEffect } from "react";
import AdminSupportFilters from "./AdminSupportFilters";
import {
  Autocomplete,
  Box,
  FormHelperText,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  Paper,
  TableHead,
  TableRow,
  Typography,
  Stack,
  Pagination,
  Button,
  Divider,
} from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Controller, useForm } from "react-hook-form";
import ReactApexChart from "react-apexcharts";
import DataContext from "../../../context/DataContext";
import apiService from "../../../api/apiService";
import useDidMountEffect from "../../../hooks/useDidMountEffect";

const data = [
  { name: "Startuptn", uv: 20 },
  { name: "ITINT", uv: 22 },
  { name: "TANCAM", uv: 35 },
  { name: "TANCOE", uv: 30 },
  { name: "Fort", uv: 25 },
  { name: "SIDCO", uv: 28 },
  { name: "TNGCC", uv: 24 },
  { name: "EDII", uv: 35 },
  { name: "TANSOE", uv: 27 },
  { name: "TNFMTC", uv: 26 },
  { name: "InnovateTN", uv: 23 },
  { name: "TICEL", uv: 29 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="custom-tooltip"
        style={{
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          padding: "10px",
        }}
      >
        <p className="label">{`${label} : ${payload[0].value}`}</p>
      </div>
    );
  }
  return null;
};

const choose = ["Option 1", "Option 2"];

const AdminSupportDashboard = ({ name }) => {
  const {
    supportType,
    setSupportType,
    setReadStatus,
    setPageLoading,
    searchSupportInputValue,
    selectedSupportPeriod,
    startDate,
    setStartDate,
    setSearchSupportInputValue,
    endDate,
    setEndDate,
    sortBy,
    setSortBy,
    setCategoryId,
    categoryId,
    getSupportStatus,
    readStatus,
    navigator,
    readStatus1,
    setReadStatus1,
  } = useContext(DataContext);

  const [formData, setFormData] = useState("");
  const {
    control,
    handleSubmit,
    setValue,
    reset,
    setError,
    clearErrors,
    getValues,
    formState: { errors },
  } = useForm({ values: formData });

  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [supportList, setSupportList] = useState([]);
  const [dashTicket, setDashTicket] = useState({});

  // const [chartData, setChartData] = useState({
  //   series: [0, 0],
  //   options: {
  //     chart: {
  //       width: 380,
  //       type: "donut",
  //     },
  //     plotOptions: {
  //       pie: {
  //         startAngle: -90,
  //         endAngle: 270,
  //       },
  //     },
  //     dataLabels: {
  //       enabled: false,
  //     },
  //     fill: {
  //       type: "gradient",
  //     },
  //     legend: {
  //       show: false,
  //     },
  //     responsive: [
  //       {
  //         breakpoint: 480,
  //         options: {
  //           chart: {
  //             width: 200,
  //           },
  //           legend: {
  //             position: "bottom",
  //             show: false,
  //           },
  //         },
  //       },
  //     ],
  //     colors: ["#23e958", "#ff0000"],
  //     tooltip: {
  //       custom: function ({ seriesIndex, w }) {
  //         const labels = ["Closed Tickets", "Unresolved Tickets"];
  //         const colors = ["#23e958", "#ff0000"];
  //         const value = w.globals.series[seriesIndex];
  //         const backgroundColor = colors[seriesIndex];
  //         return `
  //                   <div style="padding: 10px; font-size: 12px; color: #fff; background-color: ${backgroundColor}; border-radius: 5px;">
  //                     ${labels[seriesIndex]}: ${value}
  //                   </div>`;
  //       },
  //     },
  //   },
  // });

  const [chartData, setChartData] = useState({
    series: [0, 0],
    options: {
      chart: {
        width: 380,
        type: "donut",
      },
      labels: ["Total Support Tickets", "Total Team Tickets"], // Labels used by the legend
      plotOptions: {
        pie: {
          startAngle: -90,
          endAngle: 270,
        },
      },
      dataLabels: {
        enabled: false,
      },
      fill: {
        type: "gradient",
      },
      legend: {
        show: true,
        position: "bottom",
        horizontalAlign: "start",
        fontSize: "14px",
        labels: {
          colors: ["#333"],
          useSeriesColors: false,
        },
        markers: {
          width: 12,
          height: 12,
          radius: 12,
        },
        itemMargin: {
          horizontal: 10,
          vertical: 5,
        },
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200,
            },
            legend: {
              position: "bottom",
              show: true,
            },
          },
        },
      ],
      colors: ["#23e958", "#ff0000"],
      tooltip: {
        custom: function ({ seriesIndex, w }) {
          const labels = ["Total Support Tickets", "Total Team Tickets"];
          const colors = ["#23e958", "#ff0000"];
          const value = w.globals.series[seriesIndex];
          const backgroundColor = colors[seriesIndex];
          return `
            <div style="padding: 10px; font-size: 12px; color: #fff; background-color: ${backgroundColor}; border-radius: 5px;">
              ${labels[seriesIndex]}: ${value}
            </div>`;
        },
      },
    },
  });
  let useId = localStorage.getItem("id");
  let Persona = localStorage.getItem("type");
  let roles = localStorage.getItem("role");
  useEffect(() => {
    setSupportType("All Support");
    setStartDate("");
    setSearchSupportInputValue("");
    setEndDate("");
    setSortBy(false);
  }, [
    setSupportType,
    setStartDate,
    setEndDate,
    setSortBy,
    setSearchSupportInputValue,
  ]);

  // useEffect(() => {
  //   if (
  //     roles !== "CHIEF-EXECUTIVE-OFFICER" ||
  //     roles !== "SUPER-ADMIN" ||
  //     roles !== "VICE-PRESIDENT" ||
  //     roles !== "ASSOCIATE-VICE-PRESIDENT"
  //   ) {
  //     coreDashboardData();
  //     coreSupportList();
  //   } else {
  //     fetchDashboardData();
  //     fetchSupportList();
  //   }
  // }, [
  //   page,
  //   supportType,
  //   readStatus,
  //   categoryId,
  //   searchSupportInputValue,
  //   selectedSupportPeriod,
  //   startDate,
  //   endDate,
  //   sortBy,
  //   setPageLoading,
  // ]);
  useEffect(() => {
    if (roles === "PROJECT-LEAD" || roles === "PROJECT-ASSOCIATE") {
      coreDashboardData();
      coreSupportList();
    } else {
      fetchDashboardData();
      fetchSupportList();
    }
  }, [
    page,
    supportType,
    readStatus,
    categoryId,
    searchSupportInputValue,
    selectedSupportPeriod,
    startDate,
    endDate,
    sortBy,
    setPageLoading,
    readStatus1,
  ]);
  useDidMountEffect(() => {
    localStorage.removeItem("supportStatus");
    localStorage.removeItem("teamStatus");
  }, []);
  const fetchDashboardData = async () => {
    try {
      const result = await apiService("support/admin/dashboard", "", "get");
      if (result?.data) {
        setDashTicket(result.data);
        setChartData((prevState) => ({
          ...prevState,
          series: [
            result.data.totalSupportTickets,
            result.data.totalTeamTickets,
          ],
        }));
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };
  const coreDashboardData = async () => {
    try {
      const result = await apiService(
        `support/core/dashboard?userId=${Number(useId)}`,
        "",
        "get"
      );
      if (result?.data) {
        setDashTicket(result.data);
        setChartData((prevState) => ({
          ...prevState,
          series: [result.data.totalSupportTickets, result.data.totalTeamTickets],
        }));
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };
  const fetchSupportList = async () => {
    setPageLoading(true);
    try {
      const req = {
        listSize: 5,
        pageNumber: page,
        status: readStatus,
        searchString: searchSupportInputValue,
        period: selectedSupportPeriod,
        type: 2,
        categoryId,
        startDate: startDate ? `${startDate}T00:00:00.174Z` : "",
        endDate: endDate ? `${endDate}T00:00:00.174Z` : "",
        sort: sortBy ? "asc" : "desc",
      };
      const result = await apiService("support/ticket/admin/list", req, "post");
      if (result?.data) {
        setTotalPage(result.data.totalPages);
        setSupportList(result.data.responseDTOList || []);
      }
    } catch (error) {
      console.error("Error fetching support list:", error);
    } finally {
      setPageLoading(false);
    }
  };
  const coreSupportList = async () => {
    setPageLoading(true);
    try {
      const req = {
        userId: Number(useId),
        listSize: 5,
        pageNumber: page,
        status: readStatus,
        searchString: searchSupportInputValue,
        period: selectedSupportPeriod,
        type: 2,
        categoryId,
        startDate: startDate ? `${startDate}T00:00:00.174Z` : "",
        endDate: endDate ? `${endDate}T00:00:00.174Z` : "",
        sort: sortBy ? "asc" : "desc",
      };
      const result = await apiService("support/ticket/core/list", req, "post");
      if (result?.data) {
        setTotalPage(result.data.totalPages);
        setSupportList(result.data.responseDTOList || []);
      }
    } catch (error) {
      console.error("Error fetching support list:", error);
    } finally {
      setPageLoading(false);
    }
  };
  const handleChange = (event, value) => {
    setPage(value);
  };

  const handleSupportRead = () => {
    navigator("/admin/support/startup/list");
  };
  const handleReadStatus = (value, status) => {
    if (status === "Total Support Ticket") {
      navigator("/admin/support/startup/list");
    } else if (status === "Total Team Support") {
      navigator("/admin/support/team/list");
    } else if (status === "Closed Support Ticket") {
      localStorage.setItem("supportStatus", value);
      navigator("/admin/support/startup/list");
      setReadStatus(value);
    } else if (status === "Closed Team Support") {
      localStorage.setItem("teamStatus", value);
      navigator("/admin/support/team/list");
      setReadStatus(value);
    }

    // setReadStatus(value)
    debugger;
  };
  return (
    <>
      <AdminSupportFilters name={"dashboard"} setPage={setPage}/>
      <section>
        <Grid
          container
          direction="row"
          justifyContent="center"
          alignItems="flex-start"
        >
          <Grid item sm={12} md={7} lg={9}>
            <Grid
              container
              direction="row"
              justifyContent="center"
              alignItems="flex-start"
              spacing={2}
            >
              <Grid item sm={12} md={6} lg={6}>
                <Box className="widget-box-new">
                  <p className="text-center bluee-clrr font-weight-bold">
                    Total Tickets
                  </p>
                  <div className="support-dashboard">
                    <div
                      className="c-pointer"
                      onClick={() =>
                        handleReadStatus(0, "Total Support Ticket")
                      }
                    >
                      <span>Support Ticket</span>
                      <p className="mt-3 bluee-clrr text-center ">
                        {dashTicket.totalSupportTickets || 0}
                      </p>
                    </div>
                    <Divider orientation="vertical" variant="middle" flexItem />
                    <div
                      className="c-pointer"
                      onClick={() => handleReadStatus(0, "Total Team Support")}
                    >
                      <span>Team Support</span>
                      <p className="mt-3 text-center bluee-clrr">
                        {dashTicket.totalTeamTickets || 0}
                      </p>
                    </div>
                  </div>
                  {/* <h3 className="bluee-clrr">{dashTicket.totalTickets || 0}</h3> */}
                </Box>
              </Grid>

              <Grid item sm={12} md={6} lg={6} >
                 <Box className="widget-box-new" >
                  <p className="text-center text-danger font-weight-bold">Inprogress Tickets</p>
                  <div className="support-dashboard">
                    <div className="c-pointer" onClick = {()=> handleReadStatus(1,"Closed Support Ticket")}>
                      <span>Support Ticket</span>
                      <p className="mt-3 bluee-clrr text-center" >{dashTicket.inprogressSupportTicket || 0}</p>
                    </div>
                    <Divider orientation="vertical" variant="middle" flexItem />
                    <div className="c-pointer" onClick = {()=> handleReadStatus(1,"Closed Team Support")}>
                      <span>Team Support</span>
                      <p className="mt-3 text-center bluee-clrr" >{dashTicket.inprogressTeamTicket || 0}</p>
                    </div>
                  </div>
                </Box>
             
                
              </Grid>
              <Grid item sm={12} md={6} lg={6}>
                <Box className="widget-box-new">
                  <p className="text-center orange-clrr font-weight-bold">
                    Assigned Tickets
                  </p>
                  <div className="support-dashboard">
                    <div
                      className="c-pointer"
                      onClick={() =>
                        handleReadStatus(3, "Closed Support Ticket")
                      }
                    >
                      <span>Support Ticket</span>
                      <p className="mt-3 bluee-clrr text-center">
                        {dashTicket.totalSupportAssignedTickets || 0}
                      </p>
                    </div>
                    <Divider orientation="vertical" variant="middle" flexItem />
                    <div
                      className="c-pointer"
                      onClick={() => handleReadStatus(3, "Closed Team Support")}
                    >
                      <span>Team Support</span>
                      <p className="mt-3 text-center bluee-clrr">
                        {dashTicket.totalTeamAssignedTickets || 0}
                      </p>
                    </div>
                  </div>
                </Box>
              </Grid>
              <Grid item sm={12} md={6} lg={6}>
                <Box className="widget-box-new">
                  <p className="text-center text-success font-weight-bold">
                    Resolved Tickets
                  </p>
                  <div className="support-dashboard">
                    <div
                      className="c-pointer"
                      onClick={() =>
                        handleReadStatus(4, "Closed Support Ticket")
                      }
                    >
                      <span>Support Ticket</span>
                      <p className="mt-3 bluee-clrr text-center">
                        {dashTicket.totalSupportResolvedTickets || 0}
                      </p>
                    </div>
                    <Divider orientation="vertical" variant="middle" flexItem />
                    <div
                      className="c-pointer"
                      onClick={() => handleReadStatus(4, "Closed Team Support")}
                    >
                      <span>Team Support</span>
                      <p className="mt-3 text-center bluee-clrr">
                        {dashTicket.totalTeamResolvedTickets || 0}
                      </p>
                    </div>
                  </div>
                </Box>
              </Grid>
              <Grid item sm={12} md={6} lg={6}>
                <Box className="widget-box-new">
                  <p className="text-center text-success font-weight-bold">
                    Closed Tickets
                  </p>
                  <div className="support-dashboard">
                    <div
                      className="c-pointer"
                      onClick={() =>
                        handleReadStatus(2, "Closed Support Ticket")
                      }
                    >
                      <span>Support Ticket</span>
                      <p className="mt-3 bluee-clrr text-center">
                        {dashTicket.closedSupportTickets || 0}
                      </p>
                    </div>
                    <Divider orientation="vertical" variant="middle" flexItem />
                    <div
                      className="c-pointer"
                      onClick={() => handleReadStatus(2, "Closed Team Support")}
                    >
                      <span>Team Support</span>
                      <p className="mt-3 text-center bluee-clrr">
                        {dashTicket.closedTeamTickets || 0}
                      </p>
                    </div>
                  </div>
                </Box>
              </Grid>
            </Grid>

            {/* {(adminrole !== "COADMIN") && (adminrole !== "ASSOCIATE") ? (
                            <div className='bar-graph'>
                                <div className='bar-head'>
                                    <span>
                                        <h5>Total Ticket Raised across departments</h5>
                                        <span className='bar-chart'>Monthly</span>
                                    </span>
                                    <div className='support-dashboard-close mb-5'>
                                        <Controller
                                            sx={{ width: '200' }}
                                            name="category"
                                            control={control}
                                            defaultValue=""
                                            rules={{ required: "Required" }}
                                            render={({ field }) => (
                                                <Autocomplete
                                                    disableClearable
                                                    disablePortal
                                                    {...field}
                                                    options={choose}
                                                    renderInput={(params) => (
                                                        <TextField {...params} label="Choose " />
                                                    )}
                                                />
                                            )}
                                        />
                                        <FormHelperText className="text-danger">
                                            {errors.category && errors.category.message}
                                        </FormHelperText>
                                    </div>
                                </div>
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={data}>
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                                        <Tooltip content={<CustomTooltip />} />
                                        <Bar dataKey="uv" fill="#8884d8" radius={[10, 10, 0, 0]}>
                                            {data.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.name === 'EDII' ? '#0088FE' : '#C4C4C4'} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        ) : (<></>)} */}

            {/* <div>
              <p className="my-4">Support Ticket</p>
              {supportList.length > 0 ? (
                <TableContainer
                  className="table-bg"
                  component={Paper}
                  sx={{ overflowX: "visible" }}
                >
                  <Table
                    sx={{ borderCollapse: "separate", borderSpacing: "0 10px" }}
                  >
                    <TableHead>
                      <TableRow className="bar">
                        <TableCell>Ticket No.</TableCell>
                        <TableCell>Organization Name</TableCell>
                        <TableCell>Project</TableCell>
                        <TableCell align="center">Due Date</TableCell>
                        <TableCell align="center">Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {supportList.map((list, i) => (
                        <TableRow
                          key={i}
                          sx={{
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
                            marginBottom: "10px",
                            cursor: "auto",
                          }}
                          className="Sup-list"
                        >
                          <TableCell className="list-1">
                            <span className="list-1-clr">{list.ticketNo}</span>
                          </TableCell>
                          <TableCell>
                            <Typography variant="h6" className="list-2-clr">
                              {list.serviceName}
                            </Typography>
                            <div className="list-2-dflex">
                              <span className="list-2-grey">User Profile:</span>
                              <span className="list-2-black">
                                {list.persona}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            {list.projectName ? (
                              <span className="list-4-clr">
                                {list.projectName ?? "-"}
                              </span>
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
                            <span className="list-6-clr">
                              {getSupportStatus(list.status)}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {supportList.length > 4 && (
                    <div style={{ textAlign: "center" }}>
                      <Button
                        className="support-readings"
                        onClick={handleSupportRead}
                      >
                        Read More
                      </Button>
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
                </div>
              )}
            </div> */}
          </Grid>
          <Grid item sm={12} md={5} lg={3}>
            {(dashTicket.totalSupportTickets > 0 || dashTicket.totalTeamTickets > 0) && (
              <div className="donut-chart">
                <h5 className="mb-5 text-center">Overall Tickets</h5>
                <div id="chart">
                  <ReactApexChart
                    options={chartData.options}
                    series={chartData.series}
                    type="donut"
                    width={300}
                  />
                </div>
              </div>
            )}
            {/* <div className='unsolved-tic'>
                            <h5 className='my-3'>Unsolved Tickets</h5>
                            <Box className="widget-red-box">
                                <h3 className="red-clrr">84</h3>
                                <p className="red-clrr-1">Currently</p>
                            </Box>
                            <p>By Category</p>
                            <div className='dept-css'>
                                <p>Department 1</p>
                                <p>54</p>
                            </div>
                            <div className='dept-css'>
                                <p>Department 2</p>
                                <p>24</p>
                            </div>
                            <div className='dept-css'>
                                <p>Department 3</p>
                                <p>08</p>
                            </div>
                            <div className='dept-css'>
                                <p>Department 4</p>
                                <p>08</p>
                            </div>
                        </div> */}
          </Grid>
        </Grid>
      </section>
    </>
  );
};

export default AdminSupportDashboard;

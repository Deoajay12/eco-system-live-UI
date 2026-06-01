import React, { useEffect, useState, useContext } from "react";
import { Box, Grid, Typography } from "@mui/material";
import {
  FaRocket,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBuilding,
  FaHandHoldingUsd,
  FaLightbulb,
  FaTools,
} from "react-icons/fa";
import Chart from "react-apexcharts";
import DataContext from "../../../context/DataContext";
import apiService from "../../../api/apiService";
import { useNavigate } from "react-router-dom";

// Icon mapping
const iconMap = {
  STARTUP: <FaRocket color="#f0ad4e" />,
  ASPIRANT: <FaUserGraduate color="#007bff" />,
  MENTOR: <FaChalkboardTeacher color="#dc3545" />,
  "STARTUP-ECO": <FaBuilding color="#fd7e14" />,
  INVESTOR: <FaHandHoldingUsd color="#28a745" />,
  INNOVATOR: <FaLightbulb color="#20c997" />,
  "STARTUPS-SERVPROV": <FaTools color="#17a2b8" />,
};

// CSS class mapping
const colorClassMap = {
  STARTUP: "text-success",
  ASPIRANT: "bluee-clrr",
  MENTOR: "text-danger",
  "STARTUP-ECO": "orange-clrr",
  INVESTOR: "text-success",
  INNOVATOR: "text-warning",
  "STARTUPS-SERVPROV": "text-info",
};

const CSDashboard = () => {
  const { setPageLoading } = useContext(DataContext);
  const [personaCounts, setPersonaCounts] = useState({});
  const [personaConfig, setPersonaConfig] = useState([]);
  const navigate = useNavigate();

  const handleBoxClick = (role) => {
    localStorage.setItem("UserDetailsRole", role);
      localStorage.setItem('Adminverified',true)
    navigate("/admin/user/list");
  };

  const fetchProfileConfig = async () => {
    try {
      // Ideally replace with your real API call
      const profileData = await Promise.resolve([
        {
          profileType: "STARTUP",
          profileName: "Startups",
        },
        {
          profileType: "ASPIRANT",
          profileName: "Aspirant (or) Individual",
        },
        {
          profileType: "MENTOR",
          profileName: "Mentors",
        },
        {
          profileType: "STARTUP-ECO",
          profileName: "Startup Ecosystem Enablers",
        },
        {
          profileType: "INVESTOR",
          profileName: "Investors",
        },
        {
          profileType: "INNOVATOR",
          profileName: "Innovators",
        },
        {
          profileType: "STARTUPS-SERVPROV",
          profileName: "Startups Service Providers",
        },
      ]);

      const config = profileData.map((item) => ({
        key: item.profileType,
        label: item.profileName,
        icon: iconMap[item.profileType],
        color: colorClassMap[item.profileType],
      }));
      setPersonaConfig(config);
    } catch (err) {
      console.error("Failed to load profile config", err);
    }
  };

  const fetchCounts = async (config) => {
    setPageLoading(true);
    try {
      const allPromises = config.map((personaItem) => {
        const payload = {
          listSize: 10,
          pageNumber: 1,
          persona: personaItem.key,
          searchString: "",
          mailSearch: "",
          verified: true,
          period: "All",
          startDate: "",
          endDate: "",
          sort: "asc",
          hubId: 0,
          districtId: null,
        };
        return apiService("user/admin/list", payload, "post").then((res) => ({
          key: personaItem.key,
          count: res?.data?.count || 0,
        }));
      });

      const results = await Promise.all(allPromises);
      const countsMap = results.reduce((acc, cur) => {
        acc[cur.key] = cur.count;
        return acc;
      }, {});
      setPersonaCounts(countsMap);
    } catch (err) {
      console.error(err);
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    const initDashboard = async () => {
      await fetchProfileConfig();
    };
    initDashboard();
  }, []);

  useEffect(() => {
    if (personaConfig.length > 0) {
      fetchCounts(personaConfig);
    }
  }, [personaConfig]);

const chartOptions = {
  chart: {
    type: "bar",
    toolbar: { show: false },
  },
  plotOptions: {
    bar: {
      borderRadius: 4,
      columnWidth: "50%",
      distributed: true,
      dataLabels: {
        position: 'right',
      },
    },
  },
  dataLabels: {
    enabled: true,
  },
  xaxis: {
    categories: personaConfig.map((item) => item.label),
    labels: {
      show: false, // Hide bottom labels
      rotate: 0,
      trim: false,
      style: {
        fontSize: "12px",
      },
    },
  },
  colors: [
    "#f0ad4e", // STARTUP
    "#007bff", // ASPIRANT
    "#dc3545", // MENTOR
    "#fd7e14", // STARTUP-ECO
    "#28a745", // INVESTOR
    "#20c997", // INNOVATOR
    "#17a2b8", // STARTUPS-SERVPROV
  ],
};

  const chartSeries = [
    {
      name: "Users",
      data: personaConfig.map((item) => Number(personaCounts[item.key] ?? 0)),
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight={600}>
        Overview of Users by Persona
      </Typography>

      <Grid container spacing={2} justifyContent="center" mt={2}>
        {personaConfig.map((item) => (
          <Grid item xs={12} sm={12} md={4} lg={4} key={item.key}>
            <Box
              className="widget-box-new-1"
              onClick={() => handleBoxClick(item.key)}
              sx={{
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: 2,
                border: "1px solid #eee",
                borderRadius: "8px",
              }}
            >
              <div>
                <Typography
                  className={`icon-title ${item.color}`}
                  sx={{ fontSize: "18px", fontWeight: 600 }}
                >
                  {item.label}
                </Typography>
                <Typography
                  className="bluee-clrr"
                  sx={{ fontSize: "20px", mt: 1, fontWeight: 600 }}
                >
                  {personaCounts[item.key] ?? 0}
                </Typography>
              </div>
              <Box sx={{ fontSize: "32px" }}>{item.icon}</Box>
            </Box>
          </Grid>
        ))}
      </Grid>

      <Box mt={5}>
        <Chart options={chartOptions} series={chartSeries} type="bar" height={350} />
      </Box>
    </Box>
  );
};

export default CSDashboard;

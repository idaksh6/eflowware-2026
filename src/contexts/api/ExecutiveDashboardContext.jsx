import React, { createContext, useState, useEffect } from "react";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import axios from "axios";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

// Create the context
export const ExecutiveDashboardContext = createContext();

// Create a provider component
export const ExecutiveDashboardProvider = ({ children }) => {
  const [productivity, setProductivity] = useState();
  const [cost, setCost] = useState();
  const [recommendation, setRecommendation] = useState();
  const [chartData, setChartData] = useState({
    datasets: [
      {
        label: "Positioning in the market",
        data: [], // Initial empty data array
        backgroundColor: "#ff7f0e",
        borderColor: "#1f77b4",
        pointRadius: 8,
        pointHoverRadius: 10,
      },
    ],
  }); // Initialize state for API data
  const [loading, setLoading] = useState(true);

  const [topExternalProjectTime, setTopExternalProjectTime] = useState();
  const [topExternalProjectCost, setTopExternalProjectCost] = useState();
  const [topInternalProjectTime, setTopInternalProjectTime] = useState();
  const [topInternalProjectCost, setTopInternalProjectCost] = useState();

  const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
  const cleanBaseUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;

  // All required API's for dashboard
  const AVERAGE_VOLUME_API = `${cleanBaseUrl}/average-volume`;
  const MARKKET_POSITIONING_API = `${cleanBaseUrl}/market-positioning`;
  const TOPEXTERNALPROJECTSAPI = `${cleanBaseUrl}/external-projects`;
  const TOPINTERNALPROJECTSAPI = `${cleanBaseUrl}/top-internal-projects`;

  /** Based on Average Volume **/
  const fetchData = async () => {
    if (!cleanBaseUrl) return; // API not configured yet
    try {
      const result = await axios.get(AVERAGE_VOLUME_API);
      if (result.data && result.data.results) {
        setProductivity(result.data.results.productivity);
        setCost(result.data.results.cost);
        setRecommendation(result.data.results.recommendation);
      } else {
        console.warn("[ExecutiveDashboard] Average volume API not ready:", result.data);
      }
      setLoading(false);
    } catch (error) {
      console.warn("[ExecutiveDashboard] Average volume API unreachable:", error.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);
        if (!cleanBaseUrl) {
          console.warn("[ExecutiveDashboard] VITE_API_BASE_URL not set — all dashboard APIs skipped");
          setLoading(false);
          return;
        }
        await Promise.all([
          fetchData(),
          fetchMarketPositioning(),
          fetchTopExternalProjects(),
          fetchTopInternalProjects(),
        ]);
        setLoading(false);
      } catch (error) {
        console.warn("[ExecutiveDashboard] Error fetching data:", error.message);
        setLoading(false);
      }
    };
    fetchAllData();
  }, []);
  /** Based on Average Volume **/

  /*******Fetching Market Positioning ****/
  const fetchMarketPositioning = async () => {
    if (!cleanBaseUrl) return;
    try {
      const response = await axios.get(MARKKET_POSITIONING_API);
      const data = response.data;
      if (data && data.results) {
        setChartData({
          datasets: [
            {
              label: "Positioning in the market",
              data: data.results,
              backgroundColor: "#ff7f0e",
              borderColor: "#1f77b4",
              pointRadius: 8,
              pointHoverRadius: 10,
            },
          ],
        });
      } else {
        console.warn("[ExecutiveDashboard] Market positioning API not ready:", data);
      }
    } catch (error) {
      console.warn("[ExecutiveDashboard] Market positioning API unreachable:", error.message);
    }
  };

  const options = {
    responsive: true,
    plugins: {
      tooltip: {
        callbacks: {
          label: function (context) {
            return `Anonymous\n${context.raw.y} mins\nSGD ${context.raw.x}`;
          },
        },
      },
      legend: {
        display: false, // Hide legend title
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Cost (SGD)",
          color: "#ff7f0e",
          font: {
            size: 14,
          },
        },
        ticks: {
          stepSize: 10,
        },
      },
      y: {
        title: {
          display: true,
          text: "Time (mins)",
          color: "#1f77b4",
          font: {
            size: 14,
          },
        },
        ticks: {
          stepSize: 10,
        },
      },
    },
  };
  /*******Fecthing Marketing Positioning ****/

  /*** Fetch top 10 external projects *******/
  const fetchTopExternalProjects = async () => {
    if (!cleanBaseUrl) return;
    try {
      const result = await axios.get(TOPEXTERNALPROJECTSAPI);
      if (result.data) {
        setTopExternalProjectTime(result.data.time || []);
        setTopExternalProjectCost(result.data.cost || []);
      }
    } catch (error) {
      console.warn("[ExecutiveDashboard] External projects API unreachable:", error.message);
      setTopExternalProjectTime([]);
      setTopExternalProjectCost([]);
    }
  };

  const top_external_project_data = {
    labels: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"],
    datasets: [
      {
        label: "Time (mins)",
        data: topExternalProjectTime,
        backgroundColor: "#026DAA",
        borderColor: "#026DAA",
        borderWidth: 1,
        barThickness: 20,
      },
      {
        label: "Cost (SGD)",
        data: topExternalProjectCost,
        backgroundColor: "#ED7D31",
        borderColor: "#ED7D31",
        borderWidth: 1,
        barThickness: 20,
      },
    ],
  };

  const top_external_project_options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom", // Keep legend at the bottom
        align: "start", // Aligns the legend items to the left
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      tooltip: {
        enabled: true,
        mode: "index",
        intersect: false,
        callbacks: {
          label: function (tooltipItem) {
            const label = tooltipItem.dataset.label;
            const value = tooltipItem.raw;
            return `${label}: ${value} ${
              label === "Time (mins)" ? "mins" : "SGD"
            }`;
          },
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Project",
          font: {
            size: 14,
          },
        },
        grid: {
          display: false,
        },
      },
      y: {
        title: {
          display: true,
          text: "Time & Cost",
          font: {
            size: 14,
          },
        },
        beginAtZero: true,
        grid: {
          drawBorder: false,
        },
      },
    },
  };
  /*** Fetch top 10 external projects *******/

  /****** Fetch top 10 internal projects  *********/
  /****** Fetch top 10 internal projects  *********/
  const fetchTopInternalProjects = async () => {
    if (!cleanBaseUrl) return;
    try {
      const result = await axios.get(TOPINTERNALPROJECTSAPI);
      if (result.data) {
        setTopInternalProjectTime(result.data.time || []);
        setTopInternalProjectCost(result.data.cost || []);
      }
    } catch (error) {
      console.warn("[ExecutiveDashboard] Internal projects API unreachable:", error.message);
      setTopInternalProjectTime([]);
      setTopInternalProjectCost([]);
    }
  };

  const top_internal_project_data = {
    labels: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"],
    datasets: [
      {
        label: "Time (mins)",
        data: topInternalProjectTime,
        backgroundColor: "#026DAA",
        borderColor: "#026DAA",
        borderWidth: 1,
        barThickness: 20,
      },
      {
        label: "Cost (SGD)",
        data: topInternalProjectCost,
        backgroundColor: "#ED7D31",
        borderColor: "#ED7D31",
        borderWidth: 1,
        barThickness: 20,
      },
    ],
  };

  const top_internal_project_options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom", // Keep legend at the bottom
        align: "start", // Aligns the legend items to the left
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      tooltip: {
        enabled: true,
        mode: "index",
        intersect: false,
        callbacks: {
          label: function (tooltipItem) {
            const label = tooltipItem.dataset.label;
            const value = tooltipItem.raw;
            return `${label}: ${value} ${
              label === "Time (mins)" ? "mins" : "SGD"
            }`;
          },
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Project",
          font: {
            size: 14,
          },
        },
        grid: {
          display: false,
        },
      },
      y: {
        title: {
          display: true,
          text: "Time & Cost",
          font: {
            size: 14,
          },
        },
        beginAtZero: true,
        grid: {
          drawBorder: false,
        },
      },
    },
  };

  /****** Fetch top 10 internal projects  *********/

  return (
    <ExecutiveDashboardContext.Provider
      value={{
        productivity,
        cost,
        recommendation,
        loading,
        chartData,
        options,
        top_external_project_options,
        top_external_project_data,
        top_internal_project_data,
        top_internal_project_options,
      }}
    >
      {children}
    </ExecutiveDashboardContext.Provider>
  );
};

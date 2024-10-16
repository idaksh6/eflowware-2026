import React, { useContext } from "react";
import { Scatter } from "react-chartjs-2";
import Skeleton from "react-loading-skeleton";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { ExecutiveDashboardContext } from "../../../contexts/api/ExecutiveDashboardContext";
import "./ExecutiveDashboard.css"; // Import regular CSS

// Register Chart components
ChartJS.register(CategoryScale, LinearScale, PointElement, Tooltip, Legend);

const MarketingPosition = () => {
  const { chartData, options, loading } = useContext(ExecutiveDashboardContext);

  return (
    <div className="custom-width p-2 md:p-5 rounded-xl bg-white shadow-lg flex-1">
      <h1 className="text-lg font-medium pb-3">Positioning in the market</h1>
      {loading ? (
        <Skeleton height={300} width={"100%"} /> // Display skeleton while loading
      ) : (
        <div style={{ overflowX: "auto" }}>
          {" "}
          {/* Make the container scrollable */}
          <div style={{ minWidth: "300px" }}>
            {" "}
            {/* Set minimum width for horizontal scrolling */}
            <Scatter data={chartData} options={options} />
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketingPosition;

/** With legend graph */

// import React from "react";
// import { Scatter } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   Tooltip,
//   Legend,
// } from "chart.js";

// // Register the Chart components
// ChartJS.register(CategoryScale, LinearScale, PointElement, Tooltip, Legend);

// const MarketingPosition = () => {
//   // Define the data
//   const data = {
//     datasets: [
//       {
//         label: "Data error",
//         data: [{ x: 40, y: 25 }],
//         backgroundColor: "#1f77b4", // Blue
//         borderColor: "#1f77b4",
//         pointRadius: 8,
//       },
//       {
//         label: "Time-cost mismatch",
//         data: [{ x: 30, y: 20 }],
//         backgroundColor: "#ff7f0e", // Orange
//         borderColor: "#ff7f0e",
//         pointRadius: 8,
//       },
//       {
//         label: "Highly inefficient",
//         data: [
//           { x: 50, y: 30 },
//           { x: 60, y: 40 },
//         ],
//         backgroundColor: "#ffcc00", // Yellow
//         borderColor: "#ffcc00",
//         pointRadius: 8,
//       },
//       {
//         label: "Room for improvement",
//         data: [
//           { x: 70, y: 50 },
//           { x: 90, y: 30 },
//         ],
//         backgroundColor: "#17a2b8", // Greenish-blue
//         borderColor: "#17a2b8",
//         pointRadius: 8,
//       },
//       {
//         label: "Best practice",
//         data: [
//           { x: 80, y: 60 },
//           { x: 100, y: 50 },
//         ],
//         backgroundColor: "#28a745", // Green
//         borderColor: "#28a745",
//         pointRadius: 8,
//       },
//     ],
//   };

//   const options = {
//     responsive: true,
//     plugins: {
//       legend: {
//         position: "right",
//         labels: {
//           usePointStyle: true,
//           font: {
//             size: 10, // Reduced legend font size
//           },
//           padding: 10, // Reduce spacing between legend items
//         },
//       },
//       tooltip: {
//         callbacks: {
//           label: function (context) {
//             return `${context.dataset.label}\nTime: ${context.raw.y} mins\nCost: SGD ${context.raw.x}`;
//           },
//         },
//         bodyFont: {
//           size: 10, // Reduce tooltip font size
//         },
//       },
//     },
//     scales: {
//       x: {
//         title: {
//           display: true,
//           text: "Cost (SGD)",
//           color: "#ff7f0e",
//           font: {
//             size: 12, // Smaller font size for axis title
//           },
//         },
//         ticks: {
//           stepSize: 20,
//           font: {
//             size: 10, // Reduced tick font size
//           },
//         },
//         grid: {
//           color: "#ffcc99",
//           borderDash: [5, 5],
//         },
//       },
//       y: {
//         title: {
//           display: true,
//           text: "Time (mins)",
//           color: "#1f77b4",
//           font: {
//             size: 12, // Smaller font size for axis title
//           },
//         },
//         ticks: {
//           stepSize: 10,
//           font: {
//             size: 10, // Reduced tick font size
//           },
//         },
//         grid: {
//           color: "#99ccff",
//           borderDash: [5, 5],
//         },
//       },
//     },
//     layout: {
//       padding: {
//         left: 0,
//         right: 0,
//         top: 10,
//         bottom: 10, // Utilize full space with minimal padding
//       },
//     },
//   };

//   return (
//     <div className="p-3 md:p-2 rounded-xl bg-white shadow-lg flex-1">
//       <h1 className="text-base font-medium">Positioning in the market</h1>
//       <Scatter data={data} options={options} />
//     </div>
//   );
// };

// export default MarketingPosition;

// TopTenExternalProjects.js
import React, { useContext } from "react";
import { Bar } from "react-chartjs-2";
import Skeleton from "react-loading-skeleton";

import { ExecutiveDashboardContext } from "../../../contexts/api/ExecutiveDashboardContext";

const TopTenExternalProjects = () => {
  const { top_external_project_data, top_external_project_options, loading } =
    useContext(ExecutiveDashboardContext);

  return (
    <div className="custom-width p-2 md:p-5 rounded-xl bg-white shadow-lg flex-1">
      <h1 className="text-lg font-medium mb-2 pb-3">
        Top 10 External Projects
      </h1>
      {loading ? (
        // Skeleton loading when data is being fetched
        <div>
          <Skeleton height={300} width={"100%"} />
          <Skeleton height={30} width={"100%"} style={{ marginTop: "1rem" }} />
        </div>
      ) : (
        // Render the Bar chart when data is loaded
        <div style={{ overflowX: "auto" }}>
          {" "}
          {/* Make the container horizontally scrollable */}
          <div style={{ minWidth: "300px" }}>
            {" "}
            {/* Set a minimum width for the chart */}
            <Bar
              data={top_external_project_data}
              options={top_external_project_options}
              height={200}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default TopTenExternalProjects;

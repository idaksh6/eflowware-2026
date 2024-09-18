// TopTenExternalProjects.js
import React, { useContext } from "react";
import { Bar } from "react-chartjs-2";
import Skeleton from "react-loading-skeleton";

import { ExecutiveDashboardContext } from "../../../contexts/api/ExecutiveDashboardContext";

const TopTenExternalProjects = () => {
  const { top_external_project_data, top_external_project_options, loading } =
    useContext(ExecutiveDashboardContext);

  return (
    <div className="custom-width p-6 md:p-5 rounded-xl bg-white shadow-lg flex-1">
      <h1 className="text-lg font-medium mb-2">Top 10 External Projects</h1>
      {loading ? (
        // Skeleton loading when data is being fetched
        <div>
          <Skeleton height={300} width={"100%"} />
          <Skeleton height={30} width={"100%"} style={{ marginTop: "1rem" }} />
        </div>
      ) : (
        // Render the Bar chart when data is loaded
        <Bar
          data={top_external_project_data}
          options={top_external_project_options}
        />
      )}
    </div>
  );
};

export default TopTenExternalProjects;

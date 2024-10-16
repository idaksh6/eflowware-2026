import React, { useContext } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { ExecutiveDashboardContext } from "../../../contexts/api/ExecutiveDashboardContext";

const AverageVolume = () => {
  const { productivity, cost, recommendation, loading } = useContext(
    ExecutiveDashboardContext
  );

  return (
    <div className="custom-width p-2 md:p-5 rounded-xl bg-white shadow-lg flex-1">
      <p className="text-lg font-medium">Based on Average Volume</p>
      <div className="flex flex-col md:flex-row justify-between mt-4 gap-4">
        <div className="p-14 rounded-lg flex-1 text-center bg-[#ECF6FB]">
          <h1 className="text-4xl font-bold text-[#026DAA]">
            {loading ? <Skeleton width={100} /> : productivity}
          </h1>
          <p className="text-sm font-medium">mins per order</p>
          <h2 className="mt-2 text-lg font-semibold">Productivity</h2>
        </div>
        <div className="p-14 rounded-lg flex-1 text-center bg-[#FBF1EC]">
          <h1 className="text-4xl font-bold text-[#ED7D31]">
            {loading ? <Skeleton width={100} /> : cost}
          </h1>
          <p className="text-sm font-medium">SGD per order</p>
          <h2 className="mt-2 text-lg font-semibold">Cost</h2>
        </div>
      </div>
      <div className="mt-6">
        <p className="text-red-500 font-medium">Recommendation for action</p>
        <p className="text-base">
          {loading ? <Skeleton width="100%" /> : recommendation}
        </p>
      </div>
    </div>
  );
};

export default AverageVolume;

import React from "react";
import AverageVolume from "./AverageVolume";
import MarketingPosition from "./MarketingPosition";
import TopTenInternalProjects from "./TopTenInternalProjects";
import TopTenExternalProjects from "./TopTenExternalProjects";

const Process = () => {
  return (
    <>
      <div className="flex flex-col md:p-3 lg:flex-row py-6 space-y-4 lg:space-y-0 lg:space-x-4">
        <AverageVolume />
        <MarketingPosition />
      </div>
      <div className="flex flex-col md:p-3  lg:flex-row space-y-4 lg:space-y-0 lg:space-x-4">
        <TopTenInternalProjects />
        <TopTenExternalProjects />
      </div>
    </>
  );
};

export default Process;

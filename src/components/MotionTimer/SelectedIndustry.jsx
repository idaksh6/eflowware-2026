import React from "react";
import Skeleton from "react-loading-skeleton";

const SelectedIndustry = ({ selectedIndustry, loading }) => {
  return (
    <div>
      {loading ? (
        <Skeleton width={200} height={20} className="ml-6" />
      ) : selectedIndustry ? (
        <h1 className="md:text-lg pl-6 font-medium">{selectedIndustry.name}</h1>
      ) : null}
      <div className="border-b border-[#ADADAD] mt-3 mb-4"></div>
    </div>
  );
};

export default SelectedIndustry;

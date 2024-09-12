import React from "react";

const SelectedIndustry = ({ selectedIndustry }) => {
  return (
    <>
      {selectedIndustry ? (
        <h1 className="text-lg pl-6 font-medium">{selectedIndustry.name}</h1>
      ) : (
        <h1 className="text-lg pl-6 text-gray-500">No industry selected</h1>
      )}
      <div className="border-b border-[#ADADAD] mt-3 mb-4"></div>
    </>
  );
};

export default SelectedIndustry;

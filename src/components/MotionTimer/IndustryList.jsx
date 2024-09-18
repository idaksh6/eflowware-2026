// src/components/IndustryList.js
import React from "react";
import Skeleton from "react-loading-skeleton";

const IndustryList = ({
  industries,
  selectedIndustry,
  setSelectedIndustry,
  loading,
}) => {
  let content;

  if (loading) {
    content = (
      <div>
        <Skeleton height={30} count={5} style={{ marginBottom: "1rem" }} />
      </div>
    );
  } else if (industries.length === 0) {
    content = <div>No industry data found</div>;
  }

  return (
    <section className="w-full md:w-3/12 pt-6 text-center bg-[#F4F4F4] text-black rounded-lg md:rounded-l-lg shadow-lg mb-4 md:mb-0">
      <div className="flex justify-between items-center">
        <h1 className="font-medium text-lg md:text-xl pl-4">Industry</h1>
        <img
          src="assets/main/menu-icon.png"
          alt="Menu Icon"
          className="pr-4 h-6 w-10 md:h-6 md:w-10"
        />
      </div>
      <div className="border-b border-[#ADADAD] mt-2"></div>
      <ul className="space-y-4 p-5 text-lg">
        {content}
        {industries.length > 0 &&
          industries.map((industry) => (
            <li
              key={industry.id}
              onClick={() => setSelectedIndustry(industry)}
              className={`flex items-center font-medium text-lg cursor-pointer ${
                selectedIndustry?.id === industry.id ? "text-[#ED7D31]" : ""
              }`}
            >
              <img
                src="assets/main/right-arrow-icon.png"
                alt="Arrow Icon"
                className="mr-4"
              />
              {industry.name}
            </li>
          ))}
        <li className="flex items-center text-gray-800 font-medium text-lg">
          <span className="text-gray-800 font-medium mr-2">+</span> Add Industry
        </li>
      </ul>
    </section>
  );
};

export default IndustryList;

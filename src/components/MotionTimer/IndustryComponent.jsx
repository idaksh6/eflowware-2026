import React from "react";
import "./IndustryComponent.css"; // Import the CSS file for scrollbar styles

const IndustryComponent = ({
  industries,
  selectedIndustry,
  onIndustryClick,
}) => {
  return (
    <div
      className="bg-[#F4F4F4] p-6 overflow-auto custom-scrollbar"
      style={{ height: "calc(100vh - 78.5px)" }}
    >
      <ul className="space-y-4">
        {industries.map((industry) => (
          <li
            key={industry.id}
            className={`flex items-center font-medium text-lg cursor-pointer ${
              selectedIndustry?.id === industry.id ? "text-[#ED7D31]" : ""
            }`}
            onClick={() => onIndustryClick(industry)}
          >
            <img
              src="assets/main/right-arrow-icon.png"
              alt="Right Arrow"
              className="mr-4"
            />
            {industry.name}
          </li>
        ))}
        <li className="flex items-center text-gray-800 font-medium text-lg">
          <span className="text-gray-800 font-medium mr-2">+</span> Add Industry
        </li>
      </ul>
    </div>
  );
};

export default IndustryComponent;

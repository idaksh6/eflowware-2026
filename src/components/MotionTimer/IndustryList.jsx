import React, { useState } from "react";
import Skeleton from "react-loading-skeleton";

const IndustryList = ({
  industries,
  selectedIndustry,
  setSelectedIndustry,
  loading,
}) => {
  // State to manage collapse
  const [isCollapsed, setIsCollapsed] = useState(false);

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

  // Handle collapse toggle
  const handleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  // Handle industry selection
  const handleIndustrySelect = (industry) => {
    setSelectedIndustry(industry);
    // Collapse the list if on small screen
    if (window.innerWidth < 768) {
      setIsCollapsed(true);
    }
  };

  return (
    <section
      className={`transition-all duration-300 bg-[#F4F4F4] text-black rounded-lg md:rounded-l-lg shadow-lg mb-4 md:mb-0 ${
        isCollapsed
          ? "w-full md:w-16 h-16 md:h-auto"
          : "md:w-1/5 min-w-[25%] h-auto"
      } pt-6`}
    >
      {/* Header with collapse icon */}
      <div className="flex justify-between items-center">
        <h1
          className={`font-medium text-lg md:text-lg pl-4 transition-all duration-300 ${
            isCollapsed ? "opacity-100" : "opacity-100"
          }`}
        >
          {isCollapsed
            ? window.innerWidth < 768
              ? "Industry"
              : "I"
            : "Industry"}
        </h1>
        <img
          src="assets/main/menu-icon.png"
          alt="Menu Icon"
          onClick={handleCollapse}
          className="cursor-pointer pr-4 h-6 w-10 md:h-6 md:w-10"
        />
      </div>

      {/* Collapsible content */}
      <div
        className={`border-b border-[#ADADAD] mt-2 transition-all duration-300 ${
          isCollapsed ? "hidden" : "block"
        }`}
      ></div>

      <ul
        className={`space-y-4 p-5 text-lg transition-all duration-300 overflow-hidden ${
          isCollapsed ? "h-0 md:h-auto" : "h-auto"
        }`}
      >
        {content}
        {industries.length > 0 &&
          industries.map((industry) => (
            <li
              key={industry.id}
              onClick={() => handleIndustrySelect(industry)}
              className={`flex items-center font-medium text-lg cursor-pointer ${
                selectedIndustry?.id === industry.id ? "text-[#ED7D31]" : ""
              }`}
            >
              {/* Arrow icon always visible */}
              <img
                src="assets/main/right-arrow-icon.png"
                alt="Arrow Icon"
                className={`mr-4 transition-all duration-300 ${
                  isCollapsed ? "opacity-100" : "opacity-100"
                }`}
              />
              {/* Industry name hidden when collapsed */}
              <span
                className={`transition-all duration-300 ${
                  isCollapsed
                    ? "opacity-0 w-0 overflow-hidden md:w-full"
                    : "opacity-100 w-full text-base"
                }`}
              >
                {industry.name}
              </span>
            </li>
          ))}
        <li
          className={`flex items-center text-gray-800 font-medium text-lg ${
            isCollapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100 w-full"
          }`}
        >
          <span className="text-gray-800 font-medium mr-2">+</span> Add Industry
        </li>
      </ul>
    </section>
  );
};

export default IndustryList;

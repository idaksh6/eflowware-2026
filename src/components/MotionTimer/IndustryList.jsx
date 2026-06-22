import React, { useState } from "react";
import Skeleton from "react-loading-skeleton";

const IndustryList = ({
  industries,
  selectedIndustry,
  setSelectedIndustry,
  loading,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  let content;

  if (loading) {
    content = (
      <div>
        <Skeleton height={30} count={5} style={{ marginBottom: "1rem" }} />
      </div>
    );
  } else if (!industries || industries.length === 0) {
    content = <div>No industry data found</div>;
  }

  const handleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const handleIndustrySelect = (industry) => {
    setSelectedIndustry(industry);
    if (window.innerWidth < 768) {
      setIsCollapsed(true);
    }
  };

  return (
    <section
      className={`transition-all duration-500 ease-in-out bg-[#F4F4F4] text-black rounded-lg md:rounded-l-lg shadow-lg mb-4 md:mb-0 ${
        isCollapsed
          ? "w-full md:w-16 h-16 md:h-auto overflow-hidden"
          : "md:w-1/5 min-w-[25%] h-auto"
      } py-6`}
    >
      <div className="flex justify-between items-center mb-2">
        <h1 className="font-medium text-lg md:text-lg pl-4 transition-all duration-500 ease-in-out">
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
          className="cursor-pointer pr-4 h-6 w-10 md:h-6 md:w-10 transition-transform duration-500 ease-in-out"
        />
      </div>

      <div
        className={`border-b border-[#ADADAD] transition-all duration-500 ease-in-out ${
          isCollapsed ? "hidden md:block" : "block"
        }`}
      />

      <div className="block">
        <ul className="space-y-6 px-5 pt-4 pb-6 text-lg">
          {content}
          {industries && industries.length > 0 &&
            industries.map((industry) => (
              <li
                key={industry.id}
                onClick={() => handleIndustrySelect(industry)}
                className={`flex items-center font-medium text-lg cursor-pointer transition-all duration-500 ease-in-out ${
                  selectedIndustry?.id === industry.id ? "text-[#ED7D31]" : ""
                }`}
              >
                <img
                  src="assets/main/right-arrow-icon.png"
                  alt="Arrow Icon"
                  className="mr-4 transition-transform duration-500 ease-in-out"
                />
                <span
                  className={`text-base transition-all duration-500 ease-in-out ${
                    isCollapsed
                      ? "opacity-0 w-0 hidden md:hidden"
                      : "opacity-100 w-auto block"
                  }`}
                >
                  {industry.name}
                </span>
              </li>
            ))}
          <li
            className={`flex items-center text-gray-800 font-medium text-lg transition-all duration-500 ease-in-out ${
              isCollapsed ? "hidden" : "block"
            }`}
          >
            <span className="text-gray-800 font-medium mr-2">+</span> Add
            Industry
          </li>
        </ul>
      </div>
    </section>
  );
};

export default IndustryList;

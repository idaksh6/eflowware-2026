import React, { useState } from "react";
import ExecutiveDashboard from "../ExecutiveDashboard";
import Process from "./Process";
import AverageVolume from "./AverageVolume";

const Header = ({ projectId }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleListItemClick = (index, activeIndex) => {
    setActiveIndex(index);
  };

  const handleNav = () => {
    switch (activeIndex) {
      case 0:
        return <ExecutiveDashboard />;
      case 1:
        return "";
      case 2:
        return "";
      case 3:
        return "";
      default:
        return null;
    }
  };

  return (
    <>
      {/* Header Title and Location */}
      <div className="bg-white sm:bg-none flex flex-col lg:flex-row items-start lg:items-center justify-between p-4">
        <h1 className="font-medium text-sm lg:text-base">
          ABC-GOO1-P001 | Process EDI order
        </h1>
        <p className="text-xs lg:text-sm mt-2 lg:mt-0">
          Warehousing | Singapore | Jurong Island
        </p>
      </div>

      <div className="border-b border-[#ADADAD]"></div>

      {/* Navigation Tabs and Search */}
      <div className="bg-white sm:bg-none flex flex-col lg:flex-row">
        {/* Navigation Tabs */}
        <nav className="mt-3 ml-4 w-11/12 lg:w-1/2 text-black flex justify-between lg:justify-start items-center mb-3 text-base border-b border-b-[#DEE2E6] overflow-auto">
          <ul className="flex w-full lg:justify-start task_builder cursor-pointer">
            <li
              key={0}
              className={`${
                activeIndex === 0 ? "active" : ""
              } px-3 lg:px-12 py-3 font-medium`}
              onClick={() => handleListItemClick(0, activeIndex)}
            >
              Process
            </li>
            <li
              key={1}
              className={`${
                activeIndex === 1 ? "active" : ""
              } px-3 lg:px-12 py-3 font-medium`}
              onClick={() => handleListItemClick(1, activeIndex)}
            >
              Cost
            </li>
            <li
              key={2}
              className={`${
                activeIndex === 2 ? "active" : ""
              } px-3 lg:px-12 py-3 font-medium`}
              onClick={() => handleListItemClick(2, activeIndex)}
            >
              XXXX
            </li>
            <li
              key={3}
              className={`${
                activeIndex === 3 ? "active" : ""
              } px-3 lg:px-12 py-3 font-medium`}
              onClick={() => handleListItemClick(3, activeIndex)}
            >
              XXXX
            </li>
          </ul>
        </nav>

        {/* Search and PDF Icon */}
        <nav className="mt-3 mr-4 w-full lg:w-1/2 flex flex-col lg:flex-row items-center justify-between lg:justify-end mb-3  border-b border-b-[#DEE2E6] ">
          <div className="relative w-full lg:w-auto px-4 lg:px-0">
            <input
              className="rounded-full w-full lg:w-[18rem] py-2 pr-10 pl-4 border border-[#ECF6FB] bg-[#ECF6FB]"
              type="text"
              placeholder="Search..."
            />
            <img
              src="/assets/ExecutiveDashboard/search-icon.png" // Replace this with the actual image path
              alt="Search"
              className="absolute top-1/2 right-4 transform -translate-y-1/2 w-4 h-4 mr-4 lg:mr-1"
            />
          </div>

          <div className="mt-2 mx-2 lg:mt-0 flex-shrink-0 px-4 lg:px-0">
            <img src="/assets/ProcessBuilder/pdfImage.png" alt="PDF Icon" />
          </div>
        </nav>
      </div>

      {/* Conditional Content Based on Active Tab */}
      {/* {handleNav()} */}
    </>
  );
};

export default Header;

import React, { useState } from "react";
import { UOMSetUp } from "./UOMSetup/UOMSetUp";
import { AddSteps } from "./AddSteps";

function StepByStepSetUp() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleListItemClick = (index) => {
    setActiveIndex(index);
  };

  const handleNav = () => {
    switch (activeIndex) {
      case 0:
        return <UOMSetUp />;

      case 1:
        return <AddSteps />;

      default:
        return null;
    }
  };

  return (
    <div className="container m-auto py-4 ">
      <nav className="text-black flex justify-between items-center mb-4 text-base border-b border-b-[#DEE2E6] ">
        <ul className="flex gap-6  cursor-pointer task_builder">
          <li
            className={activeIndex === 0 ? "active px-6 py-4" : "px-6 py-4"}
            onClick={() => handleListItemClick(0)}
          >
            UOM Setup
          </li>

          <li
            className={activeIndex === 1 ? "active px-6 py-4" : "px-6 py-4"}
            onClick={() => handleListItemClick(1)}
          >
            Add Steps
          </li>
        </ul>
        <div>
          <img src="/assets/ProcessBuilder/pdfImage.png" alt="" />
        </div>
      </nav>
      {handleNav()}
    </div>
  );
}

export default StepByStepSetUp;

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
      <nav className="overflow-auto text-black flex justify-between items-center mb-4 text-base border-b border-b-[#DEE2E6] ">
        <ul className="flex md:gap-6  cursor-pointer task_builder">
          <li
            className={
              activeIndex === 0
                ? "active px-3 py-3 md:px-6 md:py-4"
                : "px-3 py-3 md:px-6 md:py-4"
            }
            onClick={() => handleListItemClick(0)}
          >
            UOM Setup
          </li>

          <li
            className={
              activeIndex === 1
                ? "active px-3 py-3 md:px-6 md:py-4"
                : "px-3 py-3 md:px-6 md:py-4"
            }
            onClick={() => handleListItemClick(1)}
          >
            Add Steps
          </li>
        </ul>
        <div className="rounded-lg ml-2">
          <p className=" md:text-sm bg-[#EAF5FF] p-2 rounded-lg w-[335px]">
            Time to complete process ( 0.10 mins / pallet)
          </p>
        </div>
      </nav>
      {handleNav()}
    </div>
  );
}

export default StepByStepSetUp;

import React, { useState } from "react";
import TaskDetails from "./TaskDetails";
import FlowChart from "./FlowChart";
import Forms from "./Forms";
import ChangeLog from "./ChangeLog";

function TasksBuilder({ selectedProcessName }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleListItemClick = (index) => {
    setActiveIndex(index);
  };

  const handleNav = () => {
    switch (activeIndex) {
      case 0:
        return <TaskDetails />;

      case 1:
        return <FlowChart />;

      case 2:
        return <Forms />;

      case 3:
        return <ChangeLog />;

      default:
        return null;
    }
  };

  return (
    <div className="container m-auto py-4 ">
      <nav className="text-black flex justify-between items-center mb-4 text-base border-b border-b-[#DEE2E6] overflow-x-auto "> 
        <ul className="flex gap-6  cursor-pointer task_builder">
          <li
            className={activeIndex === 0 ? "active px-6 py-4" : "px-6 py-4"}
            onClick={() => handleListItemClick(0)}
          >
            Task Details
          </li>

          <li
            className={activeIndex === 1 ? "active px-6 py-4" : "px-6 py-4"}
            onClick={() => handleListItemClick(1)}
          >
            Flow Chart
          </li>

          <li
            className={activeIndex === 2 ? "active px-6 py-4" : "px-6 py-4"}
            onClick={() => handleListItemClick(2)}
          >
            Forms
          </li>
          <li
            className={activeIndex === 3 ? "active px-6 py-4" : "px-6 py-4"}
            onClick={() => handleListItemClick(3)}
          >
            Change Log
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

export default TasksBuilder;

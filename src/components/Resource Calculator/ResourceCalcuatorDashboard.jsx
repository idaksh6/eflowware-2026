import React, { useState } from "react";
import DirectResource from "./DirectResource";
import TransactVolume from "./TransactVolume";
import ResourceInvolve from "./ResourceInvolve";
import ResourceNeed from "./ResourceNeed";
import ActivityBased from "./ActivityBased";

function ResourceCalculatorDashboard({ project }) { // Receive the project prop
  const [activeIndex, setActiveIndex] = useState(0);

  const handleListItemClick = (index) => {
    setActiveIndex(index);
  };

  const handleNav = () => {
    switch (activeIndex) {
      case 0:
        return <DirectResource />;

      case 1:
        return <TransactVolume />;

      case 2:
        return <ResourceInvolve />;

      case 3:
        return <ResourceNeed />;

      case 4:
        return <ActivityBased />;

      default:
        return null;
    }
  };

  return (
    <div className="container m-auto py-4 bg-[#F4F4F4] my-11 rounded-lg px-5">
      <h2 className="text-xl font-semibold mb-4">
        {project.ProjectId}: {project.title} {/* Display the project name */}
      </h2>
      
      <nav className="text-black flex justify-between items-center mb-4 text-base border-b border-b-[#DEE2E6] overflow-x-auto ">
        <ul className="flex gap-6 cursor-pointer task_builder">
          <li
            className={activeIndex === 0 ? "active px-6 py-4" : "px-6 py-4"}
            onClick={() => handleListItemClick(0)}
          >
            Direct Resource
          </li>

          <li
            className={activeIndex === 1 ? "active px-6 py-4" : "px-6 py-4"}
            onClick={() => handleListItemClick(1)}
          >
            Transact Volume
          </li>

          <li
            className={activeIndex === 2 ? "active px-6 py-4" : "px-6 py-4"}
            onClick={() => handleListItemClick(2)}
          >
            Resource Involve
          </li>
          <li
            className={activeIndex === 3 ? "active px-6 py-4" : "px-6 py-4"}
            onClick={() => handleListItemClick(3)}
          >
            Resource Need
          </li>
          <li
            className={activeIndex === 4 ? "active px-6 py-4" : "px-6 py-4"}
            onClick={() => handleListItemClick(4)}
          >
            Activity Based
          </li>
        </ul>
      </nav>
      
      {handleNav()}
    </div>
  );
}

export default ResourceCalculatorDashboard;

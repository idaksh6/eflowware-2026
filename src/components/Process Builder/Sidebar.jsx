import React from "react";
import ProjectCard from "./ProjectCard";

function Sidebar({ toggleSidebar, isCollapsed }) {
  return (
    <div className={`rounded-xl custom-left-shadow transition-all duration-300 ease-in-out`}>
      {/* Header with Toggle Button */}
      <div className="bg-black flex py-[18px] px-4 justify-between gap-2 rounded-tl-xl">
        <span className="text-white text-xl font-medium">
          {isCollapsed ? "PB" : "Process Builder"}
        </span>
        {/* Toggle Menu */}
        <img
          src="/assets/ProcessBuilder/ToogleMenu.png"
          alt="Toggle Menu"
          className="cursor-pointer"
          onClick={toggleSidebar}
        />
      </div>

      {/* Sidebar Content: Hidden on Mobile when Collapsed */}
      <div
        className={`bg-[#F4F4F4] px-3 py-4 h-[760px] overflow-y-scroll process_builder_sidebar rounded-bl-xl 
        ${isCollapsed ? "hidden" : ""} lg:block`}  // lg:block keeps it visible on desktop
      >
        <div>
          <ProjectCard isCollapsed={isCollapsed} />
        </div>
      </div>
    </div>
  );
}

export default Sidebar;

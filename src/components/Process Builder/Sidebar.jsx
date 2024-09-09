import React from "react";
import ProjectCard from "./ProjectCard";

function Sidebar() {
  return (
    <div className="rounded-xl custom-left-shadow ">
      <div className="bg-black flex py-[18px] px-4 justify-between gap-2 rounded-tl-xl">
        <span className="text-white text-xl font-medium">Process Builder</span>
        <img src="/assets/ProcessBuilder/ToogleMenu.png" alt="" />
      </div>
      <div className="bg-[#F4F4F4] px-3 py-4 h-[760px] overflow-y-scroll process_builder_sidebar rounded-bl-xl">
        <div className="">
          <ProjectCard />
        </div>
      </div>
    </div>
  );
}

export default Sidebar;

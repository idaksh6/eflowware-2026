import React from "react";
import Sidebar from "./Sidebar";
import ProcessBody from "./ProcessBody";

function ProcessBuilderDashBoard() {
  return (
    <div className="flex lg:flex-row flex-col 2xl:px-0 px-5">
      <div className="2xl:w-[26%] lg:w-[32%] w-full">
        <Sidebar />
      </div>
      <div className="2xl:w-[74%] lg:w-[58%] w-full bg-white shadow-xl rounded-br-xl">
        <ProcessBody />
      </div>
    </div>
  );
}

export default ProcessBuilderDashBoard;

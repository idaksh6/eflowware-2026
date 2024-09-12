import React from "react";
import Sidebar from "./Sidebar";
import ProcessBody from "./ProcessBody";

function ProcessBuilderDashBoard() {
  return (
    <div className="flex ">
      <div className="w-[27%]">
        <Sidebar />
      </div>
      <div className="w-[73%] bg-white shadow-xl rounded-br-xl">
        <ProcessBody />
      </div>
    </div>
  );
}

export default ProcessBuilderDashBoard;

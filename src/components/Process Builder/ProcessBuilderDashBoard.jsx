import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import ProcessBody from "./ProcessBody";

function ProcessBuilderDashBoard() {
  // Set default collapsed state based on screen size
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth < 1024; // Collapse sidebar by default for mobile
    }
    return false;
  });

  // Function to toggle sidebar collapse
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  useEffect(() => {
    // Optional: Update sidebar collapse state on window resize
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarCollapsed(true);
      } else {
        setIsSidebarCollapsed(false);
      }
    };

    window.addEventListener("resize", handleResize);
    
    // Cleanup the resize event listener on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="flex lg:flex-row flex-col 2xl:px-0 px-5 transition-all duration-300 ease-in-out">
      {/* Sidebar */}
      <div
        className={`transition-all duration-300 ease-in-out ${
          isSidebarCollapsed ? "2xl:w-[8%] lg:w-[12%]" : "2xl:w-[26%] lg:w-[32%]"
        } w-full`}
      >
        <Sidebar toggleSidebar={toggleSidebar} isCollapsed={isSidebarCollapsed} />
      </div>

      {/* Process Body */}
      <div
        className={`transition-all duration-300 ease-in-out bg-white shadow-xl rounded-br-xl ${
          isSidebarCollapsed ? "2xl:w-[92%] lg:w-[88%]" : "2xl:w-[74%] lg:w-[68%]"
        } w-full`}
      >
        <ProcessBody />
      </div>
    </div>
  );
}

export default ProcessBuilderDashBoard;

import React from "react";
import { IoTimer } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";

export const ResourceNeedSubTask = ({ subTasks }) => {
  return (
    <AnimatePresence>
      <div className="w-full mb-2">
        <div className="min-w-max overflow-x-auto custom-scrollbar">
          <div className="flex">
            <div className="w-[56.5px] sticky z-10 bg-white">
              {subTasks.length > 0 && (
                <img
                  src="assets/main/straight-line.png"
                  alt="Straight Arrow"
                  className="h-10 mx-auto"
                />
              )}
            </div>
          </div>

          <div className="flex">
            <div className="w-[56.5px] sticky z-10 bg-white">
              {subTasks.length > 0 && (
                <img
                  src="assets/main/straight-line.png"
                  alt="Straight Arrow"
                  className="h-10 mx-auto"
                />
              )}
            </div>

            <div className="w-[70px] p-2 text-left text-sm font-medium sticky left-[56px] z-10 bg-[#F0FCFF] border border-[#DEE2E6]">
              Code
            </div>
            <div className="w-[300px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              Resource Name
            </div>
            <div className="w-[150px] p-2 text-left text-sm font-medium border border-[#DEE2E6] text-[#FF0000] bg-[#F0FCFF]">
              UOM
            </div>
            <div className="w-[100px] p-2 text-left text-sm font-medium border border-[#DEE2E6] text-[#FF0000] bg-[#F0FCFF]">
              AVG Vol
            </div>
            <div className="w-[100px] p-2 text-left text-sm font-medium border border-[#DEE2E6] text-[#FF0000] bg-[#F0FCFF]">
              MID Vol
            </div>
            <div className="w-[100px] p-2 text-left text-sm font-medium border border-[#DEE2E6] text-[#FF0000] bg-[#F0FCFF]">
              MAX Vol
            </div>
            <div className="w-[150px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF] ml-2">
              UOM
            </div>
            <div className="w-[100px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              AVG Vol
            </div>
            <div className="w-[100px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              Mid Vol
            </div>
            <div className="w-[100px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              MAX Vol
            </div>
          </div>
          {subTasks.map((subTask, index) => (
            <div key={subTask.id} className="flex -t">
              <div className="w-[56px] relative pl-[27.6px] pt-0 pb-0 flex justify-center items-start sticky left-0 z-10 bg-white">
                <img
                  src={`assets/main/${
                    index === subTasks.length - 1
                      ? "straight-right-arrow.png"
                      : "right-and-down-arrow.png"
                  }`}
                  alt="Arrow"
                  className={`h-[${
                    index === subTasks.length - 1 ? "2rem" : "65px"
                  }]`}
                  style={{
                    height: index === subTasks.length - 1 ? "2rem" : "65px",
                  }}
                />
              </div>
              <div className="w-[70px] p-3 text-sm sticky left-[56px] z-10 bg-white border border-[#DEE2E6]">
                {subTask.code}
              </div>
              <div className="w-[300px] p-3 text-sm border border-[#DEE2E6]">
                {subTask.motionDetails}
              </div>
              <div className="text-[#FF0000] w-[150px] p-2 text-left text-sm border border-[#DEE2E6]">
                {subTask.uom}
              </div>
              <div className="text-[#FF0000] w-[100px] p-2 text-left text-sm border border-[#DEE2E6]">
                {subTask.avgVol}
              </div>
              <div className="text-[#FF0000] w-[100px] p-2 text-left text-sm border border-[#DEE2E6]">
                {subTask.midVol}
              </div>
              <div className="text-[#FF0000] w-[100px] p-2 text-left text-sm border border-[#DEE2E6]">
                {subTask.maxVol}
              </div>
              <div className="text-[#FF0000] w-[150px] p-2 text-left text-sm border border-[#DEE2E6] ml-2">
                {subTask.uom2}
              </div>
              <div className="text-[#FF0000] w-[100px] p-2 text-left text-sm border border-[#DEE2E6]">
                {subTask.avgVol2}
              </div>
              <div className="text-[#FF0000] w-[100px] p-2 text-left text-sm border border-[#DEE2E6]">
                {subTask.midVol2}
              </div>
              <div className="text-[#FF0000] w-[100px] p-2 text-left text-sm border border-[#DEE2E6]">
                {subTask.maxVol2}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatePresence>
  );
};

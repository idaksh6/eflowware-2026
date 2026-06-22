import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../../styles/globals.css";

export const ResourceCaluculatorDirectResourceSubTask = ({ subTasks }) => {
  return (
    <AnimatePresence>
      <div className="w-full ">
        <div className="min-w-max overflow-x-auto custom-scrollbar mb-2">
          <div className="flex ">
            <div className="w-[56.5px] sticky  z-10 bg-white ">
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
            <div className="w-[56.5px] sticky  z-10 bg-white">
              {subTasks.length > 0 && (
                <img
                  src="assets/main/straight-line.png"
                  alt="Straight Arrow"
                  className="h-10 mx-auto"
                />
              )}
            </div>
            <div className="w-[75px] p-2 text-left text-sm font-medium  sticky left-[56px] z-10 bg-[#F0FCFF] border border-[#DEE2E6]">
              Code
            </div>
            <div className="w-[310px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              Motion Details
            </div>
            <div className="w-[90px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              UOM
            </div>
            <div className="w-[90px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              WH/Day
            </div>
            <div className="w-[90px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              Rest/Day
            </div>
            <div className="w-[90px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              WD/Year
            </div>
            <div className="w-[90px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              VD/Year
            </div>
            <div className="w-[90px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              ASD/Year
            </div>
            <div className="w-[90px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              TMH/Year
            </div>
            <div className="w-[90px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              AH/Day
            </div>
          </div>
          {subTasks.map((subTask, index) => (
            <div key={subTask.id} className="flex -t ">
              <div className="w-[56.5px] relative pl-[27.6px] pt-0 pb-0 flex justify-center items-start sticky left-0 z-10 bg-white">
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
              <div className="w-[75px] p-3 text-sm sticky left-[56px] z-10 bg-white  border border-[#DEE2E6]">
                {subTask.code}
              </div>
              <div className="w-[310px] p-3 text-sm  border border-[#DEE2E6]">
                {subTask.motionDetails}
              </div>
              <div className="w-[90px] p-3  text-sm  border border-[#DEE2E6]">
                {subTask.uom}
              </div>
              <div className="w-[90px] p-3  text-sm  border border-[#DEE2E6]">
                {subTask.whDay}
              </div>
              <div className="w-[90px] p-3  text-sm  border border-[#DEE2E6]">
                {subTask.restDay}
              </div>
              <div className="w-[90px] p-3  text-sm  border border-[#DEE2E6]">
                {subTask.wdYear}
              </div>
              <div className="w-[90px] p-3  text-sm  border border-[#DEE2E6]">
                {subTask.vdDay}
              </div>
              <div className="w-[90px] p-3  text-sm  border border-[#DEE2E6]">
                {subTask.asdYear}
              </div>
              <div className="w-[90px] p-3  text-sm  border border-[#DEE2E6] text-[#9E9D9D]">
                {subTask.tmhYear}
              </div>
              <div className="w-[90px] p-3  text-sm  border border-[#DEE2E6] text-[#9E9D9D]">
                {subTask.ahDay}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatePresence>
  );
};

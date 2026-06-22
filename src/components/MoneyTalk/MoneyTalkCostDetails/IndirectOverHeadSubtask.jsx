import React from "react";
import { IoTimer } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";
import "../../../styles/globals.css";

export const IndirectOverHeadSubtask = ({ subTasks }) => {
  return (
    <AnimatePresence>
      <div className="">
        <div className="flex">
          <div className="w-[56.5px] z-10 bg-white ml-[4px]">
            {subTasks.length > 0 && (
              <img
                src="assets/main/straight-line.png"
                alt="Straight Arrow"
                className="h-10 mx-auto"
              />
            )}
          </div>
        </div>

        {subTasks.map((subTask, index) => (
          <div key={subTask.id} className="flex -t ml-[4px]">
            <div className="w-[56px] relative pl-[27.6px] pt-0 pb-0 flex justify-center items-start left-0 z-10 bg-white">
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

            <div className="w-[403px] p-3 text-sm border border-[#DEE2E6]">
              {subTask.costDetails}
            </div>
            <div className="w-[146.5px] p-2 text-left text-sm font-medium left-[56px] z-10 border border-[#DEE2E6] ml-3">
              {subTask.unit_cost}
            </div>
            <div className="w-[146.5px] p-2 text-left text-sm font-medium left-[56px] z-10 border border-[#DEE2E6]">
              {subTask.uom}
            </div>

            {/* Average Volume */}
            <div className="w-[120px] text-gray p-2 text-left text-sm font-medium left-[56px] z-10 border border-[#DEE2E6] ml-3">
              {subTask.whDay}
            </div>
            <div className="w-[120px] text-gray p-2 text-left text-sm font-medium left-[56px] z-10 border border-[#DEE2E6]">
              {subTask.restDay}
            </div>

            {/* Medium Volume */}
            <div className="w-[120px] text-gray p-2 text-left text-sm font-medium left-[56px] z-10 border border-[#DEE2E6] ml-3">
              {subTask.wdYear}
            </div>
            <div className="w-[120px] text-gray p-2 text-left text-sm font-medium left-[56px] z-10 border border-[#DEE2E6]">
              {subTask.vdDay}
            </div>

            {/* Maximum Volume */}
            <div className="w-[120px] text-gray p-2 text-left text-sm font-medium left-[56px] z-10 border border-[#DEE2E6] ml-3">
              {subTask.asdYear}
            </div>
            <div className="w-[120px] text-gray p-2 text-left text-sm font-medium left-[56px] z-10 border border-[#DEE2E6]">
              {subTask.tmhYear}
            </div>
          </div>
        ))}
      </div>
    </AnimatePresence>
  );
};

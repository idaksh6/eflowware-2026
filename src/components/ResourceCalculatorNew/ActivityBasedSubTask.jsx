import React from "react";
import { IoTimer } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";

export const ActivityBasedSubTask = ({ subTasks }) => {
  return (
    <AnimatePresence>
      <div className="mb-2">
        <div className="flex">
          <div className="w-[56.5px]   z-10 bg-white ml-[4px]">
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
          <div className="w-[56.5px]  z-10 bg-white ml-[4px]">
            {subTasks.length > 0 && (
              <img
                src="assets/main/straight-line.png"
                alt="Straight Arrow"
                className="h-10 mx-auto"
              />
            )}
          </div>

          <div className="w-[400px] p-2 text-left text-sm font-medium   left-[56px] z-10 bg-[#F0FCFF] border border-[#DEE2E6]">
            Process
          </div>
          <div className="text-[#FF0000] w-[180px] p-2 text-left text-sm font-medium   left-[56px] z-10 bg-[#F0FCFF] border border-[#DEE2E6] ml-3">
            Res - Hours
          </div>
          <div className="w-[180px] p-2 text-left text-sm font-medium   left-[56px] z-10 bg-[#F0FCFF] border border-[#DEE2E6]">
            Allocated Qty
          </div>

          <div className="text-[#FF0000] w-[180px] p-2 text-left text-sm font-medium   left-[56px] z-10 bg-[#F0FCFF] border border-[#DEE2E6] ml-3">
            Res - Hours
          </div>
          <div className="w-[180px] p-2 text-left text-sm font-medium   left-[56px] z-10 bg-[#F0FCFF] border border-[#DEE2E6]">
            Allocated Qty
          </div>

          <div className="text-[#FF0000] w-[180px] p-2 text-left text-sm font-medium   left-[56px] z-10 bg-[#F0FCFF] border border-[#DEE2E6] ml-3">
            Res - Hours
          </div>
          <div className="w-[180px] p-2 text-left text-sm font-medium   left-[56px] z-10 bg-[#F0FCFF] border border-[#DEE2E6]">
            Allocated Qty
          </div>
        </div>
        {subTasks.map((subTask, index) => (
          <div key={subTask.id} className="flex -t ml-[4px]">
            <div className="w-[56px] relative pl-[27.6px] pt-0 pb-0 flex justify-center items-start  left-0 z-10 bg-white">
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

            <div className="w-[400px] p-3 text-sm  border border-[#DEE2E6]">
              {subTask.motionDetails}
            </div>
            <div className="text-[#FF0000] w-[180px] p-2 text-left text-sm font-medium   left-[56px] z-10  border border-[#DEE2E6] ml-3">
              21.88
            </div>
            <div className="w-[180px] p-2 text-left text-sm font-medium   left-[56px] z-10 border border-[#DEE2E6]">
              3.79
            </div>

            <div className="text-[#FF0000] w-[180px] p-2 text-left text-sm font-medium   left-[56px] z-10 border border-[#DEE2E6] ml-3">
              21.88
            </div>
            <div className="w-[180px] p-2 text-left text-sm font-medium   left-[56px] z-10 border border-[#DEE2E6]">
              3.79
            </div>

            <div className="text-[#FF0000] w-[180px] p-2 text-left text-sm font-medium   left-[56px] z-10 border border-[#DEE2E6] ml-3">
              21.88
            </div>
            <div className="w-[180px] p-2 text-left text-sm font-medium   left-[56px] z-10 border border-[#DEE2E6]">
              3.79
            </div>
          </div>
        ))}
      </div>
    </AnimatePresence>
  );
};

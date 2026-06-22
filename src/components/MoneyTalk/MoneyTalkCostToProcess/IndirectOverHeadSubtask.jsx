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
          <div key={subTask.id} className="flex -t ml-[4px] ">
            <div className="min-w-[56px] relative pl-[27.6px] pt-0 pb-0 flex justify-center items-start left-0 z-10 bg-white">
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

            <div className="min-w-[555px] h-12 p-3 text-sm border border-[#DEE2E6] mt-2">
              {subTask.costDetails}
            </div>
            <div className="min-w-[146.5px] h-12 text-gray p-2 text-left text-sm font-medium left-[56px] z-10 border border-[#DEE2E6] mt-2">
              <div className=" h-[30px] bg-[#EEEEEE]"></div>
            </div>
            <div className="min-w-[146.5px] h-12 text-gray p-2 text-left text-sm font-medium left-[56px] z-10 border border-[#DEE2E6] mt-2">
              <div className=" h-[30px] bg-[#EEEEEE]"></div>
            </div>

            <div className="min-w-[146.5px] h-12 text-gray p-2 text-left text-sm font-medium left-[56px] z-10 border border-[#DEE2E6] mt-2">
              <div className=" h-[30px] bg-[#ED7D31]"></div>
            </div>

            <div className="min-w-[146.5px] h-12  text-gray p-2 text-left text-sm font-medium left-[56px] z-10 border border-[#DEE2E6] mt-2">
              <div className=" h-[30px] bg-[#ED7D31]"></div>
            </div>

            <div className="min-w-[146.5px] h-12 text-gray p-2 text-left text-sm font-medium left-[56px] z-10 border border-[#DEE2E6] mt-2">
              <div className=" h-[30px] bg-[#EEEEEE]"></div>
            </div>
            <div className="min-w-[146.5px] h-12 text-gray p-2 text-left text-sm font-medium left-[56px] z-10 border border-[#DEE2E6] mt-2">
              <div className=" h-[30px] bg-[#EEEEEE]"></div>
            </div>

            <div className="min-w-[146.5px] h-12 text-gray p-2 text-left text-sm font-medium left-[56px] z-10 border border-[#DEE2E6]">
              <div className=" h-[30px] bg-[#EEEEEE]"></div>
            </div>
          </div>
        ))}
      </div>
    </AnimatePresence>
  );
};

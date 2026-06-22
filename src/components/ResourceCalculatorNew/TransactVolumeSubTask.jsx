import React from "react";
import { IoTimer } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";

export const TransactVolumeSubTask = ({ subTasks }) => {
  return (
    <AnimatePresence>
      <div className="w-full mb-2">
        <div className="min-w-max overflow-x-auto custom-scrollbar">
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
          </div>
          <div className="flex">
            <div className="w-[56.5px] sticky  z-10 bg-white ">
              {subTasks.length > 0 && (
                <img
                  src="assets/main/straight-line.png"
                  alt="Straight Arrow"
                  className="h-10 mx-auto"
                />
              )}
            </div>
            <div className="w-[300px] sticky  z-10 bg-white "></div>
            <div className="w-[100px] sticky  z-10 bg-white "></div>
            <div className="w-[240px] sticky  z-10 rounded-tl-xl rounded-tr-xl bg-[#F0FCFF] border border-[#DEE2E6] font-medium text-center p-2">
              Monthly Volume
            </div>
            <div className="w-[240px] sticky  z-10 rounded-tl-xl rounded-tr-xl bg-[#F0FCFF] border border-[#DEE2E6] text-center font-medium p-2 ml-2">
              Weekly Distribution
            </div>
            <div className="w-[160px] sticky z-10 rounded-tl-xl rounded-tr-xl bg-[#F0FCFF] border border-[#DEE2E6] text-center font-medium p-2 ml-2 bg-[#FF0000] text-white">
              Monthly
            </div>
            <div className="w-[160px] sticky z-10 rounded-tl-xl rounded-tr-xl bg-[#F0FCFF] border border-[#DEE2E6] text-center font-medium p-2 ml-2 bg-[#FF0000] text-white">
              Weekly
            </div>
            <div className="w-[160px] sticky z-10 rounded-tl-xl rounded-tr-xl bg-[#F0FCFF] border border-[#DEE2E6] text-center font-medium p-2 ml-2 bg-[#FF0000] text-white">
              Daily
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

            <div className="w-[300px] p-2 text-left text-sm font-medium  sticky left-[56px] z-10 bg-[#F0FCFF] border border-[#DEE2E6]">
              Resource Name
            </div>
            <div className="w-[100px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              UOM
            </div>
            <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              M1
            </div>
            <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              M2
            </div>
            <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              M3
            </div>

            <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF] ml-2">
              WK1
            </div>
            <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              WK2
            </div>
            <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              WK3
            </div>

            <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF] ml-2">
              Max
            </div>
            <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              Avg
            </div>

            <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF] ml-2">
              Max
            </div>
            <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              Avg
            </div>

            <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF] ml-2">
              Max
            </div>
            <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] bg-[#F0FCFF]">
              Avg
            </div>
          </div>
          {subTasks.map((subTask, index) => (
            <div key={subTask.id} className="flex -t ">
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
              <div className="w-[300px] p-3 text-sm sticky left-[56px] z-10 bg-white  border border-[#DEE2E6]">
                {subTask.code}
              </div>
              <div className="w-[100px] p-3 text-sm  border border-[#DEE2E6]">
                {subTask.motionDetails}
              </div>
              <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6]">
                {subTask.m1}
              </div>
              <div className="w-[80px] p-2 text-left text-sm  font-medium border border-[#DEE2E6]">
                {subTask.m2}
              </div>
              <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6]">
                {subTask.m3}
              </div>
              <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] ml-2">
                {subTask.wk1}%
              </div>
              <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] ">
                {subTask.wk2}%
              </div>
              <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] ">
                {subTask.wk3}%
              </div>
              <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] ml-2">
                {subTask.monthlyMax}
              </div>
              <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] ">
                {subTask.monthlyAvg}
              </div>
              <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] ml-2">
                {subTask.weeklyMax}
              </div>
              <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] ">
                {subTask.weeklyAvg}
              </div>
              <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] ml-2">
                {subTask.dailyMax}
              </div>
              <div className="w-[80px] p-2 text-left text-sm font-medium border border-[#DEE2E6] ">
                {subTask.dailyAvg}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatePresence>
  );
};

import React, { useState, useEffect, useCallback, useRef } from "react";
import { Reorder, motion } from "framer-motion";

const MotionDetail = ({
  expandedGroupId,
  group,
  motionDetails,
  loadingDetails,
  fetchMotionDetails,
}) => {
  return (
    <>
      {expandedGroupId === group.id && (
        <motion.div
          className="bg-gray-100 w-full overflow-auto"
          layout // Automatically animate layout changes
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }} // Control the speed of the transition
        >
          {loadingDetails ? (
            <div></div>
          ) : (
            <table
              className={`w-full text-[15px] min-w-max ${
                motionDetails.length == 0 ? "ml-8" : ""
              }`}
            >
              <thead className="bg-[#F0FCFF]">
                <tr className="pt-0 pb-0 border-t-[0px] border-b-[0px]">
                  <th className="bg-white ml-[29px]">
                    {motionDetails.length > 0 && (
                      <img
                        src="assets/main/straight-line.png"
                        alt="Straight Arrow"
                        className="h-10 mx-auto"
                      />
                    )}
                  </th>
                  <th
                    className="text-left bg-white"
                    style={{
                      borderTop: "1px solid white",
                      borderLeft: "1px solid white",
                    }}
                  ></th>
                  <th
                    className="text-left bg-white"
                    style={{
                      borderTop: "1px solid white",
                      borderLeft: "1px solid white",
                    }}
                  ></th>
                  {Array.from({ length: 8 }, (_, index) => (
                    <th
                      key={index}
                      className="bg-white text-left"
                      style={{
                        borderTop: "1px solid white",
                        borderLeft: "1px solid white",
                      }}
                    ></th>
                  ))}
                </tr>

                <tr className="pt-0 pb-0 border-t-[0px] border-b-[0px]">
                  <th className="bg-white pt-0 pb-0 ml-[27px] ">
                    {motionDetails.length > 0 && (
                      <img
                        src="assets/main/straight-line.png"
                        alt="Straight Arrow"
                        className="h-10 mx-auto"
                      />
                    )}
                  </th>
                  <th className="p-2 text-left border border-[#DEE2E6] text-sm font-medium">
                    Motion details
                  </th>
                  <th className="p-2 border border-[#DEE2E6] text-left text-sm font-medium">
                    AVG (sec)
                  </th>
                  {Array.from({ length: 8 }, (_, index) => (
                    <th
                      key={index}
                      className="p-2 border border-[#DEE2E6] text-left text-sm font-medium"
                    >
                      Time {index + 1}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {motionDetails.map((detail, index) => (
                  <tr key={index} className="">
                    <td className="relative pl-[30px] pt-0 pb-0 flex justify-center items-start ">
                      <img
                        src={`assets/main/${
                          index === motionDetails.length - 1
                            ? "straight-right-arrow.png"
                            : "right-and-down-arrow.png"
                        }`}
                        alt="Arrow"
                        className={`h-[${
                          index === motionDetails.length - 1 ? "2rem " : "51px"
                        }]`}
                      />
                    </td>
                    <td className="p-3 border border-[#DEE2E6] text-sm">
                      {detail.title || ""}
                    </td>
                    <td className="p-3 border border-[#DEE2E6] text-sm">
                      {detail.avg || ""}
                    </td>
                    {Array.from({ length: 8 }, (_, timeIndex) => (
                      <td
                        key={timeIndex}
                        className="p-3 border border-[#DEE2E6] text-sm"
                      >
                        {Array.isArray(detail.times) &&
                        timeIndex < detail.times.length
                          ? detail.times[timeIndex]
                          : ""}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td></td>
                  <td colSpan="11" className="p-3 border border-[#DEE2E6]">
                    <div className="flex justify-end">
                      <button className="flex items-center space-x-2 text-sm md:text-base font-normal">
                        <img
                          src="assets/main/plus-icon.png"
                          alt="Add Motion Icon"
                          className="w-4 h-4 md:w-5 md:h-5"
                        />
                        <span>Add Motion</span>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          )}
        </motion.div>
      )}
    </>
  );
};

export default MotionDetail;

import React from "react";

const MotionDetailsComponent = ({ motionDetails }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-[15px] min-w-max">
        <thead className="bg-[#F0FCFF]">
          <tr className="border border-[#DEE2E6]">
            <th className="p-2 text-left border border-[#DEE2E6]">
              Motion details
            </th>
            <th className="p-2 border border-[#DEE2E6] text-left">AVG (sec)</th>
            {Array.from({ length: 8 }, (_, index) => (
              <th key={index} className="p-2 border border-[#DEE2E6] text-left">
                Time {index + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {motionDetails.map((detail, index) => (
            <tr key={index} className="border border-[#DEE2E6]">
              <td className="p-3 border border-[#DEE2E6]">
                {detail.detail || ""}
              </td>
              <td className="p-3 border border-[#DEE2E6]">
                {detail.avg || ""}
              </td>
              {Array.from({ length: 8 }, (_, timeIndex) => (
                <td key={timeIndex} className="p-3 border border-[#DEE2E6]">
                  {detail.times[timeIndex] || ""}
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <td colSpan="10" className="p-3 border border-[#DEE2E6]">
              <div className="flex justify-end">
                <button className="flex items-center space-x-2 text-sm md:text-base">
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
    </div>
  );
};

export default MotionDetailsComponent;

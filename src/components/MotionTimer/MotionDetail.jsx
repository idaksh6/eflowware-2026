import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MotionDetail = ({
  expandedGroupId,
  group,
  motionDetails,
  loadingDetails,
  updateMotionDetails, // New prop to handle updates
  setMotionDetails,
}) => {
  const [editingCell, setEditingCell] = useState(null); // Track the currently edited cell
  const [newValue, setNewValue] = useState(""); // Hold the new value

  const handleDoubleClick = (rowIndex, cellType, timeIndex = null) => {
    setEditingCell({ rowIndex, cellType, timeIndex });
    if (cellType === "times") {
      setNewValue(motionDetails[rowIndex].times[timeIndex] || "");
    } else {
      setNewValue(motionDetails[rowIndex][cellType] || "");
    }
  };

  const handleSave = (rowIndex, cellType, timeIndex = null) => {
    const updatedDetails = [...motionDetails];

    if (cellType === "times") {
      updatedDetails[rowIndex].times[timeIndex] = newValue;
    } else {
      updatedDetails[rowIndex][cellType] = newValue;
    }

    updateMotionDetails(updatedDetails); // Update the motionDetails with new data
    setEditingCell(null); // Exit edit mode
  };

  const handleInputChange = (e) => {
    setNewValue(e.target.value);
  };

  const handleKeyPress = (e, rowIndex, cellType, timeIndex) => {
    if (e.key === "Enter") {
      handleSave(rowIndex, cellType, timeIndex);
    }
  };

  // Function to add a new empty motion row
  const handleAddNewMotionRow = () => {
    const newMotionRow = {
      id: `new-${Date.now()}`,
      title: "New Motion Detail", // Empty string for new detail
      avg: "", // Empty string for avg
      times: Array(8).fill(""), // Empty strings for times (assuming 8 time slots)
    };
    const updatedMotionDetails = [...motionDetails, newMotionRow]; // Append new row
    setMotionDetails(updatedMotionDetails); // Update state with new row
  };

  return (
    <AnimatePresence>
      {expandedGroupId === group.id && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="bg-gray-100 w-full overflow-hidden overflow-x-auto min-w-[400px]"
        >
          {loadingDetails ? (
            <div></div>
          ) : (
            <table
              className={`w-full  min-w-max ${
                motionDetails.length === 0 ? "ml-8" : ""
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
                  <th className="text-left bg-white"></th>
                  <th className="text-left bg-white"></th>
                  {Array.from({ length: 8 }, (_, index) => (
                    <th key={index} className="bg-white text-left"></th>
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
                {motionDetails.map((detail, rowIndex) => (
                  <tr key={rowIndex}>
                    <td className="relative pl-[30px] pt-0 pb-0 flex justify-center items-start">
                      <img
                        src={`assets/main/${
                          rowIndex === motionDetails.length - 1
                            ? "straight-right-arrow.png"
                            : "right-and-down-arrow.png"
                        }`}
                        alt="Arrow"
                        className={`h-[${
                          rowIndex === motionDetails.length - 1
                            ? "2rem "
                            : "51px"
                        }]`}
                      />
                    </td>
                    {/* Motion details */}
                    <td
                      className="p-3 border border-[#DEE2E6] text-sm"
                      onDoubleClick={() => handleDoubleClick(rowIndex, "title")}
                    >
                      {editingCell?.rowIndex === rowIndex &&
                      editingCell.cellType === "title" ? (
                        <input
                          type="text"
                          value={newValue}
                          onChange={handleInputChange}
                          onBlur={() => handleSave(rowIndex, "title")}
                          onKeyPress={(e) =>
                            handleKeyPress(e, rowIndex, "title")
                          }
                          autoFocus
                          style={{ width: "300px", height: "25px" }}
                        />
                      ) : (
                        detail.title || ""
                      )}
                    </td>
                    {/* AVG */}
                    <td
                      className="p-3 border border-[#DEE2E6] text-sm"
                      onDoubleClick={() => handleDoubleClick(rowIndex, "avg")}
                    >
                      {editingCell?.rowIndex === rowIndex &&
                      editingCell.cellType === "avg" ? (
                        <input
                          type="text"
                          value={newValue}
                          onChange={handleInputChange}
                          onBlur={() => handleSave(rowIndex, "avg")}
                          onKeyPress={(e) => handleKeyPress(e, rowIndex, "avg")}
                          autoFocus
                          style={{ width: "50px", height: "25px" }}
                        />
                      ) : (
                        detail.avg || ""
                      )}
                    </td>
                    {/* Time values */}
                    {Array.from({ length: 8 }, (_, timeIndex) => (
                      <td
                        key={timeIndex}
                        className="p-3 border border-[#DEE2E6] text-sm"
                        onDoubleClick={() =>
                          handleDoubleClick(rowIndex, "times", timeIndex)
                        }
                      >
                        {editingCell?.rowIndex === rowIndex &&
                        editingCell.cellType === "times" &&
                        editingCell.timeIndex === timeIndex ? (
                          <input
                            type="text"
                            value={newValue}
                            onChange={handleInputChange}
                            onBlur={() =>
                              handleSave(rowIndex, "times", timeIndex)
                            }
                            onKeyPress={(e) =>
                              handleKeyPress(e, rowIndex, "times", timeIndex)
                            }
                            autoFocus
                            style={{ width: "50px", height: "25px" }}
                          />
                        ) : Array.isArray(detail.times) &&
                          timeIndex < detail.times.length ? (
                          detail.times[timeIndex]
                        ) : (
                          ""
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td></td>
                  <td colSpan="11" className="p-3 border border-[#DEE2E6]">
                    <div className="flex justify-end">
                      <button
                        className="flex items-center space-x-2 text-sm md:text-base font-normal"
                        onClick={handleAddNewMotionRow}
                      >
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
    </AnimatePresence>
  );
};

export default MotionDetail;

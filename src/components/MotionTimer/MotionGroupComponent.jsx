import React, { useState, useEffect, useRef } from "react";
import { Reorder } from "framer-motion";
import MotionDetailsComponent from "./MotionDetailsComponent";
import { CiSquarePlus, CiSquareMinus } from "react-icons/ci";

const MotionGroupComponent = ({
  motionGroups: initialMotionGroups,
  expandedRow,
  onRowClick,
  motionDetails,
  onAddMotionGroup,
}) => {
  const [motionGroups, setMotionGroups] = useState(initialMotionGroups || []);
  const [expandedRows, setExpandedRows] = useState({});
  const [selectedRow, setSelectedRow] = useState(null);
  const [contextMenu, setContextMenu] = useState({
    visible: false,
    top: 0,
    left: 0,
  });
  const tableContainerRef = useRef(null);
  const contextMenuRef = useRef(null);

  useEffect(() => {
    console.log("Initial motion groups:", initialMotionGroups);
    setMotionGroups(initialMotionGroups || []);
  }, [initialMotionGroups]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        tableContainerRef.current &&
        !tableContainerRef.current.contains(event.target) &&
        contextMenuRef.current &&
        !contextMenuRef.current.contains(event.target)
      ) {
        setContextMenu({ visible: false, top: 0, left: 0 });
        setSelectedRow(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleRowClick = (row) => {
    setExpandedRows((prev) => ({
      ...prev,
      [row.slNo]: !prev[row.slNo],
    }));
    onRowClick(row);
  };

  const handleRightClick = (e, row) => {
    e.preventDefault();
    setSelectedRow(row);

    if (tableContainerRef.current) {
      const rect = tableContainerRef.current.getBoundingClientRect();
      setContextMenu({
        visible: true,
        top: e.clientY - rect.top,
        left: e.clientX - rect.left,
      });
    }
  };

  const handleContextMenuOption = (option) => {
    if (selectedRow) {
      const index = motionGroups.findIndex((r) => r.slNo === selectedRow.slNo);
      const newMotionGroups = [...motionGroups];

      if (option === "Insert Above" && index > 0) {
        [newMotionGroups[index], newMotionGroups[index - 1]] = [
          newMotionGroups[index - 1],
          newMotionGroups[index],
        ];
        setMotionGroups(newMotionGroups);
      } else if (option === "Insert Below" && index < motionGroups.length - 1) {
        [newMotionGroups[index], newMotionGroups[index + 1]] = [
          newMotionGroups[index + 1],
          newMotionGroups[index],
        ];
        setMotionGroups(newMotionGroups);
      } else if (option === "Delete") {
        setMotionGroups(
          motionGroups.filter((r) => r.slNo !== selectedRow.slNo)
        );
      }
    }
    setContextMenu({ visible: false, top: 0, left: 0 });
    setSelectedRow(null);
  };

  return (
    <div className="p-3 mb-5 overflow-x-auto relative" ref={tableContainerRef}>
      <div className="min-w-full">
        <table className="w-full border border-[#DEE2E6] table-auto">
          <thead>
            <tr className="border border-[#DEE2E6]">
              <th className="p-3 text-left border border-[#DEE2E6] w-1/12">
                SL.NO.
              </th>
              <th className="p-3 text-left border border-[#DEE2E6] w-11/12">
                Motion Group
              </th>
            </tr>
          </thead>

          <Reorder.Group
            as="tbody"
            values={motionGroups}
            onReorder={setMotionGroups}
          >
            {motionGroups.map((row, index) => (
              <React.Fragment key={row.slNo}>
                <Reorder.Item
                  as="tr"
                  value={row}
                  className={`cursor-pointer ${
                    selectedRow && selectedRow.slNo === row.slNo
                      ? "bg-[#F0FCFF]"
                      : ""
                  }`}
                  onContextMenu={(e) => handleRightClick(e, row)}
                  onClick={() => setSelectedRow(row)}
                >
                  <td className="p-3 border border-[#DEE2E6] text-[15px] w-1/12">
                    {index + 1}
                  </td>
                  <td className="p-3 border border-[#DEE2E6] text-[15px] flex justify-between">
                    {row.motionGroup}
                    {expandedRows[row.slNo] ? (
                      <CiSquareMinus
                        className="text-red-500 text-xl"
                        onClick={() => handleRowClick(row)}
                      />
                    ) : (
                      <CiSquarePlus
                        className="text-blue-800 text-xl"
                        onClick={() => handleRowClick(row)}
                      />
                    )}
                  </td>
                </Reorder.Item>

                {expandedRows[row.slNo] && (
                  <tr>
                    <td colSpan="2" className="p-0">
                      <div className="overflow-x-auto ml-4">
                        <table className="w-full mt-3 mb-3">
                          <tbody>
                            <MotionDetailsComponent
                              motionDetails={motionDetails}
                            />
                          </tbody>
                        </table>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </Reorder.Group>

          <tr>
            <td colSpan="2">
              <div className="flex justify-end">
                <button
                  className="flex items-center space-x-2 py-2 px-4 text-sm md:text-base"
                  onClick={onAddMotionGroup}
                >
                  <img
                    src="assets/main/plus-icon.png"
                    alt="Add Motion Group Icon"
                    className="w-4 h-4 md:w-5 md:h-5"
                  />
                  <span>Add Motion Group</span>
                </button>
              </div>
            </td>
          </tr>
        </table>

        {/* Context Menu */}
        {contextMenu.visible && (
          <div
            className="absolute bg-white shadow-2xl rounded z-10 text-[13px]"
            style={{
              top: contextMenu.top,
              left: contextMenu.left,
              border: "1px solid #0000003b",
            }} // Inline style with camelCase and proper string for border
            ref={contextMenuRef}
          >
            <ul className="list-none p-1 m-0">
              {selectedRow &&
                motionGroups.findIndex((r) => r.slNo === selectedRow.slNo) >
                  0 && (
                  <li
                    className="p-2 cursor-pointer hover:bg-[#F4F4F4] flex items-center"
                    onClick={() => handleContextMenuOption("Insert Above")}
                  >
                    <img
                      src="assets/main/insert-above-icon.png"
                      alt="Insert Above Icon"
                      className="mr-2 "
                    />
                    <span>Insert Above</span>
                  </li>
                )}
              {selectedRow &&
                motionGroups.findIndex((r) => r.slNo === selectedRow.slNo) <
                  motionGroups.length - 1 && (
                  <li
                    className="p-2 cursor-pointer hover:bg-[#F4F4F4] flex items-center"
                    onClick={() => handleContextMenuOption("Insert Below")}
                  >
                    <img
                      src="assets/main/insert-below-icon.png"
                      alt="Insert Below Icon"
                      className="mr-2 "
                    />
                    <span>Insert Below</span>
                  </li>
                )}
              {selectedRow && (
                <li
                  className="p-2 cursor-pointer hover:bg-[#F4F4F4] flex items-center"
                  onClick={() => handleContextMenuOption("Delete")}
                >
                  <img
                    src="assets/main/delete-icon.png"
                    alt="Delete Icon"
                    className="mr-2 "
                  />
                  <span>Delete</span>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default MotionGroupComponent;

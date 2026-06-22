"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DragDropContext, Droppable } from "react-beautiful-dnd";

const dummyData = {
  columns: {
    AVG: ["AVG1", "AVG2", "AVG3"],
    MID: ["MID1", "MID2", "MID3"],
    MAX: ["MAX1", "MAX2", "MAX3"],
  },
  tasks: [
    {
      id: 1,
      sNo: "1",
      costDetails: "Manpower",
      subTasks: [
        {
          id: 11,
          costDetails: "Unloading Area to Inbound Staging Area",
          values: {
            AVG: { AVG1: "22", AVG2: "23", AVG3: "24" },
            MID: { MID1: "32", MID2: "33", MID3: "34" },
            MAX: { MAX1: "42", MAX2: "43", MAX3: "44" },
          },
        },
        {
          id: 12,
          costDetails: "Unloading Area to Operations Office",
          values: {
            AVG: { AVG1: "25", AVG2: "26", AVG3: "27" },
            MID: { MID1: "35", MID2: "36", MID3: "37" },
            MAX: { MAX1: "45", MAX2: "46", MAX3: "47" },
          },
        },
        {
          id: 13,
          costDetails: "Unloading Area to Tool Area",
          values: {
            AVG: { AVG1: "28", AVG2: "29", AVG3: "30" },
            MID: { MID1: "38", MID2: "39", MID3: "40" },
            MAX: { MAX1: "48", MAX2: "49", MAX3: "50" },
          },
        },
      ],
    },
  ],
};

const volumeTypes = {
  AVG: "Average",
  MID: "Medium",
  MAX: "Maximum",
};

// Calculate base widths
const BASE_WIDTH = 459; // Width of the first column section
const COLLAPSED_COLUMN_WIDTH = 96; // Width of a collapsed column
const EXPANDED_COLUMN_WIDTH = 384; // Width of an expanded column
const COLUMN_GAP = 8; // Gap between columns

function calculateMinWidth(expandedColumns) {
  // Start with base width
  let totalWidth = BASE_WIDTH;

  // Add width for each column based on its expanded state
  Object.values(expandedColumns).forEach((isExpanded) => {
    totalWidth += isExpanded ? EXPANDED_COLUMN_WIDTH : COLLAPSED_COLUMN_WIDTH;
    totalWidth += COLUMN_GAP; // Add gap between columns
  });

  return totalWidth;
}

function SubTask({ subTask, index, isLast, expandedColumns }) {
  return (
    <div className="flex items-start">
      <div className="pl-8 relative flex justify-center items-start bg-white">
        <div className="absolute left-1/2 top-0 h-full w-px bg-gray-200" />
        <div className="relative">
          <img
            src={`assets/main/${
              isLast ? "straight-right-arrow.png" : "right-and-down-arrow.png"
            }`}
            alt="Arrow"
            className="h-auto"
            style={{
              height: isLast ? "2.4rem" : "65px",
            }}
          />
        </div>
      </div>
      <div className="flex-1 flex items-center mt-3">
        <div className="w-[380px] p-3 text-sm border border-[#DEE2E6]">
          {subTask.costDetails}
        </div>
        {Object.entries(expandedColumns).map(([column, isExpanded]) => (
          <div key={column} className="flex ml-2">
            <div className="w-24 bg-[#DEE2E6] p-5 text-sm" />
            {isExpanded && (
              <>
                {dummyData.columns[column].map((subColumn) => (
                  <div
                    key={subColumn}
                    className="w-24 p-2 text-sm border border-[#DEE2E6] text-[#FF0000]"
                  >
                    {subTask.values[column][subColumn]}
                  </div>
                ))}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Component() {
  const [expandedTasks, setExpandedTasks] = useState(new Set([1]));
  const [expandedColumns, setExpandedColumns] = useState({
    AVG: true,
    MID: false,
    MAX: false,
  });

  const toggleTask = (taskId) => {
    setExpandedTasks((prev) => {
      const next = new Set(prev);
      if (next.has(taskId)) {
        next.delete(taskId);
      } else {
        next.add(taskId);
      }
      return next;
    });
  };

  const toggleColumn = (column) => {
    setExpandedColumns((prev) => ({
      ...prev,
      [column]: !prev[column],
    }));
  };

  // Calculate dynamic minimum width based on expanded columns
  const minWidth = calculateMinWidth(expandedColumns);

  return (
    <div className="container mx-auto p-4 overflow-x-auto custom-scrollbar">
      <div style={{ minWidth: `${minWidth}px` }}>
        {/* Volume Headers */}
        <div className="flex mt-3">
          <div className="w-[459px]">
            <div className="min-w-[480px] font-medium p-2">
              INDIRECT OVERHEAD
            </div>
          </div>
          <div className="flex flex-1 gap-1">
            {Object.entries(expandedColumns).map(([column, isExpanded]) => (
              <motion.div
                key={column}
                initial={false}
                animate={{
                  width: isExpanded ? "384px" : "96px",
                }}
                className="border border-[#DEE2E6] rounded-t-xl bg-[#F0FCFF] overflow-hidden ml-1"
              >
                <div className="font-medium text-center p-2 whitespace-nowrap">
                  {isExpanded
                    ? `Based on ${volumeTypes[column]} Volume`
                    : column}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Column Headers */}
        <div className="flex border-b border-[#DEE2E6] mb-2">
          <div className="min-w-20 font-medium p-2 bg-[#F0FCFF] border border-[#DEE2E6]">
            S NO.
          </div>
          <div className="min-w-[375px] font-medium p-2 bg-[#F0FCFF] border border-[#DEE2E6]">
            Cost Details
          </div>
          {Object.entries(expandedColumns).map(([column, isExpanded]) => (
            <div key={column} className="flex ml-2">
              <button
                onClick={() => toggleColumn(column)}
                className="w-24 bg-red-500 text-white font-medium p-2 flex items-center justify-between"
              >
                {column} {isExpanded ? "<" : ">"}
              </button>
              {isExpanded && (
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "auto" }}
                  exit={{ width: 0 }}
                  className="flex"
                >
                  {dummyData.columns[column].map((subColumn) => (
                    <div
                      key={subColumn}
                      className="w-24 font-medium p-2 bg-[#F0FCFF] border border-[#DEE2E6]"
                    >
                      {subColumn}
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* Tasks and Subtasks */}
        {dummyData.tasks.map((task) => (
          <div key={task.id}>
            <div
              className="flex border-b border-[#DEE2E6] cursor-pointer"
              onClick={() => toggleTask(task.id)}
            >
              <div className="w-20 p-2 border border-[#DEE2E6]">{task.sNo}</div>
              <div className="w-full p-2 border border-[#DEE2E6]">
                {task.costDetails}
              </div>
              {Object.entries(expandedColumns).map(([column, isExpanded]) => (
                <div key={column} className="flex" />
              ))}
            </div>

            <AnimatePresence>
              {expandedTasks.has(task.id) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white"
                >
                  {task.subTasks.map((subTask, index) => (
                    <SubTask
                      key={subTask.id}
                      subTask={subTask}
                      index={index}
                      isLast={index === task.subTasks.length - 1}
                      expandedColumns={expandedColumns}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}

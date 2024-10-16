import React from "react";
import { IoTimer } from "react-icons/io5";
import { Droppable, Draggable } from "react-beautiful-dnd";

export const SubTaskTable = ({
  taskId,
  subTasks,
  onTimerClick,
  onAddSubTask,
}) => {
  return (
    <table className="w-full text-[15px] min-w-max">
      <thead className="bg-[#F0FCFF]">
        <tr className="pt-0 pb-0 border-t-[0px] border-b-[0px]">
          <th className="bg-white w-[56px]">
            <img
              src="assets/main/straight-line.png"
              alt="Straight Arrow"
              className="h-10 mx-auto"
            />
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
        </tr>
        <tr className="pt-0 pb-0 border-t-[0px] border-b-[0px]">
          <th
            className="text-left text-sm font-medium bg-white"
            style={{
              borderTop: "1px solid white",
              borderLeft: "1px solid white",
            }}
          >
            <img
              src="assets/main/straight-line.png"
              alt="Straight Arrow"
              className="h-12 mx-auto"
            />
          </th>
          <th className="p-2 text-left border border-[#DEE2E6] text-sm font-medium">
            Sub-task description
          </th>
          <th className="p-2 text-left border border-[#DEE2E6] text-sm font-medium">
            Time (sec)
          </th>
          <th className="p-2 text-left border border-[#DEE2E6] text-sm font-medium">
            Base Qty / Sub-task
          </th>
          <th className="p-2 text-left border border-[#DEE2E6] text-sm font-medium">
            Sub-task UOM
          </th>
        </tr>
      </thead>
      <tbody>
        {subTasks.map((subTask, index) => (
          <tr key={subTask.id}>
            <td className="relative pl-[27px] pt-0 pb-0 flex justify-center items-start">
              <img
                src={`assets/main/${
                  index === subTasks.length - 1
                    ? "straight-right-arrow.png"
                    : "right-and-down-arrow.png"
                }`}
                alt="Arrow"
                className={`h-[${
                  index === subTasks.length - 1 ? "2rem" : "51px"
                }]`}
              />
            </td>
            <td className="p-3 border border-[#DEE2E6] text-sm">
              <div className="flex justify-between items-center">
                <span>{subTask.description}</span>
                <IoTimer
                  className="w-6 h-6 min-w-[24px] text-orange ml-2 cursor-pointer"
                  onClick={() => onTimerClick(taskId)}
                />
              </div>
            </td>
            <td className="p-3 border border-[#DEE2E6] text-sm">
              {subTask.time}
            </td>
            <td className="p-3 border border-[#DEE2E6] text-sm">
              {subTask.baseQty}
            </td>
            <td className="p-3 border border-[#DEE2E6] text-sm">
              {subTask.uom}
            </td>
          </tr>
        ))}
        {/* <tr>
          <td></td>
          <td colSpan="4" className="p-3 border border-[#DEE2E6]">
            <div className="flex justify-end">
              <button
                className="flex items-center space-x-2 text-sm md:text-base font-normal"
                onClick={() => onAddSubTask(taskId)}
              >
                <img
                  src="assets/main/plus-icon.png"
                  alt="Add Sub-task Icon"
                  className="w-4 h-4 md:w-5 md:h-5"
                />
                <span>Add Sub-task</span>
              </button>
            </div>
          </td>
        </tr> */}
      </tbody>
    </table>
  );
};

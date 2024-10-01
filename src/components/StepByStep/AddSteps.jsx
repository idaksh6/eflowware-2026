import React, { useState } from "react";
import { Reorder } from "framer-motion";
import { IoTimer } from "react-icons/io5";
import { TbSubtask } from "react-icons/tb";

// Sample Data
const initialTasks = [
  {
    id: "1",
    taskDescription: "Collect document from operations office",
    sideNotes: "Before 12 noon – receive on the same day",
    taskOwner: "Tally Clerk",
    equipment: "",
    subTasks: [],
  },
  {
    id: "2",
    taskDescription: "Conduct pre-unload checks",
    sideNotes: "",
    taskOwner: "Tally Clerk",
    equipment: "",
    subTasks: [
      {
        id: "2-1",
        description: "Walk from Unloading Area to Inbound Staging Area",
        time: 4.59,
        baseQty: 0.05,
        uom: "Per container",
      },
      {
        id: "2-2",
        description: "Paste a label on pallet",
        time: 5.96,
        baseQty: 1,
        uom: "Per pallet",
      },
      {
        id: "2-3",
        description: "Stack one carton on a pallet",
        time: 4.21,
        baseQty: 10,
        uom: "Per carton",
      },
    ],
  },
];

export const AddSteps = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [expandedTaskIds, setExpandedTaskIds] = useState([]);

  // Toggle the visibility of sub-tasks for a task
  const toggleSubTasks = (taskId) => {
    if (expandedTaskIds.includes(taskId)) {
      setExpandedTaskIds(expandedTaskIds.filter((id) => id !== taskId));
    } else {
      setExpandedTaskIds([...expandedTaskIds, taskId]);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <Reorder.Group
        axis="y"
        values={tasks}
        onReorder={setTasks}
        className="space-y-4"
      >
        <table className="table-auto w-full border-collapse border border-[#DEE2E6]">
          <thead className="bg-[#F0FCFF]">
            <tr className="bg-gray-100">
              <th className="border border-[#DEE2E6] p-2">S/No</th>
              <th className="border border-[#DEE2E6] p-2">Task Description</th>
              <th className="border border-[#DEE2E6] p-2">Side Notes</th>
              <th className="border border-[#DEE2E6] p-2">Task Owner</th>
              <th className="border border-[#DEE2E6] p-2">Equipment</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, index) => (
              <React.Fragment key={task.id}>
                <Reorder.Item
                  as="tr"
                  value={task}
                  className="bg-white border-b border-gray-300 cursor-pointer"
                  onClick={() => toggleSubTasks(task.id)}
                >
                  <td className="border border-[#DEE2E6] p-2">{index + 1}</td>
                  <td className="border border-[#DEE2E6] p-2">
                    <div className="flex justify-between items-center">
                      <span className="flex-grow">{task.taskDescription}</span>
                      <div className="flex items-center">
                        <TbSubtask className="w-6 h-6 min-w-[24px] text-orange" />
                        <span className="bg-[rgb(12,123,168)] text-white text-xs font-medium mr-2 px-3 py-1 rounded-full">
                          {task.subTasks.length}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="border border-[#DEE2E6] p-2">
                    {task.sideNotes}
                  </td>
                  <td className="border border-[#DEE2E6] p-2">
                    {task.taskOwner}
                  </td>
                  <td className="border border-[#DEE2E6] p-2">
                    {task.equipment}
                  </td>
                </Reorder.Item>
                {/* Show sub-task table if task is expanded */}
                {expandedTaskIds.includes(task.id) &&
                  task.subTasks.length > 0 && (
                    <tr>
                      <td colSpan={5} className="p-0 overflow-auto">
                        <SubTaskTable subTasks={task.subTasks} />
                      </td>
                    </tr>
                  )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </Reorder.Group>
    </div>
  );
};

// SubTaskTable Component for Sub-Tasks
const SubTaskTable = ({ subTasks }) => {
  return (
    <table className="table-auto w-full border-collapse border border-[#DEE2E6] my-5 ml-10 ">
      <thead className="bg-[#F0FCFF]">
        <tr className="bg-gray-50 border border-[#DEE2E6]">
          <th className="border border-[#DEE2E6] p-2">Sub-task description</th>
          <th className="border border-[#DEE2E6] p-2">Time (sec)</th>
          <th className="border border-[#DEE2E6] p-2">Base Qty / Sub-task</th>
          <th className="border border-[#DEE2E6] p-2">Sub-task UOM</th>
        </tr>
      </thead>
      <tbody>
        {subTasks.map((subTask) => (
          <tr key={subTask.id}>
            <td className="border border-[#DEE2E6] p-2">
              <div className="flex justify-between items-center">
                <span className=""> {subTask.description}</span>
                <IoTimer className="w-6 h-6 min-w-[24px] text-orange ml-2" />
              </div>
            </td>

            <td className="border border-[#DEE2E6] p-2">{subTask.time}</td>
            <td className="border border-[#DEE2E6] p-2">{subTask.baseQty}</td>
            <td className="border border-[#DEE2E6] p-2">{subTask.uom}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

import React, { useState } from "react";
import { Reorder } from "framer-motion";
import { Link } from "react-router-dom";

function TaskDetails() {
  // Simulated API Data
  const TaskDetailsList = [
    {
      id: 1,
      name: "Collect document from operations office",
      sideNotes: "Verify all signatures",
      owner: "John Doe",
      equipment: "None",
    },
    {
      id: 2,
      name: "Unload cargo from container",
      sideNotes: "Check for damages",
      owner: "Jane Smith",
      equipment: "Forklift",
    },
    {
      id: 3,
      name: "Input received quantity into RF terminal",
      sideNotes: "Use gloves for handling",
      owner: "Mike Brown",
      equipment: "RF Terminal",
    },
  ];

  // Set initial tasks as static
  const [Task, setTasks] = useState(TaskDetailsList);

  return (
    <div className="overflow-hidden task_builder">
      <div className="border border-[#DEE2E6] overflow-x-auto mb-8">
        {/* Table Header */}
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[#DEE2E6] font-medium text-[15px] text-left">
              <th className="p-3 border-r border-[#DEE2E6] ">Sl.NO.</th>
              <th className="p-3 border-r border-[#DEE2E6]">
                Task description
              </th>
              <th className="p-3 border-r border-[#DEE2E6]">Side Notes</th>
              <th className="p-3 border-r border-[#DEE2E6]">Task Owner</th>
              <th className="p-3 border-r border-[#DEE2E6]">Equipment</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DEE2E6] ">
            <Reorder.Group
              axis="y"
              values={Task}
              onReorder={setTasks}
              as="div"
              className="contents"
            >
              {Task.map((task, index) => (
                <Reorder.Item
                  key={task.id}
                  value={task}
                  as="tr"
                  className="hover:bg-[#F0FCFF] cursor-pointer "
                >
                  <td className="p-3 border-r border-b border-[#DEE2E6] text-center cursor-move text-[14px]">
                    {index + 1}
                  </td>
                  <td className="p-3 max-w-[300px] border-r border-b border-[#DEE2E6] text-[14px]">
                    {task.name}
                  </td>
                  <td className="p-3 border-r border-b border-[#DEE2E6] text-[14px]">
                    {task.sideNotes}
                  </td>
                  <td className="p-3 border-r border-b border-[#DEE2E6] text-[14px]">
                    {task.owner}
                  </td>
                  <td className="p-3 border-r border-b border-[#DEE2E6] text-[14px]">
                    {task.equipment}
                  </td>
                  <td className="p-3 text-center border-b border-[#DEE2E6] text-[14px]">
                    <div className="flex items-center justify-between">
                      <img src="/assets/ProcessBuilder/edit.png" alt="Edit" />
                      <img
                        src="/assets/ProcessBuilder/delete.png"
                        alt="Delete"
                      />
                    </div>
                  </td>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </tbody>
        </table>

        {/* Add New Task Button */}
        <div className="flex justify-end p-3">
          <button>
            <img
              src="assets/main/plus-icon.png"
              alt="Add Motion Icon"
              className="w-4 h-4 md:w-5 md:h-5"
            />
          </button>
          <span className="ml-2 text-[15px]">Add New Task</span>
        </div>
      </div>
      <div className="flex gap-5 justify-end text-center text-white font-medium">
        <Link className="p-3 bg-[#0B98D1] px-10 py-2 rounded-md">
          <span className="text-base">Save Changes</span>
        </Link>
        <Link className="flex justify-end px-10 py-2 bg-[#0B98D1] rounded-md">
          <span className="text-base">Save & Update</span>
        </Link>
      </div>
    </div>
  );
}

export default TaskDetails;

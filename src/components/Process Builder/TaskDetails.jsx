import React, { useState } from "react";
import { Reorder, AnimatePresence, motion } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa"; // Import plus and minus icons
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
  const [expandedGroupId, setExpandedGroupId] = useState(null);

  const handleExpandCollapse = (id) => {
    setExpandedGroupId(expandedGroupId === id ? null : id);
  };

  return (
    <div className="overflow-hidden task_builder">
      <div className="border border-[#DEE2E6] overflow-x-hidden mb-8">
        {/* Table Header */}
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[#DEE2E6] font-medium text-base text-left">
              <th className="p-3 border-r border-[#DEE2E6]">Sl.NO.</th>
              <th className="p-3 border-r border-[#DEE2E6]">
                Task description
              </th>
              <th className="p-3 border-r border-[#DEE2E6]">Side Notes</th>
              <th className="p-3 border-r border-[#DEE2E6]">Task Owner</th>
              <th className="p-3 border-r border-[#DEE2E6]">Equipment</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DEE2E6]">
            <Reorder.Group
              axis="y"
              values={Task}
              onReorder={setTasks} // Using the correct state setter for tasks
              as="div"
              className="contents"
            >
              {Task.map((task, index) => (
                <React.Fragment key={task.id}>
                  <Reorder.Item
                    value={task}
                    as="tr"
                    className={`${
                      expandedGroupId === task.id ? "bg-[#D6EAF8]" : ""
                    }`}
                  >
                    <td className="p-3 border-r border-b border-[#DEE2E6] text-center cursor-move">
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => handleExpandCollapse(task.id)}
                          className="text-blue-500 focus:outline-none"
                        >
                          {expandedGroupId === task.id ? (
                            <FaMinus className="inline-block text-orange text-xs" />
                          ) : (
                            <FaPlus className="inline-block text-orange text-xs" />
                          )}
                        </button>
                        {index + 1}
                      </div>
                    </td>
                    <td className="p-3 max-w-[300px] border-r border-b border-[#DEE2E6] text-[15px]">
                      {task.name}
                    </td>
                    <td className="p-3 border-r border-b border-[#DEE2E6] text-[15px]">
                      {task.sideNotes}
                    </td>
                    <td className="p-3 border-r border-b border-[#DEE2E6] text-[15px]">
                      {task.owner}
                    </td>
                    <td className="p-3 border-r border-b border-[#DEE2E6] text-[15px]">
                      {task.equipment}
                    </td>
                    <td className="p-3 text-center border-b border-[#DEE2E6]">
                      <div className="flex items-center justify-between">
                        <img src="/assets/ProcessBuilder/edit.png" alt="Edit" />
                        <img
                          src="/assets/ProcessBuilder/delete.png"
                          alt="Delete"
                        />
                      </div>
                    </td>
                  </Reorder.Item>

                  {/* Animated Expandable Task Details */}
                  <AnimatePresence>
                    {expandedGroupId === task.id && (
                      <motion.tr
                        className="w-full bg-gray-100"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.3 },
                          opacity: { duration: 0.3 },
                        }}
                      >
                        <td colSpan="6" className="p-4">
                          <p className="select-none">
                            Additional details for {task.name}
                          </p>
                        </td>
                      </motion.tr>
                    )}
                  </AnimatePresence>
                </React.Fragment>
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
          <span className="ml-2 text-base">Add New Task</span>
        </div>
      </div>
      <div className="flex gap-5 justify-end text-center text-white font-medium">
        <Link className=" p-3 bg-[#0B98D1] px-10 py-2 rounded-md">
          <span className="text-base">Save Changes</span>
        </Link>
        <Link className=" flex justify-end px-10 py-2 bg-[#0B98D1] rounded-md">
          <span className="text-base">Save & Update</span>
        </Link>
      </div>
    </div>
  );
}

export default TaskDetails;

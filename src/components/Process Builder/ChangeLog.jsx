import React, { useState } from "react";
import { Reorder, motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

function ChangeLog() {
  const TaskDetailsList = [
    {
      id: 1,
      dateOfChange: "20-Aug-23",
      type: "Insert",
      TaskCode: "T02",
      ChangeFrom: "-",
      ChangeTo: "Conduct pre-unload checks",
      VersionNo: "V3 - Pending",
      PreparedBy:
        "User / Dept: User 1 / Quality Department Date / Time: 20-Aug-23 10:05 hours",
      ReviewedBy: "Status: Pending User / Dept: Date / Time:",
      ApprovedBy: "Status: Pending User / Dept: Date / Time:",
      review: false,
      approve: true,
    },
    {
      id: 2,
      dateOfChange: "30-May-22",
      type: "Delete",
      TaskCode: "T03",
      ChangeFrom: "-",
      ChangeTo: "Conduct pre-unload checks",
      VersionNo: "V3 - Pending",
      PreparedBy:
        "User / Dept: User 2 / Quality Department Date / Time: 20-Aug-23 10:20 hours",
      ReviewedBy: "Status: Pending User / Dept: Date / Time:",
      ApprovedBy: "Status: Pending User / Dept: Date / Time:",
      review: true,
      approve: false,
    },
    {
      id: 3,
      dateOfChange: "25-May-22",
      type: "change",
      TaskCode: "T04",
      ChangeFrom: "-",
      ChangeTo: "Conduct pre-unload checks",
      VersionNo: "V3 - Pending",
      PreparedBy:
        "User / Dept: User 3 / Quality Department Date / Time: 20-Aug-23 10:45 hours",
      ReviewedBy: "Status: Pending User / Dept: Date / Time:",
      ApprovedBy: "Status: Pending User / Dept: Date / Time:",
      review: false,
      approve: false,
    },
  ];

  const [Task, setTasks] = useState(TaskDetailsList);
  const [expandedRow, setExpandedRow] = useState(null);

  const toggleRow = (id) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  return (
    <div className="task_builder overflow-x-auto">
      <div className=" border-[#DEE2E6]  mb-8">
        {/* Table Header */}
        <table className="w-full border-collapse">
          <thead className="bg-[#F3F3F3] border border-[#DEE2E6]">
            <tr className="border-b border-[#DEE2E6] font-medium text-[15px] text-left">
              <th className="p-3 border-r border-[#DEE2E6]">Date of change</th>
              <th className="p-3 border-r border-[#DEE2E6]">Type</th>
              <th className="p-3 border-r border-[#DEE2E6]">Task Code</th>
              <th className="p-3 border-r border-[#DEE2E6]">Change From</th>
              <th className="p-3 border-r border-[#DEE2E6]">Change To</th>
              <th className="p-3">Version No.</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DEE2E6]">
            <Reorder.Group
              axis="y"
              values={Task}
              onReorder={setTasks}
              as="div"
              className="contents"
            >
              {Task.map((task) => (
                <React.Fragment key={task.id}>
                  <Reorder.Item
                    value={task}
                    as="tr"
                    className="hover:bg-[#F0FCFF] cursor-pointer border-t border-[#DEE2E6]"
                    onClick={() => toggleRow(task.id)}
                  >
                    <td className="p-3 border border-[#DEE2E6] text-center cursor-move text-[14px]">
                      {task.dateOfChange}
                    </td>
                    <td className="p-3 max-w-[300px] border border-[#DEE2E6] text-[14px]">
                      {task.type}
                    </td>
                    <td className="p-3 border border-[#DEE2E6] text-[14px]">
                      {task.TaskCode}
                    </td>
                    <td className="p-3 border border-[#DEE2E6] text-[14px]">
                      {task.ChangeFrom}
                    </td>
                    <td className="p-3 border border-[#DEE2E6] text-[14px]">
                      {task.ChangeTo}
                    </td>
                    <td className="p-3 border border-[#DEE2E6] text-[14px]">
                      {task.VersionNo}
                    </td>
                  </Reorder.Item>

                  <AnimatePresence>
                    {expandedRow === task.id && (
                      <motion.tr
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4 }}
                        className="bg-gray-100"
                      >
                        <td colSpan={6} className="p-3">
                          <table className="w-full text-left max-w-[800px] mx-auto relative">
                            <div className="absolute -top-3 -left-8">
                              <img
                                src="/assets/ProcessBuilder/FormsIcon.svg"
                                alt="Form Icon"
                              />
                            </div>
                            <thead className="bg-[#F0FCFF]">
                              <tr>
                                <th className="p-3 border border-[#DEE2E6]">
                                  Prepared By
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  Reviewed By
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  Approved By
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="p-3 border border-[#DEE2E6]">
                                  {task.PreparedBy}
                                </td>
                                <td className="p-3 border border-[#DEE2E6]">
                                  <div className="flex flex-col gap-3">
                                    <span> {task.ReviewedBy}</span>
                                    {!task.review && (
                                      <button className="bg-orange rounded-[5px] px-8 py-2 text-center text-[15px] font-medium text-white">
                                        Send for Review
                                      </button>
                                    )}
                                  </div>
                                </td>
                                <td className="p-3 border border-[#DEE2E6]">
                                  <div className="flex flex-col gap-3">
                                    <span> {task.ApprovedBy}</span>
                                    {!task.approve && (
                                      <button className="bg-[#DEDEDE] rounded-[5px] px-8 py-2 text-center text-[15px] font-medium text-black">
                                        Send for Approve
                                      </button>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </motion.tr>
                    )}
                  </AnimatePresence>
                </React.Fragment>
              ))}
            </Reorder.Group>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ChangeLog;

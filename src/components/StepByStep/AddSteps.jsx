import React, { useState, useEffect } from "react";
import { Reorder } from "framer-motion";
import { TbSubtask } from "react-icons/tb";
import { Modal } from "./Modal";
import axios from "axios";
import { SubTaskTable } from "./SubTaskTable";
import { DragDropContext, Droppable } from "react-beautiful-dnd";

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
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [motionGroups, setMotionGroups] = useState([]);
  const [expandedGroupId, setExpandedGroupId] = useState(null);
  const [motionDetails, setMotionDetails] = useState([]);
  const [currentTaskId, setCurrentTaskId] = useState(null);
  // Toggle the visibility of sub-tasks for a task
  const toggleSubTasks = (taskId) => {
    if (expandedTaskIds.includes(taskId)) {
      setExpandedTaskIds(expandedTaskIds.filter((id) => id !== taskId));
    } else {
      setExpandedTaskIds([...expandedTaskIds, taskId]);
    }
  };

  // Open the modal and fetch data
  const handleOpenModal = () => {
    setIsModalOpen(true);
    fetchMotionGroups();
  };

  // Fetch motion groups from the API
  const fetchMotionGroups = async () => {
    try {
      const response = await axios.get(
        "https://flowware.free.mockoapp.net/api/motiongroups/2"
      );
      setMotionGroups(response.data.motion_groups);
    } catch (error) {
      console.error("Error fetching motion groups", error);
    }
  };

  // Fetch motion details for the selected motion group
  const fetchMotionDetails = async (groupId) => {
    try {
      const response = await axios.get(
        `https://flowware.free.mockoapp.net/api/motiondetails/${groupId}`
      );
      setMotionDetails(response.data.motion_details);
      setExpandedGroupId(expandedGroupId === groupId ? null : groupId);
    } catch (error) {
      console.error("Error fetching motion details", error);
    }
  };

  // Function to handle adding a new sub-task
  const handleAddNewSubTask = (taskId) => {
    const newSubTask = {
      id: `new-${Date.now()}`,
      description: "",
      time: "",
      baseQty: "",
      uom: "",
    };

    // Update the specific task's subTasks array
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? { ...task, subTasks: [...task.subTasks, newSubTask] }
          : task
      )
    );
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const { source, destination } = result;

    if (
      source.droppableId === "motion-details" &&
      destination.droppableId.startsWith("subtasks-")
    ) {
      const taskId = destination.droppableId.split("-")[1];
      const draggedItem = motionDetails[source.index];

      setTasks((prevTasks) =>
        prevTasks.map((task) => {
          if (task.id === taskId) {
            const newSubTask = {
              id: `new-${Date.now()}`,
              description: draggedItem.title,
              time: "",
              baseQty: "",
              uom: "",
            };
            // Add the new subtask at the end of the existing subtasks
            const updatedSubTasks = [...task.subTasks, newSubTask];
            return { ...task, subTasks: updatedSubTasks };
          }
          return task;
        })
      );
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="container mx-auto p-4 overflow-auto">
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
                <th className="border border-[#DEE2E6] p-2">
                  Task Description
                </th>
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
                        <span className="flex-grow">
                          {task.taskDescription}
                        </span>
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
                  {expandedTaskIds.includes(task.id) &&
                    task.subTasks.length > 0 && (
                      <tr>
                        <td colSpan={5} className="p-0 overflow-auto">
                          <Droppable droppableId={`subtasks-${task.id}`}>
                            {(provided) => (
                              <div
                                {...provided.droppableProps}
                                ref={provided.innerRef}
                              >
                                <SubTaskTable
                                  taskId={task.id}
                                  subTasks={task.subTasks}
                                  onTimerClick={() => handleOpenModal(task.id)}
                                  onAddSubTask={handleAddNewSubTask}
                                />
                                {provided.placeholder}
                              </div>
                            )}
                          </Droppable>
                        </td>
                      </tr>
                    )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </Reorder.Group>

        {isModalOpen && (
          <Modal
            onClose={() => setIsModalOpen(false)}
            motionGroups={motionGroups}
            expandedGroupId={expandedGroupId}
            fetchMotionDetails={fetchMotionDetails}
            motionDetails={motionDetails}
          />
        )}
      </div>
    </DragDropContext>
  );
};

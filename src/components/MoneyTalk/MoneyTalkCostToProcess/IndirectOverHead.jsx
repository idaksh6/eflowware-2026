import React, { useState, useEffect } from "react";
import { Reorder, AnimatePresence, motion } from "framer-motion";
import { DragDropContext, Droppable } from "react-beautiful-dnd";
import { IndirectOverHeadSubtask } from "./IndirectOverHeadSubtask";

export const IndirectOverHead = ({
  tasks,
  setTasks: setInitialTasks,
  expandedTaskIds,
  toggleSubTasks,
  handleAddNewSubTask,
  onDragEnd,
  handleOpenModal,
}) => {
  const [localTasks, setLocalTasks] = useState(tasks);
  const [expandedStates, setExpandedStates] = useState({});
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const newExpandedStates = {};
    localTasks.forEach((task) => {
      newExpandedStates[task.id] = expandedTaskIds.includes(task.id);
    });
    setExpandedStates(newExpandedStates);
  }, [expandedTaskIds, localTasks]);

  const handleAddIndirectOverhead = () => {
    const newTask = {
      id: `new-${Date.now()}`,
      directResourceName: "New Indirect Overhead",
      subUnderDirectResource: [],
    };
    setLocalTasks([...localTasks, newTask]);
    setEditingId(newTask.id);
  };

  const handleEditTask = (id, field, value) => {
    setLocalTasks(
      localTasks.map((task) =>
        task.id === id ? { ...task, [field]: value } : task
      )
    );
  };

  const handleSaveEdit = () => {
    setEditingId(null);
    setInitialTasks(localTasks);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="container mx-auto overflow-x-auto custom-scrollbar">
        <div className="min-w-[1580px] p-2">
          <Reorder.Group
            axis="y"
            values={localTasks}
            onReorder={setLocalTasks}
            className="space-y-4"
          >
            <div className="">
              {/* Volume Headers */}
              <div className="flex mt-3">
                <div className="min-w-[176px] p-2 font-medium">
                  INDIRECT OVERHEAD
                </div>
                <div className="w-[293px] p-2"></div>
              </div>

              {/* Column Headers */}
              <div className="flex">
                <div className="min-w-[65px] font-medium border border-[#DEE2E6] p-2 bg-[#F0FCFF]">
                  S No.
                </div>
                <div className="min-w-[550px] font-medium border border-[#DEE2E6] p-2 bg-[#F0FCFF]">
                  Cost Details
                </div>
                <div className="min-w-[146.5px] font-medium border border-[#DEE2E6] p-2 bg-[#F0FCFF] ">
                  ABC2023-G001-P001
                </div>
                <div className="min-w-[146.5px] font-medium border border-[#DEE2E6] p-2 bg-[#F0FCFF] ">
                  ABC2023-G001-P002
                </div>
                <div className="min-w-[146.5px] font-medium border border-[#DEE2E6] p-2 bg-[#F0FCFF] ">
                  ABC2023-G002-P001
                </div>
                <div className="min-w-[146.5px] font-medium border border-[#DEE2E6] p-2 bg-[#F0FCFF] ">
                  ABC2023-G002-P002
                </div>
                <div className="min-w-[146.5px] font-medium border border-[#DEE2E6] p-2 bg-[#F0FCFF] ">
                  ABC2023-G002-P002
                </div>
                <div className="min-w-[146.5px] font-medium border border-[#DEE2E6] p-2 bg-[#F0FCFF] ">
                  ABC2023-G003-P001
                </div>
                <div className="min-w-[146.5px] font-medium border border-[#DEE2E6] p-2 bg-[#F0FCFF] ">
                  ABC2023-G003-P002
                </div>
              </div>

              {/* Task Rows */}
              {localTasks.map((task, index) => (
                <React.Fragment key={task.id}>
                  <Reorder.Item
                    value={task}
                    className="bg-white cursor-pointer"
                    onClick={() => toggleSubTasks(task.id)}
                  >
                    <div className="flex mt-3">
                      <div className="min-w-[65px] border border-[#DEE2E6] p-2">
                        {index + 1}
                      </div>
                      <div className="min-w-full border border-[#DEE2E6] p-2">
                        {editingId === task.id ? (
                          <input
                            type="text"
                            value={task.directResourceName}
                            onChange={(e) =>
                              handleEditTask(
                                task.id,
                                "directResourceName",
                                e.target.value
                              )
                            }
                            onBlur={handleSaveEdit}
                            autoFocus
                            className="w-full p-1 border rounded"
                          />
                        ) : (
                          task.directResourceName
                        )}
                      </div>
                    </div>
                  </Reorder.Item>

                  {/* Subtasks */}
                  <AnimatePresence>
                    {expandedStates[task.id] &&
                      task.subUnderDirectResource.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3, delay: 0.1 }}
                          >
                            <div className="">
                              <Droppable droppableId={`subtasks-${task.id}`}>
                                {(provided) => (
                                  <div
                                    {...provided.droppableProps}
                                    ref={provided.innerRef}
                                    className="border-t border-[#DEE2E6]"
                                  >
                                    <IndirectOverHeadSubtask
                                      taskId={task.id}
                                      subTasks={task.subUnderDirectResource}
                                      onTimerClick={() =>
                                        handleOpenModal(task.id)
                                      }
                                      onAddSubTask={handleAddNewSubTask}
                                    />
                                    {provided.placeholder}
                                  </div>
                                )}
                              </Droppable>
                            </div>
                          </motion.div>
                        </motion.div>
                      )}
                  </AnimatePresence>
                </React.Fragment>
              ))}
            </div>
            {/* <div className="flex">
              <div>
                <button>
                  <img
                    src="assets/main/plus-icon.png"
                    alt="Add Motion Icon"
                    className="w-4 h-4 md:w-5 md:h-5"
                  />
                </button>
              </div>
              <div>
                <button
                  className="ml-2 text-base"
                  onClick={handleAddIndirectOverhead}
                >
                  Add Indirect Overhead
                </button>
              </div>
            </div> */}
          </Reorder.Group>
        </div>
      </div>
    </DragDropContext>
  );
};

export default IndirectOverHead;

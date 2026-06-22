import React, { useState, useEffect } from "react";
import { Reorder, AnimatePresence, motion } from "framer-motion";
import { DragDropContext, Droppable } from "react-beautiful-dnd";
import { ResourceNeedSubTask } from "./ResourceNeedSubTask";
import { dummyResourceNeedTasks } from "./ResourceCalculatorDummyApis";

export const ResourceNeedContainer = ({
  expandedTaskIds,
  toggleSubTasks,
  handleAddNewSubTask,
  onDragEnd,
  handleOpenModal,
}) => {
  const [tasks, setTasks] = useState(dummyResourceNeedTasks);
  const [expandedStates, setExpandedStates] = useState({});

  useEffect(() => {
    const newExpandedStates = {};
    tasks.forEach((task) => {
      newExpandedStates[task.id] = expandedTaskIds.includes(task.id);
    });
    setExpandedStates(newExpandedStates);
  }, [expandedTaskIds, tasks]);

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="container mx-auto overflow-hidden border border-[#DEE2E6]">
        <Reorder.Group
          axis="y"
          values={tasks}
          onReorder={setTasks}
          className="space-y-4"
        >
          <div className=" rounded-t-lg">
            <div className="bg-[#F0FCFF] flex ">
              <div className="w-[80px] p-2 font-medium border-r border-[#DEE2E6]">
                Sl. No.
              </div>
              <div className="flex-1 p-2 font-medium">Process Group</div>
            </div>
            {tasks.map((task, index) => (
              <React.Fragment key={task.id}>
                <Reorder.Item
                  value={task}
                  className="bg-white border-t border-[#DEE2E6] cursor-pointer"
                  onClick={() => toggleSubTasks(task.id)}
                >
                  <div className="flex border-b border-[#DEE2E6]">
                    <div className="w-[80px] p-2 border-r border-[#DEE2E6]">
                      {index + 1}
                    </div>
                    <div className="flex-1 p-2">
                      <div className="flex justify-between items-center">
                        <span className="flex-grow">
                          {task.directResourceName}
                        </span>
                      </div>
                    </div>
                  </div>
                </Reorder.Item>
                <AnimatePresence>
                  {expandedStates[task.id] &&
                    task.subUnderDirectResource.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-[#DEE2E6]"
                      >
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3, delay: 0.1 }}
                        >
                          <Droppable droppableId={`subtasks-${task.id}`}>
                            {(provided) => (
                              <div
                                {...provided.droppableProps}
                                ref={provided.innerRef}
                                className="overflow-x-auto border-t border-[#DEE2E6] custom-scrollbar"
                              >
                                <ResourceNeedSubTask
                                  taskId={task.id}
                                  subTasks={task.subUnderDirectResource}
                                  onTimerClick={() => handleOpenModal(task.id)}
                                  onAddSubTask={handleAddNewSubTask}
                                />
                                {provided.placeholder}
                              </div>
                            )}
                          </Droppable>
                        </motion.div>
                      </motion.div>
                    )}
                </AnimatePresence>
              </React.Fragment>
            ))}
          </div>
        </Reorder.Group>
        <div className="flex justify-end p-3">
          <button className="px-10 py-2 bg-[#0B98D1] text-white rounded hover:bg-blue-600 font-medium">
            Save
          </button>
        </div>
      </div>
    </DragDropContext>
  );
};

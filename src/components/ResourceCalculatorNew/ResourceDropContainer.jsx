import React, { useState, useEffect } from "react";
import { Reorder, AnimatePresence, motion } from "framer-motion";
import { DragDropContext, Droppable } from "react-beautiful-dnd";
import { ResourceCaluculatorDirectResourceSubTask } from "./ResourceCaluculatorDirectResourceSubTask";
import { directResourceDummyData } from "./ResourceCalculatorDummyApis";
import "../../styles/globals.css";

export const ResourceDropContainer = ({
  expandedTaskIds,
  toggleSubTasks,
  handleAddNewSubTask,
  onDragEnd,
  handleOpenModal,
}) => {
  const [tasks, setTasks] = useState(directResourceDummyData);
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
          <div className="">
            <div className="bg-[#F0FCFF] flex ">
              <div className="w-[80px] p-2 font-medium border-r border-[#DEE2E6]">
                Sl. No.
              </div>
              <div className="flex-1 p-2 font-medium">Resource Type</div>
            </div>
            {tasks.map((task, index) => (
              <React.Fragment key={task.id}>
                <Reorder.Item
                  value={task}
                  className="bg-white  cursor-pointer"
                  onClick={() => toggleSubTasks(task.id)}
                >
                  <div className="flex">
                    <div className="w-[79px] p-2 border-b border-t border-[#DEE2E6]">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between  items-center p-2 border border-[#DEE2E6]">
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
                        className=""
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
                                className="overflow-x-auto  custom-scrollbar"
                              >
                                <ResourceCaluculatorDirectResourceSubTask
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
      </div>
      <div className="flex justify-end p-3">
        <button className="px-10 py-2 bg-[#0B98D1] text-white rounded hover:bg-blue-600 font-medium">
          Save
        </button>
      </div>
    </DragDropContext>
  );
};

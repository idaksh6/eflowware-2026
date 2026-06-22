import React, { useState, useEffect } from "react";
import { Reorder, AnimatePresence, motion } from "framer-motion";
import { DragDropContext, Droppable } from "react-beautiful-dnd";
import { ResourceCaluculatorDirectResourceSubTask } from "./ResourceCaluculatorDirectResourceSubTask";
import { TransactVolumeSubTask } from "./TransactVolumeSubTask";
import { ActivityBasedSubTask } from "./ActivityBasedSubTask";

export const ActivityBasedContainer = ({
  tasks,
  setTasks,
  expandedTaskIds,
  toggleSubTasks,
  handleAddNewSubTask,
  onDragEnd,
  handleOpenModal,
}) => {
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
      <div className="container mx-auto overflow-x-auto custom-scrollbar">
        <div className="min-w-[1580px] border border-[#DEE2E6]">
          <Reorder.Group
            axis="y"
            values={tasks}
            onReorder={setTasks}
            className="space-y-4"
          >
            <div className="">
              {/* Volume Headers */}
              <div className="flex mt-3">
                <div className="w-[100px] p-2"></div>
                <div className="w-[400px] p-2"></div>
                <div className="flex-1 flex">
                  {["Average Volume", "Medium Volume", "Maximum Volume"].map(
                    (header, index) => (
                      <div
                        key={header}
                        className={`w-[360px] border border-[#DEE2E6] p-2 rounded-tl-xl rounded-tr-xl bg-[#F0FCFF] font-medium text-center ${
                          index > 0 ? "ml-3" : ""
                        }`}
                      >
                        {header}
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Column Headers */}
              <div className="flex">
                <div className="w-[80px] border border-[#DEE2E6] p-2 bg-[#F0FCFF]">
                  Code
                </div>
                <div className="w-[400px] border border-[#DEE2E6] p-2 bg-[#F0FCFF]">
                  Resource Name
                </div>
                {[1, 2, 3].map((section, sectionIndex) => (
                  <div
                    key={sectionIndex}
                    className={`flex ${sectionIndex > 0 ? "ml-3" : "ml-3"}`}
                  >
                    <div className="w-[120px] border border-[#DEE2E6] p-2 text-[#FF0000]">
                      Res-hours
                    </div>
                    <div className="w-[120px] border border-[#DEE2E6] p-2 ">
                      System Qty
                    </div>
                    <div className="w-[120px] border border-[#DEE2E6] p-2">
                      Commit Qty
                    </div>
                  </div>
                ))}
              </div>

              {/* Task Rows */}
              {tasks.map((task, index) => (
                <React.Fragment key={task.id}>
                  <Reorder.Item
                    value={task}
                    className="bg-white cursor-pointer"
                    onClick={() => toggleSubTasks(task.id)}
                  >
                    <div className="flex">
                      <div className="w-[80px] border border-[#DEE2E6] p-2">
                        {index + 1}
                      </div>
                      <div className="w-[400px] border border-[#DEE2E6] p-2">
                        {task.directResourceName}
                      </div>
                      {[1, 2, 3].map((section, sectionIndex) => (
                        <div
                          key={sectionIndex}
                          className={`flex ${
                            sectionIndex > 0 ? "ml-3" : "ml-3 "
                          }`}
                        >
                          <div className="w-[120px] border border-[#DEE2E6] p-2">
                            21.88
                          </div>
                          <div className="w-[120px] border border-[#DEE2E6] p-2">
                            3.79
                          </div>
                          <div className="w-[120px] border border-[#DEE2E6] p-2">
                            4
                          </div>
                        </div>
                      ))}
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
                          className=""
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
                                    className="'"
                                  >
                                    <ActivityBasedSubTask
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
          </Reorder.Group>
        </div>
      </div>
    </DragDropContext>
  );
};

export default ActivityBasedContainer;

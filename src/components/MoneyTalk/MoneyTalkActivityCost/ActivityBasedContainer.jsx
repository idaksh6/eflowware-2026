import React, { useState, useEffect } from "react";
import { Reorder, AnimatePresence, motion } from "framer-motion";
import { DragDropContext, Droppable } from "react-beautiful-dnd";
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
        <div className="min-w-[1698px]">
          <Reorder.Group
            axis="y"
            values={tasks}
            onReorder={setTasks}
            className="space-y-4"
          >
            <div className="">
              {/* Volume Headers */}
              <div className="flex mt-3">
                <div className="min-w-[579px] p-2"></div>
                <div className="p-2"></div>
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
                <div className="min-w-[465px] border border-[#DEE2E6] p-2 bg-[#F0FCFF] font-medium">
                  Group / Process
                </div>
                <div className="min-w-[106px] border border-[#DEE2E6] p-2 bg-[#F0FCFF] text-center font-medium ml-3">
                  UOM
                </div>
                {[1, 2, 3].map((section, sectionIndex) => (
                  <div
                    key={sectionIndex}
                    className={`flex ${sectionIndex > 0 ? "" : ""}`}
                  >
                    <div className="w-[120px] border border-[#DEE2E6] p-2 ml-3 font-medium">
                      Total Cost
                    </div>
                    <div className="w-[120px] border border-[#DEE2E6] p-2 font-medium">
                      Total Vol
                    </div>
                    <div className="w-[120px] border border-[#DEE2E6] p-2 text-[#ED7D31] font-medium">
                      Unit Cost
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
                    <div className="flex mt-2 w-full">
                      <div className="w-full border border-[#DEE2E6] p-2">
                        {task.directProcessName}
                      </div>
                    </div>
                  </Reorder.Item>

                  {/* Subtasks */}
                  <AnimatePresence>
                    {expandedStates[task.id] &&
                      task.subUnderProcess.length > 0 && (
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
                            <div className="">
                              <Droppable droppableId={`subtasks-${task.id}`}>
                                {(provided) => (
                                  <div
                                    {...provided.droppableProps}
                                    ref={provided.innerRef}
                                    className="border-t border-[#DEE2E6]"
                                  >
                                    <ActivityBasedSubTask
                                      taskId={task.id}
                                      subTasks={task.subUnderProcess}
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

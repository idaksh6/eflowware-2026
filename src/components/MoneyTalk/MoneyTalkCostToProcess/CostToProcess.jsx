import React from "react";
import { DirectCost } from "./DirectCost";
import { IndirectOverHead } from "./IndirectOverHead";

export const CostToProcess = ({
  directCostTasks,
  indirectOverheadTasks,
  setDirectCostTasks,
  setIndirectOverheadTasks,
  expandedTaskIds,
  toggleSubTasks,
  handleAddNewSubTask,
  onDragEnd,
  handleOpenModal,
}) => {
  return (
    <>
      <div className="min-h-[300px] max-h-[calc(100vh-200px)] overflow-y-auto custom-scrollbar">
        <DirectCost
          tasks={directCostTasks}
          setTasks={setDirectCostTasks}
          expandedTaskIds={expandedTaskIds}
          toggleSubTasks={toggleSubTasks}
          handleAddNewSubTask={handleAddNewSubTask}
          onDragEnd={onDragEnd}
          handleOpenModal={handleOpenModal}
        />

        <IndirectOverHead
          tasks={indirectOverheadTasks}
          setTasks={setIndirectOverheadTasks}
          expandedTaskIds={expandedTaskIds}
          toggleSubTasks={toggleSubTasks}
          handleAddNewSubTask={handleAddNewSubTask}
          onDragEnd={onDragEnd}
          handleOpenModal={handleOpenModal}
        />
      </div>
    </>
  );
};

export default CostToProcess;

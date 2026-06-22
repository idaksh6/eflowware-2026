import React, { useState, useEffect } from "react";
import { CostDetails } from "./MoneyTalkCostDetails/CostDetails";
import "../../styles/globals.css";
import { MoneyTalkHeader } from "./MoneyTalkHeader";
import { initialDirectCostTasks } from "./MoneyTalkCostDetails/CostDetailsDummyApis";
import { initialIndirectOverheadTasks } from "./MoneyTalkCostDetails/CostDetailsDummyApis";
import { initialActivityBasedTasks } from "./MoneyTalkActivityCost/ActivityBasedDummyApis";
import { CostToProcess } from "./MoneyTalkCostToProcess/CostToProcess";
import ActivityBasedContainer from "./MoneyTalkActivityCost/ActivityBasedContainer";
import Allocate from "./MoneyTalkAllocate/Allocate";
import ProjectCost from "./MonyeTalkProjectCost/ProjectCost";

export const MoneyTalk = () => {
  const [activeTab, setActiveTab] = useState("cost-details");
  const [expandedTaskIds, setExpandedTaskIds] = useState([]);
  const [motionDetails, setMotionDetails] = useState([]);

  const [directCostTasks, setDirectCostTasks] = useState(
    initialDirectCostTasks
  );
  const [indirectOverheadTasks, setIndirectOverheadTasks] = useState(
    initialIndirectOverheadTasks
  );

  const [tasks, setTasks] = useState(initialActivityBasedTasks);

  const toggleSubTasks = (taskId) => {
    setExpandedTaskIds((prev) =>
      prev.includes(taskId)
        ? prev.filter((id) => id !== taskId)
        : [...prev, taskId]
    );
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleAddNewSubTask = (taskId, newSubTask) => {
    setDirectCostTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              subUnderDirectResource: [
                ...task.subUnderDirectResource,
                newSubTask,
              ],
            }
          : task
      )
    );
    setIndirectOverheadTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              subUnderDirectResource: [
                ...task.subUnderDirectResource,
                newSubTask,
              ],
            }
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
      const newSubTask = {
        id: `new-${Date.now()}`,
        code: draggedItem.code || "",
        motionDetails: draggedItem.title || "",
        uom: "",
        whDay: "",
        restDay: "",
        wdYear: "",
        vdDay: "",
        asdYear: "",
        tmhYear: "",
        ahDay: "",
      };
      handleAddNewSubTask(taskId, newSubTask);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "cost-details":
        return (
          <CostDetails
            directCostTasks={directCostTasks}
            indirectOverheadTasks={indirectOverheadTasks}
            setDirectCostTasks={setDirectCostTasks}
            setIndirectOverheadTasks={setIndirectOverheadTasks}
            expandedTaskIds={expandedTaskIds}
            toggleSubTasks={toggleSubTasks}
            handleAddNewSubTask={handleAddNewSubTask}
            onDragEnd={onDragEnd}
            handleOpenModal={handleOpenModal}
          />
        );
      case "cost-to-process":
        return (
          <CostToProcess
            directCostTasks={directCostTasks}
            indirectOverheadTasks={indirectOverheadTasks}
            setDirectCostTasks={setDirectCostTasks}
            setIndirectOverheadTasks={setIndirectOverheadTasks}
            expandedTaskIds={expandedTaskIds}
            toggleSubTasks={toggleSubTasks}
            handleAddNewSubTask={handleAddNewSubTask}
            onDragEnd={onDragEnd}
            handleOpenModal={handleOpenModal}
          />
        );
      case "activity-cost":
        return (
          <ActivityBasedContainer
            tasks={tasks}
            setTasks={setTasks}
            expandedTaskIds={expandedTaskIds}
            toggleSubTasks={toggleSubTasks}
            handleAddNewSubTask={() => {}}
            onDragEnd={onDragEnd}
            handleOpenModal={handleOpenModal}
          />
        );
      case "allocate":
        return (
          <Allocate
            directCostTasks={directCostTasks}
            indirectOverheadTasks={indirectOverheadTasks}
            setDirectCostTasks={setDirectCostTasks}
            setIndirectOverheadTasks={setIndirectOverheadTasks}
            expandedTaskIds={expandedTaskIds}
            toggleSubTasks={toggleSubTasks}
            handleAddNewSubTask={handleAddNewSubTask}
            onDragEnd={onDragEnd}
            handleOpenModal={handleOpenModal}
          />
        );
      case "project-cost":
        return (
          <ProjectCost
            directCostTasks={directCostTasks}
            indirectOverheadTasks={indirectOverheadTasks}
            setDirectCostTasks={setDirectCostTasks}
            setIndirectOverheadTasks={setIndirectOverheadTasks}
            expandedTaskIds={expandedTaskIds}
            toggleSubTasks={toggleSubTasks}
            handleAddNewSubTask={handleAddNewSubTask}
            onDragEnd={onDragEnd}
            handleOpenModal={handleOpenModal}
          />
        );
      default:
        return (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="text-gray-400 text-2xl mb-2">In Progress</div>
              <p className="text-gray-500">
                This section is currently under development
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="container mx-auto py-11">
      <div className="min-h-[300px] mx-4 rounded-lg shadow-2xl bg-white">
        <MoneyTalkHeader />

        <div className="container px-5 pt-5">
          <nav className="text-black flex justify-between items-center text-base border-b border-b-[#DEE2E6] overflow-x-auto custom-scrollbar">
            <ul className="flex gap-6 cursor-pointer task_builder">
              <li
                className={`px-2 md:px-6 py-4 ${
                  activeTab === "cost-details" ? "active" : ""
                }`}
                onClick={() => setActiveTab("cost-details")}
              >
                Cost Details
              </li>
              <li
                className={`px-2 md:px-6 py-4 ${
                  activeTab === "cost-to-process" ? "active" : ""
                }`}
                onClick={() => setActiveTab("cost-to-process")}
              >
                Cost to Process
              </li>
              <li
                className={`px-2 md:px-6 py-4 ${
                  activeTab === "allocate" ? "active" : ""
                }`}
                onClick={() => setActiveTab("allocate")}
              >
                Allocate
              </li>
              <li
                className={`px-2 md:px-6 py-4 ${
                  activeTab === "project-cost" ? "active" : ""
                }`}
                onClick={() => setActiveTab("project-cost")}
              >
                Project Cost
              </li>
              <li
                className={`px-2 md:px-6 py-4 ${
                  activeTab === "activity-cost" ? "active" : ""
                }`}
                onClick={() => setActiveTab("activity-cost")}
              >
                Activity Cost
              </li>
            </ul>
          </nav>
        </div>

        <div className="p-4">{renderTabContent()}</div>
      </div>
    </div>
  );
};

export default MoneyTalk;

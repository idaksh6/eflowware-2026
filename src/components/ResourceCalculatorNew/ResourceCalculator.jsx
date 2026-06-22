// ResourceCalculator.js

import React, { useState, useEffect } from "react";
import { Reorder } from "framer-motion";
import axios from "axios";
import { Modal } from "../StepByStep/Modal";
import { ResourceCalculatoreHeader } from "./ResourceCalculatorHeader";
import { ResourceCalculatorNav } from "./ResourceCalculatorNav";
import { ResourceDropContainer } from "./ResourceDropContainer";
import { TransactDropContainer } from "./TransactDropContainer";
import { ResourceNeedContainer } from "./ResourceNeedContainer";
import { ActivityBasedContainer } from "./ActivityBasedContainer";
import { ResourceInvolveContainer } from "./ResourceInvolveContainer";
import "../../styles/globals.css";

export const ResourceCalculator = () => {
  const [activeTab, setActiveTab] = useState("direct-resource");

  const initialTasks = [
    {
      id: "1",
      directResourceName: "Manpower",
      subUnderDirectResource: [
        {
          id: "1-1",
          code: "M1",
          motionDetails: "Unloading Area to Inbound Staging Area",
          uom: "pax",
          whDay: "8.00",
          restDay: "1.50",
          wdYear: "249",
          vdDay: "21",
          asdYear: "7",
          tmhYear: "1,436.50",
          ahDay: "5.77",
        },
        {
          id: "1-2",
          code: "M2",
          motionDetails: "Unloading Area to Operations Office",
          uom: "pax",
          whDay: "8.00",
          restDay: "1.50",
          wdYear: "249",
          vdDay: "21",
          asdYear: "10",
          tmhYear: "1,417.50",
          ahDay: "5.69",
        },
        {
          id: "1-3",
          code: "M3",
          motionDetails: "Unloading Area to Tool Area",
          uom: "pax",
          whDay: "8.00",
          restDay: "1.50",
          wdYear: "249",
          vdDay: "21",
          asdYear: "8",
          tmhYear: "1,430.00",
          ahDay: "5.69",
        },
        {
          id: "1-4",
          code: "M4",
          motionDetails: "Unloading Area to Tool Area",
          uom: "pax",
          whDay: "8.00",
          restDay: "1.50",
          wdYear: "249",
          vdDay: "21",
          asdYear: "3",
          tmhYear: "1,462.50",
          ahDay: "5.87",
        },
        {
          id: "1-5",
          code: "M5",
          motionDetails: "Unloading Area to Tool Area",
          uom: "pax",
          whDay: "8.00",
          restDay: "1.50",
          wdYear: "249",
          vdDay: "21",
          asdYear: "0",
          tmhYear: "1,618.50",
          ahDay: "6.50",
        },
      ],
    },
    {
      id: "12",
      directResourceName: "Equipment",
      subUnderDirectResource: [
        {
          id: "2-1",
          code: "E1",
          motionDetails: "Unloading Area to Inbound Staging Area",
          uom: "unit",
          whDay: "8.00",
          restDay: "1.50",
          wdYear: "249",
          vdDay: "21",
          asdYear: "7",
          tmhYear: "1,436.50",
          ahDay: "5.77",
        },
        {
          id: "2-2",
          code: "M2",
          motionDetails: "Unloading Area to Operations Office",
          uom: "pax",
          whDay: "8.00",
          restDay: "1.50",
          wdYear: "249",
          vdDay: "21",
          asdYear: "10",
          tmhYear: "1,417.50",
          ahDay: "5.69",
        },
        {
          id: "2-3",
          code: "M3",
          motionDetails: "Unloading Area to Tool Area",
          uom: "pax",
          whDay: "8.00",
          restDay: "1.50",
          wdYear: "249",
          vdDay: "21",
          asdYear: "8",
          tmhYear: "1,430.00",
          ahDay: "5.69",
        },
        {
          id: "2-4",
          code: "M4",
          motionDetails: "Unloading Area to Tool Area",
          uom: "pax",
          whDay: "8.00",
          restDay: "1.50",
          wdYear: "249",
          vdDay: "21",
          asdYear: "3",
          tmhYear: "1,462.50",
          ahDay: "5.87",
        },
        {
          id: "2-5",
          code: "M5",
          motionDetails: "Unloading Area to Tool Area",
          uom: "pax",
          whDay: "8.00",
          restDay: "1.50",
          wdYear: "249",
          vdDay: "21",
          asdYear: "0",
          tmhYear: "1,618.50",
          ahDay: "6.50",
        },
      ],
    },
  ];

  const [tasks, setTasks] = useState(initialTasks);
  const [expandedTaskIds, setExpandedTaskIds] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [motionGroups, setMotionGroups] = useState([]);
  const [expandedGroupId, setExpandedGroupId] = useState(null);
  const [motionDetails, setMotionDetails] = useState([]);

  const toggleSubTasks = (taskId) => {
    setExpandedTaskIds((prev) =>
      prev.includes(taskId)
        ? prev.filter((id) => id !== taskId)
        : [...prev, taskId]
    );
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
    fetchMotionGroups();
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
        prevTasks.map((task) =>
          task.id === taskId
            ? {
                ...task,
                subTasks: [
                  ...task.subTasks,
                  {
                    id: `new-${Date.now()}`,
                    description: draggedItem.title,
                    time: "",
                    baseQty: "",
                    uom: "",
                  },
                ],
              }
            : task
        )
      );
    }
  };

  const tabs = [
    { id: "direct-resource", label: "Direct Resource" },
    { id: "transact-volume", label: "Transact Volume" },
    { id: "resource-involve", label: "Resource Involve" },
    { id: "resource-need", label: "Resource Need" },
    { id: "activity-based", label: "Activity-based" },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "direct-resource":
        return (
          <>
            <ResourceDropContainer
              tasks={tasks}
              setTasks={setTasks}
              expandedTaskIds={expandedTaskIds}
              toggleSubTasks={toggleSubTasks}
              handleAddNewSubTask={() => {}}
              onDragEnd={onDragEnd}
              handleOpenModal={handleOpenModal}
            />
          </>
        );
      case "transact-volume":
        return (
          <>
            <TransactDropContainer
              tasks={tasks}
              setTasks={setTasks}
              expandedTaskIds={expandedTaskIds}
              toggleSubTasks={toggleSubTasks}
              handleAddNewSubTask={() => {}}
              onDragEnd={onDragEnd}
              handleOpenModal={handleOpenModal}
            />
          </>
        );
      case "resource-need":
        return (
          <>
            <ResourceNeedContainer
              tasks={tasks}
              setTasks={setTasks}
              expandedTaskIds={expandedTaskIds}
              toggleSubTasks={toggleSubTasks}
              handleAddNewSubTask={() => {}}
              onDragEnd={onDragEnd}
              handleOpenModal={handleOpenModal}
            />
          </>
        );
      case "activity-based":
        return (
          <>
            <ActivityBasedContainer
              tasks={tasks}
              setTasks={setTasks}
              expandedTaskIds={expandedTaskIds}
              toggleSubTasks={toggleSubTasks}
              handleAddNewSubTask={() => {}}
              onDragEnd={onDragEnd}
              handleOpenModal={handleOpenModal}
            />
          </>
        );
      case "resource-involve":
        return (
          <>
            <ResourceInvolveContainer
              tasks={tasks}
              setTasks={setTasks}
              expandedTaskIds={expandedTaskIds}
              toggleSubTasks={toggleSubTasks}
              handleAddNewSubTask={() => {}}
              onDragEnd={onDragEnd}
              handleOpenModal={handleOpenModal}
            />
          </>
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
        <ResourceCalculatoreHeader />

        <div className="container px-5 pt-5">
          <nav className="text-black flex justify-between items-center text-base border-b border-b-[#DEE2E6] overflow-x-auto custom-scrollbar">
            <ul className="flex gap-6 cursor-pointer task_builder">
              <li
                className={`px-2 md:px-6 py-4 ${
                  activeTab === "direct-resource" ? "active" : ""
                }`}
                onClick={() => setActiveTab("direct-resource")}
              >
                Direct Resource
              </li>
              <li
                className={`px-2 md:px-6 py-4 ${
                  activeTab === "transact-volume" ? "active" : ""
                }`}
                onClick={() => setActiveTab("transact-volume")}
              >
                Transact Volume
              </li>
              <li
                className={`px-2 md:px-6 py-4 ${
                  activeTab === "resource-involve" ? "active" : ""
                }`}
                onClick={() => setActiveTab("resource-involve")}
              >
                Resource Involve
              </li>
              <li
                className={`px-2 md:px-6 py-4 ${
                  activeTab === "resource-need" ? "active" : ""
                }`}
                onClick={() => setActiveTab("resource-need")}
              >
                Resource Need
              </li>
              <li
                className={`px-2 md:px-6 py-4 ${
                  activeTab === "activity-based" ? "active" : ""
                }`}
                onClick={() => setActiveTab("activity-based")}
              >
                Activity-based
              </li>
            </ul>
          </nav>
        </div>

        <div className="p-4">{renderTabContent()}</div>
      </div>
    </div>
  );
};

export default ResourceCalculator;

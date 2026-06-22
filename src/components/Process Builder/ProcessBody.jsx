import React, { useState, useEffect } from "react";
import { useProcessBuilder } from "../../contexts/api/ProcessBuilderContext";
import NewGroupForm from "./NewGroupForm";
import NewProcessForm from "./NewProcessForm";
import GroupsCard from "./GroupsCard";
import ProcessCard from "./ProcessCard";
import TasksBuilder from "./TasksBuilder";
import StepByStepSetUp from "../StepByStep/StepByStepSetUp"; // Import your StepByStep component
import { useLocation } from "react-router-dom"; // Import useLocation from react-router-dom

const ProcessBody = () => {
  const {
    selectedProject,
    fetchGroups,
    fetchProcesses,
    projects,
    setSelectedProject,
  } = useProcessBuilder();
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isProcessFormVisible, setIsProcessFormVisible] = useState(false);
  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [selectedGroupName, setSelectedGroupName] = useState("");
  const [selectedProcessName, setSelectedProcessName] = useState("");
  const [showGroups, setShowGroups] = useState(true);
  const [showProcessCard, setShowProcessCard] = useState(false);

  const location = useLocation(); // Get the current route

  const handleSubmitNewGroup = () => {
    setIsFormVisible(!isFormVisible);
    setIsProcessFormVisible(false);
  };

  const handleSubmitNewProcess = () => {
    setIsProcessFormVisible(!isProcessFormVisible);
    setIsFormVisible(false);
  };

  const handleCloseGroupForm = () => {
    setIsFormVisible(false);
  };

  const handleCloseProcessForm = () => {
    setIsProcessFormVisible(false);
  };

  const handleGroupClick = (groupId, groupName) => {
    setSelectedGroupId(groupId);
    setSelectedGroupName(groupName);
    fetchProcesses(groupId); // Fetch processes for the selected group
    setShowProcessCard(true);
    setIsFormVisible(false);
    setShowGroups(false);
    setSelectedProcessName("");
  };

  const handleBackToGroups = () => {
    setSelectedGroupId(null);
    setSelectedGroupName("");
    setSelectedProcessName("");
    setShowProcessCard(false);
    setShowGroups(true);
    fetchGroups(selectedProject.ProjectId);
  };

  const handleProjectClick = () => {
    setShowGroups(true);
    setShowProcessCard(false);
    setSelectedGroupId(null);
    setSelectedGroupName("");
    setSelectedProcessName("");
  };

  const handleProcessClick = (process) => {
    setSelectedProcessName(process.name);
    setShowProcessCard(false);
  };

  useEffect(() => {
    if (!selectedProject && projects && projects.length > 0) {
      setSelectedProject(projects[0]);
    }
  }, [projects, selectedProject, setSelectedProject]);

  useEffect(() => {
    if (selectedProject) {
      fetchGroups(selectedProject.ProjectId);
    }
  }, [selectedProject]);

  useEffect(() => {
    if (selectedGroupId) {
      fetchProcesses(selectedGroupId); // Fetch processes when selectedGroupId changes
    }
  }, [selectedGroupId, fetchProcesses]);

  const isTasksBuilderVisible = !!selectedProcessName;

  return (
    <div className="process-body-container">
      <div className="bg-white px-6 py-3 flex lg:flex-row flex-col gap-5 justify-between items-center border-b border-b-[#ADADAD] rounded-tr-xl custom-shadow">
        <span className="text-lg font-medium">
          <span
            onClick={handleProjectClick}
            className="cursor-pointer hover:text-orange"
          >
            {selectedProject ? selectedProject.title : "No Project Selected"}
          </span>
          {selectedGroupName && (
            <>
              <span style={{ color: "black" }}> &gt; </span>
              <span
                onClick={() =>
                  handleGroupClick(selectedGroupId, selectedGroupName)
                } // Ensures group is clickable to go back
                className="cursor-pointer hover:text-orange handleGroupClick"
                style={{ color: "#676767", fontSize: "15px" }}
              >
                {selectedGroupName} ({selectedGroupId})
              </span>
              {selectedProcessName && (
                <>
                  <span style={{ color: "black" }}> &gt; </span>
                  <span style={{ color: "#676767", fontSize: "15px" }}>
                    {selectedProcessName}
                  </span>
                </>
              )}
            </>
          )}
        </span>

        <div>
          {showGroups && !isTasksBuilderVisible && !showProcessCard && (
            <button
              onClick={handleSubmitNewGroup}
              className="bg-[#0B98D1] px-4 py-2 text-base font cursor-pointer text-white flex p-1.5 gap-[5px] items-center rounded-[5px]"
            >
              <div className="bg-white rounded-full h-6 w-6 flex justify-center items-center">
                <img
                  className="h-3 w-3"
                  src="/assets/ProcessBuilder/PlusAdd.png"
                  alt="Add"
                />
              </div>
              <span>Add New Group</span>
            </button>
          )}
          {showProcessCard && !isTasksBuilderVisible && (
            <button
              onClick={handleSubmitNewProcess}
              className="bg-[#0B98D1] px-4 py-2 text-base font cursor-pointer text-white flex p-1.5 gap-[5px] items-center rounded-[5px]"
            >
              <div className="bg-white rounded-full h-6 w-6 flex justify-center items-center">
                <img
                  className="h-3 w-3"
                  src="/assets/ProcessBuilder/PlusAdd.png"
                  alt="Add"
                />
              </div>
              <span>Add New Process</span>
            </button>
          )}
        </div>
      </div>

      <div className="h-[780px] overflow-y-scroll process_builder_sidebar py-4 relative px-5">
        {isFormVisible && (
          <div className="absolute left-0 right-0 bg-white z-20">
            <NewGroupForm handleClose={handleCloseGroupForm} />
          </div>
        )}
        {isProcessFormVisible && (
          <div className="absolute left-0 right-0 bg-white z-20">
            <NewProcessForm handleClose={handleCloseProcessForm} />
          </div>
        )}
        <div>
          {showProcessCard ? (
            <ProcessCard
              groupId={selectedGroupId}
              onProcessClick={handleProcessClick}
            />
          ) : (
            showGroups && <GroupsCard onGroupClick={handleGroupClick} />
          )}
          {location.pathname === "/process-builder" &&
            isTasksBuilderVisible && (
              <TasksBuilder selectedProcessName={selectedProcessName} />
            )}
          {location.pathname === "/stepbystep" && isTasksBuilderVisible && (
            // <TasksBuilder selectedProcessName={selectedProcessName} />
            <StepByStepSetUp selectedProcessName={selectedProcessName} /> // Render StepByStep component for this route
          )}
        </div>
      </div>
    </div>
  );
};

export default ProcessBody;

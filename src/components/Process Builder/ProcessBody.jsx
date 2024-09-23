import React, { useState, useEffect } from "react";
import { useProcessBuilder } from "../../contexts/api/ProcessBuilderContext";
import NewGroupForm from "./NewGroupForm";
import NewProcessForm from "./NewProcessForm";
import GroupsCard from "./GroupsCard";
import ProcessCard from "./ProcessCard";
import TasksBuilder from "./TasksBuilder"; // Import TasksBuilder

const ProcessBody = () => {
  const { selectedProject, fetchGroups, fetchProcesses } = useProcessBuilder();
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isProcessFormVisible, setIsProcessFormVisible] = useState(false);
  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [selectedGroupName, setSelectedGroupName] = useState("");
  const [selectedProcessName, setSelectedProcessName] = useState("");
  const [showGroups, setShowGroups] = useState(true);
  const [showProcess, setshowProcess] = useState(true);
  
  const [showProcessCard, setShowProcessCard] = useState(false); // Manage process card visibility

  const handleSubmitNewGroup = () => {
    setIsFormVisible(!isFormVisible);
    setIsProcessFormVisible(false); // Ensure process form is hidden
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
  };

  const handleBackToGroups = () => {
    setSelectedGroupId(null);
    setSelectedGroupName("");
    setSelectedProcessName(""); // Clear selectedProcessName
    setShowProcessCard(false);
    setShowGroups(true);
    fetchGroups(selectedProject.ProjectId); // Refetch groups to refresh the view
  };

  const handleProjectClick = () => {
    setShowGroups(true);
    setShowProcessCard(false);
    setSelectedGroupId(null);
    setSelectedGroupName("");
    setSelectedProcessName(""); // Clear selectedProcessName
  };

  const handleProcessClick = (process) => {
    setSelectedProcessName(process.name); // Set selected process name
    setShowProcessCard(false); // Hide process cards
  };

  const handleGroupNameClick = () => {
    if (selectedGroupId) {
      handleGroupClick(selectedGroupId, selectedGroupName);
    }
  };

  useEffect(() => {
    if (selectedProject) {
      fetchGroups(selectedProject.ProjectId);
    }
  }, []);

  // Determine if TasksBuilder is visible
  const isTasksBuilderVisible = !!selectedProcessName;

  return (
    <div className="process-body-container">
      <div className="bg-white px-6 py-3 flex justify-between items-center border-b border-b-[#ADADAD] rounded-tr-xl custom-shadow">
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
              {/* Add an onClick to handle group name click */}
              <span
                onClick={handleGroupNameClick} // Clicking on group name triggers process fetching
                className="cursor-pointer hover:text-orange"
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

      <div className="h-[760px] overflow-y-scroll process_builder_sidebar py-4 relative px-5">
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
           showProcess && <ProcessCard groupId={selectedGroupId} onProcessClick={handleProcessClick} />
          ) : (
            showGroups && <GroupsCard onGroupClick={handleGroupClick} />
          )}
          {isTasksBuilderVisible && (
            <TasksBuilder selectedProcessName={selectedProcessName} />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProcessBody;

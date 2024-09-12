import React, { useState, useEffect } from "react";
import { useProcessBuilder } from "../../contexts/api/ProcessBuilderContext"; // Import the context
import NewGroupForm from "./NewGroupForm";
import GroupsCard from "./GroupsCard";

const ProcessBody = () => {
  const { selectedProject, setSelectedGroup, setSelectedProcess, fetchGroups } = useProcessBuilder(); 
  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleSubmitNewGroup = () => {
    setIsFormVisible(!isFormVisible);
  };

  const handleCloseGroupForm = () => {
    setIsFormVisible(false);
  };

  // Fetch groups when the selected project changes
  useEffect(() => {
    if (selectedProject) {
      fetchGroups(selectedProject.ProjectId);
    }
  }, [selectedProject, fetchGroups]);

  return (
    <div className="process-body-container">
      {/* Breadcrumb Section (HEADER) */}
      <div className="bg-white px-6 py-3 flex justify-between items-center border-b border-b-[#ADADAD] rounded-tr-xl custom-shadow">
        {/* Project name */}
        <span className="text-lg font-medium">
          {selectedProject ? selectedProject.title : "No Project Selected"} 
        </span>
        <div>
          <div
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
          </div>
        </div>
      </div>

      <div className="h-[760px] overflow-y-scroll process_builder_sidebar py-4 relative px-5">
        {isFormVisible && (
          <div className="absolute left-0 right-0 bg-white z-20">
            <NewGroupForm handleClose={handleCloseGroupForm} />
          </div>
        )}

        <div>
          <GroupsCard />
        </div>
      </div>

      {/* Optional: If no Group Available */}
      {/* Uncomment this section if needed */}
      {/* <div>
        <div className="flex justify-center">
          <div className="card py-8 mx-auto">
            <div className="max-w-[636px] lg:px-[97px] min-h-[532px] px-10 py-20 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px]">
              <h2 className="text-[32px] text-[#B7B7B7] text-center">
                There is currently no existing Group for you to edit
              </h2>
            </div>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default ProcessBody;

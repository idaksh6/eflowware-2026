import React, { useEffect } from "react";
import { useProcessBuilder } from "../../contexts/api/ProcessBuilderContext";

const GroupsCard = () => {
  const { groups, fetchGroups, selectedProject } = useProcessBuilder();

  useEffect(() => {
    if (selectedProject && fetchGroups) {
      // Pass the selected project's ProjectId to fetchGroups
      fetchGroups(selectedProject.ProjectId); 
    }
  }, [selectedProject, fetchGroups]);

  // Filter groups based on selected project
  const filteredGroups = groups.filter(
    (group) => group.projectId === selectedProject?.ProjectId
  );

  return (
    <div className="grid grid-cols-4 gap-5">
      { 
        filteredGroups?.map((group) => (
          <div key={group.id} className="relative group cursor-pointer">
            <img
              className="w-full h-full object-cover group-hover:hidden"
              src="/assets/ProcessBuilder/GroupBackImage.png"
              alt="Default Group Background"
            />
            <img
              className="w-full h-full object-cover hidden group-hover:block"
              src="/assets/ProcessBuilder/ActiveGroupBackImage.png"
              alt="Active Group Background"
            />
            <div className="absolute inset-0 flex flex-col justify-center items-center">
              <div className="bg-white relative top-2.5 rounded-[10px] flex justify-center items-center flex-col py-1 px-4">
                <h2 className="text-[17px] text-black font-medium">{group.name}</h2>
                <span className="whitespace-nowrap text-[15px] text-[#040404]">
                  ({group.groupId})
                </span>
              </div>
            </div>
          </div>
        ))
      }
    </div>
  );
};

export default GroupsCard;

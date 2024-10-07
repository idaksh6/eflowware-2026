import React from "react";
import { useProcessBuilder } from "../../contexts/api/ProcessBuilderContext";

const GroupsCard = ({ onGroupClick }) => {
  const { groups, selectedProject } = useProcessBuilder();

  // Filter groups based on selected project
  const filteredGroups = groups.filter(
    (group) => group.projectId === selectedProject?.ProjectId
  );

  return (
    <div className=" flex flex-wrap gap-5">
      {filteredGroups?.map((group) => (
        <div
          key={group.groupId}
          onClick={() => onGroupClick(group.groupId, group.name)} // Pass groupId and groupName when clicked
          className="relative w-[196px] h-[87px] group cursor-pointer"
        >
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
            <div className="bg-white relative top-2  rounded-[10px] flex justify-center items-center flex-col py-1 px-7">
              <h2 className="text-[17px] text-black font-medium custom-text-clamp-100">{group.name}</h2>
              <span className="whitespace-nowrap text-[15px] custom-text-clamp-125 text-[#040404]">
                ({group.groupId})
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GroupsCard;

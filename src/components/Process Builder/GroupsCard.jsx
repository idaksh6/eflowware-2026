import React from "react";
import { useAllProjectGroups } from "../../contexts/api/ProjectGroupContext";

function GroupsCard() {
  const { Groups } = useAllProjectGroups();
  return (
    <div className="grid grid-cols-5">
      {Groups.map((item, index) => (
        <div key={index} className="relative w-fit">
          <img src="/assets/ProcessBuilder/GroupBackImage.png" alt="" />
          <div className="absolute w-fit bg-white z-10 left-[20%] right-0 bottom-0 top-0 ">
          <h2>{item.name}</h2>
          <span>{item.groupId}</span>
          </div>
         
        </div>
      ))}
    </div>
  );
}

export default GroupsCard;

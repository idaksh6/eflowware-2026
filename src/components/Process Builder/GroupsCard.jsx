import React, { useState, useEffect } from "react";
import { useProcessBuilder } from "../../contexts/api/ProcessBuilderContext";
import { FaEdit } from "react-icons/fa";
import { useLocation } from "react-router-dom";

const GroupsCard = ({ onGroupClick }) => {
  const { groups, selectedProject, updateGroup } = useProcessBuilder();
  const [editingGroupId, setEditingGroupId] = useState(null);
  const [editedName, setEditedName] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsEditMode(location.pathname.startsWith("/edit-process"));
  }, [location]);

  const filteredGroups = groups.filter(
    (group) => group.projectId === selectedProject?.ProjectId
  );

  const handleEditClick = (groupId, currentName, e) => {
    e.stopPropagation();
    setEditingGroupId(groupId);
    setEditedName(currentName);
  };

  const handleNameChange = (e) => {
    setEditedName(e.target.value);
  };

  const handleNameSave = (groupId) => {
    if (editedName.trim() !== "") {
      updateGroup(groupId, { name: editedName.trim() });
    }
    setEditingGroupId(null);
  };

  return (
    <div className="flex flex-wrap gap-5">
      {filteredGroups?.map((group) => (
        <div
          key={group.groupId}
          onClick={() => onGroupClick(group.groupId, group.name)}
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
          <div
            className={`absolute inset-0 flex flex-col justify-center items-center ${
              editingGroupId === group.groupId ? "p-2.5" : ""
            }`}
          >
            <div
              className={`bg-white relative top-2 rounded-[10px] flex justify-center items-center flex-col py-1 ${
                editingGroupId === group.groupId ? "" : "px-7"
              }`}
            >
              {isEditMode && editingGroupId === group.groupId ? (
                <input
                  type="text"
                  value={editedName}
                  onChange={handleNameChange}
                  onBlur={() => handleNameSave(group.groupId)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      handleNameSave(group.groupId);
                    }
                  }}
                  onClick={(e) => e.stopPropagation()}
                  autoFocus
                  className="text-[17px] text-black font-medium w-full text-center bg-transparent border-none outline-none p-0 m-0"
                />
              ) : (
                <div className="flex items-center space-x-2">
                  <h2 className="text-[17px] text-black font-medium custom-text-clamp-100 cursor-text">
                    {group.name}
                  </h2>
                  {isEditMode && (
                    <FaEdit
                      className="text-gray-500 hover:text-gray-700 cursor-pointer"
                      onClick={(e) =>
                        handleEditClick(group.groupId, group.name, e)
                      }
                    />
                  )}
                </div>
              )}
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

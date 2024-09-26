import React from "react";
import Skeleton from "react-loading-skeleton";

export const SelectGroups = ({
  selectedProjectGroups,
  loadingGroups,
  handleSelectGroup,
  setProcess,
  process,
  // Added this prop to track selected groups
}) => {
  const getMessage = () => {
    if (loadingGroups) return null;
    if (selectedProjectGroups === null) {
      return "Please select a project to get the groups under it.";
    }
    if (selectedProjectGroups.length === 0) {
      return "No groups available under this project.";
    }
    return null;
  };

  const handleCheckboxChange = (event, groupId) => {
    const isChecked = event.target.checked;
    if (isChecked) {
      handleSelectGroup(groupId);
    } else {
      handleUnselectGroup(groupId); // Handle the uncheck case
    }
  };

  const handleUnselectGroup = (groupId) => {
    setProcess((prevProcesses) =>
      prevProcesses.filter((process) => process.groupId !== groupId)
    );
  };

  return (
    <>
      <h1 className="text-3xl font-medium pt-2">Select Group(s)</h1>
      <div className="border border-orange border-[3px] rounded-lg p-4 mt-4 min-h-screen">
        {loadingGroups ? (
          <Skeleton height={20} count={4} />
        ) : getMessage() ? (
          <p className="text-center">{getMessage()}</p>
        ) : (
          selectedProjectGroups.map((group) => (
            <label key={group.id} className="block mb-2">
              <input
                type="checkbox"
                name="group"
                value={group.id}
                onChange={(e) => handleCheckboxChange(e, group.id)} // Pass event and groupId
              />{" "}
              {group.name}
            </label>
          ))
        )}
      </div>
    </>
  );
};

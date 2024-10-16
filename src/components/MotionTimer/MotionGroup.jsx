import React, { useState, useEffect } from "react";
import { Reorder } from "framer-motion";
import { CiSquarePlus, CiSquareMinus } from "react-icons/ci";
import MotionDetail from "./MotionDetail";
import NoMotionGroupsFound from "./NoMotionGroupsFound";
import Skeleton from "react-loading-skeleton"; // Import Skeleton component
import "react-loading-skeleton/dist/skeleton.css"; // Import Skeleton styles

const MotionGroup = ({
  motionGroups = [],
  motionDetails,
  setMotionGroups,
  loadingDetails,
  expandedGroupId,
  setExpandedGroupId,
  selectedGroup,
  setSelectedGroup,
  contextMenuRef,
  setContextMenu,
  loadingGroups,
  fetchMotionGroups,
  selectedIndustry,
  fetchMotionDetails,
  onCreateNewGroup,
  setMotionDetails,
}) => {
  const [editGroupId, setEditGroupId] = useState(null); // Track which group is being edited
  const [newGroupName, setNewGroupName] = useState(""); // Track new group name during edit

  const handleRightClick = (event, group) => {
    event.preventDefault();
    setSelectedGroup(group);
    setContextMenu({
      visible: true,
      x: event.pageX,
      y: event.pageY,
    });
  };

  const handleDoubleClick = (group) => {
    setEditGroupId(group.id); // Enable edit mode for the clicked item
    setNewGroupName(group.name); // Set the current group name in the input
  };

  const handleInputChange = (event) => {
    setNewGroupName(event.target.value);
  };

  const handleBlur = (group) => {
    saveGroupName(group); // Save changes when the input loses focus
  };

  const handleKeyDown = (event, group) => {
    if (event.key === "Enter") {
      saveGroupName(group); // Save changes when Enter is pressed
    }
  };

  const saveGroupName = (group) => {
    const updatedGroups = motionGroups.map((g) =>
      g.id === group.id ? { ...g, name: newGroupName } : g
    );
    setMotionGroups(updatedGroups); // Update the group name in the state
    setEditGroupId(null); // Exit edit mode
  };

  useEffect(() => {
    if (selectedIndustry) {
      fetchMotionGroups(selectedIndustry.id);
      setExpandedGroupId(null); // Reset expanded group when industry changes
    }
  }, [selectedIndustry]);

  useEffect(() => {
    if (expandedGroupId) {
      fetchMotionDetails(expandedGroupId);
    }
  }, [expandedGroupId]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        (contextMenuRef.current &&
          !contextMenuRef.current.contains(event.target)) ||
        contextMenuRef.current == null
      ) {
        setContextMenu(null);
        setSelectedGroup(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleAddNewMotion = () => {
    const newGroup = { id: `new-${Date.now()}`, name: "New Group" };
    const updatedGroups = [...motionGroups];
    updatedGroups.splice(motionGroups.length, 0, newGroup);
    setMotionGroups(updatedGroups);
    setContextMenu(null);
  };

  const handleRowClick = (event, group) => {
    event.preventDefault();
    setSelectedGroup(group);
  };

  if (loadingGroups) {
    return (
      <div className="w-11/12 mx-auto border border-[#DEE2E6] overflow-x-auto mb-8">
        {/* Header Skeleton */}
        <div className="flex min-w-[400px] border-b border-[#DEE2E6] font-medium text-base">
          <div className="p-3 w-1/12 border-r border-[#DEE2E6]">
            <Skeleton width="100%" height="20px" />
          </div>
          <div className="p-3 w-11/12">
            <Skeleton width="100%" height="20px" />
          </div>
        </div>

        {/* List Skeleton */}
        <div className="divide-y divide-[#DEE2E6]">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="relative flex items-center min-w-[400px] border-b border-[#DEE2E6]"
            >
              <div className="p-3 w-1/12 text-center border-r border-[#DEE2E6]">
                <Skeleton width="100%" height="20px" />
              </div>
              <div className="p-3 w-11/12">
                <Skeleton width="100%" height="20px" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (motionGroups.length === 0) {
    return <NoMotionGroupsFound onCreateNewGroup={onCreateNewGroup} />;
  }

  return (
    <div className="w-11/12 mx-auto border border-[#DEE2E6] overflow-x-auto mb-8">
      {/* Header */}
      <div className="flex min-w-[400px] border-b border-[#DEE2E6] font-medium text-base">
        <div className="sm:p-2 pt-2 pb-2 text-center w-1/12 min-w-[12%] md:min-w-[10%] md:w-[10%] border-r border-[#DEE2E6]">
          S.NO
        </div>
        <div className="sm:p-2 pt-2 pb-2 pl-2 w-10/12 ">Motion Group</div>
      </div>

      {/* Reorderable List */}
      <Reorder.Group
        axis="y"
        values={motionGroups}
        onReorder={setMotionGroups}
        as="div"
        className="divide-y divide-[#DEE2E6]"
      >
        {motionGroups.map((group, index) => (
          <React.Fragment key={group.id}>
            <Reorder.Item
              value={group}
              as="div"
              onClick={(e) => handleRowClick(e, group)} // Handle row click
              onContextMenu={(e) => handleRightClick(e, group)} // Handle right-click for context menu
              onDoubleClick={() => handleDoubleClick(group)} // Double-click to edit
              className={`relative flex items-center min-w-[400px] ${
                selectedGroup?.id === group.id ? "bg-[#D6EAF8]" : ""
              }`}
            >
              <div
                className="p-3 w-1/12 md:w-[10%] min-w-[12%] md:min-w-[10%] text-center border-r border-[#DEE2E6] cursor-pointer"
                onClick={() =>
                  setExpandedGroupId(
                    expandedGroupId === group.id ? null : group.id
                  )
                }
              >
                {index + 1}
              </div>
              <div className="p-3 w-10/12 cursor-pointer">
                {editGroupId === group.id ? (
                  <input
                    type="text"
                    value={newGroupName}
                    onChange={handleInputChange}
                    onBlur={() => handleBlur(group)}
                    onKeyDown={(e) => handleKeyDown(e, group)}
                    className="border rounded px-2 py-1 w-full"
                    autoFocus
                  />
                ) : (
                  group.name
                )}
              </div>
              <div className="p-3 flex justify-between items-center">
                {expandedGroupId === group.id ? (
                  <CiSquareMinus
                    className="text-red-500 text-xl cursor-pointer"
                    onClick={() =>
                      setExpandedGroupId(
                        expandedGroupId === group.id ? null : group.id
                      )
                    }
                  />
                ) : (
                  <CiSquarePlus
                    className="text-blue-800 text-xl cursor-pointer"
                    onClick={() =>
                      setExpandedGroupId(
                        expandedGroupId === group.id ? null : group.id
                      )
                    }
                  />
                )}
              </div>
            </Reorder.Item>

            <MotionDetail
              expandedGroupId={expandedGroupId}
              group={group}
              loadingDetails={loadingDetails}
              motionDetails={motionDetails}
              fetchMotionDetails={fetchMotionDetails}
              setMotionDetails={setMotionDetails}
            />
          </React.Fragment>
        ))}
        <div className="flex justify-end p-3 min-w-[400px]">
          <div>
            <button>
              <img
                src="assets/main/plus-icon.png"
                alt="Add Motion Icon"
                className="w-4 h-4 md:w-5 md:h-5"
              />
            </button>
          </div>
          <div>
            <button className="ml-2 text-base" onClick={handleAddNewMotion}>
              Add New Motion
            </button>
          </div>
        </div>
      </Reorder.Group>
    </div>
  );
};

export default MotionGroup;

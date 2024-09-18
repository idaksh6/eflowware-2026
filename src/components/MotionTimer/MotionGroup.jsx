import React, { useEffect } from "react";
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
}) => {
  const handleRightClick = (event, group) => {
    event.preventDefault();
    setSelectedGroup(group);
    setContextMenu({
      visible: true,
      x: event.pageX,
      y: event.pageY,
    });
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
        contextMenuRef.current &&
        !contextMenuRef.current.contains(event.target)
      ) {
        setContextMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (loadingGroups) {
    return (
      <div className="w-11/12 mx-auto border border-[#DEE2E6] overflow-x-auto mb-8">
        {/* Header Skeleton */}
        <div className="flex min-w-[400px] border-b border-[#DEE2E6] font-medium text-base">
          <div className="p-3 w-10/12 md:w-1/12 border-r border-[#DEE2E6]">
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
        <div className="p-3 w-10/12 md:w-1/12 border-r border-[#DEE2E6]">
          SL.NO.
        </div>
        <div className="p-3 w-11/12">Motion Group</div>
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
              onContextMenu={(e) => handleRightClick(e, group)}
              className={`relative flex items-center min-w-[400px] border-b border-[#DEE2E6] ${
                selectedGroup?.id === group.id ? "bg-[#D6EAF8]" : ""
              }`}
            >
              <div
                className="p-3 w-1/12 text-center border-r border-[#DEE2E6] cursor-pointer text-[15px]"
                onClick={() =>
                  setExpandedGroupId(
                    expandedGroupId === group.id ? null : group.id
                  )
                }
              >
                {index + 1}
              </div>
              <div className="p-3 w-11/12 cursor-pointer text-[15px]">
                {group.name}
              </div>
              <div className="p-3 text-[15px] flex justify-between items-center">
                {expandedGroupId === group.id ? (
                  <CiSquareMinus
                    className="text-red-500 text-xl cursor-pointer text-[15px]"
                    onClick={() =>
                      setExpandedGroupId(
                        expandedGroupId === group.id ? null : group.id
                      )
                    }
                  />
                ) : (
                  <CiSquarePlus
                    className="text-blue-800 text-xl cursor-pointer text-[15px]"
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
            />
          </React.Fragment>
        ))}
        <div className="bg--900 flex justify-end p-3">
          <button>
            <img
              src="assets/main/plus-icon.png"
              alt="Add Motion Icon"
              className="w-4 h-4 md:w-5 md:h-5"
            />
          </button>
          <span className="ml-2 text-base">Add New Motion</span>
        </div>
      </Reorder.Group>
    </div>
  );
};

export default MotionGroup;

import React, { useState, useEffect, useCallback, useRef } from "react";
// import { useIndustries } from "../../contexts/api/IndustryContext";
import { useMotionTimer } from "../../contexts/api/MotionTimerContext";
import IndustryList from "./IndustryList"; // Import the new component
import MotionGroup from "./MotionGroup";
import ContextMenu from "./ContextMenu";
import SelectedIndustry from "./SelectedIndustry";

const MotionTimer = () => {
  const {
    industries,
    motionGroups,
    motionDetails,
    setMotionGroups,
    loading,
    loadingGroups,
    loadingDetails,
    fetchMotionGroups,
    fetchMotionDetails,
  } = useMotionTimer();

  const [selectedIndustry, setSelectedIndustry] = useState(null);
  const [expandedGroupId, setExpandedGroupId] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);
  const contextMenuRef = useRef(null);

  return (
    <div className="flex flex-col rounded-xl md:flex-row m-10 h-auto shadow-2xl ">
      {/* Industry List Component  */}
      <IndustryList
        industries={industries}
        selectedIndustry={selectedIndustry}
        setSelectedIndustry={setSelectedIndustry}
        loading={loading}
      />
      {/* Industry List Component */}

      <section className="w-full pt-5 text-left bg-white text-black rounded-r-lg shadow-lg">
        {/* Selected Industry Component */}
        <SelectedIndustry selectedIndustry={selectedIndustry} />

        {/* Motion Group Component */}
        <MotionGroup
          motionGroups={motionGroups}
          motionDetails={motionDetails}
          setMotionGroups={setMotionGroups}
          loadingGroups={loadingGroups}
          loadingDetails={loadingDetails}
          fetchMotionGroups={fetchMotionGroups}
          fetchMotionDetails={fetchMotionDetails}
          expandedGroupId={expandedGroupId}
          setExpandedGroupId={setExpandedGroupId}
          selectedGroup={selectedGroup}
          setSelectedGroup={setSelectedGroup}
          contextMenuRef={contextMenuRef}
          setContextMenu={setContextMenu}
          selectedIndustry={selectedIndustry}
        />
        {/* Motion Group Component */}
      </section>

      {/* Context Menu component */}
      <ContextMenu
        contextMenu={contextMenu}
        contextMenuRef={contextMenuRef}
        setContextMenu={setContextMenu}
        selectedGroup={selectedGroup}
        motionGroups={motionGroups}
        setMotionGroups={setMotionGroups}
      />
      {/* Context Menu component */}
    </div>
  );
};

export default MotionTimer;

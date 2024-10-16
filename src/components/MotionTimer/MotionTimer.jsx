import React, { useState, useEffect, useRef } from "react";
import IndustryList from "./IndustryList";
import MotionGroup from "./MotionGroup";
import ContextMenu from "./ContextMenu";
import SelectedIndustry from "./SelectedIndustry";
import { useMotionTimer } from "../../contexts/api/MotionTimerContext";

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
    defaultIndustry,
    setMotionDetails,
  } = useMotionTimer();

  const [selectedIndustry, setSelectedIndustry] = useState(null);
  const [expandedGroupId, setExpandedGroupId] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);
  const contextMenuRef = useRef(null);

  useEffect(() => {
    // Set the first industry as selected on load
    if (industries.length > 0) {
      setSelectedIndustry(industries[0]);
    }
  }, [industries]);

  return (
    <div className="flex flex-col rounded-xl md:flex-row my-11 min-h-lvh container mx-auto 2xl:px-0 px-5">
      <IndustryList
        industries={industries}
        selectedIndustry={selectedIndustry}
        setSelectedIndustry={setSelectedIndustry}
        loading={loading}
      />
      <section className="w-full pt-5 text-left bg-white text-black rounded-r-lg shadow-lg overflow-auto">
        <SelectedIndustry
          selectedIndustry={selectedIndustry}
          defaultIndustry={defaultIndustry}
          loading={loading}
        />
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
          setMotionDetails={setMotionDetails}
        />
      </section>
      <ContextMenu
        contextMenu={contextMenu}
        contextMenuRef={contextMenuRef}
        setContextMenu={setContextMenu}
        selectedGroup={selectedGroup}
        motionGroups={motionGroups}
        setMotionGroups={setMotionGroups}
      />
    </div>
  );
};

export default MotionTimer;

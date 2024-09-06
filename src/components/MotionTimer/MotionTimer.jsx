import React, { useContext, useEffect, useState } from "react";
import { IndustryContext } from "../../contexts/api/IndustryContext";
import { MotionGroupContext } from "../../contexts/api/MotionGroupContext";
import IndustryComponent from "./IndustryComponent";
import MotionGroupComponent from "./MotionGroupComponent";
import { Reorder } from "framer-motion";

const MotionTimer = () => {
  const { industries, fetchIndustries } = useContext(IndustryContext);
  const {
    motionGroups,
    motionDetails,
    loading: motionGroupsLoading,
    fetchMotionGroups,
    fetchMotionDetails,
  } = useContext(MotionGroupContext);
  const [loading, setLoading] = useState(true);
  const [selectedIndustry, setSelectedIndustry] = useState(null);
  const [expandedRow, setExpandedRow] = useState(null);

  useEffect(() => {
    const loadIndustries = async () => {
      await fetchIndustries();
      if (industries.length > 0 && !selectedIndustry) {
        const defaultIndustry = industries[0];
        setSelectedIndustry(defaultIndustry);
        await fetchMotionGroups(defaultIndustry.id);
      }
      setLoading(false);
    };

    loadIndustries();
  }, [fetchIndustries, industries, selectedIndustry]);

  useEffect(() => {
    if (selectedIndustry) {
      fetchMotionGroups(selectedIndustry.id);
    }
  }, [selectedIndustry, fetchMotionGroups]);

  const handleIndustryClick = async (industry) => {
    setSelectedIndustry(industry);
    setExpandedRow(null);
    await fetchMotionGroups(industry.id);
  };

  const handleRowClick = async (row) => {
    const isRowExpanded = expandedRow === row.slNo;
    setExpandedRow(isRowExpanded ? null : row.slNo);

    if (!isRowExpanded) {
      await fetchMotionDetails(selectedIndustry.id, row.slNo);
    }
  };

  const handleAddMotionGroup = () => {
    // Add motion group logic here
  };

  if (loading || motionGroupsLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div
      className="bg-no-repeat bg-cover bg-fixed h-[calc(100vh_-_78.5px)]"
      style={{ backgroundImage: `url(/assets/login/signup-bg.png)` }}
    >
      <div className="container mx-auto px-4 py-12 ">
        <div className="mb-2 rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_10px_15px_5px]">
          <div className="">
            <div className="grid grid-cols-1 md:grid-cols-[264px_80%] border-b border-[#ADADAD]">
              <div className="p-4 bg-[#F4F4F4]">
                <div className="flex items-center">
                  <h1 className="text-xl font-semibold">Motion Timer</h1>
                  <img
                    src="assets/main/menu-icon.png"
                    alt="Menu Icon"
                    className="ml-auto"
                  />
                </div>
              </div>
              <div className="flex justify-between items-center p-3 md:order-none order-2">
                <h1 className="text-xl font-semibold">
                  {selectedIndustry ? selectedIndustry.name : "Loading..."}
                </h1>
              </div>
            </div>
          </div>

          <div className="bg-white grid grid-cols-1 md:grid-cols-[264px_80%] ">
            <IndustryComponent
              industries={industries}
              selectedIndustry={selectedIndustry}
              onIndustryClick={handleIndustryClick}
            />
            <MotionGroupComponent
              motionGroups={motionGroups}
              expandedRow={expandedRow}
              onRowClick={handleRowClick}
              motionDetails={motionDetails}
              onAddMotionGroup={handleAddMotionGroup}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MotionTimer;

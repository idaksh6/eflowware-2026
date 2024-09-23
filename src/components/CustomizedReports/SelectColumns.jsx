import React, { useContext, useEffect, useState } from "react";
import { SelectProject } from "../CustomizedReports/SelectProject";
import { ProcessBuilderProvider } from "../../contexts/api/ProcessBuilderContext";
import Select from "react-select"; // Import the react-select component
import { useProcessBuilder } from "../../contexts/api/ProcessBuilderContext";

export const SelectColumns = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const { projects, fetchProjects } = useProcessBuilder();

  useEffect(() => {
    fetchProjects();
  }, []); // Added fetchProjects to dependency array

  // Convert projects data to the format required by react-select
  const projectOptions = projects.map((project) => ({
    value: project.ProjectId,
    label: project.title,
  }));

  const handleSelectChange = (selected) => {
    setSelectedOption(selected);
  };
  return (
    <div className="w-full sm:w-1/2 lg:w-1/3 p-2">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden min-h-screen pb-10">
        <div className="px-6 pt-6">
          <p className="font-medium mb-1">Select the report you wanted</p>
        </div>
        <div className="px-6">
          {/* Searchable Dropdown */}
          <Select
            value={selectedOption}
            onChange={handleSelectChange}
            options={projectOptions}
            placeholder="Choose one..." // Placeholder for dropdown
            isSearchable // Makes the dropdown searchable
            className="mb-4" // Tailwind styling
          />
          <h1 className="text-3xl font-medium pt-2">Select the Columns</h1>
          {/* Border around selected group */}
          <div className="border border-orange border-[3px] rounded-lg p-4 mt-4 min-h-screen">
            <p>Mandatory column(s)</p>
            <p>Optional column(s)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

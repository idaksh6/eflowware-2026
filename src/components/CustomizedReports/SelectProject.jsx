import React, { useEffect, useState } from "react";
import Select from "react-select";
import Skeleton from "react-loading-skeleton"; // Import skeleton
import { useProcessBuilder } from "../../contexts/api/ProcessBuilderContext";
import { SelectGroups } from "./SelectGroups";
import { SelectProcess } from "./SelectProcess";
import { SelectColumns } from "./SelectColumns";

export const SelectProject = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [loadingGroups, setLoadingGroups] = useState(false);
  const [loadingProcesses, setLoadingProcesses] = useState(false);

  const {
    projects,
    groups,
    fetchProjects,
    fetchGroups,
    fetchProcesses,
    setProcess,
    process,
  } = useProcessBuilder();

  useEffect(() => {
    fetchProjects();
  }, []);

  const projectOptions = projects.map((project) => ({
    value: project.ProjectId,
    label: project.title,
  }));

  const handleSelectChange = async (selected) => {
    setSelectedOption(selected);
    if (selected) {
      try {
        setLoadingGroups(true);
        await fetchGroups(selected.value);
        setLoadingGroups(false);
      } catch (error) {
        console.error("Failed to fetch groups:", error);
        setLoadingGroups(false);
      }
    } else {
      setSelectedOption(null);
      setLoadingGroups(false);
    }
  };

  const handleSelectGroup = async (groupId) => {
    if (groupId) {
      setLoadingProcesses(true);
      try {
        await fetchProcesses(groupId);
        setLoadingProcesses(false);
      } catch (error) {
        console.error("Failed to fetch processes:", error);
        setLoadingProcesses(false);
      }
    }
  };

  return (
    <div className="flex flex-wrap justify-between">
      <div className="w-full sm:w-1/2 lg:w-1/3 p-2">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden pb-10 min-h-screen">
          <div className="px-6 pt-6">
            <p className="font-medium mb-1">Select Project</p>
          </div>
          <div className="px-6">
            <Select
              value={selectedOption}
              onChange={handleSelectChange}
              options={projectOptions}
              placeholder="Choose one..."
              isSearchable
              className="mb-4"
            />
            <SelectGroups
              selectedProjectGroups={groups}
              loadingGroups={loadingGroups}
              handleSelectGroup={handleSelectGroup}
              setProcess={setProcess}
              process={process}
            />
          </div>
        </div>
      </div>

      <SelectProcess process={process} loadingProcesses={loadingProcesses} />
      <SelectColumns />
    </div>
  );
};

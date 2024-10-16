import React, { useEffect, useState } from "react";
import { useProcessBuilder } from "../../contexts/api/ProcessBuilderContext";
import { useParams, useLocation } from "react-router-dom";

const ProjectCard = ({ isCollapsed, onProjectClick }) => {
  const {
    projects,
    fetchProjects,
    fetchGroups,
    fetchProcesses,
    groups,
    process,
    setSelectedProject,
    selectedProject,
    setSelectedGroup,
    setShowProcessCard,
    updateSelectedGroup,
  } = useProcessBuilder();

  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const { projectId } = useParams();
  const location = useLocation();

  const isEditProcessRoute = location.pathname.startsWith("/edit-process");

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    if (isEditProcessRoute && projectId) {
      const project = projects.find((p) => p.ProjectId === projectId);
      if (project) {
        setSelectedProject(project);
        fetchGroups(project.ProjectId);
      }
    }
  }, [isEditProcessRoute, projectId, projects]);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    fetchGroups(project.ProjectId);
    setSelectedGroupId(null);
    onProjectClick(); // Close the sidebar after clicking a project (mobile)
  };

  const handleGroupClick = (group) => {
    setSelectedGroup(group);
    setSelectedGroupId(group.groupId);
    fetchProcesses(group.groupId);
    setShowProcessCard(true);
    updateSelectedGroup(group.groupId, group.name);
  };

  const renderProcessesForGroup = (groupId) => {
    const filteredProcesses = process.filter((p) => p.groupId === groupId);

    return (
      <div className="ml-1">
        <div className="flex flex-col gap-2 border-l border-l-[#676767] border-dashed">
          {filteredProcesses.map((p) => (
            <div key={p.ProcessId} className="flex items-center gap-2">
              <div className="flex">
                <img
                  className="w-3 h-3 object-contain"
                  src="/assets/ProcessBuilder/nextitem.png"
                  alt="Next"
                />
              </div>
              <h4 className="text-[13px] hover:text-orange font-medium overflow-hidden whitespace-nowrap overflow-ellipsis">
                {p.name} ({p.ProcessId})
              </h4>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderGroupsForProject = (project) => {
    if (selectedProject && selectedProject.ProjectId === project.ProjectId) {
      const filteredGroups = groups.filter(
        (group) => group.projectId === selectedProject.ProjectId
      );

      return (
        <div className="mt-6 px-5">
          <div className="flex flex-col gap-4">
            {filteredGroups.map((group) => (
              <div
                key={group.groupId}
                className="rounded flex flex-col cursor-pointer"
                onClick={() => handleGroupClick(group)}
              >
                <div className="flex items-center gap-2">
                  <img
                    className="w-3 h-3 object-contain"
                    src="/assets/ProcessBuilder/SidebarImage.png"
                    alt="Group Icon"
                  />
                  <h4 className="text-[13px] hover:text-orange font-medium">
                    {group.name} ({group.groupId})
                  </h4>
                </div>
                {selectedGroupId === group.groupId &&
                  renderProcessesForGroup(group.groupId)}
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  const renderProject = (project) => (
    <div key={project.ProjectId}>
      <div
        className="flex items-center p-4 rounded-lg shadow-md hover:shadow-lg w-full transition-shadow duration-300 bg-white"
        onClick={() => handleProjectClick(project)}
      >
        <img
          src="/assets/main/project-folder-icon.png"
          alt="Project Icon"
          className="mr-4"
        />
        {!isCollapsed && (
          <div>
            <h2 className="text-lg font-medium">{project.ProjectId}</h2>
            <p className="text-gray-700">{project.title}</p>
            <p className="text-gray-500 text-sm max-w-[217px]">
              {project.description}
            </p>
          </div>
        )}
      </div>
      {!isCollapsed && renderGroupsForProject(project)}
    </div>
  );

  return (
    <div className="flex flex-col gap-4 cursor-pointer">
      {isEditProcessRoute
        ? selectedProject && renderProject(selectedProject)
        : projects.map(renderProject)}
    </div>
  );
};

export default ProjectCard;

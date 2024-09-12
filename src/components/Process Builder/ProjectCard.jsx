import React, { useEffect } from "react";
import { useProcessBuilder } from "../../contexts/api/ProcessBuilderContext"; // Import the custom hook

function ProjectCard() {
  const {
    projects,
    fetchProjects,
    fetchGroups,
    groups,
    setSelectedProject,
    selectedProject,
  } = useProcessBuilder(); // Fetch data from context

  useEffect(() => {
    fetchProjects(); // Fetch projects when component mounts
  }, [fetchProjects]);

  // Handle project selection and fetch corresponding groups
  const handleProjectClick = (project) => {
    setSelectedProject(project); // Set selected project
    fetchGroups(project.ProjectId); // Fetch corresponding groups for the selected project
  };

  // Conditionally render groups for the selected project
  const renderGroupsForProject = (project) => {
    // Check if the project is the selected project
    if (selectedProject && selectedProject.ProjectId === project.ProjectId) {
      // Filter groups based on the selected project's ProjectId
      const filteredGroups = groups.filter(
        (group) => group.projectId === selectedProject.ProjectId
      );


      return (
        <div className="mt-6 px-5">
          <div className="flex flex-col gap-4">
            {filteredGroups.map((group) => (
              <div key={group.groupId} className=" rounded flex items-center gap-2">
                <img className="w-3 h-3 object-contain" src="/assets/ProcessBuilder/SidebarImage.png" alt="" />
                <h4 className="text-[13px] hover:text-orange font-medium">{group.name} ({group.groupId})</h4>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null; // No groups to show if the project is not selected
  };

  return (
    <div className="flex flex-col gap-4 cursor-pointer">
      {projects.map((project) => (
        <div key={project.ProjectId}>
          <div
            className="flex items-center p-4 rounded-lg shadow-md hover:shadow-lg w-fit transition-shadow duration-300 bg-white"
            onClick={() => handleProjectClick(project)} // Handle project selection
          >
            <img
              src="assets/main/project-folder-icon.png"
              alt="Project Icon"
              className="mr-4"
            />
            <div>
              <h2 className="text-lg font-medium">{project.ProjectId}</h2>
              <p className="text-gray-700">{project.title}</p>
              <p className="text-gray-500 text-sm max-w-[217px]">
                {project.description}
              </p>
            </div>
          </div>

          {/* Fetch and display corresponding groups for the selected project */}
          {renderGroupsForProject(project)}
        </div>
      ))}
    </div>
  );
}

export default ProjectCard;

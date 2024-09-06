import React, { useContext } from "react";
import { ProjectContext } from "../../contexts/api/ProjectContext";

function ProjectCard() {
  const { projects, setSelectedProject } = useContext(ProjectContext);

  return (
    <div className="flex flex-col gap-4 cursor-pointer">
      {projects.map((project) => (
        <div
          key={project.id}
          className="flex items-center p-4 rounded-lg shadow-md hover:shadow-lg w-fit transition-shadow duration-300 bg-white"
          onClick={() => setSelectedProject(project)} 
        >
          <img
            src="assets/main/project-folder-icon.png" 
            alt="Project Icon"
            className="mr-4"
          />
          <div>
            <h2 className="text-lg font-medium">{project.id}</h2>
            <p className="text-gray-700">{project.title}</p>
            <p className="text-gray-500 text-sm max-w-[217px]">{project.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProjectCard;

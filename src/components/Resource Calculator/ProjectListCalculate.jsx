import React, { useEffect, useState, useMemo } from "react";
import { useProcessBuilder } from "../../contexts/api/ProcessBuilderContext";
import Skeleton from "react-loading-skeleton"; // Import Skeleton
import "react-loading-skeleton/dist/skeleton.css"; // Skeleton styles
import ResourceCalculatorDashboard from "./ResourceCalcuatorDashboard";

function ProjectListCalculate() {
  const { projects, fetchProjects } = useProcessBuilder(); // Fetch data from context
  const [loading, setLoading] = useState(true); // Add loading state
  const [selectedProject, setSelectedProject] = useState(null); // Track the selected project

  // Fetch projects on component mount
  useEffect(() => {
    const loadProjects = async () => {
      setLoading(true); // Set loading to true before fetching data
      await fetchProjects(); // Fetch projects from context
      setLoading(false); // Set loading to false after data is fetched
    };
    loadProjects();
  }, []);

  // Handle project click
  const handleProjectClick = (project) => {
    setSelectedProject(project); // Set the selected project
  };

  // Memoize the project list so it only recalculates when projects or loading changes
  const projectList = useMemo(() => {
    if (loading) {
      // Show Skeleton while loading
      return Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="flex items-center p-4 bg-[#f4f4f4] rounded-xl shadow-md cursor-pointer transition-shadow duration-300"
        >
          <Skeleton height={50} width={50} className="mr-2" />
          <div>
            <Skeleton width={100} height={20} />
            <Skeleton width={150} height={15} />
            <Skeleton width={120} height={12} />
          </div>
        </div>
      ));
    } else {
      // Show actual projects after loading
      return projects.map((project) => (
        <div
          key={project.ProjectId}
          onClick={() => handleProjectClick(project)} // Set selected project on click
          className="
            flex items-center p-4 bg-[#f4f4f4] rounded-xl shadow-md cursor-pointer 
            transition-shadow duration-300
            hover:shadow-xl hover:bg-[#ED7D31] hover:text-white
          "
        >
          <img
            src="/assets/main/project-folder-icon.png" // Ensure the correct path to the project icon
            alt="Project Icon"
            className="mr-2"
          />
          <div>
            <h2 className="text-lg font-medium">{project.ProjectId}</h2>
            <p className="text-base">{project.title}</p>
            <p className="text-sm">{project.description}</p>
          </div>
        </div>
      ));
    }
  }, [loading, projects]);

  // Conditionally render the dashboard or project list
  return (
    <>
      {selectedProject ? (
        <ResourceCalculatorDashboard project={selectedProject} />
      ) : (
        <div
          className="bg-no-repeat bg-cover bg-fixed h-[calc(100vh_-_78.5px)]"
          style={{ backgroundImage: `url(/assets/login/signup-bg.png)` }}
        >
          <div className="container mx-auto my-11 mt-10 rounded-xl bg-white h-auto shadow-xl">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h1 className="mb-3 text-[36px] font-medium tracking-tight text-gray-900">
                Select Project to Calculate
              </h1>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {projectList} {/* Render the memoized project list */}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ProjectListCalculate;

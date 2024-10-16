import React, { useContext, useEffect, useState } from "react";
import { useProcessBuilder } from "../../contexts/api/ProcessBuilderContext";
import { useLocation, useNavigate } from "react-router-dom"; // Import necessary hooks
import Skeleton from "react-loading-skeleton"; // Import Skeleton
import "react-loading-skeleton/dist/skeleton.css"; // Skeleton styles
import { useTranslation } from "react-i18next";

const ProjectLists = () => {
  const { projects, fetchProjects } = useProcessBuilder(); // Fetch data from context
  const location = useLocation(); // Get the current route
  const navigate = useNavigate(); // Get the navigate function

  const [loading, setLoading] = useState(true); // Add loading state

  const { t, i18n } = useTranslation();

  // Set the title based on the route and language
  const title =
    location.pathname === "/executive-dashboard"
      ? t("select_project_display") // Translation key for displaying the project board
      : t("select_project_edit"); // Translation key for editing the project

  useEffect(() => {
    // Fetch projects when component mounts
    fetchProjects().finally(() => setLoading(false)); // Set loading to false when data is fetched
  }, [i18n.language]); // Refetch when language changes

  // Handle project click
  const handleProjectClick = (projectId) => {
    console.log(projectId);
    // Navigate to the appropriate route
    if (location.pathname === "/executive-dashboard") {
      navigate(`/executive-dashboard/${projectId}`);
    } else {
      // Navigate to edit-process/{projectId} when not on executive dashboard
      navigate(`/edit-process/${projectId}`);
    }
  };

  return (
    <div
      className="bg-no-repeat bg-cover bg-fixed h-[calc(100vh_-_78.5px)]"
      style={{ backgroundImage: `url(/assets/login/signup-bg.png)` }}
    >
      <div className="container mx-auto my-11 mt-10 rounded-xl bg-white h-auto shadow-xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Use the dynamic title here */}
          <h1 className="mb-3 text-[36px] font-medium tracking-tight text-gray-900">
            {title}
          </h1>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {loading
              ? // Show Skeleton while loading
                Array.from({ length: 4 }).map((_, index) => (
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
                ))
              : // Show actual projects after loading
                projects.map((project) => (
                  <div
                    key={project.ProjectId}
                    onClick={() => handleProjectClick(project.ProjectId)} // Add click handler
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
                      <h2 className="text-lg font-medium">
                        {project.ProjectId}
                      </h2>
                      <p className="text-base">{project.title}</p>
                      <p className="text-sm">{project.description}</p>
                    </div>
                  </div>
                ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectLists;

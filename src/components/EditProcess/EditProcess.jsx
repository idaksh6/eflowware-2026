import React, { useContext, useEffect, useState } from "react";


const EditProcess = () => {
  const { projects, fetchProjects } = useContext(ProjectContext); // Use context
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      await fetchProjects(); // Fetch projects when the component mounts
      setLoading(false);
    };

    loadProjects();
  }, [fetchProjects]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div
      className="bg-no-repeat bg-cover bg-fixed h-[calc(100vh_-_78.5px)]"
      style={{ backgroundImage: `url(/assets/login/signup-bg.png)` }}
    >
      <div className="container-fluid mx-auto px-4 py-12 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="mb-3 text-[36px] max-w-[380px] font-medium tracking-tight text-gray-900">
            Select Project to Edit
          </h1>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex items-center p-4 bg-[#f4f4f4] rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <img
                  src="/assets/main/project-folder-icon.png" // Ensure the correct path to the project icon
                  alt="Project Icon"
                  className="mr-4"
                />
                <div>
                  <h2 className="text-lg font-medium">{project.id}</h2>
                  <p className="text-gray-700">{project.title}</p>
                  <p className="text-gray-500 text-sm">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProcess;

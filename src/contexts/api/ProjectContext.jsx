import React, { createContext, useState, useEffect } from "react";

// Create a context
export const ProjectContext = createContext();

// Dummy API function to simulate fetching data
const fetchProjects = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: "ABC2023",
          title: "Company ABC Tender",
          description: "Company ABC Logistics Service Tender 2023",
        },
        {
          id: "BDE2022",
          title: "Company BDE Tender",
          description: "Company BDE Logistics Service Tender 2022",
        },
        {
          id: "BC2022",
          title: "Company BC Tender",
          description: "Company BC Logistics Service Tender 2022",
        },
        {
          id: "AC2022",
          title: "Company AC Tender",
          description: "Company AC Logistics Service Tender 2022",
        },
        {
          id: "DC12022",
          title: "Company DC Tender",
          description: "Company DC Logistics Service Tender 2022",
        },
        {
          id: "DE023",
          title: "Company ABC Tender",
          description: "Company ABC Logistics Service Tender 2023",
        },
        {
          id: "DE2023",
          title: "Company BDE Tender",
          description: "Company BDE Logistics Service Tender 2022",
        },
        {
          id: "DC2022",
          title: "Company BC Tender",
          description: "Company BC Logistics Service Tender 2022",
        },
        {
          id: "EC2022",
          title: "Company AC Tender",
          description: "Company AC Logistics Service Tender 2022",
        },
        {
          id: "FC2022",
          title: "Company DC Tender",
          description: "Company DC Logistics Service Tender 2022",
        },
        {
          id: "NXC2023",
          title: "Company ABC Tender",
          description: "Company ABC Logistics Service Tender 2023",
        },
        {
          id: "BDE12022",
          title: "Company BDE Tender",
          description: "Company BDE Logistics Service Tender 2022",
        },
        {
          id: "B1C2022",
          title: "Company BC Tender",
          description: "Company BC Logistics Service Tender 2022",
        },
        {
          id: "A1C2022",
          title: "Company AC Tender",
          description: "Company AC Logistics Service Tender 2022",
        },
        {
          id: "D1C2022",
          title: "Company DC Tender",
          description: "Company DC Logistics Service Tender 2022",
        },
      ]);
    }, 1000); // Simulate a delay
  });
};

// Provider component
export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null); // New state for selected project

  // Function to fetch industries
  const loadProjects = async () => {
    try {
      const data = await fetchProjects();
      setProjects(data);
      setSelectedProject(data[0]); // Set the first project as the default selected project
    } catch (error) {
      console.error("Failed to fetch projects", error);
    }
  };

  useEffect(() => {
    // Fetch projects on component mount
    loadProjects();
  }, []);

  return (
    <ProjectContext.Provider
      value={{
        projects,
        fetchProjects: loadProjects,
        selectedProject, 
        setSelectedProject, 
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next"; // Import the useTranslation hook

const ProcessBuilderContext = createContext();

export const ProcessBuilderProvider = ({ children }) => {
  const { i18n } = useTranslation(); // Access the current language

  const [projects, setProjects] = useState([]);
  const [groups, setGroups] = useState([]);
  const [process, setProcess] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);

  useEffect(() => {
    const storedProject = localStorage.getItem("selectedProject");
    if (storedProject) {
      setSelectedProject(JSON.parse(storedProject));
    }
  }, []);

  useEffect(() => {
    if (selectedProject) {
      localStorage.setItem("selectedProject", JSON.stringify(selectedProject));
    }
  }, [selectedProject]);

  // Function to fetch projects based on language
  const fetchProjects = async () => {
    const apiBaseURL =
      i18n.language === "fr"
        ? `${import.meta.env.VITE_API_BASE_URL}/fre/projects`
        : `${import.meta.env.VITE_API_BASE_URL}/projects`; // Switch API based on language

    try {
      const response = await axios.get(apiBaseURL);
      setProjects(response.data);
    } catch (err) {
      console.error("Failed to fetch projects:", err);
    }
  };

  const fetchGroups = async (projectId) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/projects/${projectId}/groups`
        // `https://flowware.free.mockoapp.net/api/projects/${projectId}/groups`
      );
      setGroups(response.data);
    } catch (err) {
      console.error("Failed to fetch groups:", err);
    }
  };

  /** Code by abhishek to fetch process */
  const fetchProcesses = async (groupId) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/groups/${groupId}/processes`
        // `https://flowware.free.mockoapp.net/api/groups/${groupId}/processes`
      );
      setProcess(response.data);
    } catch (err) {
      console.error("Failed to fetch processes:", err);
    }
  };

  // const fetchProcesses = async (groupId) => {
  //   try {
  //     const response = await axios.get(
  //       `https://flowware.free.mockoapp.net/api/groups/${groupId}/processes`
  //     );
  //     // Assuming each process has a 'groupId' field to link it back to its group
  //     const processesWithGroupId = response.data.map((process) => ({
  //       ...process,
  //       groupId,
  //     }));
  //     setProcess((prevProcesses) => [
  //       ...prevProcesses,
  //       ...processesWithGroupId,
  //     ]);

  //     console.log(process);
  //   } catch (err) {
  //     console.error("Failed to fetch processes:", err);
  //   }
  // };

  const fetchTasks = async (processId) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/processes/${processId}/tasks`
        // `https://flowware.free.mockoapp.net/api/processes/${processId}/tasks`
      );
      setTasks(response.data);
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
    }
  };

  return (
    <ProcessBuilderContext.Provider
      value={{
        projects,
        groups,
        process,
        tasks,
        fetchProjects,
        fetchGroups,
        fetchProcesses,
        fetchTasks,
        selectedProject,
        setSelectedProject,
        selectedGroup,
        setSelectedGroup,
        setProcess,
      }}
    >
      {children}
    </ProcessBuilderContext.Provider>
  );
};

export const useProcessBuilder = () => {
  return useContext(ProcessBuilderContext);
};

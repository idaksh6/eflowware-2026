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
    const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
    const cleanBaseUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;

    const apiBaseURL =
      i18n.language === "fr"
        ? `${cleanBaseUrl}/fre/projects`
        : `${cleanBaseUrl}/projects`; // Switch API based on language

    try {
      const response = await axios.get(apiBaseURL);
      if (Array.isArray(response.data)) {
        setProjects(response.data);
      } else {
        console.error("Projects API did not return an array:", response.data);
        setProjects([]);
      }
    } catch (err) {
      console.error("Failed to fetch projects:", err);
      setProjects([]);
    }
  };

  const fetchGroups = async (projectId) => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
    const cleanBaseUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;

    try {
      const response = await axios.get(
        `${cleanBaseUrl}/projects/${projectId}/groups`
      );
      if (Array.isArray(response.data)) {
        setGroups(response.data);
      } else {
        console.error("Groups API did not return an array:", response.data);
        setGroups([]);
      }
    } catch (err) {
      console.error("Failed to fetch groups:", err);
      setGroups([]);
    }
  };

  /** Code by abhishek to fetch process */
  const fetchProcesses = async (groupId) => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
    const cleanBaseUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;

    try {
      const response = await axios.get(
        `${cleanBaseUrl}/groups/${groupId}/processes`
      );
      if (Array.isArray(response.data)) {
        setProcess(response.data);
      } else {
        console.error("Processes API did not return an array:", response.data);
        setProcess([]);
      }
    } catch (err) {
      console.error("Failed to fetch processes:", err);
      setProcess([]);
    }
  };

  // const fetchProcesses = async (groupId) => { 
  //   try {
  //     const response = await axios.get(
  //       `https://flowware.free.mockoapp.net/api/groups/${groupId}/processes`
  //     );

  //     // Set the processes directly, replacing the existing ones if the group changes
  //     setProcess(response.data.map((process) => ({
  //       ...process,
  //       groupId,  // Link process to the group it belongs to
  //     })));

  //     console.log("Processes fetched for group:", groupId, response.data);
  //   } catch (err) {
  //     console.error("Failed to fetch processes:", err);
  //   }
  // };


  const fetchTasks = async (processId) => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
    const cleanBaseUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;

    try {
      const response = await axios.get(
        `${cleanBaseUrl}/processes/${processId}/tasks`
      );
      if (Array.isArray(response.data)) {
        setTasks(response.data);
      } else {
        console.error("Tasks API did not return an array:", response.data);
        setTasks([]);
      }
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
      setTasks([]);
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

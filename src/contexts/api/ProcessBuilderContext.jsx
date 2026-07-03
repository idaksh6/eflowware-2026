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

    // Skip API call if no base URL is configured (Projects API not yet available)
    if (!cleanBaseUrl) {
      console.warn("[ProcessBuilder] VITE_API_BASE_URL not set — Projects API skipped (using empty list)");
      setProjects([]);
      return;
    }

    const apiBaseURL =
      i18n.language === "fr"
        ? `${cleanBaseUrl}/fre/projects`
        : `${cleanBaseUrl}/projects`;

    try {
      const response = await axios.get(apiBaseURL);
      if (Array.isArray(response.data)) {
        setProjects(response.data);
      } else {
        console.warn("[ProcessBuilder] Projects API did not return an array — using empty list", response.data);
        setProjects([]);
      }
    } catch (err) {
      console.warn("[ProcessBuilder] Failed to fetch projects (API not ready):", err.message);
      setProjects([]);
    }
  };

  const fetchGroups = async (projectId) => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
    const cleanBaseUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
    if (!cleanBaseUrl) return;
    try {
      const response = await axios.get(
        `${cleanBaseUrl}/projects/${projectId}/groups`
      );
      if (Array.isArray(response.data)) {
        setGroups(response.data);
      } else {
        console.warn("[ProcessBuilder] Groups API did not return an array", response.data);
        setGroups([]);
      }
    } catch (err) {
      console.warn("[ProcessBuilder] Failed to fetch groups:", err.message);
      setGroups([]);
    }
  };

  /** Code by abhishek to fetch process */
  const fetchProcesses = async (groupId) => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
    const cleanBaseUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
    if (!cleanBaseUrl) return;
    try {
      const response = await axios.get(
        `${cleanBaseUrl}/groups/${groupId}/processes`
      );
      if (Array.isArray(response.data)) {
        setProcess(response.data);
      } else {
        console.warn("[ProcessBuilder] Processes API did not return an array", response.data);
        setProcess([]);
      }
    } catch (err) {
      console.warn("[ProcessBuilder] Failed to fetch processes:", err.message);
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
    if (!cleanBaseUrl) return;
    try {
      const response = await axios.get(
        `${cleanBaseUrl}/processes/${processId}/tasks`
      );
      if (Array.isArray(response.data)) {
        setTasks(response.data);
      } else {
        console.warn("[ProcessBuilder] Tasks API did not return an array", response.data);
        setTasks([]);
      }
    } catch (err) {
      console.warn("[ProcessBuilder] Failed to fetch tasks:", err.message);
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

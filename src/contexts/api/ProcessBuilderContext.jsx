import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

// Create the context
const ProcessBuilderContext = createContext();

// Provider Component
export const ProcessBuilderProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [groups, setGroups] = useState([]);
  const [processes, setProcesses] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [selectedProcess, setSelectedProcess] = useState(null);

  // Load selected project from local storage on initial render
  useEffect(() => {
    const storedProject = localStorage.getItem("selectedProject");
    if (storedProject) {
      setSelectedProject(JSON.parse(storedProject));
    }
  }, []);

  // Save selected project to local storage whenever it changes
  useEffect(() => {
    if (selectedProject) {
      localStorage.setItem("selectedProject", JSON.stringify(selectedProject));
    }
  }, [selectedProject]);

  // Fetch all projects
  const fetchProjects = async () => {
    try {
      const response = await axios.get(
        "https://flowware.free.mockoapp.net/api/projects"
      );
      setProjects(response.data.data);
    } catch (err) {
      console.error("Failed to fetch projects:", err);
    }
  };

  // Fetch groups for the selected project
  const fetchGroups = async (projectId) => {
    try {
      const response = await axios.get(
        `https://flowware.free.mockoapp.net/api/projects/${projectId}/groups`
      );
      setGroups(response.data);
    } catch (err) {
      console.error("Failed to fetch groups:", err);
    }
  };

  // Fetch processes for the selected group
  const fetchProcesses = async (groupId) => {
    try {
      const response = await axios.get(
        `https://flowware.free.mockoapp.net/api/groups/${groupId}/processes`
      );
      setProcesses(response.data);
    } catch (err) {
      console.error("Failed to fetch processes:", err);
    }
  };

  // Fetch tasks for the selected process
  const fetchTasks = async (processId) => {
    try {
      const response = await axios.get(
        `https://flowware.free.mockoapp.net/api/processes/${processId}/tasks`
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
        processes,
        tasks,
        fetchProjects,
        fetchGroups,
        fetchProcesses,
        fetchTasks,
        selectedProject,
        setSelectedProject,
        selectedGroup,
        setSelectedGroup,
        selectedProcess,
        setSelectedProcess,
      }}
    >
      {children}
    </ProcessBuilderContext.Provider>
  );
};

// Custom hook for using the context
export const useProcessBuilder = () => {
  return useContext(ProcessBuilderContext);
};

import React, { createContext, useContext, useEffect, useState } from "react";

const ProjectGroupContext = createContext();

export const GroupProvider = ({ children }) => {
  const [Groups, setGroups] = useState([]);

  useEffect(() => {
    const fetchGroups = async () => {
   
      const ProjectGroups = [
        { id: 1, groupId: "ABC2023-G001", name: "Pre-unload" },
        { id: 2, groupId: "ABC2023-G002", name: "Unload-full" },
        { id: 3, groupId: "ABC2023-G003", name: "Unload-loose" },
        { id: 4, groupId: "ABC2023-G004", name: "Put-away" },
        { id: 4, groupId: "ABC2023-G005", name: "Post-unload" },
      ];
      setGroups(ProjectGroups);
    };

    fetchGroups();
  }, []);

  return (
    <ProjectGroupContext.Provider value={{ Groups, setGroups }}>
      {children}
    </ProjectGroupContext.Provider>
  );
};

export const useAllProjectGroups = () => {
  return useContext(ProjectGroupContext);
};

import React, { useState, useEffect, useRef } from "react";
import { useProcessBuilder } from "../../contexts/api/ProcessBuilderContext";
import { FaEdit } from "react-icons/fa";
import { useLocation } from "react-router-dom";

const ProcessCard = ({ groupId, onProcessClick }) => {
  const { fetchProcesses, process, updateProcess } = useProcessBuilder();
  const [editingProcessId, setEditingProcessId] = useState(null);
  const [editedNames, setEditedNames] = useState({});
  const [isEditMode, setIsEditMode] = useState(false);
  const location = useLocation();
  const inputRef = useRef(null);

  useEffect(() => {
    if (groupId) {
      fetchProcesses(groupId);
    }
  }, [groupId, fetchProcesses]);

  useEffect(() => {
    setIsEditMode(location.pathname.startsWith("/edit-process"));
  }, [location]);

  const filteredProcesses = process.filter((p) => p.groupId === groupId);

  const handleEditClick = (processId, currentName, e) => {
    e.stopPropagation();
    setEditingProcessId(processId);
    setEditedNames((prev) => ({ ...prev, [processId]: currentName }));
  };

  const handleNameChange = (processId, newName) => {
    setEditedNames((prev) => ({ ...prev, [processId]: newName }));
  };

  const handleNameSave = (processId) => {
    const newName = editedNames[processId];
    if (newName && newName.trim() !== "") {
      updateProcess(processId, { name: newName.trim() });
    }
    setEditingProcessId(null);
  };

  const handleClickOutside = (event) => {
    if (
      editingProcessId &&
      inputRef.current &&
      !inputRef.current.contains(event.target)
    ) {
      handleNameSave(editingProcessId);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [editingProcessId]);

  return (
    <div className="grid lg:grid-cols-4 grid-cols-2 gap-5">
      {Array.isArray(filteredProcesses) && filteredProcesses.length > 0 ? (
        filteredProcesses.map((item) => (
          <div
            key={item.ProcessId}
            className="p-4 bg-[#9DCFFD] hover:bg-[#ED7D31] cursor-pointer text-white text-center text-sm font-medium rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            onClick={() => onProcessClick(item)}
          >
            {isEditMode && editingProcessId === item.ProcessId ? (
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={editedNames[item.ProcessId] || item.name}
                  onChange={(e) =>
                    handleNameChange(item.ProcessId, e.target.value)
                  }
                  onBlur={() => handleNameSave(item.ProcessId)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      handleNameSave(item.ProcessId);
                    }
                  }}
                  onClick={(e) => e.stopPropagation()}
                  autoFocus
                  className="w-full text-center bg-white border-2 border-dashed border-[#ED7D31] text-black placeholder-gray-500 p-1 rounded"
                />
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-2">
                <h2>{editedNames[item.ProcessId] || item.name}</h2>
                {isEditMode && (
                  <FaEdit
                    className="text-white hover:text-gray-200 cursor-pointer"
                    onClick={(e) =>
                      handleEditClick(
                        item.ProcessId,
                        editedNames[item.ProcessId] || item.name,
                        e
                      )
                    }
                  />
                )}
              </div>
            )}
            <span>({item.ProcessId})</span>
          </div>
        ))
      ) : (
        <div className="col-span-4 text-center p-5">
          <p className="text-gray-500 text-lg">
            No processes available for this group.
          </p>
        </div>
      )}
    </div>
  );
};

export default ProcessCard;

import React, { useEffect } from "react";
import { useProcessBuilder } from "../../contexts/api/ProcessBuilderContext";

const ProcessCard = ({ groupId, onProcessClick }) => {
  const { fetchProcesses, process } = useProcessBuilder();

  useEffect(() => {
    if (groupId) {
      fetchProcesses(groupId);
    }
  }, [groupId, fetchProcesses]);

  // Filter processes by the selected groupId
  const filteredProcesses = process.filter((p) => p.groupId === groupId);

  return (
    <div className="grid grid-cols-4 gap-5">
      {Array.isArray(filteredProcesses) && filteredProcesses.length > 0 ? (
        filteredProcesses.map((item) => (
          <div
            key={item.ProcessId}
            className="p-4 bg-[#9DCFFD] hover:bg-[#ED7D31] cursor-pointer text-white text-center text-sm font-medium rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            onClick={() => onProcessClick(item)}
          >
            <h2>{item.name}</h2>
            <span>({item.ProcessId})</span>
          </div>
        ))
      ) : (
        <div className="col-span-4 text-center p-5">
          <p className="text-gray-500 text-lg">No processes available for this group.</p>
        </div>
      )}
    </div>
  );
};

export default ProcessCard;

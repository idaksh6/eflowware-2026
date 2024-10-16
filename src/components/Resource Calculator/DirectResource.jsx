import React, { useState } from "react";
import { Reorder } from "framer-motion";

function DirectResource() {
  // Sample state for motion groups
  const [motionGroups, setMotionGroups] = useState([
    { id: 1, name: "Admin Group", details: [{ motion: "323232 Area to Tool Area", avg: 5.9 }] },
    { id: 2, name: "Engineering Team", details: [] }
  ]);

  // Function to add a new motion group
  const addMotionGroup = () => {
    const newGroup = { id: motionGroups.length + 1, name: `New Group ${motionGroups.length + 1}`, details: [] };
    setMotionGroups([...motionGroups, newGroup]);
  };

  return (
    <div className="w-11/12 mx-auto border border-[#DEE2E6] overflow-x-auto mb-8">
      <div className="flex min-w-[400px] border-b border-[#DEE2E6] font-medium text-base">
        <div className="p-3  md:w-1/12 border-r border-[#DEE2E6]">SL.NO.</div>
        <div className="p-3 w-11/12">Motion Group</div>
      </div>

      <Reorder.Group as="div" axis="y" values={motionGroups} onReorder={setMotionGroups} className="divide-y divide-[#DEE2E6]">
        {motionGroups.map((group, index) => (
          <Reorder.Item key={group.id} value={group} className="relative flex items-center min-w-[400px] border-b border-[#DEE2E6]">
            <div className="p-3 w-1/12 text-center border-r border-[#DEE2E6] cursor-pointer text-[15px]">{index + 1}</div>
            <div className="p-3 w-10/12 cursor-pointer text-[15px]">{group.name}</div>
            <div className="p-3 text-[15px] flex justify-between items-center">
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 24 24"
                className="text-red-500 text-xl cursor-pointer text-[15px]"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
                onClick={() => setMotionGroups(motionGroups.filter((g) => g.id !== group.id))}
              >
                {/* Minus icon for deleting a group */}
                <g id="Square_Minus">
                  <g>
                    <path d="M18.438,20.938H5.564a2.5,2.5,0,0,1-2.5-2.5V5.564a2.5,2.5,0,0,1,2.5-2.5H18.438a2.5,2.5,0,0,1,2.5,2.5V18.438A2.5,2.5,0,0,1,18.438,20.938ZM5.564,4.064a1.5,1.5,0,0,0-1.5,1.5V18.438a1.5,1.5,0,0,0,1.5,1.5H18.438a1.5,1.5,0,0,0,1.5-1.5V5.564a1.5,1.5,0,0,0-1.5-1.5Z"></path>
                    <path d="M9,12.5a.5.5,0,0,1,0-1h6a.5.5,0,0,1,0,1Z"></path>
                  </g>
                </g>
              </svg>
            </div>
            {/* Add other elements here (like the table with motion details) */}
          </Reorder.Item>
        ))}
      </Reorder.Group>

      <div className="flex justify-end mt-4">
        <button onClick={addMotionGroup} className="flex items-center space-x-2 text-sm md:text-base font-normal">
          <img src="assets/main/plus-icon.png" alt="Add Motion Icon" className="w-4 h-4 md:w-5 md:h-5" />
          <span>Add Motion</span>
        </button>
      </div>
    </div>
  );
}

export default DirectResource;

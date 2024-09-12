import React from "react";

const ContextMenu = ({
  contextMenu,
  contextMenuRef,
  setContextMenu,
  selectedGroup,
  motionGroups,
  setMotionGroups,
}) => {
  const handleInsertAbove = () => {
    if (!selectedGroup) return;
    const index = motionGroups.findIndex((g) => g.id === selectedGroup.id);
    const newGroup = { id: `new-${Date.now()}`, name: "New Group" };
    const updatedGroups = [...motionGroups];
    updatedGroups.splice(index, 0, newGroup);
    setMotionGroups(updatedGroups);
    setContextMenu(null);
  };

  const handleInsertBelow = () => {
    if (!selectedGroup) return;
    const index = motionGroups.findIndex((g) => g.id === selectedGroup.id);
    const newGroup = { id: `new-${Date.now()}`, name: "New Group" };
    const updatedGroups = [...motionGroups];
    updatedGroups.splice(index + 1, 0, newGroup);
    setMotionGroups(updatedGroups);
    setContextMenu(null);
  };

  const handleDeleteGroup = () => {
    if (!selectedGroup) return;
    const updatedGroups = motionGroups.filter((g) => g.id !== selectedGroup.id);
    setMotionGroups(updatedGroups);
    setContextMenu(null);
  };

  const handleCloseContextMenu = () => {
    setContextMenu(null);
  };
  return (
    <>
      {contextMenu?.visible && (
        <div
          ref={contextMenuRef}
          className="absolute bg-white shadow-xl z-10"
          style={{ left: contextMenu.x, top: contextMenu.y }}
          onClick={handleCloseContextMenu}
        >
          <ul className="list-none p-1 m-0">
            <li
              className="p-2 cursor-pointer hover:bg-[#F4F4F4] flex items-center text-[13px]"
              onClick={handleInsertAbove}
            >
              <img
                src="assets/main/insert-above-icon.png"
                alt="Insert Above Icon"
                className="mr-2 "
              />
              Insert Above
            </li>
            <li
              className="p-2 cursor-pointer hover:bg-[#F4F4F4] flex items-center text-[13px]"
              onClick={handleInsertBelow}
            >
              <img
                src="assets/main/insert-below-icon.png"
                alt="Insert Below Icon"
                className="mr-2 "
              />
              Insert Below
            </li>
            <li
              className="p-2 cursor-pointer hover:bg-[#F4F4F4] flex items-center text-[13px]"
              onClick={handleDeleteGroup}
            >
              <img
                src="assets/main/delete-icon.png"
                alt="Delete Icon"
                className="mr-2 "
              />
              Delete
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default ContextMenu;

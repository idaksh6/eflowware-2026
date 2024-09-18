// src/components/NoMotionGroupsFound.js
import React from "react";
import { AiOutlineFolderOpen } from "react-icons/ai";

const NoMotionGroupsFound = ({ onCreateNewGroup }) => {
  return (
    <div className="flex flex-col items-center justify-center mt-10">
      <AiOutlineFolderOpen className="text-6xl text-gray-400" />
      <h3 className="mt-4 text-gray-600 text-xl font-medium">
        No Motion Groups Found
      </h3>
      <p className="text-gray-500 text-sm mt-2">
        Try creating a new motion group or select a different industry.
      </p>
      <button
        className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        onClick={onCreateNewGroup}
      >
        Create New Motion Group
      </button>
    </div>
  );
};

export default NoMotionGroupsFound;

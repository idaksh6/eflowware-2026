import React, { createContext, useState } from "react";

// Create a context
export const MotionGroupContext = createContext();

const dummyMotionGroups = {
  1: [
    { slNo: 1, motionGroup: "Pharmacy Motion 1" },
    { slNo: 2, motionGroup: "Pharmacy Motion 2" },
    { slNo: 3, motionGroup: "Pharmacy Motion 3" },
    { slNo: 4, motionGroup: "Pharmacy Motion 4" },
    { slNo: 5, motionGroup: "Pharmacy Motion 5" },
    { slNo: 6, motionGroup: "Pharmacy Motion 6" },
  ],
  2: [
    { slNo: 1, motionGroup: "Restaurant Motion 1" },
    { slNo: 2, motionGroup: "Restaurant Motion 2" },
  ],
  3: [
    { slNo: 1, motionGroup: "Retail Motion 1" },
    { slNo: 2, motionGroup: "Retail Motion 2" },
  ],
};

const dummyMotionDetails = {
  // Motion details specific to Pharmacy Motion 1
  "1-1": [
    {
      detail: "Pharmacy Motion 1 Detail A",
      avg: 8.78,
      times: [5.89, 6.12, 5.75],
    },
    {
      detail: "Pharmacy Motion 1 Detail B",
      avg: 4.45,
      times: [9.0, 8.7, 8.8],
    },
  ],
  // Motion details specific to Pharmacy Motion 2
  "1-2": [
    {
      detail: "Pharmacy Motion 2 Detail A",
      avg: 6.78,
      times: [4.89, 5.12, 5.75],
    },
    {
      detail: "Pharmacy Motion 2 Detail B",
      avg: 3.45,
      times: [8.0, 7.7, 7.8],
    },
  ],
  // Motion details specific to Restaurant Motion 1
  "2-1": [
    {
      detail: "Restaurant Motion 1 Detail A",
      avg: 7.25,
      times: [7.1, 7.4, 7.2],
    },
    {
      detail: "Restaurant Motion 1 Detail B",
      avg: 3.67,
      times: [3.5, 3.7, 3.8],
    },
  ],
  // Motion details specific to Restaurant Motion 2
  "2-2": [
    {
      detail: "Restaurant Motion 2 Detail A",
      avg: 9.25,
      times: [8.1, 8.4, 8.2],
    },
    {
      detail: "Restaurant Motion 2 Detail B",
      avg: 5.67,
      times: [5.5, 5.7, 5.8],
    },
  ],
  // Add more motion details for other industries and groups as needed
};

export const MotionGroupProvider = ({ children }) => {
  const [motionGroups, setMotionGroups] = useState([]);
  const [motionDetails, setMotionDetails] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchMotionGroups = async (industryId) => {
    setLoading(true);
    try {
      const data = dummyMotionGroups[industryId] || [];
      console.log("Fetched motion groups:", data); // Log fetched data
      setMotionGroups(data);
    } catch (error) {
      console.error("Failed to fetch motion groups", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMotionDetails = async (industryId, motionGroupId) => {
    setLoading(true);
    try {
      // Create a key using both industry and motion group IDs
      const key = `${industryId}-${motionGroupId}`;
      // Fetch the motion details using the combined key
      const details = dummyMotionDetails[key] || [];
      setMotionDetails(details);
    } catch (error) {
      console.error("Failed to fetch motion details", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MotionGroupContext.Provider
      value={{
        motionGroups,
        motionDetails,
        loading,
        fetchMotionGroups,
        fetchMotionDetails,
      }}
    >
      {children}
    </MotionGroupContext.Provider>
  );
};

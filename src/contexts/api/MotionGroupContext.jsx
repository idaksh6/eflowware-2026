// src/contexts/api/MotionGroupContext.jsx
import React, { createContext, useState } from "react";

// Create a context
export const MotionGroupContext = createContext();

const dummyMotionGroups = {
  1: [
    // Motion groups for "Pharmacy"
    { slNo: 1, motionGroup: "Pharmacy Motion 1" },
    { slNo: 2, motionGroup: "Pharmacy Motion 2" },
  ],
  2: [
    // Motion groups for "Restaurant"
    { slNo: 1, motionGroup: "Restaurant Motion 1" },
    { slNo: 2, motionGroup: "Restaurant Motion 2" },
  ],
  3: [
    // Motion groups for "Retail"
    { slNo: 1, motionGroup: "Retail Motion 1" },
    { slNo: 2, motionGroup: "Retail Motion 2" },
  ],
};

export const MotionGroupProvider = ({ children }) => {
  const [motionGroups, setMotionGroups] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchMotionGroups = async (industryId) => {
    setLoading(true);
    try {
      // Fetch motion groups based on industry id (using dummy data for now)
      const data = dummyMotionGroups[industryId] || [];
      setMotionGroups(data);
    } catch (error) {
      console.error("Failed to fetch motion groups", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MotionGroupContext.Provider
      value={{ motionGroups, loading, fetchMotionGroups }}
    >
      {children}
    </MotionGroupContext.Provider>
  );
};

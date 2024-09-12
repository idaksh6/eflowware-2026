import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const MotionTimerContext = createContext();

export const useMotionTimer = () => {
  return useContext(MotionTimerContext);
};

export const MotionTimerProvider = ({ children }) => {
  const [industries, setIndustries] = useState([]);
  const [motionGroups, setMotionGroups] = useState([]);
  const [motionDetails, setMotionDetails] = useState([]); // New state for motion details
  const [loading, setLoading] = useState(true);
  const [loadingGroups, setLoadingGroups] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false); // New loading state for details

  // Fetch industries on mount
  useEffect(() => {
    const fetchIndustries = async () => {
      try {
        const response = await axios.get(
          "https://flowware.free.mockoapp.net/api/industries"
        );
        setIndustries(response.data);
      } catch (error) {
        console.error("Error fetching industries:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchIndustries();
  }, []);

  // Fetch motion groups based on selected industry
  const fetchMotionGroups = async (industryId) => {
    setLoadingGroups(true);
    try {
      const response = await axios.get(
        `https://flowware.free.mockoapp.net/api/motiongroups/${industryId}`
      );
      setMotionGroups(response.data.motion_groups);
    } catch (error) {
      console.error("Error fetching motion groups:", error);
    } finally {
      setLoadingGroups(false);
    }
  };

  // Fetch motion details based on selected motion group
  const fetchMotionDetails = async (groupId) => {
    setLoadingDetails(true);
    setMotionDetails([]); // Clear motion details before fetching new ones

    try {
      const response = await axios.get(
        `https://flowware.free.mockoapp.net/api/motiondetails/${groupId}`
      );
      setMotionDetails(response.data.motion_details || []); // Ensure it's an empty array if no data
    } catch (error) {
      console.error("Error fetching motion details:", error);
    } finally {
      setLoadingDetails(false);
    }
  };

  return (
    <MotionTimerContext.Provider
      value={{
        industries,
        motionGroups,
        motionDetails,
        setMotionGroups,
        loading,
        loadingGroups,
        loadingDetails, // Expose the loading state for details
        fetchMotionGroups,
        fetchMotionDetails,
      }}
    >
      {children}
    </MotionTimerContext.Provider>
  );
};

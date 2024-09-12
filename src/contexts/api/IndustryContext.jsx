import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const IndustryContext = createContext();

export const useIndustries = () => {
  return useContext(IndustryContext);
};

export const IndustryProvider = ({ children }) => {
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
    try {
      const response = await axios.get(
        `https://flowware.free.mockoapp.net/api/motiondetails/${groupId}`
      );

      setMotionDetails(response.data.motion_details);
    } catch (error) {
      console.error("Error fetching motion details:", error);
    } finally {
      setLoadingDetails(false);
    }
  };

  return (
    <IndustryContext.Provider
      value={{
        industries,
        motionGroups,
        motionDetails, // Expose the motion details state
        setMotionGroups,
        loading,
        loadingGroups,
        loadingDetails, // Expose the loading state for details
        fetchMotionGroups,
        fetchMotionDetails, // Expose the fetch motion details function
      }}
    >
      {children}
    </IndustryContext.Provider>
  );
};

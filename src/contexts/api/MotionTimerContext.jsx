import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const MotionTimerContext = createContext();

export const useMotionTimer = () => {
  return useContext(MotionTimerContext);
};

export const MotionTimerProvider = ({ children }) => {
  const [industries, setIndustries] = useState([]);
  const [motionGroups, setMotionGroups] = useState([]);
  const [motionDetails, setMotionDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingGroups, setLoadingGroups] = useState(true);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState(null);
  const [error, setError] = useState(null);

  // Replace with actual userId and token
  const userId = 1; // Static userId for now
  const token = "1111"; // Replace this with the actual JWT token

  // Set up axios with Authorization header
  const axiosInstance = axios.create({
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  // Fetch industries on mount
  useEffect(() => {
    const fetchIndustries = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get(
          `${import.meta.env.VITE_API_BASE_URL}/user-industries/${userId}`
        );
        setIndustries(response.data.data);
      } catch (error) {
        console.error("Error fetching industries:", error);
        setError("Failed to load industries.");
      } finally {
        setLoading(false);
      }
    };

    fetchIndustries();
  }, [userId]);

  useEffect(() => {
    if (selectedIndustry) {
      fetchMotionGroups(selectedIndustry.id);
    }
  }, [selectedIndustry]);

  const fetchMotionGroups = async (industryId) => {
    setLoadingGroups(true);

    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/motiongroups/${industryId}`
      );
      setMotionGroups(response.data.motion_groups);
    } catch (error) {
      console.error("Error fetching motion groups:", error);
    } finally {
      setLoadingGroups(false);
    }
  };

  const fetchMotionDetails = async (groupId) => {
    setLoadingDetails(true);
    setMotionDetails([]);

    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/motiondetails/${groupId}`
      );
      setMotionDetails(response.data.motion_details || []);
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
        loadingDetails,
        fetchMotionGroups,
        fetchMotionDetails,
        selectedIndustry,
        setSelectedIndustry,
        setMotionDetails,
      }}
    >
      {children}
    </MotionTimerContext.Provider>
  );
};

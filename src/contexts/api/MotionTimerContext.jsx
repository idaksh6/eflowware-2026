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
      const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
      const cleanBaseUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;

      if (!cleanBaseUrl) {
        console.warn("[MotionTimer] VITE_API_BASE_URL not set — Industries API skipped");
        setIndustries([]);
        setLoading(false);
        return;
      }

      try {
        const response = await axiosInstance.get(
          `${cleanBaseUrl}/user-industries/${userId}`
        );
        if (response.data && Array.isArray(response.data.data)) {
          setIndustries(response.data.data);
        } else {
          console.warn("[MotionTimer] Industries API did not return expected data:", response.data);
          setIndustries([]);
        }
      } catch (error) {
        console.warn("[MotionTimer] Industries API unreachable:", error.message);
        setError("Failed to load industries.");
        setIndustries([]);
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
    const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
    const cleanBaseUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
    if (!cleanBaseUrl) { setLoadingGroups(false); return; }
    try {
      const response = await axios.get(
        `${cleanBaseUrl}/motiongroups/${industryId}`
      );
      if (response.data && Array.isArray(response.data.motion_groups)) {
        setMotionGroups(response.data.motion_groups);
      } else {
        console.warn("[MotionTimer] Motion groups API did not return expected data:", response.data);
        setMotionGroups([]);
      }
    } catch (error) {
      console.warn("[MotionTimer] Motion groups API unreachable:", error.message);
      setMotionGroups([]);
    } finally {
      setLoadingGroups(false);
    }
  };

  const fetchMotionDetails = async (groupId) => {
    setLoadingDetails(true);
    setMotionDetails([]);
    const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
    const cleanBaseUrl = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;

    try {
      const response = await axios.get(
        `${cleanBaseUrl}/motiondetails/${groupId}`
      );
      if (response.data && Array.isArray(response.data.motion_details)) {
        setMotionDetails(response.data.motion_details);
      } else {
        setMotionDetails([]);
      }
    } catch (error) {
      console.error("Error fetching motion details:", error);
      setMotionDetails([]);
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

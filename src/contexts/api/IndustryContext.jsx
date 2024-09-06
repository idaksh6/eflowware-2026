// src/context/IndustryContext.jsx
import React, { createContext, useState, useEffect } from "react";

// Create a context
export const IndustryContext = createContext();

// Dummy API function to simulate fetching data
const fetchIndustries = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: "Pharmacy" },
        { id: 2, name: "Restaurant" },
        { id: 3, name: "Retail" },
        { id: 4, name: "Pharmacy" },
        { id: 5, name: "Restaurant" },
        { id: 6, name: "Retail" },
        { id: 7, name: "Pharmacy" },
        { id: 8, name: "Restaurant" },
        { id: 9, name: "Retail" },
        { id: 10, name: "Pharmacy" },
        { id: 11, name: "Restaurant" },
        { id: 12, name: "Retail" },

        // Add more dummy industries as needed
      ]);
    }, 1000); // Simulate a delay
  });
};

// Provider component
export const IndustryProvider = ({ children }) => {
  const [industries, setIndustries] = useState([]);

  // Function to fetch industries
  const loadIndustries = async () => {
    try {
      const data = await fetchIndustries();
      setIndustries(data);
    } catch (error) {
      console.error("Failed to fetch industries", error);
    }
  };

  useEffect(() => {
    // Fetch industries on component mount
    loadIndustries();
  }, []);

  return (
    <IndustryContext.Provider
      value={{ industries, fetchIndustries: loadIndustries }}
    >
      {children}
    </IndustryContext.Provider>
  );
};

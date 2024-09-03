import React, { useContext, useEffect, useState } from "react";
import { IndustryContext } from "../../contexts/api/IndustryContext";
import { MotionGroupContext } from "../../contexts/api/MotionGroupContext";

const MotionTimer = () => {
  const { industries, fetchIndustries } = useContext(IndustryContext);
  const {
    motionGroups,
    loading: motionGroupsLoading,
    fetchMotionGroups,
  } = useContext(MotionGroupContext);
  const [loading, setLoading] = useState(true);
  const [selectedIndustry, setSelectedIndustry] = useState(null);
  const [expandedRow, setExpandedRow] = useState(null); // Track expanded row

  useEffect(() => {
    const loadIndustries = async () => {
      await fetchIndustries();
      setLoading(false);
    };

    loadIndustries();
  }, [fetchIndustries]);

  const handleIndustryClick = async (industry) => {
    setSelectedIndustry(industry);
    await fetchMotionGroups(industry.id); // Fetch motion groups when industry is clicked
  };

  const handleRowClick = (row) => {
    setExpandedRow(expandedRow === row.slNo ? null : row.slNo); // Toggle expanded row
  };

  if (loading || motionGroupsLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div
      className="h-[calc(100vh_-_78.5px)] bg-no-repeat bg-cover bg-fixed"
      style={{ backgroundImage: `url(/assets/login/signup-bg.png)` }}
    >
      <div className="container mx-auto px-4 py-12">
        <div className="bg-white rounded-tl-lg rounded-tr-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px]">
          <div className="grid grid-cols-1 md:grid-cols-[264px_80%] border-b border-[#ADADAD]">
            <div className="p-4 bg-[#F4F4F4]">
              <div className="flex items-center">
                <h1 className="text-xl font-semibold">Motion Timer</h1>
                <img
                  src="assets/main/menu-icon.png"
                  alt="Menu Icon"
                  className="ml-auto"
                />
              </div>
            </div>
            <div className="flex justify-between items-center p-3 md:order-none order-2">
              <h1 className="text-xl font-semibold">
                {selectedIndustry ? selectedIndustry.name : "Select Industry"}
              </h1>
            </div>
          </div>
        </div>
        <div className="bg-white shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px]">
          <div className="grid grid-cols-1 md:grid-cols-[264px_80%]">
            <div className="bg-[#F4F4F4] p-6 md:order-none order-1">
              <ul className="space-y-4">
                {industries.map((industry) => (
                  <li
                    key={industry.id}
                    className={`flex items-center font-medium text-lg cursor-pointer  ${
                      selectedIndustry?.id === industry.id
                        ? "text-[#ED7D31]"
                        : ""
                    }`}
                    onClick={() => handleIndustryClick(industry)}
                  >
                    <img
                      src="assets/main/right-arrow-icon.png"
                      alt="Right Arrow"
                      className="mr-4"
                    />
                    {industry.name}
                  </li>
                ))}
                <li className="flex items-center text-gray-800 font-medium text-lg">
                  <span className="text-gray-800 font-medium mr-2">+</span> Add
                  Industry
                </li>
              </ul>
            </div>
            <div className="p-3 mt-2 mb-5">
              <table className="w-full border border-[#DEE2E6]">
                <thead>
                  <tr className="border border-[#DEE2E6]">
                    <th className="p-3 text-left border border-[#DEE2E6]">
                      SL.NO.
                    </th>
                    <th className="p-3 text-left w-full">Motion Group</th>
                  </tr>
                </thead>
                <tbody>
                  {motionGroups.map((row) => (
                    <>
                      <tr
                        key={row.slNo}
                        className="cursor-pointer"
                        onClick={() => handleRowClick(row)}
                      >
                        <td className="p-3 border border-[#DEE2E6] text-[15px]">
                          {row.slNo}
                        </td>
                        <td className="p-3 border border-[#DEE2E6] text-[15px]">
                          {row.motionGroup}
                        </td>
                      </tr>
                      {expandedRow === row.slNo && (
                        <tr>
                          <td colSpan="2" className="p-3">
                            <div className="ml-10">
                              <table className="w-3/4 border border-[#DEE2E6]">
                                <thead>
                                  <tr className="border border-[#DEE2E6]">
                                    <th className="p-2 text-left border border-[#DEE2E6]">
                                      Motion details
                                    </th>
                                    <th className="p-2 text-left w-full">
                                      AVG (sec)
                                    </th>
                                    <th className="p-2 text-left w-full">
                                      AVG (sec)
                                    </th>
                                    <th className="p-2 text-left w-full">
                                      AVG (sec)
                                    </th>
                                    <th className="p-2 text-left w-full">
                                      AVG (sec)
                                    </th>
                                    <th className="p-2 text-left w-full">
                                      AVG (sec)
                                    </th>
                                    <th className="p-2 text-left w-full">
                                      AVG (sec)
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {/* Replace the following with dynamic content as needed */}
                                  <tr>
                                    <td className="p-2 border border-[#DEE2E6] text-[14px]">
                                      1
                                    </td>
                                    <td className="p-2 border border-[#DEE2E6] text-[14px]">
                                      Sub Motion 1
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="p-2 border border-[#DEE2E6] text-[14px]">
                                      2
                                    </td>
                                    <td className="p-2 border border-[#DEE2E6] text-[14px]">
                                      Sub Motion 2
                                    </td>
                                  </tr>
                                  {/* Add more sub-rows as necessary */}
                                </tbody>
                              </table>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  ))}
                  <tr>
                    <td colSpan="2" className="p-3">
                      <div className="flex justify-end text-[15px]">
                        <button className="text-black-600 hover:underline flex items-center">
                          <img
                            src="assets/main/plus-icon.png"
                            alt="Plus Icon"
                            className="mr-2"
                          />
                          Add New Motion Group
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MotionTimer;

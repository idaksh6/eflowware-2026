import React, { useState } from "react";

export const ResourceInvolveContainer = () => {
  const [avgExpanded, setAvgExpanded] = useState(false);
  const [maxExpanded, setMaxExpanded] = useState(false);

  const groups = [
    {
      id: 1,
      name: "ABC2023-G001 Pre-Unload",
      highlighted: false,
      processes: [
        {
          name: "ABC2023-G001-P001 Process EDI order",
          time: 17.89,
          uom: "pallet",
        },
        {
          name: "ABC2023-G001-P002 Process manual",
          time: 17.89,
          uom: "pallet",
        },
      ],
    },
    {
      id: 2,
      name: "ABC2023-G001 Pre-Unload",
      highlighted: true,
      processes: [
        {
          name: "ABC2023-G001-P001 Process EDI order",
          time: 17.89,
          uom: "pallet",
        },
        {
          name: "ABC2023-G001-P002 Process manual",
          time: 17.89,
          uom: "pallet",
        },
      ],
    },
    {
      id: 3,
      name: "ABC2023-G001 Pre-Unload",
      highlighted: false,
      processes: [
        {
          name: "ABC2023-G001-P001 Process EDI order",
          time: 17.89,
          uom: "pallet",
        },
        {
          name: "ABC2023-G001-P002 Process manual",
          time: 17.89,
          uom: "pallet",
        },
      ],
    },
    {
      id: 4,
      name: "ABC2023-G001 Pre-Unload",
      highlighted: false,
      processes: [
        {
          name: "ABC2023-G001-P001 Process EDI order",
          time: 17.89,
          uom: "pallet",
        },
        {
          name: "ABC2023-G001-P002 Process manual",
          time: 17.89,
          uom: "pallet",
        },
      ],
    },
  ];

  const resourceColumns = ["M1", "M2", "M3", "M4", "M5", "E1", "E2", "E3"];

  return (
    <>
      <div className="border border-2 border-[#DEE2E6] p-4">
        <div className="w-full overflow-x-auto custom-scrollbar">
          <div className="min-w-max">
            {/* Header Section */}
            <div className="sticky top-0 z-10 bg-white">
              <div className="flex">
                <div className="w-64 p-2 bg-white"></div>
                <div className="w-24 p-2 bg-white"></div>
                <div className="w-24 p-2 bg-white"></div>

                <div
                  style={{ width: `${4 * resourceColumns.length}rem` }}
                  className="p-2 text-center bg-[#F0FCFF] border border-[#DEE2E6] rounded-tl-xl rounded-tr-xl font-medium"
                >
                  Resource Involvement
                </div>

                {avgExpanded && (
                  <div
                    className="p-2 font-medium text-center text-[#FF0000] bg-[#F0FCFF] border border-[#DEE2E6] ml-20 rounded-tl-xl rounded-tr-xl"
                    style={{ width: `${4 * resourceColumns.length + 8}rem` }}
                  >
                    Total Resource-hours based on Daily AVG Volume
                  </div>
                )}
                {maxExpanded && (
                  <div
                    className="flex-1 p-2 font-medium text-center text-[#FF0000]  bg-[#F0FCFF] border border-[#DEE2E6] ml-[5rem] rounded-tl-xl rounded-tr-xl"
                    style={{ width: `${4 * resourceColumns.length + 8}rem` }}
                  >
                    Total Resource-hours based on Daily MAX Volume
                  </div>
                )}
              </div>
              <div className="flex text-sm">
                <div className="w-64 p-2 bg-[#F0FCFF] border border-[#DEE2E6] font-medium">
                  Group / Process
                </div>
                <div className="w-24 p-2 bg-[#F0FCFF] border border-[#DEE2E6] font-medium">
                  Time(min)
                </div>
                <div className="w-24 p-2 bg-[#F0FCFF] border border-[#DEE2E6] font-medium">
                  UOM
                </div>
                {resourceColumns.map((col) => (
                  <div
                    key={col}
                    className="w-16 p-2  text-center bg-[#F0FCFF] border border-[#DEE2E6] font-medium"
                  >
                    {col}
                  </div>
                ))}
                <div className="w-20 p-2 bg-[#FF0000] ">
                  <button
                    onClick={() => setAvgExpanded(!avgExpanded)}
                    className=" text-white px-2 py-1 rounded flex items-center justify-center w-full gap-1"
                  >
                    AVG {avgExpanded ? "\u25C0" : "\u25B6"}
                  </button>
                </div>
                {avgExpanded && (
                  <>
                    <div className="w-16 p-2 text-center bg-[#F0FCFF] border border-[#DEE2E6] font-medium">
                      VOL
                    </div>
                    {resourceColumns.map((col) => (
                      <div
                        key={`avg-${col}`}
                        className="w-16 p-2 text-center bg-[#F0FCFF] border border-[#DEE2E6] font-medium"
                      >
                        {col}
                      </div>
                    ))}
                    <div className="w-16 p-2  text-center bg-[#F0FCFF] border border-[#DEE2E6] font-medium">
                      Total
                    </div>
                  </>
                )}
                <div className="w-20 p-2 bg-[#FF0000]">
                  <button
                    onClick={() => setMaxExpanded(!maxExpanded)}
                    className="text-white px-2 py-1 rounded flex items-center justify-center w-full gap-1"
                  >
                    MAX {maxExpanded ? "\u25C0" : "\u25B6"}
                  </button>
                </div>
                {maxExpanded && (
                  <>
                    <div className="w-16 p-2 bg-[#F0FCFF]  text-center border border-[#DEE2E6] font-medium">
                      VOL
                    </div>
                    {resourceColumns.map((col) => (
                      <div
                        key={`max-${col}`}
                        className="w-16 p-2 text-center bg-[#F0FCFF] border border-[#DEE2E6] font-medium"
                      >
                        {col}
                      </div>
                    ))}
                    <div className="w-16 p-2 text-center bg-[#F0FCFF] border border-[#DEE2E6] font-medium">
                      Total
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Groups Section */}
            {groups.map((group) => (
              <div key={group.id}>
                <div className="flex bg-gray-100 font-semibold">
                  <div className="p-2 w-full">{group.name}</div>
                </div>
                {group.processes.map((process, processIndex) => (
                  <div
                    key={processIndex}
                    className={`flex ${
                      processIndex % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <div className="w-64 p-2 border border-[#DEE2E6]">
                      {process.name}
                    </div>
                    <div className="w-24 p-2 text-red-600 border border-[#DEE2E6]">
                      {process.time}
                    </div>
                    <div className="w-24 p-2 text-red-600 border border-[#DEE2E6]">
                      {process.uom}
                    </div>
                    {resourceColumns.map((col) => (
                      <div
                        key={col}
                        className="w-16 p-2 border border-[#DEE2E6]"
                      ></div>
                    ))}
                    <div className="w-20 p-2"></div>
                    {avgExpanded && (
                      <>
                        <div className="w-16 p-2  text-center border border-[#DEE2E6]"></div>
                        {resourceColumns.map((col) => (
                          <div
                            key={`avg-${col}`}
                            className="w-16 p-2  border border-[#DEE2E6]"
                          ></div>
                        ))}
                        <div className="w-16 p-2 border border-[#DEE2E6]"></div>
                      </>
                    )}
                    <div className="w-20 p-2 "></div>
                    {maxExpanded && (
                      <>
                        <div className="w-16 p-2 text-center border border-[#DEE2E6]"></div>
                        {resourceColumns.map((col) => (
                          <div
                            key={`max-${col}`}
                            className="w-16 p-2 border border-[#DEE2E6]"
                          ></div>
                        ))}
                        <div className="w-16 p-2 w-16 p-2 border border-[#DEE2E6]"></div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-end p-3">
        <button className="px-10 py-2 bg-[#0B98D1] text-white rounded hover:bg-blue-600 font-medium">
          Save
        </button>
      </div>
    </>
  );
};

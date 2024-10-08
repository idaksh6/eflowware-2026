import React, { useState } from "react";
import { Reorder } from "framer-motion";

function DirectResource() {
  const TaskDetailsList = [
    {
      id: 1,
      name: "ManPower",
    },
    {
      id: 2,
      name: "Equipment",
    },
  ];

  const [Task, setTasks] = useState(TaskDetailsList);
  const [expandedTask, setExpandedTask] = useState(null);

  const manpowerData = [
    {
      code: "MP001",
      resourceName: "John Doe",
      uom: "hrs",
      whDay: 8,
      resrDay: 5,
      wdYear: 250,
      asdYear: 200,
      tmhYear: 1600,
      ahDay: 7,
    },
    {
      code: "MP002",
      resourceName: "John Smith",
      uom: "hrs",
      whDay: 8,
      resrDay: 5,
      wdYear: 250,
      asdYear: 200,
      tmhYear: 1600,
      ahDay: 7,
    },
    {
      code: "MP003",
      resourceName: "Jane Doe",
      uom: "hrs",
      whDay: 8,
      resrDay: 5,
      wdYear: 250,
      asdYear: 200,
      tmhYear: 1600,
      ahDay: 7,
    },
  ];

  const equipmentData = [
    {
      code: "EQ001",
      resourceName: "Excavator",
      uom: "hrs",
      whSh: 6,
      shDay: 10,
      sb: 1,
      ahDay: 5,
    },
  ];

  const handleTaskClick = (task) => {
    setExpandedTask(expandedTask === task.id ? null : task.id);
  };

  return (
    <div>
      <div className="border border-[#DEE2E6] overflow-x-auto mb-8">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[#DEE2E6] font-medium text-base text-left">
              <th className="p-3 w-[7%] border-r border-[#DEE2E6]">Sl.NO.</th>
              <th className="p-3 border-r border-[#DEE2E6]">Resource Type</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DEE2E6]">
            <Reorder.Group
              axis="y"
              values={Task}
              onReorder={setTasks}
              as="div"
              className="contents"
            >
              {Task.map((task, index) => (
                <React.Fragment key={task.id}>
                  <Reorder.Item
                    value={task}
                    as="tr"
                    onClick={() => handleTaskClick(task)}
                    className="hover:bg-[#F0FCFF] border border-[#DEE2E6] cursor-pointer"
                  >
                    <td className="p-3 border-r border-b border-[#DEE2E6] text-center cursor-move">
                      {index + 1}
                    </td>
                    <td className="p-3 border-r border-b border-[#DEE2E6] text-[15px]">
                      {task.name}
                    </td>
                  </Reorder.Item>

                  {/* Conditionally Render Additional Rows for ManPower or Equipment */}
                  {expandedTask === task.id && task.name === "ManPower" && (
                    <tr>
                      <td colSpan="2">
                        <div className="overflow-x-auto relative">
                          <table className="w-full border-collapse mb-4 max-w-[1045px] ml-10">
                            <thead>
                              <tr className="border-0 border-[#DEE2E6] font-medium text-base text-left">
                                <th className="">
                                  <img
                                    src="/assets/Resource Calculator/StraightLine.png"
                                    alt="Straight Arrow"
                                    className="h-16  mx-auto"
                                  />
                                </th>
                                <th className=""></th>
                                <th className=""></th>
                                <th className=""></th>
                                <th className=""></th>
                                <th className=""></th>
                                <th className=""></th>
                                <th className=""></th>
                                <th className=""></th>
                                <th className=""></th>
                              </tr>
                              <tr className="border-0 border-[#DEE2E6] font-medium text-base text-left">
                                <th className="">
                                <img
                                    src="/assets/Resource Calculator/StraightLine.png"
                                    alt="Straight Arrow"
                                    className="h-16 mx-auto"
                                  />
                                </th>
                                <th className="p-3 border border-l border-[#DEE2E6]">
                                  Code
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  Resource Name
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  UOM
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  WH/Day
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  Resr/Day
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  WD/Year
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  ASD/Year
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  TMH/Year
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  AH/Day
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#DEE2E6] relative">
                              {manpowerData.map((data, index) => (
                                <tr
                                  key={index}
                                  className=""
                                >
                                  <td className=" ">
                                    <img
                                      src="/assets/main/right-and-down-arrow.png"
                                      alt="Straight Arrow"
                                      className="h-14 mx-auto"
                                    />
                                  </td>
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.code}
                                  </td>
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.resourceName}
                                  </td>
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.uom}
                                  </td>
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.whDay}
                                  </td>
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.resrDay}
                                  </td>
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.wdYear}
                                  </td>
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.asdYear}
                                  </td>
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.tmhYear}
                                  </td>
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.ahDay}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  )}

                  {expandedTask === task.id && task.name === "Equipment" && (
                    <tr>
                      <td colSpan="2">
                        <div className="overflow-x-auto relative">
                          <table className="w-full border-collapse my-4 max-w-[1045px] ">
                            <thead>
                              <tr className="border-0 border-[#DEE2E6] font-medium text-base text-left">
                                <th className="p-3 border border-l border-[#DEE2E6]">
                                  Code
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  Resource Name
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  UOM
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  WH/Sh
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  Sh/Day
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  SB
                                </th>
                                <th className="p-3 border border-[#DEE2E6]">
                                  AH/Day
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#DEE2E6] relative">
                              {equipmentData.map((data, index) => (
                                <tr
                                  key={index}
                                  className="relative"
                                >
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.code}
                                  </td>
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.resourceName}
                                  </td>
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.uom}
                                  </td>
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.whSh}
                                  </td>
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.shDay}
                                  </td>
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.sb}
                                  </td>
                                  <td className="p-3 border-r border-[#DEE2E6]">
                                    {data.ahDay}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </Reorder.Group>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DirectResource;

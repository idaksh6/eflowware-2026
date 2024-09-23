import React from "react";
import Skeleton from "react-loading-skeleton";

export const SelectProcess = ({ process, loadingProcesses }) => {
  return (
    <div className="w-full sm:w-1/2 lg:w-1/3 p-2">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden pb-10 min-h-screen">
        <div className="px-6 mb-4 mt-[6.5rem]">
          <h1 className="text-3xl font-medium pt-2">Select Process(es)</h1>
          <div className="border border-orange border-[3px] rounded-lg p-4 mt-4 min-h-screen">
            {loadingProcesses ? (
              <Skeleton height={20} count={4} />
            ) : process && process.length > 0 ? (
              process.map((item, index) => (
                <label key={index} className="block mb-2">
                  <input type="radio" name="process" value={item.value} />{" "}
                  {item.name}
                </label>
              ))
            ) : (
              <p>No processes available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

import React from "react";

const Header = ({ projectId }) => {
  return (
    <>
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between p-4 ">
        <h1 className="font-medium text-sm lg:text-base">
          ABC-GOO1-P001 | Process EDI order
        </h1>
        <p className="text-xs lg:text-sm mt-2 lg:mt-0">
          Warehousing | Singapore | Jurong Island
        </p>
      </div>
      <div className="border-b border-[#ADADAD]"></div>
    </>
  );
};

export default Header;

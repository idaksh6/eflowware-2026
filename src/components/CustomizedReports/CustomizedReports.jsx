import React from "react";
import { SelectProject } from "../CustomizedReports/SelectProject";
import { ProcessBuilderProvider } from "../../contexts/api/ProcessBuilderContext";

export const CustomizedReports = () => {
  return (
    <div className="container mx-auto my-10">
      <ProcessBuilderProvider>
        <SelectProject />
      </ProcessBuilderProvider>
    </div>
  );
};

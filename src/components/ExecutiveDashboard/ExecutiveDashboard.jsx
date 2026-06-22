import React from "react";
import Process from "../ExecutiveDashboard/Process/Process";
import Header from "../ExecutiveDashboard/Process/Header";
import { useParams } from "react-router-dom";

const ExecutiveDashboard = () => {
  const { projectId } = useParams(); // Retrieve the projectId from the URL

  return (
    <div className="container mx-auto 2xl:px-0 px-5 py-11 bg-fixed">
      <div className="bg-white md:rounded-xl h-auto md:shadow-xl sm:py-5 md:p-3">
        {/* Pass projectId to the Header and Process components */}
        <Header projectId={projectId} />
        <p className="ml-5">ABC-GOO1-P001 | Process EDI order</p>
        <Process projectId={projectId} />
      </div>
    </div>
  );
};

export default ExecutiveDashboard;

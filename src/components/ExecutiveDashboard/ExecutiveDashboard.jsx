import React from "react";
import Process from "../ExecutiveDashboard/Process/Process";
import Header from "../ExecutiveDashboard/Process/Header";
import { useParams } from "react-router-dom";

const ExecutiveDashboard = () => {
  const { projectId } = useParams(); // Retrieve the projectId from the URL

  return (
    <div className="container mx-auto px-5">
      <div className="bg-white md:rounded-xl md:my-11 mt-10 h-auto md:shadow-xl sm:py-5 md:p-3">
        {/* Pass projectId to the Header and Process components */}
        <Header projectId={projectId} />
        <p className="ml-5">ABC-GOO1-P001 | Process EDI order</p>
        <Process projectId={projectId} />
      </div>
    </div>
  );
};

export default ExecutiveDashboard;

import React from "react";
import Process from "../ExecutiveDashboard/Process/Process";
import Header from "../ExecutiveDashboard/Process/Header";
import { useParams } from "react-router-dom";

const ExecutiveDashboard = () => {
  const { projectId } = useParams(); // Retrieve the projectId from the URL

  return (
    <div className="container mx-auto my-11 mt-10 rounded-xl bg-white h-auto shadow-xl">
      {/* Pass projectId to the Header and Process components */}
      <Header projectId={projectId} />
      <p className="ml-5">ABC-GOO1-P001 | Process EDI order</p>
      <Process projectId={projectId} />
    </div>
  );
};

export default ExecutiveDashboard;

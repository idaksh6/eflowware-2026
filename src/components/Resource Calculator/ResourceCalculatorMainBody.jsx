import React, { useState } from "react";
import ProcessFrameCard from "../global/ProcessFrameCard";
import ProjectLists from "../ProjectLists/ProjectLists";
import ProjectListCalculate from "./ProjectListCalculate";

function ResourceCalculatorMainBody() {
  // State to manage visibility of ProjectLists
  const [showProjectLists, setShowProjectLists] = useState(false);

  // Handler for clicking on ProcessFrameCard
  const handleProcessFrameCardClick = () => {
    setShowProjectLists(true);
  };

  return (
    <section className="container mx-auto">
      {!showProjectLists && (
        <ProcessFrameCard onClick={handleProcessFrameCardClick} />
      )}
      {showProjectLists && <ProjectListCalculate />} 
    </section>
  );
}

export default ResourceCalculatorMainBody;

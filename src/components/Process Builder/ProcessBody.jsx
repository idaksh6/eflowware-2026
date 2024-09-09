import React, { useContext, useState } from "react";
import { ProjectContext } from "../../contexts/api/ProjectContext";
import NewGroupForm from "./NewGroupForm";
import GroupsCard from "./GroupsCard";


function ProcessBody() {
  const { selectedProject } = useContext(ProjectContext);
  const [isFormVisible, setIsFormVisible] = useState(false);

  const handlesubmitnewgroup=()=>{
    setIsFormVisible(!isFormVisible); 
  }

  const handleCloseGroupForm = () => {
    setIsFormVisible(false);
  };

  return (
    <div className="">
      {/* Breadcrumb Section (HEADER) */}
      <div className="bg-white px-6 py-3 flex justify-between items-center border-b border-b-[#ADADAD]  rounded-tr-xl  custom-shadow">
        {/* Project name */}
        <span className="text-lg font-medium">{selectedProject?.title}</span>
        <div>
          <div onClick={handlesubmitnewgroup} className="bg-[#0B98D1] px-4 py-2 text-base font cursor-pointer text-white flex p-1.5 gap-[5px] items-center rounded-[5px]">
            <div className="bg-white rounded-full h-6 w-6 flex justify-center items-center">
              <img
                className="h-3 w-3 flex justify-center items-center"
                src="/assets/ProcessBuilder/PlusAdd.png"
                alt=""
              />
            </div>
            <span>Add New Group</span>
          </div>
        </div>
      </div>

      <div className="h-[760px] overflow-y-scroll process_builder_sidebar py-10 px-5">
      {isFormVisible && <NewGroupForm  handleClose={handleCloseGroupForm}/>}

      <div >
        <GroupsCard/>
      </div>
      </div>

      {/* Body Design */}
      {/* If no Group Avaialbe then execute this design */}
      {/* <div>
        <div className="flex justify-center">
          <div className="card py-8 mx-auto ">
            <div className="max-w-[636px] lg:px-[97px] min-h-[532px] px-10 py-20  bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] ">
              <h2 className="text-[32px] text-[#B7B7B7] text-center">There is currently no existing Group for you to edit</h2>
            </div>
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default ProcessBody;

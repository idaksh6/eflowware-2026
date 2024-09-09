import React, { useState } from "react";

function NewGroupForm({handleClose }) {
  const [isChecked, setIsChecked] = useState(false);


  const handleChange = (event) => {
    setIsChecked(event.target.checked);
  };
 


  
  return (
    <div className="container mx-auto">
      <div className="md:py-20 py-10">
        <div className="flex justify-center">
          <div className="card py-8 md:mx-auto mx-4">
            <div className="max-w-xl px-6 pt-[19px] bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] ">
              <div className="flex justify-end cursor-pointer" onClick={handleClose}>
                <img src="/assets/ProcessBuilder/close-icon.png" alt="" />
              </div>
              <form className="pt-7" action="">
                <h2 className="mb-2 text-4xl text-center font-medium text-black-text-color text-gray-900 ">
                Create a New Group
                </h2>

                <div className="col-span-full mt-10">
                  <div className="mt-2">
                    <label className="mb-3 block text-sm font-medium text-black-text-color ">
                    Please enter a short name for the new group.
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Pre-unload"
                      className="w-full rounded border border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-black-text-color outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter "
                    />
                    <span className="text-xs font-normal">
                    Short name to include maximum 15 alphanumeric characters.
                    </span>
                  </div>
                </div>

                <div className="col-span-full mt-10">
                  <div className="mt-2">
                    <label className="mb-3 block text-sm font-medium text-black-text-color ">
                   Please describe the function of the new group.
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Processes required before unloading of new inbound"
                      className="w-full rounded border border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-black-text-color outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter "
                    />
                    <span className="text-xs font-normal">
                    Description to include maximum of 50 alphanumeric characters, including space.
                    </span>
                  </div>
                </div>
                <div className="flex justify-center mt-10">
                  <button
                    type="submit"
                    className="inline-flex my-4 items-center font-medium px-12 py-2 text-base text-center text-white bg-orange rounded-lg hover:bg-orange focus:ring-4 focus:outline-none focus:ring-orange "
                  >
                    Continue
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewGroupForm;

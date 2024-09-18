import React from "react";

function NewProcessForm({ handleClose }) {
  return (
    <div className="container mx-auto">
      <div className="">
        <div className="flex justify-center">
          <div className="card py-8 md:mx-auto mx-4">
            <div className="max-w-xl px-6 py-5 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] ">
              <div
                className="flex justify-end cursor-pointer"
                onClick={handleClose}
              >
                <img src="/assets/ProcessBuilder/close-icon.png" alt="" />
              </div>
              <form className="pt-7" action="">
                <h2 className="mb-2 text-4xl text-center font-medium text-black-text-color text-gray-900 ">
                  Create a New Process
                </h2>
                <div className="flex flex-col text-center">
                  <span className="text-sm ">
                    You are creating a new process under the group
                  </span>
                  <span className="text-[15px]">Unload-full (ABC-G002)</span>
                </div>

                <div className="col-span-full mt-10">
                  <div className="mt-2">
                    <label className="mb-3 block text-sm font-medium text-black-text-color ">
                      Please select the appropriate category for your new
                      process.
                    </label>
                    <select
                      className="w-full border border-[#DEDEDE] p-2 outline-0"
                      name=""
                      id=""
                    >
                      <option value="">Select Category</option>
                      <option value="">Pre-inbound</option>
                      <option value="">Pay-away </option>
                      <option value="">Pre-outbound </option>
                      <option value="">Picking </option>
                      <option value="">Loading </option>
                      <option value="">Post-outbound </option>
                    </select>
                  </div>
                </div>

                <div className="col-span-full mt-10">
                  <div className="mt-2">
                    <label className="mb-3 block text-sm font-medium text-black-text-color ">
                      Please select the appropriate activity.
                    </label>
                    <select
                      className="w-full border border-[#DEDEDE] p-2 outline-0"
                      name=""
                      id=""
                    >
                      <option value="">Select Category</option>
                      <option value="">Unload 20’ full on std pallet</option>
                      <option value="">Unload-loose (ABC2023-G003) </option>
                    </select>
                    <span className="text-sm text-[#7A7A7A] font-normal">
                      Unloading of 20’ container with palletized cargo on
                      standard pallet
                    </span>
                  </div>
                </div>
                <div className="flex justify-center mt-10">
                  <button
                    type="submit"
                    className="inline-flex my-4 items-center font-medium px-12 py-2 text-base text-center text-black bg-[#DEDEDE] rounded-lg"
                  >
                    Continue
                  </button>
                </div>
                <div className="flex gap-4">
                  <img
                    className="w-[53px] h-[53px] object-contain "
                    src="/assets/ProcessBuilder/messageIcon.png"
                    alt=""
                  />
                  <p className="text-[13px]">
                    If you are not able to find the appropriate activity from
                    the list provided, please send us more details for us to
                    include your activity into the selection list. Please
                    provide the following information:
                  </p>
                </div>
                <div className="mt-3">
                  <ol className="list-decimal list-inside text-sm font-medium">
                    <li>Name of activity group.</li>
                    <li>Short description of activity.</li>
                    <li>Short description of activity.</li>
                  </ol>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewProcessForm;

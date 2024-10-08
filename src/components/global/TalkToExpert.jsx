// TalkToExpert.js
import React from "react";

function TalkToExpert({ handleCloseModal }) {
  return (
    <div
      id="crud-modal"
      tabIndex="-1"
      aria-hidden="true"
      className="overflow-y-auto overflow-x-hidden fixed bottom-0 top-0 right-0 left-0 z-50 bg-black bg-opacity-50 flex justify-center items-center w-full md:inset-0  max-h-full"
    >
      <div className="relative p-4 w-full max-w-2xl max-h-full">
        <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
          <div className="flex justify-end p-4">
            <button
              type="button"
              className="p-2 rounded-full border border-[#000000] text-[#000000] bg-gray-100 text-gray-800 hover:bg-gray-200 focus:outline-none focus:bg-gray-200"
              aria-label="Close"
              onClick={handleCloseModal}
            >
              <span className="sr-only">Close</span>
              <svg
                className="w-4 h-4"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </button>
          </div>
          <div>
            <h3 className="font-medium text-xl text-[#00000080] text-center pb-4">
              Talk to our Experts
            </h3>
            <p className="font-normal text-sm text-[#00000080] text-center px-2">
              Please provide us with the following information and one of our
              expert will reach out to you within 3 working days
            </p>
          </div>

          <form className="p-4 md:p-5">
            <div className="grid gap-4 mb-4 grid-cols-2">
              <div className="col-span-2 sm:col-span-1">
                <div className="w-full ">
                  <label className="mb-3 block text-sm font-medium text-[#00000080]">
                    First Name*
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="First Name"
                    className="w-full text-sm rounded border border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-[#00000080] outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter"
                  />
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="w-full ">
                  <label className="mb-3 block text-sm font-medium text-[#00000080]">
                    Surname / Last Name*
                  </label>
                  <input
                    type="text"
                    placeholder="Surname / Last Name"
                    required
                    className="w-full text-sm rounded border border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-[#00000080] outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter"
                  />
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="w-full ">
                  <label className="mb-3 block text-sm font-medium text-[#00000080]">
                    Company Email*
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Email"
                    className="w-full text-sm rounded border border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-[#00000080] outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter"
                  />
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="w-full ">
                  <label className="mb-3 block text-sm font-medium text-[#00000080]">
                    Contact No.
                  </label>
                  <input
                    type="text"
                    placeholder="Contact No."
                    required
                    className="w-full rounded border text-sm border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-[#00000080] outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter"
                  />
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="w-full ">
                  <label className="mb-3 block text-sm font-medium text-[#00000080]">
                    Country*
                  </label>
                  <select
                    required
                    className="w-full rounded border text-sm text-[#00000080] border-[#DEDEDE] bg-transparent px-5 py-2 font-normal outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter"
                  >
                    <option defaultValue={""}>Country</option>
                    <option value="1">India</option>
                    <option value="2">Japan</option>
                    <option value="3">UAE</option>
                  </select>
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="w-full ">
                  <label className="mb-3 block text-sm font-medium text-[#00000080]">
                    Industry*
                  </label>
                  <select
                    required
                    className="w-full rounded border text-sm text-[#00000080] border-[#DEDEDE] bg-transparent px-5 py-2 font-normal outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter"
                  >
                    <option defaultValue={""}>Industry</option>
                    <option value="1">Industry 1</option>
                    <option value="2">Industry 2</option>
                    <option value="3">Industry 3</option>
                  </select>
                </div>
              </div>
              <div className="col-span-2">
                <div className="w-full ">
                  <label className="mb-3 block text-sm font-medium text-[#00000080]">
                    Please tell us what you would like to know or discuss? *
                  </label>
                  <textarea
                    rows={"4"}
                    className="w-full rounded border text-sm text-[#00000080] border-[#DEDEDE] bg-transparent px-5 py-2 font-normal outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter"
                    placeholder="I would like to add a new Industry Segment called 'Transportation'"
                    name=""
                    id=""
                  ></textarea>
                </div>
              </div>
              <div className="col-span-2">
                <div className="w-full flex items-center">
                  <input
                    id="checkbox"
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 border-[#00000080] rounded"
                  />
                  <label
                    htmlFor="checkbox"
                    className="ms-2 text-xs font-normal text-[#00000080]"
                  >
                    By checking the box and clicking “Submit”, you are agreeing
                    to Flowware’s Privacy Statement.
                  </label>
                </div>
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex my-4 items-center font-medium px-12 py-2 text-base text-center text-white bg-orange rounded-lg hover:bg-orange focus:ring-4 focus:outline-none focus:ring-orange"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default TalkToExpert;

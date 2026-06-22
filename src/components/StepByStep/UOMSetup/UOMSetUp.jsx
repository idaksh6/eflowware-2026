import { Link, useLocation } from "react-router-dom";
export const UOMSetUp = () => {
  return (
    <>
      <div className="flex flex-col md:flex-row justify-between gap-x-8">
        <div className="rounded-lg p-4 mt-4 min-h-52 w-full md:w-1/2 border border-[#DEE2E6] shadow-lg">
          <h1 className="text-2xl font-medium pt-2">
            Define the unit of measure (UOM)
          </h1>
          <div className="col-span-full mt-10">
            <div className="mt-6">
              <label className="mb-3 block text-sm font-medium text-black-text-color ">
                <span className="font-semibold">PROCESS UOM</span> - How is the
                input of process being measured?
              </label>
              <input
                type="text"
                required
                placeholder=""
                className="w-full rounded border border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-black-text-color outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter "
              />
              <span className="text-xs font-normal">
                Short name to include a maximum of 10 alphanumeric characters
              </span>
            </div>

            <div className="mt-6">
              <label className="mb-3 block text-sm font-medium text-black-text-color ">
                <span className="font-semibold">BASE UOM </span>- How is the
                output of the process being measured?
              </label>
              <input
                type="text"
                required
                placeholder=""
                className="w-full rounded border border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-black-text-color outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter "
              />
              <span className="text-xs font-normal">
                Description to include a maximum of 10 alphanumeric characters
              </span>
            </div>

            <div className="mt-6">
              <label className="mb-3 block text-sm font-medium text-black-text-color ">
                <span className="font-semibold">ALT UOM</span> - Alternative to
                measuring the output of the process?
              </label>
              <input
                type="text"
                required
                placeholder=""
                className="w-full rounded border border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-black-text-color outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter "
              />
              <span className="text-xs font-normal">
                Description to include a maximum of 10 alphanumeric characters
              </span>
            </div>
          </div>
        </div>
        <div className="rounded-lg p-4 mt-4 min-h-52 w-full md:w-1/2 border border-[#DEE2E6] shadow-lg">
          <h1 className="text-2xl font-medium pt-2">
            Define average quantity of UOM
          </h1>
          <div className="col-span-full mt-10">
            <div className="mt-6">
              <label className="mb-3 block text-sm text-black-text-color font-semibold">
                Number of BASE UOM per PROCESS UOM
              </label>
              <input
                type="text"
                required
                placeholder=""
                className="w-full rounded border border-[#DEDEDE] bg-transparent px-5 py-1 font-normal text-black-text-color outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter "
              />
              <span className="text-xs font-normal">Enter in numeric</span>
            </div>

            <div className="mt-6">
              <label className="mb-3 block text-sm text-black-text-color font-semibold">
                Number of ALT UOM per PROCESS UOM
              </label>
              <input
                type="text"
                required
                placeholder=""
                className="w-full rounded border border-[#DEDEDE] bg-transparent px-5 py-1 font-normal text-black-text-color outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter "
              />
              <span className="text-xs font-normal">Enter in numeric</span>
            </div>

            <div className="mt-6 mb-4">
              <label className="mb-3 block text-sm text-black-text-color font-semibold">
                Number of ALT UOM per BASE UOM
              </label>
              <input
                type="text"
                required
                placeholder=""
                className="w-full rounded border border-[#DEDEDE] bg-transparent px-5 py-1 font-normal text-black-text-color outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter "
              />
              <span className="text-xs font-normal">Enter in numeric</span>
            </div>
          </div>
        </div>
      </div>
      <div className="text-end mt-4">
        <Link>
          <button className="bg-orange btn text-[15px] font-semibold text-white px-4 py-2 rounded">
            Save
          </button>
        </Link>
      </div>
    </>
  );
};

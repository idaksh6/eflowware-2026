import React from "react";
import { Link } from "react-router-dom";

const Signup = () => {
  return (
    // <div className="bg-no-repeat bg-cover bg-fixed h-[calc(100vh_-78.5px)]"
    //   style={{ backgroundImage: `url(/assets/login/signup-bg.png)` }}
    // >
      <div className="container mx-auto lg:px-0 px-4">
        <div className="md:py-20 py-10">
          <div className="flex justify-center ">
            <img className="h-11 text-center object-cover" src="/Flowware-logo.png" alt="" />
          </div>
          <div className="flex justify-center">
            <div className="card py-8 mx-auto ">
              <div className="max-w-xl px-6 py-20 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] ">
                <h1 className="mb-2 text-4xl text-center font-medium tracking-tight text-gray-900 ">
                  Welcome The Flowware
                </h1>

                <p className="mb-3 md:mx-20 text-sm font-normal text-center text-gray-700 ">
                  By signing up, I am agreeing to the Flowware{" "}
                  <Link to="" className="underline underline-offset-1">
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link to="" className="underline underline-offset-1">
                    Terms of Service.
                  </Link>
                </p>

                <div className="col-span-full mt-10">
                  <label
                    htmlFor="company-email"
                    className="block text-base font-medium leading-6 text-gray-900"
                  >
                    Please enter your company email below:
                  </label>
                  <div className="mt-2">
                    <input
                      type="email"
                      name="company-email"
                      id="company-email"
                      placeholder="name@company.com"
                      autoComplete="company-email"
                      className="block w-full text-sm font-normal bg-[#D9D9D9] focus:outline-none rounded-md border-0 py-2 px-2 text-gray-900 shadow-sm "
                    />
                  </div>
                </div>
                <div className="text-center mt-4">
                  <Link
                    to={"/signup-varify"}
                    className="inline-flex items-center px-8 py-2 text-base text-center text-white bg-[#ED7D31] rounded-lg hover:bg-[#ED7D31] focus:ring-4 focus:outline-none focus:ring-[#ED7D31] "
                  >
                    Continue
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    // </div>
  );
};

export default Signup;

import React from "react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div
      className="bg-no-repeat bg-cover bg-fixed h-[calc(100vh_-78.5px)]"
      style={{ backgroundImage: `url(/assets/login/signup-bg.png)` }}
    >
      <div className="container mx-auto lg:px-0 px-4">
        <div className="md:py-20 py-10">
          <div className="flex justify-center ">
            <img className="h-11 text-center" src="/Flowware-logo.png" alt="" />
          </div>
          <div className="flex justify-center">
            <div className="card py-8 mx-auto ">
              <div className="max-w-[636px] lg:px-[97px] px-10 py-20  bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] ">
                <h1 className="mb-2 text-[32px] max-w-[380px] mx-auto text-center font-medium tracking-tight text-gray-900 ">
                  Welcome The Flowware
                </h1>

                <div className="text-center mt-4">
                  <Link
                    to={"/login"}
                    className="inline-flex w-full items-center gap-1 justify-center px-8 py-2 text-sm text-center text-white bg-[#4285F4] rounded-lg  "
                  >
                    <div className="rounded-full bg-white w-8 h-8 flex justify-center items-center">
                      <img src="/assets/login/google.png" alt="" />
                    </div>
                    <span>Sign in with Google</span>
                  </Link>
                </div>

                <div className="flex justify-center pt-[22px] pb-4">
                    <span>OR</span>
                </div>

                <div className="col-span-full">
                  <label
                    htmlFor="company-email"
                    className="block text-base font-medium leading-6 text-gray-900"
                  >
                    Email address
                  </label>
                  <div className="mt-2">
                    <input
                      type="email"
                      name="company-email"
                      id="company-email"
                      placeholder="name@company.com"
                      autoComplete="company-email"
                      className="block w-full text-sm font-normal border-[#DEDEDE] border focus:outline-none rounded-md  py-2 px-2 text-gray-900 shadow-sm "
                    />
                  </div>
                </div>
                <div className="text-center mt-[27px]">
                  <Link
                    to={"/enter-password"}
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
    </div>
  );
}

export default Login;

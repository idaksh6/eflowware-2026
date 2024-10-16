import React from "react";
import { Link } from "react-router-dom";

function ForgotPassword() {
  return (
    <div
      className="bg-no-repeat bg-cover bg-fixed min-h-screen h-[calc(100vh_-78.5px)]"
      style={{ backgroundImage: `url(/assets/login/signup-bg.png)` }}
    >
      <div className="container mx-auto px-4 lg:px-0">
        <div className="py-10 md:py-20">
          <div className="flex justify-center mb-6">
            <img
              className="h-11"
              src="/Flowware-logo.png"
              alt="Flowware Logo"
            />
          </div>
          <div className="flex justify-center">
            <div className="card py-3 mx-auto">
              <div className="w-full max-w-lg bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] px-4 py-8 md:px-10 lg:max-w-xl lg:px-20 lg:py-20">
                <h1 className="mb-4 text-2xl font-medium text-center text-gray-900 md:text-4xl">
                  Forgot Password?
                </h1>
                <p className="mb-5 pt-5 text-sm text-gray-700 md:mb-8">
                  Please enter your email address below for further instructions
                </p>
                <div className="w-full">
                  <label
                    htmlFor="company-email"
                    className="block mb-2 text-sm font-medium text-gray-900"
                  >
                    Email address
                  </label>
                  <input
                    type="email"
                    name="company-email"
                    id="company-email"
                    placeholder="name@company.com"
                    autoComplete="company-email"
                    className="block w-full px-3 py-2 mb-6 text-sm text-gray-900 border rounded-md shadow-sm border-[#DEDEDE] focus:outline-none focus:ring-2 focus:ring-[#ED7D31]"
                  />
                  <div className="flex justify-center">
                    <Link
                      to="/enter-password"
                      className="inline-flex items-center justify-center w-full px-[46px] py-2 text-base font-medium text-white bg-[#ED7D31] rounded-lg hover:bg-[#D96A1D] focus:outline-none focus:ring-2 focus:ring-[#ED7D31] md:w-auto"
                    >
                      Send
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;

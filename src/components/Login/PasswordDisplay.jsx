import React, { useState } from "react";
import { Link } from "react-router-dom";

function PasswordDisplay() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const togglePasswordVisibility = (event) => {
    event.preventDefault();
    setIsPasswordVisible((prevState) => !prevState);
  };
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

                <div className="bg-[#D9D9D9] rounded-[100px] px-3.5 py-3  flex items-center justify-between gap-2.5">
                  <div className="flex gap-2.5">
                    <img
                      className="object-contain"
                      src="/assets/login/user.png"
                      alt=""
                    />
                    <div className="flex flex-col">
                      <span className="leading-[25px] font-medium text-xl">
                        David Miller
                      </span>
                      <span>name@company.com</span>
                    </div>
                  </div>

                  <div>
                    <img src="/assets/login/close.png" alt="" />
                  </div>
                </div>

                <div className="w-full mt-6">
                  <label className="mb-3 block text-sm font-medium text-black ">
                    Password
                  </label>

                  <div className="relative ">
                    <input
                      type={isPasswordVisible ? "text" : "password"}
                      required
                      placeholder="enter password"
                      className="w-full  rounded border border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter"
                    />
                    <button
                      className="absolute inset-y-0 right-0 flex items-center px-4 text-gray-600"
                      onClick={togglePasswordVisibility}
                    >
                      {isPasswordVisible ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="w-5 h-5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                          />
                        </svg>
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="w-5 h-5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      )}
                    </button>
                  </div>
                  <Link
                    to="/forgot-password"
                    className="text-[13px] underline font-normal text-[#616161] "
                  >
                    Forgot your password?
                  </Link>
                </div>
                <div className="text-center mt-[27px]">
                  <Link
                    to="/signup-varify"
                    className="inline-flex items-center px-[45px] py-2 text-base text-center text-white bg-[#ED7D31] rounded-lg hover:bg-[#ED7D31] focus:ring-4 focus:outline-none focus:ring-[#ED7D31] "
                  >
                    Login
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

export default PasswordDisplay;

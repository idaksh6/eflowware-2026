import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";

function Header() {
  const languages = [
    { name: "Eng" },
    { name: "Kan" },
    { name: "Hin" },
  ];

  return (
    <div className="flex items-center container mx-auto py-8">
      {/* Logo Section */}
      <div className="w-[20%]">
        <Logo />
      </div>

      {/* Navigation Menu */}
      <div className="w-[50%]">
        <nav>
          <ul className="flex justify-end space-x-8">
            <li>
              <Link
                to="/product"
                className="text-base font-normal hover:text-blue-500"
              >
                Product
              </Link>
            </li>
            <li>
              <Link
                to="/market"
                className="text-base font-normal hover:text-blue-500"
              >
                Market
              </Link>
            </li>
            <li>
              <Link
                to="/resource"
                className="text-base font-normal hover:text-blue-500"
              >
                Resource
              </Link>
            </li>
            <li>
              <Link
                to="/pricing"
                className="text-base font-normal hover:text-blue-500"
              >
                Pricing
              </Link>
            </li>
            <li>
              <Link
                to="/the-company"
                className="text-base font-normal hover:text-blue-500"
              >
                The Company
              </Link>
            </li>
            <li>
              <Link
                to="/terms-and-conditions"
                className="text-base font-normal hover:text-blue-500"
              >
                Terms & Policies
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Sign In and Sign Up Buttons */}
      <div className="w-[30%] flex justify-end space-x-4">
        <div className="flex items-center space-x-4">
          <div>
            <ul className="flex space-x-4 flex-col">
              {languages.map((item, index) => (
                <li key={index} className="text-base font-normal hover:text-blue-500">
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Link
              to="/login"
              className="text-base font-normal hover:text-blue-500"
            >
              Login
            </Link>
          </div>
        </div>

        <Link to="/Signin">
          <button className="bg-orange text-white px-4 py-2 rounded">
            Sign Up for Free
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Header;

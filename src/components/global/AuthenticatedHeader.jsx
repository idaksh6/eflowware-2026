import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { useTranslation } from "react-i18next";

function AuthenticatedHeader() {
  const languages = [
    { name: "Eng", code: "en" },
    // { name: "French", code: "fr" },
    // { name: "Hin", code: "hi" },
  ];
  const menuItems = [
    { name: "Process Builder", path: "/process-builder" },
    { name: "Edit Process", path: "/edit-process" },
    { name: "Step By Step", path: "/step-by-step" },
    { name: "Motion Timer", path: "/motion-timer" },
    { name: "Resource Calculator", path: "/resource-calculator" },
    { name: "Money Talk", path: "/money-talk" },
    { name: "Executive Dashboard", path: "/executive-dashboard" },
    { name: "Customized Reports", path: "/customized-reports" },
  ];

  const [selectedLanguage, setSelectedLanguage] = useState(languages[0].name);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const { i18n, t } = useTranslation();

  // Close menu when the route changes
  useEffect(() => {
    setMenuOpen(false); // Close the burger menu when the page changes
  }, [location]);

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language.name);
    i18n.changeLanguage(language.code); // Switch language globally
    setDropdownOpen(false);
  };

  return (
    <div
      className="bg-white sticky top-0 z-50 shadow-2xl"
      style={{ boxShadow: "0px 4px 4px 0px rgba(0, 0, 0, 0.25)" }}
    >
      <div className="border-b border-b-[#D9D9D9]">
        <div className="flex items-center justify-between container mx-auto py-5 2xl:px-0 px-5">
          {/* Logo Section */}
          <div className="lg:w-[20%] w-[30%] flex items-center logo_section">
            <Logo />
          </div>

          {/* Sign In and Sign Up Buttons for Desktop */}
          <div className="flex lg:w-[30%] w-[60%] justify-end items-center space-x-4 gap-3 ">
            <div className="flex button_section gap-3 items-center">
              <div className="relative">
                {/* Language Dropdown */}
                {/* <button
                  className="flex items-center xl:text-[15px] text-sm font-normal uppercase hover:text-orange"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  {selectedLanguage}
                  <img
                    src="/assets/home/downward-arrow.png"
                    alt="Dropdown"
                    className="ml-2 w-4 h-4"
                  />
                </button> */}

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <ul className="absolute bg-white shadow-lg xl:text-[15px] text-sm uppercase rounded-md mt-2 py-2 w-20">
                    {languages
                      .filter((lang) => lang.name !== selectedLanguage)
                      .map((lang) => (
                        <li
                          key={lang.code}
                          onClick={() => handleLanguageSelect(lang)}
                          className="cursor-pointer px-4 py-2 hover:bg-gray-100"
                        >
                          {lang.name}
                        </li>
                      ))}
                  </ul>
                )}
              </div>
              <div className="flex gap-4 items-center">
                <Link>
                  <img src="/assets/home/Header/usericon.png" alt="" />
                </Link>

                <Link to="">
                  <img src="/assets/home/Header/logout.png" alt="" />
                </Link>
              </div>
            </div>

            <div className="lg:hidden lg:w-[10%] w-[10%] flex justify-end items-center mobile_burger_menu text-end">
              <button
                className="text-xl focus:outline-none"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {/* MOBILE BURGER MENU ICON SVG */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5M12 17.25h8.25"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
        </div>
      </div>

      <div className="container mx-auto py-3 header_menu_authenticated 2xl:px-0 px-5">
        {/* Navigation Menu for Desktop */}
        <div className="hidden lg:flex justify-start menu_section_authenticated w-full">
          <nav>
            <ul className="flex justify-end xl:space-x-8 space-x-5">
              {menuItems.map((item) => (
                <li
                  key={item.path}
                  className={`${
                    location.pathname === item.path
                      ? "border-b-2 border-orange"
                      : ""
                  }`}
                >
                  <Link
                    to={item.path}
                    className={`xl:text-base text-sm font-normal ${
                      location.pathname === item.path ? "text-orange" : ""
                    } hover:text-orange`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Overlay Background when Menu is Open */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      {/* Mobile Navigation Menu */}
      <div
        className={`lg:hidden mobile_navigation_menu fixed top-0 right-0 bg-white shadow-lg z-40 h-full transition-all duration-300 ease-in-out transform ${
          menuOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        } w-1/2`}
      >
        <div className="flex flex-col items-start py-8 px-5 h-full">
          <button
            className="text-2xl mb-4 self-end"
            onClick={() => setMenuOpen(false)}
          >
            {/* MOBILE CLOSE ICON SVG */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
          <nav className="w-full">
            <ul className="flex flex-col space-y-4">
              {menuItems.map((item) => (
                <li
                  key={item.path}
                  className={`${
                    location.pathname === item.path
                      ? "border-b border-orange"
                      : ""
                  }`}
                >
                  <Link
                    to={item.path}
                    className={`text-base font-normal ${
                      location.pathname === item.path ? "text-orange " : ""
                    } hover:text-orange`}
                    onClick={() => setMenuOpen(false)} // Close menu on click
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-4 items-center mobile_menu_button mt-10">
              <div className="relative flex gap-3 items-center self-start">
                {/* Language Dropdown */}
                {/* <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m10.5 21 5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 0 1 6-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 0 1-3.827-5.802"
                  />
                </svg> */}
                {/* <button
                  className="flex items-center xl:text-[15px] text-sm font-normal uppercase hover:text-orange"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  {selectedLanguage}
                  <img
                    src="/assets/home/downward-arrow.png"
                    alt="Dropdown"
                    className="ml-2 w-4 h-4"
                  />
                </button> */}
                {/* {dropdownOpen && (
                  <ul className="absolute bg-white shadow-lg xl:text-[15px] -right-[29px] top-3 text-sm uppercase z-10 rounded-md mt-2 py-2 w-20">
                    {languages
                      .filter((lang) => lang.name !== selectedLanguage)
                      .map((lang) => (
                        <li
                          key={lang.name}
                          onClick={() => handleLanguageSelect(lang.name)}
                          className="cursor-pointer px-4 py-2 hover:bg-gray-100"
                        >
                          {lang.name}
                        </li>
                      ))}
                  </ul>
                )} */}
              </div>
              <div className="relative xl:text-[15px] w-full text-sm">
                <Link to="/login">
                  <button className="bg-orange w-full text-[15px] font-semibold text-white px-4 py-2 rounded">
                    Login
                  </button>
                </Link>
              </div>
              <Link to="/signup" className="w-full">
                <button className="bg-orange text-[15px] w-full font-semibold text-white px-4 py-2 rounded">
                  Sign Up for Free
                </button>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default AuthenticatedHeader;

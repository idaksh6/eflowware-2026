import React from "react";
import { Link } from "react-router-dom";

function Subscription() {
  return (
    <section className=" lg:px-0 px-4 py-[36px] bg-fixed bg-no-repeat bg-cover" style={{backgroundImage: `url(/assets/login/signup-bg.png)`}}>
      <div className="border bg-white border-white-text-color py-[22px] px-[35px] max-w-[636px] mx-auto rounded-[50px] shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px]">
        <div className="text-center">
          <h2 className="text-green text-[40px] font-semibold mb-2 ">
            Premium
          </h2>
          <p className="mb-3">
            For teams that need to compute the effort or time required to
            complete each task and process.
          </p>
          <hr className="bg-green text-green h-[3px] " />
        </div>
        <div className="text-center mt-[11px] ">
          <h3 className="text-[48px] font-semibold">SGD 14.99</h3>
          <span className="text-gray-text">
            per user per month billed SGD 179.88 annually or SGD 18.39 billed
            monthly
          </span>
        </div>

        <div className="mt-[18px] custom_list_block">
          <span className="text-dark-gray text-lg">
            Covers everything under Basic, plus
          </span>
          <div className="mt-3 ">
            <h4 className="text-lg font-medium  text-black">
              Build your detailed work instruction:
            </h4>
            <ul className="text-gray-text text-base mt-1 flex flex-col gap-1">
              <li>Unlimited project creation</li>
              <li>Unlimited group, process & tasks input</li>
              <li>
                Accessible to editable motion library with work details and
                clocked timing
              </li>
            </ul>
          </div>

          <div className="mt-3 ">
            <h4 className="text-lg font-medium  text-black">
              Build your detailed work instruction:
            </h4>
            <ul className="text-gray-text text-base mt-1 flex flex-col gap-1">
              <li>Unlimited project creation</li>
              <li>Unlimited group, process & tasks input</li>
              <li>
                Accessible to editable motion library with work details and
                clocked timing
              </li>
            </ul>
          </div>
          <div className="mt-3 ">
            <h4 className="text-lg font-medium  text-black">
              Build your detailed work instruction:
            </h4>
            <ul className="text-gray-text text-base mt-1 flex flex-col gap-1">
              <li>Unlimited project creation</li>
              <li>Unlimited group, process & tasks input</li>
              <li>
                Accessible to editable motion library with work details and
                clocked timing
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center flex flex-col gap-2 mt-7">
          <p className="text-base text-black font-normal">
            up to 1 project free trial
          </p>
          <Link to="/Signin" className="">
            <button
              className="bg-orange text-xl  font-semibold text-white px-[51px] py-3 rounded-[100px]"
              style={{
                background: "linear-gradient(90deg, #007837 0%, #00A44B 100%)",
              }}
            >
              Sign Up for Free
            </button>
          </Link>
          <Link className="text-green text-[17px] font-medium">
            {" "}
            or purchase now
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Subscription;

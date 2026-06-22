import React, { useState } from "react";
import TalkToExpert from "./TalkToExpert";

function Banner() {
  const [displayChat, setDisplayChat] = useState(false);

  const handleDisplayChat = () => {
    setDisplayChat(!displayChat);
  };

  return (
    <div className="relative h-full">
      {/* Background with overlay */}
      <div
        className="bg-no-repeat bg-cover flex flex-col items-end justify-center relative h-screen"
        style={{ backgroundImage: `url(/assets/home/Banner-1.png)` }}
      >
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.5) 37.67%)",
          }}
        ></div>

        {/* Content over the overlay */}
        <div className="container mx-auto 2xl:px-0 px-5 relative z-10">
          <div className="flex flex-col  justify-center items-end">
            <div className="flex flex-col gap-5 md:px-0 px-2 justify-center">
              <div>
                <img
                  className="md:h-12 h-9"
                  src="/assets/home/flowware-logo-1.png"
                  alt="Logo"
                />
              </div>
              <div className="border-l-[10px] border-orange relative lg:max-w-[673px] max-w-full pl-[26px]">
                <h1 className="text-white lg:text-[55px] text-[35px] font-bold pl-2 lg:leading-[82px] leading-10">
                  The go-to platform for process improvement initiatives
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat icon */}
      <div
        className="p-5 fixed bottom-0 right-0 z-10 cursor-pointer"
        onClick={handleDisplayChat}
      >
        <img className="md:w-16 w-10" src="/assets/home/chat.png" alt="Chat" />
      </div>

      {/* Conditionally render the chat modal */}
      {displayChat && <TalkToExpert handleCloseModal={handleDisplayChat} />}
    </div>
  );
}

export default Banner;

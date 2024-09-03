import React from 'react'
import { Link } from 'react-router-dom'

const ProjectSetup = () => {
  return (
    // <div className="bg-no-repeat bg-cover bg-fixed h-[calc(100vh_-78.5px)]"
    //   style={{ backgroundImage: `url(/assets/login/signup-bg.png)` }}
    // >
      <div className="container mx-auto lg:px-0 px-4">
        <div className="md:py-20 py-10">
          
          <div className="flex justify-center">
            <div className="card py-8 mx-auto ">
              <div className="max-w-xl px-6 py-32 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] ">
                <div className="flex justify-center py-8">
                  <img className="h-11 text-center" src="/Flowware-logo.png" alt="" />
                </div>
                <h1 className="mb-2 text-4xl text-center font-medium tracking-tight text-gray-900 ">
                  Let’s setup your first project!
                </h1>

                <p className="mb-3 md:mx-10 text-sm font-normal text-center text-gray-700 ">
                  Get started with documenting the processes of your company. Please click to continue.
                </p>

                <div className="text-center mt-4">
                  <Link
                    to={"/new-project"}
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
  )
}

export default ProjectSetup



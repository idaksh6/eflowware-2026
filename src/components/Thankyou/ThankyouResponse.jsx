import React from 'react'
import { Link } from 'react-router-dom'

const ThankyouResponse = () => {
  return (
    
    <div className='md:pt-20 pt-10'>
        <div className='flex justify-center'>
            <div className="card py-8 md:mx-auto mx-4">
                <div className="px-6 py-20 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] ">
                    <h1 className='text-4xl font-medium text-center pb-2'>You are almost there with The Flowware</h1>
                    <p className='mb-3 text-sm text-center text-gray-700 '>We hope that you are one step closer to improving your processes. Please check out on the products below to improve and further enhance your flow.</p>
                    <div className="text-center mt-4">
                        <Link
                            to={""}
                            className="inline-flex items-center px-8 py-2 text-base text-center text-white bg-[#ED7D31] rounded-lg hover:bg-[#ED7D31] focus:ring-4 focus:outline-none focus:ring-[#ED7D31] "
                        >
                            Continue
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
  )
}

export default ThankyouResponse

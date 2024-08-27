import React from 'react'

const SigninNext = () => {
  return (
    <div className='bg-no-repeat bg-cover h-auto' style={{backgroundImage: `url(/assets/login/signup-bg.png)`}}>
        <div className='container mx-auto'>
            <div className='py-20'>
                <div className='flex justify-center '>
                    <img className='h-11 text-center' src="/Flowware-logo.png" alt="" />
                </div>
                <div className='flex justify-center'>
                    <div className="card py-8 mx-auto ">
                        <div className="max-w-xl px-6 py-20 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] dark:bg-gray-800 dark:border-gray-700">
                            
                            <h1 className="mb-2 text-4xl px-12 text-center font-medium tracking-tight text-gray-900 dark:text-white">You are almost there with The Flowware</h1>
                            <p className="mb-3 mx-20 text-sm font-normal text-center text-gray-700 dark:text-gray-400">Once you select the email provider below, an email for verification shall be send to your email address.</p>
                            
                            
                            <div className='text-center my-8'>
                                <a href="SigninForm" className="inline-flex items-center font-medium px-12 py-2 text-base text-center text-white bg-[#ED7D31] rounded-lg hover:bg-[#ED7D31] focus:ring-4 focus:outline-none focus:ring-[#ED7D31] dark:bg-[#ED7D31] dark:hover:bg-[#ED7D31] dark:focus:ring-[#ED7D31]">
                                    Next
                                </a>
                            </div>

                            <div className='my-4'>
                                <p className="mb-3 mx-16 text-sm text-center font-normal text-gray-700 dark:text-gray-400">You are joining as name@company.com If this is not your email, please ignore this invitation and exit Flowware</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default SigninNext

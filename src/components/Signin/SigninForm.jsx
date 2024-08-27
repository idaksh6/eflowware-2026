import React from 'react'

const SigninForm = () => {
  return (
    <div className='bg-no-repeat bg-cover h-auto' style={{backgroundImage: `url(/assets/login/signup-bg.png)`}}>
        <div className='container mx-auto'>
            
            <div className='py-6'>
                <div className='py-8'>
                    <h1 className='text-4xl font-medium text-center pb-2'>You are almost there with The Flowware</h1>
                    <p className="mb-3 text-base text-center text-gray-700 dark:text-gray-400">For us to understand you better, please fill in the following information follow by clicking on the Sign Up button</p>
                </div>
                <div className='flex justify-center '>
                    <img className='h-11 text-center' src="/Flowware-logo.png" alt="" />
                </div>
                <div className='flex justify-center'>
                    <div className="card py-8 mx-auto ">
                        <div className="max-w-2xl px-6 py-20 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] dark:bg-gray-800 dark:border-gray-700">
                            
                            <h1 className="mb-2 text-5xl text-center font-bold tracking-tight text-gray-900 dark:text-white">You are almost there with The Flowware</h1>
                            <p className="mb-3 text-2xl text-center text-gray-700 dark:text-gray-400">Once you select the email provider below, an email for verification shall be send to your email address.</p>
                            
                            
                            <div className='text-center my-8'>
                                <a href="SigninVarify" className="inline-flex items-center px-12 py-2 text-lg text-center text-white bg-[#ED7D31] rounded-lg hover:bg-[#ED7D31] focus:ring-4 focus:outline-none focus:ring-[#ED7D31] dark:bg-[#ED7D31] dark:hover:bg-[#ED7D31] dark:focus:ring-[#ED7D31]">
                                    Next
                                </a>
                            </div>

                            <div className='my-4'>
                                <p className="mb-3 text-2xl text-center text-gray-700 dark:text-gray-400">You are joining as name@company.com If this is not your email, please ignore this invitation and exit Flowware</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default SigninForm

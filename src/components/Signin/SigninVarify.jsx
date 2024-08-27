import React from 'react'

const SigninVarify = () => {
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
                            
                            <h1 className="mb-2 text-4xl text-center font-medium tracking-tight text-gray-900 dark:text-white">Please verify your email</h1>
                            <p className="mb-3 mx-20 text-sm font-normal text-center text-gray-700 dark:text-gray-400">Once you select the email provider below, an email for verification shall be send to your email address.</p>
                            
                            <div className="flex justify-between gap-3 mt-10 ">
                                <a href="/SigninNext">
                                    <div className='  md:px-10 px-10 py-4 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] dark:bg-gray-800 dark:border-gray-700 transform transition-transform duration-300 hover:scale-95'>
                                        <div>
                                            <img className='md:h-auto ' src="/assets/login/gmail.png" alt="" />
                                        </div>
                                    </div>
                                </a>
                                <a href="/SigninNext">
                                    <div className='md:px-10 px-10 py-4 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] dark:bg-gray-800 dark:border-gray-700 transform transition-transform duration-300 hover:scale-95'>
                                        <div>
                                            <img className='md:h-auto ' src="/assets/login/outlook.png" alt="" />
                                        </div>
                                    </div>
                                </a>
                                <a href="/SigninNext">
                                    <div className='md:px-10 px-10 py-4 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] dark:bg-gray-800 dark:border-gray-700 transform transition-transform duration-300 hover:scale-95'>
                                        <div>
                                            <img className='md:h-auto ' src="/assets/login/yahoo.png" alt="" />
                                        </div>
                                    </div>
                                </a>
                            </div>
                            <div className='my-4'>
                                <p className="mb-3 text-base text-center text-gray-700 dark:text-gray-400">I did not receive an email. <a href='' className='font-semibold'>Resend email.</a> </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default SigninVarify

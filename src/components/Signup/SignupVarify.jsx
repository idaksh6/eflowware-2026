import React from 'react'
import { Link } from 'react-router-dom'

const SignupVarify = () => {
  return (
    // <div className='bg-no-repeat bg-cover bg-fixed h-[calc(100vh_-78.5px)] ' style={{backgroundImage: `url(/assets/login/signup-bg.png)`}}>
        <div className='container mx-auto lg:px-0 px-4'>
            <div className='md:py-20 py-10'>
                <div className='flex justify-center '>
                    <img className='h-11 text-center' src="/Flowware-logo.png" alt="" />
                </div>
                <div className='flex justify-center'>
                    <div className="card py-8 mx-auto ">
                        <div className="max-w-xl px-6 py-20 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] ">
                            
                            <h1 className="mb-2 text-4xl text-center font-medium tracking-tight text-gray-900 ">Please verify your email</h1>
                            <p className="mb-3 md:mx-20 text-sm font-normal text-center text-gray-700">Once you select the email provider below, an email for verification shall be send to your email address.</p>
                            
                            <div className="flex sm:flex-row flex-col justify-between gap-3 mt-10 ">
                                <Link to="/signup-next">
                                    <div className='  md:px-10 px-10 py-4 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px]  transform transition-transform duration-300 hover:scale-95'>
                                        <div className='flex justify-center'>
                                            <img className='md:h-auto ' src="/assets/login/gmail.png" alt="" />
                                        </div>
                                    </div>
                                </Link>
                                <Link to="/signup-next">
                                    <div className='md:px-10 px-10 py-4 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px]  transform transition-transform duration-300 hover:scale-95'>
                                        <div className='flex justify-center'>
                                            <img className='md:h-auto ' src="/assets/login/outlook.png" alt="" />
                                        </div>
                                    </div>
                                </Link>
                                <Link to="/signup-next">
                                    <div className='md:px-10 px-10 py-4 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px]  transform transition-transform duration-300 hover:scale-95'>
                                        <div className='flex justify-center'>
                                            <img className='md:h-auto ' src="/assets/login/yahoo.png" alt="" />
                                        </div>
                                    </div>
                                </Link>
                            </div>
                            <div className='my-4'>
                                <p className="mb-3 text-base text-center text-gray-700">I did not receive an email. <Link to='' className='font-semibold'>Resend email.</Link> </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    // </div>
  )
}

export default SignupVarify

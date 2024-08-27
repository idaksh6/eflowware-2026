import React from 'react'

const Signin = () => {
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
                            
                            <h1 className="mb-2 text-4xl text-center font-medium tracking-tight text-gray-900 dark:text-white">Welcome The Flowware</h1>
                            
                            <p className="mb-3 md:mx-20 text-sm font-normal text-center text-gray-700 dark:text-gray-400">By signing up, I am agreeing to the Flowware <a href="" className='underline underline-offset-1'>Privacy Policy</a> and  <a href="" className='underline underline-offset-1'>Terms of Service.</a></p>
                            
                            <div className="col-span-full mt-10">
                                <label htmlFor="company-email" className="block text-base font-medium leading-6 text-gray-900">Please enter your company email below:</label>
                                <div className="mt-2">
                                    <input type="email" name="company-email" id="company-email" autoComplete="company-email" 
                                    className="block w-full text-sm font-normal bg-[#D9D9D9] focus:outline-none rounded-md border-0 py-2 px-2 text-gray-900 shadow-sm "/>
                                </div>
                            </div>
                            <div className='text-center mt-4'>
                                <a href="SigninVarify" className="inline-flex items-center px-8 py-2 text-base text-center text-white bg-[#ED7D31] rounded-lg hover:bg-[#ED7D31] focus:ring-4 focus:outline-none focus:ring-[#ED7D31] dark:bg-[#ED7D31] dark:hover:bg-[#ED7D31] dark:focus:ring-[#ED7D31]">
                                    Continue
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Signin

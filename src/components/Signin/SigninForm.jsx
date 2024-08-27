import React from 'react'

const SigninForm = () => {
  return (
    <div className='bg-no-repeat bg-cover h-auto' style={{backgroundImage: `url(/assets/login/signup-bg.png)`}}>
        <div className='container mx-auto'>
            
            <div className='py-6'>
                <div className='py-8'>
                    <h1 className='text-4xl font-medium text-center pb-2'>You are almost there with The Flowware</h1>
                    <p className="mb-3 text-sm text-center text-gray-700 dark:text-gray-400">For us to understand you better, please fill in the following information follow by clicking on the Sign Up button</p>
                </div>
                <div className="card py-8 mx-auto flex justify-center">
                    <div className="max-w-full px-6 py-10 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] dark:bg-gray-800 dark:border-gray-700"> 
                        <h1 className="mb-2 text-xl font-medium tracking-tight text-gray-900 dark:text-white">Create Your Account</h1>
                        <hr />

                        <form className='w-full max-w-lg' action="" method="post">
                            <div className="flex flex-wrap -mx-3 mb-6">
                            <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
                                <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2" for="grid-first-name">
                                    First Name
                                </label>
                                <input className="appearance-none block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white" id="grid-first-name" type="text" placeholder="Jane"/>
                                <p className="text-red-500 text-xs italic">Please fill out this field.</p>
                            </div>
                            <div className="w-full md:w-1/2 px-3">
                                <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2" for="grid-last-name">
                                    Last Name
                                </label>
                                <input className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500" id="grid-last-name" type="text" placeholder="Doe"/>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default SigninForm

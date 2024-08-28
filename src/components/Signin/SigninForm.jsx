import React, { useState } from 'react'

const SigninForm = () => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false); // for modal

  const togglePasswordVisibility=(event)=> {
    event.preventDefault(); 
    setIsPasswordVisible((prevState) => !prevState);
  };

  const handleChange = (event) => {
    setIsChecked(event.target.checked);
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className='bg-no-repeat bg-cover h-auto' style={{backgroundImage: `url(/assets/login/signup-bg.png)`}}>
        <div className='container mx-auto'>
            
            <div className='py-6'>
                <form className='w-full py-4' >
                    <div className='py-8'>
                        <h1 className='text-4xl font-medium text-center pb-2'>You are almost there with The Flowware</h1>
                        <p className="mb-3 text-sm text-center text-gray-700 dark:text-gray-400">For us to understand you better, please fill in the following information follow by clicking on the Sign Up button</p>
                    </div>
                    
                    <div className="card py-8  mx-4 flex justify-center">
                        <div className="w-full px-6 py-10 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] dark:bg-gray-800 dark:border-gray-700"> 
                            <h1 className="mb-2 text-xl font-medium tracking-tight text-gray-900 ">Create Your Account</h1>
                            <hr style={{ borderColor: '#F5F5F5' }}  />
                            <div className="mb-4.5 py-2 flex flex-col gap-6 xl:flex-row">
                                <div className="w-full ">
                                    <label className="mb-3 block text-sm font-medium text-black ">
                                        Full Name
                                    </label>
                                    <input type="text" required placeholder="Enter full name" className="w-full rounded border border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input  dark:focus:border-primary"/>
                                </div>

                                <div className="w-full">
                                    <label className="mb-3 block text-sm font-medium text-black ">
                                        Password
                                    </label>
                                    
                                    <div className="relative ">
                                        <input type={isPasswordVisible ? "text" : "password"} required placeholder="enter password" className="w-full  rounded border border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input  dark:focus:border-primary"/>
                                        <button className="absolute inset-y-0 right-0 flex items-center px-4 text-gray-600" onClick={togglePasswordVisibility}>
                                            {isPasswordVisible ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"/>
                                            </svg>
                                            ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"/>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                            </svg>
                                            )}
                                        </button>
                                    </div>
                                    <p className='text-[10px] font-normal text-gray-700 dark:text-gray-400'>Password to include at least 8 alphanumeric characters with at least 1 special character.</p>
                                </div>
                                <div className="w-full ">
                                    <label className="mb-3 block text-sm font-medium text-black ">
                                        Account Name
                                    </label>
                                    <input type="text" placeholder="Enter account name" required className="w-full rounded border border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input  dark:focus:border-primary"/>
                                </div>
                            </div>
                            <div className="flex items-center">
                                <label className="flex items-center cursor-pointer text-[11px]">
                                    <input type="checkbox" checked={isChecked} onChange={handleChange} style={{ display: 'none' }} />
                                    <div style={{width: '15px',
                                                    height: '15px',
                                                    borderRadius: '9999px', // Fully rounded
                                                    border: '1px solid',
                                                    borderColor: isChecked ? '#4f46e5' : '#ddd', // Border color based on checked state
                                                    backgroundColor: isChecked ? '#4f46e5' : '#fff', // Background color based on checked state
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    position: 'relative',
                                                }}
                                    >
                                    {isChecked && (
                                        <div style={{width: '5px',height: '5px',borderRadius: '9999px',backgroundColor: '#fff', }}/>
                                    )}
                                    </div>
                                    <span className="ml-2 text-[11px] font-semibold">Choose to exclude from Industry Insights</span>
                                </label>
                            </div>
                            <span className='py-2 mb-3 text-[10px] font-normal text-center text-gray-700 dark:text-gray-400'>I fully understand that the Flowware Industry Insights aim to publish information that compares the cost and time for similar process among players in the same country, same industry and same locations; and all projects name are displayed anonymously to protect the privacy and confidentiality of all participants. By choosing to be excluded, I understand that I will have no access to any information provided in Flowware Industry Insights, regardless of the package I have signed up</span>      
                        </div>
                    </div>


                    <div className="card mx-4 flex justify-center">
                        <div className="w-full px-6 py-10 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] dark:bg-gray-800 dark:border-gray-700"> 
                            <h1 className="mb-2 text-xl font-medium tracking-tight text-gray-900 ">Knowing You Better</h1>
                            <hr style={{ borderColor: '#F5F5F5' }} />
                            <div className="mb-4.5 flex flex-col gap-6 xl:flex-row py-4">
                                <div className="w-full ">
                                    <label className="mb-3 block text-sm font-medium text-black ">
                                        What is your current role?
                                    </label>
                                    <select required className="w-full rounded border text-sm text-[#7A7A7A] border-[#DEDEDE] bg-transparent px-5 py-2 font-normal  outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input  dark:focus:border-primary">
                                        <option defaultValue={""}>current role</option>
                                        <option value={"1"}>option 1</option>
                                        <option value={"2"}>option 2</option>
                                        <option value={"3"}>option 3</option>
                                    </select>
                                </div>
                                <div className="w-full ">
                                    <label className="mb-3 block text-sm font-medium text-black ">
                                        No. of people in your company?
                                    </label>
                                    <select required className="w-full rounded border text-sm text-[#7A7A7A] border-[#DEDEDE] bg-transparent px-5 py-2 font-normal outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input  dark:focus:border-primary">
                                        <option defaultValue={""}>your company</option>
                                        <option value="1">option 1</option>
                                        <option value="2">option 2</option>
                                        <option value="3">option 3</option>
                                    </select>
                                </div>
                                <div className="w-full ">
                                    <label className="mb-3 block text-sm font-medium text-black ">
                                        Department you work in?
                                    </label>
                                    <select required className="w-full rounded border font-sm text-[#7A7A7A] border-[#DEDEDE] bg-transparent px-5 py-2 font-normal outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input  dark:focus:border-primary">
                                        <option defaultValue={""}>your work</option>
                                        <option value="1">option 1</option>
                                        <option value="2">option 2</option>
                                        <option value="3">option 3</option>
                                    </select>
                                </div>
                            </div>

                            <div className="mb-4.5 flex flex-col gap-6 xl:flex-row py-4">
                                <div className="w-full ">
                                    <label className="mb-3 block text-sm font-medium text-black ">
                                        Your country of operations?
                                    </label>
                                    <select required className="w-full rounded border text-sm text-[#7A7A7A] border-[#DEDEDE] bg-transparent px-5 py-2 font-normal outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input  dark:focus:border-primary">
                                        <option defaultValue={""}>Choose one...</option>
                                        <option value="1">option 1</option>
                                        <option value="2">option 2</option>
                                        <option value="3">option 3</option>
                                    </select>
                                </div>
                                <div className="w-full ">
                                    <label className="mb-3 block text-sm font-medium text-black ">
                                        Specific zone or location of your operations?
                                    </label>
                                    <select required className="w-full rounded border text-sm text-[#7A7A7A] border-[#DEDEDE] bg-transparent px-5 py-2 font-normal outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input  dark:focus:border-primary">
                                        <option defaultValue={""}>Choose one...</option>
                                        <option value="1">option 1</option>
                                        <option value="2">option 2</option>
                                        <option value="3">option 3</option>
                                    </select>
                                </div>
                                <div className="w-full ">
                                    <label className="mb-3 block text-sm font-medium text-black ">
                                        Industry segment of your operations?
                                    </label>
                                    <select required className="w-full rounded border font-sm border-[#DEDEDE] text-[#7A7A7A] bg-transparent px-5 py-2 font-normal outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input  dark:focus:border-primary">
                                        <option defaultValue={""}>Choose one...</option>
                                        <option value="1">option 1</option>
                                        <option value="2">option 2</option>
                                        <option value="3">option 3</option>
                                    </select>
                                </div>
                            </div>

                            <div className="mb-4.5 flex flex-col gap-6 xl:flex-row py-4 items-end">
                                <div className="w-full ">
                                    <label className="mb-3 block text-sm font-medium text-black ">
                                        For Others, please specify the location.
                                    </label>
                                    <select required className="w-full rounded border text-sm text-[#7A7A7A] border-[#DEDEDE] bg-transparent px-5 py-2 font-normal outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input  dark:focus:border-primary">
                                        <option defaultValue={""}>Choose one...</option>
                                        <option value="1">option 1</option>
                                        <option value="2">option 2</option>
                                        <option value="3">option 3</option>
                                    </select>
                                </div>
                                <div className="w-full flex">
                                <label className="mb-3 block text-sm font-medium text-black ">
                                        
                                    </label>
                                    <div className="flex gap-2 sm:items-end items-center">
                                        <div className='flex-none bg-white p-2 rounded-lg border border-[#DEDEDE] dark:bg-gray-800 dark:border-gray-700'>
                                            {/* <div> */}
                                                <img className='md:h-auto ' src="/assets/login/technical-support.png" alt="" />
                                            {/* </div> */}
                                        </div>
                                        <div>
                                            <span className='text-xs font-normal text-[#000000]'>For Others, please <a className='text-orange underline underline-offset-1' data-modal-target="authentication-modal" data-modal-toggle="authentication-modal" href="#">click here </a> to fill in the form so that our Expert can contact you to create this new Industry Segment, just for you.</span>
                                        </div>

                                        

                                    </div>
                                </div>
                                
                            </div>
                            <button type='submit' className='inline-flex my-4 items-center font-medium px-12 py-2 text-base text-center text-white bg-orange rounded-lg hover:bg-orange focus:ring-4 focus:outline-none focus:ring-orange dark:bg-orange dark:hover:bg-orange dark:focus:ring-orange'>Sign Up</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>

        <button type="button" className="py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none" aria-haspopup="dialog" aria-expanded={isModalOpen} aria-controls="hs-scroll-inside-viewport-modal" onClick={handleOpenModal}>
            Scroll inside viewport
        </button>

      {isModalOpen && (
        <div id="hs-scroll-inside-viewport-modal" className="fixed inset-0 z-[80] flex items-center justify-center bg-black bg-opacity-50"role="dialog" tabIndex="-1" aria-labelledby="hs-scroll-inside-viewport-modal-label">
            <div className="bg-white dark:bg-neutral-800 border dark:border-neutral-700 shadow-sm rounded-xl p-4 max-w-2xl w-full m-4 overflow-hidden">
            
            <div className='flex justify-end'>
                <button type="button" className="p-2 rounded-full border border-[#000000] bg-gray-100 text-gray-800 hover:bg-gray-200 focus:outline-none focus:bg-gray-200 dark:bg-neutral-700 dark:hover:bg-neutral-600 dark:text-neutral-400 dark:focus:bg-neutral-600" aria-label="Close"onClick={handleCloseModal}>
                    <span className="sr-only">Close</span>
                    <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 6 6 18"></path>
                        <path d="m6 6 12 12"></path>
                    </svg>
                </button>
            </div>
                <div className=" ">
                    <h3 className="font-medium text-xl text-[#00000080] text-center " >
                        Talk to our Experts
                    </h3>
                    <p className='font-'>Please provide us with the following information and one of our expert will reach out to you within 3 working days</p>
                    
                </div>
                <div className="p-4 overflow-y-auto max-h-96">
                    <div className="space-y-4">
                        {/* Your content goes here */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 ">Be bold</h3>
                            <p className="mt-1 text-gray-800 dark:text-neutral-400">
                                Motivate teams to do their best work. Offer best practices to get users going in the right direction. Be bold and offer just enough help to get the work started, and then get out of the way. Give accurate information so users can make educated decisions. Know your user's struggles and desired outcomes and give just enough information to let them get where they need to go.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 ">Be optimistic</h3>
                            <p className="mt-1 text-gray-800 dark:text-neutral-400">
                                Focusing on the details gives people confidence in our products. Weave a consistent story across our fabric and be diligent about vocabulary across all messaging by being brand conscious across products to create a seamless flow across all the things. Let people know that they can jump in and start working expecting to find a dependable experience across all the things. Keep teams in the loop about what is happening by informing them of relevant features, products and opportunities for success. Be on the journey with them and highlight the key points that will help them the most - right now. Be in the moment by focusing attention on the important bits first.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 ">Be practical, with a wink</h3>
                            <p className="mt-1 text-gray-800 dark:text-neutral-400">
                                Keep our own story short and give teams just enough to get moving. Get to the point and be direct. Be concise - we tell the story of how we can help, but we do it directly and with purpose. Be on the lookout for opportunities and be quick to offer a helping hand. At the same time realize that nobody likes a nosy neighbor. Give the user just enough to know that something awesome is around the corner and then get out of the way. Write clear, accurate, and concise text that makes interfaces more usable and consistent - and builds trust. We strive to write text that is understandable by anyone, anywhere, regardless of their culture or language so that everyone feels they are part of the team.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex justify-end items-center gap-x-2 py-3 px-4 border-t dark:border-neutral-700">
                    <button type="button" className="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none focus:bg-gray-50 dark:bg-neutral-800 dark:border-neutral-700  dark:hover:bg-neutral-700 dark:focus:bg-neutral-700" onClick={handleCloseModal}>
                        Close
                    </button>
                    <button type="button" className="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:bg-blue-700">
                        Save changes
                    </button>
                </div>
            </div>
        </div>
        )}
    </div>
  )
}

export default SigninForm

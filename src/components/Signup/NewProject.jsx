import React, { useState } from 'react'

const NewProject = () => {
    const [isChecked, setIsChecked] = useState(false);
    
    const handleChange = (event) => {
        setIsChecked(event.target.checked);
    };
  return (
    // <div className='bg-no-repeat bg-cover bg-fixed h-auto' style={{backgroundImage: `url(/assets/login/signup-bg.png)`}}>
        <div className='container mx-auto'>
            <div className='md:py-20 py-10'>
                <div className='flex justify-center'>
                    <div className="card py-8 md:mx-auto mx-4">
                        <div className="max-w-xl px-6 py-20 bg-white rounded-lg shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] ">
                            <form action="">
                                <h1 className="mb-2 text-4xl text-center font-medium text-black-text-color text-gray-900 ">Create a New Project</h1>
                                                        
                                <div className="col-span-full mt-10">
                                    <div className="mt-2">
                                        <label className="mb-3 block text-sm font-medium text-black-text-color ">
                                            Please enter a 7-digit code for the new project
                                        </label>
                                        <input type="text" required placeholder="enter code…" className="w-full rounded border border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-black-text-color outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter "/>
                                        <span className='text-xs font-normal'>Code can include alphanumeric and special characters.</span>
                                    </div>
                                </div>
                                <div className="col-span-full mt-10">
                                    <div className="mt-2">
                                        <label className="mb-3 block text-sm font-medium text-black-text-color ">
                                            Please enter a short name for the new project
                                        </label>
                                        <input type="text" required placeholder="enter name of project…" className="w-full rounded border border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-black-text-color outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter "/>
                                        <span className='text-xs font-normal'>Maximum 15 characters that include alphanumeric & special.</span>
                                    </div>
                                </div>
                                <div className="col-span-full mt-10">
                                    <div className="mt-2">
                                        <label className="mb-3 block text-sm font-medium text-black-text-color ">
                                            Describe the new project
                                        </label>
                                        <input type="text" required placeholder="describe the project…" className="w-full rounded border border-[#DEDEDE] bg-transparent px-5 py-2 font-normal text-black-text-color outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter "/>
                                        <span className='text-xs font-normal'>Code can include alphanumeric and special characters.</span>
                                    </div>
                                </div>
                                <div className="col-span-full mt-8 flex items-center">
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
                                        <span className="ml-2 text-xs font-semibold">Choose to exclude from Industry Insights</span>
                                    </label>
                                </div>
                                <div className='flex justify-center mt-10'>
                                    <button type='submit' className='inline-flex my-4 items-center font-medium px-12 py-2 text-base text-center text-white bg-orange rounded-lg hover:bg-orange focus:ring-4 focus:outline-none focus:ring-orange '>Continue</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        {/* </div> */}
    </div>
  )
}

export default NewProject

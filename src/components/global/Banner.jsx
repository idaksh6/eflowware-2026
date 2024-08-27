import React from 'react'

function Banner() {
  return (
    <div>
      <div className='bg-no-repeat bg-cover flex flex-col items-end' style={{backgroundImage: `url(/assets/home/Banner-1.png)`}}>
        <div className='container mx-auto '>
          <div className='flex flex-col h-[100vh] justify-center items-end'>
            <div className='flex flex-col gap-5 md:px-0 px-2'>
              <div>
                <img className=' md:h-12 h-9' src="/assets/home/flowware-logo-1.png" alt="" />
              </div>
              <div className='border-l-8 border-[#ED7D31] md:max-w-[654px] '>
                <h1 className='text-white md:text-5xl text-3xl font-bold pl-2'>The go-to platform for process improvement initiatives</h1>
              </div>
            </div>
          </div>
        </div>
        <div className='p-5 float-right fixed bottom-0'>
          <img className='md:w-16 w-10' src="/assets/home/chat.png" alt="" />
        </div>
      </div>
      
    </div>
    
  )
}

export default Banner

import React from 'react'

function ProcessFrameCard({onClick }) {
  return (
    <div
      className="bg-no-repeat  py-20 bg-cover bg-fixed  "
      style={{ backgroundImage: `url(/assets/login/signup-bg.png)` }}
    > 
    <div className='container mx-auto'>
      <img className='cursor-pointer' onClick={onClick} src="/assets/home/process frame.png" alt="" />
    </div>
    </div>
  )
}

export default ProcessFrameCard

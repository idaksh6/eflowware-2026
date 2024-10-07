import React from 'react'

function ProcessFrameCard({onClick }) {
  return (
    <div className='container mx-auto py-14'>
      <img className='cursor-pointer' onClick={onClick} src="/assets/home/process frame.png" alt="" />
    </div>
  )
}

export default ProcessFrameCard

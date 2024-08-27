import React from 'react'
import { Link } from 'react-router-dom'

function Logo() {
  return (
    <Link to='/' className='cursor-pointer'>
      <img className='' src="/Flowware-logo.png" alt="" />
    </Link>
  )
}

export default Logo

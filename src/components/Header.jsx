import React from 'react'
import Logo from './global/Logo'
import Banner from './global/Banner'

function Header() {
  return (
    <div>
      <Logo/>
      <Banner/>
      <div>
        <nav></nav>
      </div>
    </div>
  )
}

export default Header

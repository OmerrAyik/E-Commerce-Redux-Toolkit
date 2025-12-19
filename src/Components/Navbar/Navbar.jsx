import React from 'react'
import NavbarLeft from '../NavbarItems/NavbarLeft'
import NavbarRight from '../NavbarItems/NavbarRight'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between my-3'>
        <NavbarLeft />
        <NavbarRight />
    </div>
  )
}

export default Navbar
import React from 'react'
import { assets } from "../assets/assets";

const Navbar = () => {
  return (
    <div>
        <img className='w-28 sm:w-32' src={assets.logo} alt="Logo" />
        <button>Login</button>
      
    </div>
  )
}

export default Navbar

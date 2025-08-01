import React from 'react'
import logo from '../assets/logo.png'

const Navbar = () => {
  return (
    <nav className='sticky top-0 border-b border-myGreen p-2 backdrop-blur-md'>
    <div className='flex justify-between  mx-44'>
        <div className='w-60'>
            <img src={logo} alt="ApnaCart" />
        </div>
        <div className='hidden lg:flex text-primary text-xl font-normal gap-10 items-center'>
            <a href="#home">
                Home
            </a>
            <a href="#how">
                How it works?
            </a>
            <a href="#about">About Us</a>
            <a
              href="https://wa.me/+919100018181"
              className="bg-myGreen text-white px-8 py-3 rounded-md"
            >
              Order now
            </a>

        </div>
    </div>
    </nav>
  )
}

export default Navbar
import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
      <div className='px-8 py-3 w-full flex justify-between items-center p-6 bg-[#1c0427]'>
        
        <div className='ml-10 my-3 font-semibold italic text-white text-5xl select-none'>
          <NavLink to='/' >AIBIS</NavLink>
        </div>

        <div className='ml-10 hidden md:flex md:text-white font-medium text-lg'>
          <NavLink to='/' className='mx-3'>Home </NavLink>
          <NavLink className='mx-3' to='/about'>About</NavLink>
          <NavLink className='mx-3' to='/interview-schedule'>Interview Schedule</NavLink>
          <NavLink className='mx-3' to='/upcoming-interviews'>Upcoming Interviews</NavLink>
          <NavLink className='ml-3' to='/login-signup'>Login</NavLink>
        </div>
      </div>
    </>
  )
}

export default Navbar
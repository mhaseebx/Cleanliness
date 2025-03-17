import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (
    <>
     <div className="w-[100%] py-4 bg-[#1c0427] text-white flex justify-around">
            <div className='mt-5'>
                <h2 className='text-xl font-semibold select-none'>Make sure to put your Feedback:</h2>

                <input className='w-[100%] my-3 pl-3 py-1 rounded text-black ' type="text" placeholder="Leave your message"/> 

                <h3 className='my-2 font-semibold select-none'>Follow us here: </h3>

                    <div className="mb-3 flex gap-3 text-3xl">
                        <a href="https://www.facebook.com/" target='_blank' className='hover:text-[#3838f8] duration-300'><FaFacebook /></a>
                        <a href="https://www.instagram.com/" target='_blank' className='hover:text-[#f8501d] duration-300'><FaInstagram /></a>
                        <a href="https://www.linkedin.com/" target='_blank' className='hover:text-[#087bb3] duration-300'><FaLinkedinIn /></a>
                        <a href="https://web.whatsapp.com/" target='_blank' className='hover:text-[#0de042] duration-300'><FaWhatsapp /></a>
                        <a href="https://www.youtube.com/" target='_blank' className='hover:text-[#b90908] duration-300'><FaYoutube /></a>
                </div>
            </div>


            <div className="flex flex-col mt-5">
                    <p className='text-xl mb-3 font-semibold select-none'>Our Services+</p>
                    <NavLink to='/about' className='w-fit text-lg mb-3 hover:text-slate-400 duration-300'>About Us</NavLink>
                    <NavLink to='/interview-schedule' className='w-fit text-lg mb-3 hover:text-slate-400 duration-300'>Our Interviews</NavLink>
                    <NavLink to='/upcoming-schedule' className='w-fit text-lg mb-3 hover:text-slate-400 duration-300'>Interviews Schedule</NavLink>
                    <NavLink to='/contact-us' className='w-fit text-lg mb-3 hover:text-slate-400 duration-300'>Contact Us</NavLink>
            </div>

            <div className='mt-5'>
                <div>
                    <h3 className='mb-1 text-xl font-semibold select-none'>Drop us a line:</h3>
                    <a href="#" className='mb-2 hover:text-slate-400 duration-300'>mail@aiinterviewsystem.com</a>
                    
                    <h3 className='mt-3 mb-1 text-xl font-semibold select-none'>Our Address:</h3>
                    <p className='mb-3 hover:text-slate-400 duration-300'>1178 Broadway, 3rd Floor #4119 New York, <br/>NY 10001, United States</p>
                
                    <h3 className='text-xl font-semibold select-none'>Call Us: <a className='mb-2 text-lg hover:text-slate-400 duration-300' href="#"> 051-1234567</a></h3>
                    
                </div>
            </div>
        </div>
    </>
  )
}

export default Footer
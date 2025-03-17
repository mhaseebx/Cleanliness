import React from 'react'
import { NavLink } from 'react-router-dom';
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

const SecondFooter = () => {
    return (
        <>
            <div className='bg-[#1c0427] text-white flex justify-around '>
                <div className='pt-10 pb-5 pl-10'>
                    <NavLink to='/' className='font-semibold text-4xl italic'>AIBIS</NavLink>
                    <p className='mt-2 mb-8 opacity-80'>Paksitan's No.1 AI-based interview system with <br /> 21 years experience.</p>
                    <p className='font-medium mb-1'>Call Us Now: </p>
                    <NavLink to='/' className='text-slate-300 hover:opacity-80 duration-300'>+92 318 1234567</NavLink>
                    <p className='font-medium mt-8'>Email Address:</p>
                    <NavLink to='/' className='text-slate-300 hover:opacity-80 duration-300'>mail@aiinterviewsystem.com</NavLink>
                </div>

                <div className='flex flex-col pt-10'>
                    <p className='font-semibold text-xl select-none'>Our Interview System</p>
                    <NavLink to='/about' className='mt-4 mb-4 text-slate-300 hover:opacity-80 duration-300'>About Us</NavLink>
                    <NavLink to='/' className='mb-4 text-slate-300 hover:opacity-80 duration-300'>Testimonials</NavLink>
                    <NavLink to='/contact-us' className='text-slate-300 hover:opacity-80 duration-300'>Contact Us</NavLink>
                </div>

                <div className='text-3xl flex flex-col gap-2'>
                    <p className='pt-10 mb-3 font-semibold text-xl select-none'>Social Media</p>
                    <div className='flex items-center gap-2 hover:text-[#3838f8] duration-300'>
                        <a href="https://www.facebook.com/" target='_blank' ><FaFacebook /></a>
                        <p className='text-xl select-none'>Facebook</p>
                    </div>

                    <div className='flex items-center gap-2 hover:text-[#f8501d] duration-300'>
                        <a href="https://www.instagram.com/" target='_blank'><FaInstagram /></a>
                        <p className='text-xl select-none'>Instagram</p>
                    </div>

                    <div className='flex items-center gap-2 hover:text-[#087bb3] duration-300'>
                        <a href="https://www.linkedin.com/" target='_blank'><FaLinkedinIn /></a>
                        <p className='text-xl select-none'>LinkedIn</p>
                    </div>

                    <div className='flex items-center gap-2 hover:text-[#0de042] duration-300'>
                        <a href="https://web.whatsapp.com/" target='_blank'><FaWhatsapp /></a>
                        <p className='text-xl select-none'>WhatsApp</p>
                    </div>

                    <div className='flex items-center gap-2 hover:text-[#b90908] duration-300'>
                        <a href="https://www.youtube.com/" target='_blank'><FaYoutube /></a>
                        <p className='text-xl select-none'>Youtube</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default SecondFooter
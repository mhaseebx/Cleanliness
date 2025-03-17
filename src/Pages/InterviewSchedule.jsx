import React from 'react'
import { NavLink } from 'react-router-dom'
import background from '../../public/background.jpg'
import pythonCard from '../../public/python.jpeg'
import jsCard from '../../public/javascript.png'
import javaCard from '../../public/java.png'
import SecondFooter from './SecondFooter'

const InterviewSchedule = () => {
    
    return (
        <>
            <div className='w-[100%]'>
                <img className='w-[100%] h-[120vh]' src={background} />
            </div>

            <div className='w-[100%] absolute top-32 text-white'>
                <div className='font-semibold text-4xl text-center'>
                    <h1>Interview Schedules</h1>
                </div>

                <div className='w-[100%] pb-10'>
                    <div className='mt-10 px-10 flex justify-evenly items-center gap-7'>
                        <div className='w-[25%] text-center rounded'>
                            <NavLink to='/'><img className='rounded' src={pythonCard} alt="" /></NavLink>
                            <p className='mt-2'>Python Interviews Schedule</p>
                        </div>

                        <div className='w-[25%] text-center rounded'>
                            <NavLink to='/'><img className='rounded' src={jsCard} alt="" /></NavLink>
                            <p className='mt-2'>JavaScript Interviews Schedule</p>
                        </div>

                        <div className='w-[25%] text-center rounded'>
                            <NavLink to='/'><img className='rounded' src={javaCard} alt="" /></NavLink>
                            <p className='mt-2'>Java Interviews Schedule</p>
                        </div>

                    </div>

                    <div className='w-[100%] mt-12 px-10 flex justify-evenly items-center gap-7'>
                        <div className='w-[25%] text-center rounded'>
                            <NavLink to='/'><img className='rounded' src={pythonCard} alt="" /></NavLink>
                            <p className='mt-2'>Python Interviews Schedule</p>
                        </div>

                        <div className='w-[25%] text-center rounded'>
                            <NavLink to='/'><img className='rounded' src={jsCard} alt="" /></NavLink>
                            <p className='mt-2'>JavaScript Interviews Schedule</p>
                        </div>

                        <div className='w-[25%] text-center rounded'>
                            <NavLink to='/'><img className='rounded' src={javaCard} alt="" /></NavLink>
                            <p className='mt-2'>Java Interviews Schedule</p>
                        </div>

                    </div>

                </div>

                <SecondFooter />
            </div>
        </>
    )
}

export default InterviewSchedule
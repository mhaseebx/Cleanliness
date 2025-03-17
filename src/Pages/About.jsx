import React from 'react'
import AboutImage from '../../public/about.jpg'
import SecondFooter from './SecondFooter';

const About = () => {
    return (
        <>
            <div className='w-[100%]'>
                <img className='w-[100%] h-[100vh]' src={AboutImage} />
            </div>

           <SecondFooter/>
        </>
    )
}

export default About
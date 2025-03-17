import React from 'react'
import Hero from '../Components/Hero/Hero'
import firstVideo from '../../public/ramish.mp4'
import Footer from '../Components/Footer/Footer'

const Home = () => {
    return (
        <>
            <div className='w-[100%]'>
                <video autoPlay muted loop src={firstVideo}></video>
            </div>

            {/* <Hero /> */}
            <Footer/>
        </>
    )
}

export default Home
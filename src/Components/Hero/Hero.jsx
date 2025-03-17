import React from 'react'
import firstVideo from '../../../public/ramish.mp4'

const Hero = () => {
  return (
    <>
    <div>
        <video className='w-[100%] h-[10vh]' autoPlay muted loop src={firstVideo}></video>
    </div>
    </>
  )
}

export default Hero
import React from 'react'
import contactImage from '../../public/contact.jpg'
import SecondFooter from './SecondFooter'

const Contact = () => {
    return (
        <>
            <div className='w-[100%]'>
                <img className='w-[100%] h-[100vh]' src={contactImage} />
            </div>

            <SecondFooter />
        </>
    )
}

export default Contact
import React, { useState } from 'react'
import background from '../../public/background.jpg'
import SecondFooter from './SecondFooter'

const LoginSignup = () => {

    const [isLogin, setIsLogin] = useState(true)

    return (
        <>
            <div className='w-[100%]'>
                <img className='w-[100%] h-[100%]' src={background} />
            </div>
            

            <form action="">
                <div className=" w-[100%] text-white mt-16 flex justify-center items-center absolute top-32">

                    <div className="w-[30%] bg-white p-5 rounded-xl">
                        <div className="form-toggle ">
                            <button className={isLogin ? 'active' : ''} onClick={() => setIsLogin(true)}>Login</button>
                            <button className={!isLogin ? 'active' : ''} onClick={() => setIsLogin(false)}>SignUp</button>
                        </div>

                        {isLogin ? <>

                            <div className="flex flex-col">
                                <h2 className='font-semibold text-2xl text-[#4b073d] mb-4'>Login Form</h2>
                                <input className='text-[#4b073d] p-2 mb-2 rounded border border-[#4b073d]' type="email" placeholder='Email' />
                                <input className='border-[#4b073d] text-[#4b073d] p-2 mb-2 rounded border' type="password" placeholder='Password' />
                                <a href="#" className='text-[#4b073d] mb-2 text-right'>Forgot Password!</a>
                                <button className='bg-[#1c0427] text-white border-none p-2 rounded'>Login</button>
                                <p className='text-center text-[#1c0427]'>Not a Member? <a href="#" className='font-semibold' onClick={() => setIsLogin(false)}>Sign Up</a></p>
                            </div>
                        </> : <>

                            <div className='flex flex-col'>
                                <h2 className='font-semibold text-2xl text-[#4b073d] mb-4'>SignUp Form</h2>
                                <input className='text-[#4b073d] p-2 mb-2 rounded border border-[#4b073d]' type="email" placeholder='Email' />
                                <input className='text-[#4b073d] p-2 mb-2 rounded border border-[#4b073d]' type="password" placeholder='Password' />
                                <input className='text-[#4b073d] p-2 mb-2 rounded border border-[#4b073d]' type="password" placeholder='Confirm Password' />
                                <button className='bg-[#1c0427] text-white border-none p-2 rounded'>SignUp</button>
                            </div>

                        </>}

                    </div>

                </div>
            </form>
            <SecondFooter />
        </>
    )
}

export default LoginSignup

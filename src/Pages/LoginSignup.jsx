import React, { useState } from 'react'
import background from '../../public/background.jpg'
import SecondFooter from './SecondFooter'
import { Api_base_url } from '../constants'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const LoginSignup = () => {
    const [isLogin, setIsLogin] = useState(true)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post(`${Api_base_url}/api/v1/user/login`, { email, password })
            if (response.status === 200) {
                dispatch({
                    type:'login', 
                    payload:response.data.data
                })
                navigate('/')
            }
        } catch (error) {
            console.log(error)
        }
    }

    const handleSignup = async (e) => {
        e.preventDefault()
        if (password !== confirmPassword) {
            alert("Passwords don't match!")
            return
        }
        try {
            const response = await axios.post(`${Api_base_url}/api/v1/user/signup`, { email, password })
            if (response.status === 200) {
                setIsLogin(true)
                setEmail('')
                setPassword('')
                setConfirmPassword('')
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <div className='w-[100%]'>
                <img className='w-[100%] h-[100%]' src={background} alt="background" />
            </div>

            <form onSubmit={isLogin ? handleLogin : handleSignup}>
                <div className="w-[100%] text-white mt-16 flex justify-center items-center absolute top-32">
                    <div className="w-[30%] bg-white p-5 rounded-xl">
                        <div className="form-toggle">
                            <button 
                                type="button"
                                className={isLogin ? 'active' : ''} 
                                onClick={() => setIsLogin(true)}
                            >
                                Login
                            </button>
                            <button 
                                type="button"
                                className={!isLogin ? 'active' : ''} 
                                onClick={() => setIsLogin(false)}
                            >
                                SignUp
                            </button>
                        </div>

                        {isLogin ? (
                            <div className="flex flex-col">
                                <h2 className='font-semibold text-2xl text-[#4b073d] mb-4'>Login Form</h2>
                                <input 
                                    className='text-[#4b073d] p-2 mb-2 rounded border border-[#4b073d]' 
                                    type="email" 
                                    placeholder='Email' 
                                    value={email} 
                                    onChange={(e) => setEmail(e.target.value)} 
                                    required
                                />
                                <input 
                                    className='border-[#4b073d] text-[#4b073d] p-2 mb-2 rounded border' 
                                    type="password" 
                                    placeholder='Password' 
                                    value={password} 
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <a href="#" className='text-[#4b073d] mb-2 text-right'>Forgot Password!</a>
                                <button type="submit" className='bg-[#1c0427] text-white border-none p-2 rounded'>Login</button>
                                <p className='text-center text-[#1c0427]'>
                                    Not a Member?{' '}
                                    <button 
                                        type="button"
                                        className='font-semibold text-[#1c0427] bg-none border-none cursor-pointer' 
                                        onClick={() => setIsLogin(false)}
                                    >
                                        Sign Up
                                    </button>
                                </p>
                            </div>
                        ) : (
                            <div className='flex flex-col'>
                                <h2 className='font-semibold text-2xl text-[#4b073d] mb-4'>SignUp Form</h2>
                                <input 
                                    className='text-[#4b073d] p-2 mb-2 rounded border border-[#4b073d]' 
                                    type="email" 
                                    placeholder='Email' 
                                    value={email} 
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                                <input 
                                    className='text-[#4b073d] p-2 mb-2 rounded border border-[#4b073d]' 
                                    type="password" 
                                    placeholder='Password' 
                                    value={password} 
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <input 
                                    className='text-[#4b073d] p-2 mb-2 rounded border border-[#4b073d]' 
                                    type="password" 
                                    placeholder='Confirm Password' 
                                    value={confirmPassword} 
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                />
                                <button type="submit" className='bg-[#1c0427] text-white border-none p-2 rounded'>SignUp</button>
                            </div>
                        )}
                    </div>
                </div>
            </form>
            <SecondFooter />
        </>
    )
}

export default LoginSignup

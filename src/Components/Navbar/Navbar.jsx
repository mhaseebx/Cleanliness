import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import './Navbar.css'

const Navbar = () => {
    const dispatch = useDispatch();
    const user = useSelector((state) => state.user.user);
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch({ type: 'logout' });
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="nav-logo">
                <Link to="/">InterviewScheduler</Link>
            </div>
            <ul className="nav-menu">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                {user ? (
                    <>
                        <li><Link to="/interview-schedule">Schedule Interview</Link></li>
                        <li><Link to="/upcoming-interviews">Upcoming Interviews</Link></li>
                        <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
                    </>
                ) : (
                    <li><Link to="/login-signup">Login/Signup</Link></li>
                )}
                <li><Link to="/contact-us">Contact</Link></li>
            </ul>
        </nav>
    )
}

export default Navbar
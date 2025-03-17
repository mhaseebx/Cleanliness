import React from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Home from './Pages/Home'
import About from './Pages/About'
import LoginSignup from './Pages/LoginSignup'
import InterviewSchedule from './Pages/InterviewSchedule'
import UpcomingInterviews from './Pages/UpcomingInterviews'
import Contact from './Pages/Contact'
import Footer from './Components/Footer/Footer'
import ProtectedRoute from './Components/ProtectedRoute'

function App() {

  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route 
            path='/interview-schedule' 
            element={
              <ProtectedRoute>
                <InterviewSchedule />
              </ProtectedRoute>
            } 
          />
          <Route path='/login-signup' element={<LoginSignup />} />
          <Route 
            path='/upcoming-interviews' 
            element={
              <ProtectedRoute>
                <UpcomingInterviews />
              </ProtectedRoute>
            } 
          />
          <Route path='/contact-us' element={<Contact />} />
        </Routes>
        <Footer />
      </Router>
    </>
  )
}

export default App

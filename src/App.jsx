import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import Booking from './pages/Booking'
import Cafe from './pages/Cafe'
import Events from './pages/Events'
import Account from './pages/Account'
import Login from './pages/Login'

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/booking/:sport?' element={<Booking />} />
        <Route path='/cafe' element={<Cafe />} />
        <Route path='/events' element={<Events />} />
        <Route path='/profile' element={<Account />} />
        <Route path='/login' element={<Login/>} />
      </Routes>
      <Footer />

    </>
  )
}

export default App

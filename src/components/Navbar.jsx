import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import Logo from "../assets/Smash Point Sports Logo.png"
import { FaUser } from 'react-icons/fa'

// Venue hours in 24-hour time (6 AM to 11 PM)
const OPENS = 6
const CLOSES = 23

// Checks the venue's time (IST), whatever the visitor's timezone is
const checkOpen = () => {
  const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Kolkata' }).format(new Date()))
  return hour >= OPENS && hour < CLOSES
}

const format = (h) => `${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`

const links = [
  { to: '/', label: 'Home' },
  { to: '/booking/turf', label: 'Cricket' },
  { to: '/booking/pickleball', label: 'PickleBall' },
  { to: '/cafe', label: 'Cafe' },
  { to: '/events', label: 'Events' },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const [isOpen, setIsOpen] = useState(checkOpen)

  useEffect(() => {
    const timer = setInterval(() => setIsOpen(checkOpen()), 30000)
    return () => clearInterval(timer)
  }, [])

  return (
    <nav className='fixed top-0 left-0 z-50 w-full flex justify-between items-center gap-2 bg-turf-deep py-1 px-2 sm:px-4'>
      <Link to="/" onClick={closeMenu} className='shrink-0'>
        <img src={Logo} className='h-10' alt="Smash Point Sports" />
      </Link>
      <div className='flex items-center gap-2 whitespace-nowrap rounded-full border border-turf-lit bg-turf px-3 py-1 text-xs text-cream font-jost'>
        <span aria-hidden="true" className={`h-2 w-2 rounded-full ${isOpen ? 'bg-volt' : 'bg-espresso'}`} />
        <span className={`font-semibold ${isOpen ? 'text-volt' : 'text-cream-chalk'}`}>{isOpen ? 'Open now' : 'Closed'}</span>
        <span className='hidden sm:inline md:hidden lg:inline border-l border-turf-lit pl-2'>{format(OPENS)} to {format(CLOSES)}</span>
      </div>

      {/* Tablet and desktop links */}
      <ul className='hidden md:flex items-center gap-4 lg:gap-5 text-cream font-jost'>
        {links.map((l) => (
          <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
        ))}
        <li><Link to="/profile" aria-label="Account"><FaUser /></Link></li>
      </ul>

      {/* Phone controls */}
      <div className='flex items-center text-cream md:hidden'>
        <Link to="/profile" onClick={closeMenu} aria-label="Account" className='p-2.5'><FaUser /></Link>
        <button type='button' onClick={() => setMenuOpen((o) => !o)} aria-expanded={menuOpen} aria-controls='mobile-menu'
          aria-label={menuOpen ? 'Close menu' : 'Open menu'} className='flex h-10 w-10 flex-col items-center justify-center gap-1.5'>
          <span className={`h-0.5 w-5 bg-cream transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`h-0.5 w-5 bg-cream ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-5 bg-cream transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <ul id='mobile-menu' className='absolute left-0 top-full w-full border-t border-turf-lit bg-turf-deep px-4 py-2 text-cream font-jost md:hidden'>
          {links.map((l) => (
            <li key={l.to}><Link to={l.to} onClick={closeMenu} className='block py-3'>{l.label}</Link></li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default Navbar
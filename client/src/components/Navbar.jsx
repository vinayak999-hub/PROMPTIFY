import React, { useContext, useEffect, useRef, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {
  const { user, logout, credit } = useContext(AppContext)
  const { setShowLogin } = useContext(AppContext)

  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)
  const menuRef = useRef(null)

  // close the profile menu on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setShowMenu(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div className='flex items-center justify-between px-4 sm:px-10 py-4 bg-gradient-to-b from-white/70 to-white shadow-sm backdrop-blur-md rounded-md'>
      <Link to='/'>
        <img src={assets.black_on_trans} alt="logo" className='w-28 sm:w-32 lg:w-40 hover:scale-105 transition-transform duration-300' />
      </Link>

      <div>
        {user ? (
          <div className='flex items-center gap-2 sm:gap-4'>
            <button
              onClick={() => navigate('/buy')}
              className='flex items-center gap-2 bg-blue-100 px-4 sm:px-6 py-2 rounded-full hover:scale-105 transition-all duration-300 shadow-sm'
            >
              <img className='w-5' src={assets.credit_star} alt="credit" />
              <p className='text-xs sm:text-sm font-medium text-gray-700'>Credit Left: {credit}</p>
            </button>

            <p className='text-gray-600 hidden sm:block pl-4 text-sm font-medium'>
              Hi, {user.name}
            </p>

            <div ref={menuRef} className='relative'>
              <img
                onClick={() => setShowMenu(prev => !prev)}
                src={assets.profile_icon}
                className='w-10 rounded-full shadow-md cursor-pointer transition-transform duration-300 hover:scale-105'
                alt="profile"
              />
              {showMenu && (
                <div className='absolute top-12 right-0 z-20 w-44 bg-white border border-gray-100 shadow-lg rounded-xl overflow-hidden'>
                  <div className='px-4 py-3 border-b border-gray-100'>
                    <p className='text-sm font-medium text-gray-800 truncate'>{user.name}</p>
                    <p className='text-xs text-gray-500'>{credit} credits left</p>
                  </div>
                  <button
                    onClick={() => { setShowMenu(false); logout(); navigate('/') }}
                    className='w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors'
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className='flex items-center gap-3 sm:gap-6'>
            <p
              onClick={() => navigate('/buy')}
              className='cursor-pointer text-gray-700 hover:text-black text-sm transition-colors'
            >
              Pricing
            </p>
            <button
              onClick={() => setShowLogin(true)}
              className='bg-zinc-800 hover:bg-black text-white px-6 sm:px-8 py-2 text-sm rounded-full transition-colors shadow-md'
            >
              Login
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Navbar

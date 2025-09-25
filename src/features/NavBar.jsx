import React, { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'
import Logout from './Logout'
import SearchBar from './SearchBar'
import Sort from './Sort'
import useFormat from '../hooks/useFormat'
import { useSelector } from 'react-redux'
const NavBar = () => {
   const {format,ChangeFormat} = useFormat()
   console.log(">>>",format)
   const isAuth = useSelector((state)=>state.auth.value)
   if(isAuth){
   var userName= JSON.parse(localStorage.getItem('login')).username
   console.log(userName)
   }
  console.log(isAuth)   
   const [isOpen, setIsOpen] = useState(false);

  // toggle function
  // const handleToggle = () => {
  //   setIsOpen(!isOpen);
  // };          
  return (
    <>
    <div className="bg-slate-800 text-amber-50 shadow-md sticky top-0 z-50">
      {/* Main container */}
      <div className="flex justify-between items-center p-4">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          {/* Hamburger Button (mobile only) */}
          <button
            className="md:hidden text-3xl focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "✖" : "☰"}
          </button>

          {/* Logo / Home always visible */}
          <Link
            to="/"
            className="hover:text-amber-300 transition-colors duration-300 text-lg font-medium"
          >
            Home
          </Link>
        </div>

        {/* SearchBar always visible */}
        <div className="w-56">
          <SearchBar />
        </div>

        {/* Right Section (Desktop only) */}
        <div className="hidden md:flex items-center space-x-6">
          <Link
            to="/cartPage"
            className="hover:text-amber-300 transition-colors duration-300 text-lg font-medium"
          >
            Cart
          </Link>

          {!isAuth && (
            <Link
              to="/login"
              className="hover:text-amber-300 transition-colors duration-300 text-lg font-medium"
            >
              Login
            </Link>
          )}
          {!isAuth && (
            <Link
              to="/signup"
              className="hover:text-amber-300 transition-colors duration-300 text-lg font-medium"
            >
              Signup
            </Link>
          )}

          {isAuth && (
            <button className="flex flex-col items-center justify-center bg-white px-3 py-1 rounded-2xl shadow hover:bg-amber-200 hover:scale-105 transform transition-all duration-300">
              <span className="text-2xl">👤</span>
              <p className="text-sm text-black font-medium">{userName}</p>
            </button>
          )}

          <div className="hover:scale-105 transform transition-all duration-300">
            <Sort />
          </div>

          {isAuth && (
            <div className="hover:scale-105 transform transition-all duration-300">
              <Logout />
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-start space-y-4 px-4 pb-4 bg-slate-900 transition-all duration-300">
          <Link
            to="/cartPage"
            className="hover:text-amber-300 transition-colors duration-300 text-lg font-medium"
            onClick={() => setIsOpen(false)}
          >
            Cart
          </Link>

          {!isAuth && (
            <Link
              to="/login"
              className="hover:text-amber-300 transition-colors duration-300 text-lg font-medium"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
          )}
          {!isAuth && (
            <Link
              to="/signup"
              className="hover:text-amber-300 transition-colors duration-300 text-lg font-medium"
              onClick={() => setIsOpen(false)}
            >
              Signup
            </Link>
          )}

          {isAuth && (
            <button className="flex items-center space-x-2 bg-white px-3 py-1 rounded-2xl shadow hover:bg-amber-200">
              <span className="text-2xl">👤</span>
              <p className="text-sm text-black font-medium">{userName}</p>
            </button>
          )}

          <Sort />

          {isAuth && <Logout />}
        </div>
      )}
    </div>

    </>
  )
}

export default NavBar

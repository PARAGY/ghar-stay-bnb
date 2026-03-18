import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiGlobe, FiMenu, FiUser } from 'react-icons/fi';
import { FaAirbnb } from 'react-icons/fa';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  // Transform background opacity based on scroll
  const background = useTransform(
    scrollY,
    [0, 50],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.95)']
  );
  
  const boxShadow = useTransform(
    scrollY,
    [0, 50],
    ['0px 0px 0px rgba(0,0,0,0)', '0px 4px 20px rgba(0,0,0,0.08)']
  );

  const textColor = useTransform(
    scrollY,
    [0, 50],
    ['#ffffff', '#FF385C']
  );

  const iconColor = useTransform(
    scrollY,
    [0, 50],
    ['#ffffff', '#222222']
  );

  const { user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      style={{ background, boxShadow }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'backdrop-blur-md' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-[var(--primary)] rounded-xl flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform duration-300">
              <span className="text-white font-bold text-xl">G</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold tracking-tight text-[#222222]">
                Ghar<span className="text-[var(--primary)]">Stay</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold -mt-1">
                Authentic Indian Stays
              </span>
            </div>
          </Link>

          {/* Center Search (Visible when scrolled) */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: isScrolled ? 1 : 0, y: isScrolled ? 0 : -20 }}
            className={`hidden md:flex items-center glass rounded-full px-4 py-2 airbnb-shadow cursor-pointer transition-transform hover:scale-105`}
            style={{ pointerEvents: isScrolled ? 'auto' : 'none' }}
          >
            <button className="text-sm font-medium px-4 border-r border-gray-300">Anywhere</button>
            <button className="text-sm font-medium px-4 border-r border-gray-300">Any week</button>
            <button className="text-sm font-medium px-4 text-gray-500">Add guests</button>
            <div className="bg-[#FF385C] text-white p-2 text-sm rounded-full ml-2">
              <FiSearch />
            </div>
          </motion.div>

          {/* Right Menu */}
          <div className="flex items-center gap-4">
            <motion.div style={{ color: iconColor }} className="hidden md:flex items-center gap-4">
              <button className="text-sm font-medium hover:bg-gray-100/20 px-4 py-2 rounded-full transition-colors">
                Host on GharStay
              </button>
              <button className="p-2 hover:bg-gray-100/20 rounded-full transition-colors">
                <FiGlobe className="text-lg" />
              </button>
            </motion.div>

            {/* Profile Dropdown Trigger */}
            <div className="relative">
              <div 
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 border border-gray-300 rounded-full p-2 bg-white hover:shadow-md transition-shadow cursor-pointer"
              >
                <FiMenu className="text-lg text-gray-600 ml-1" />
                <div className="bg-gray-500 text-white p-1.5 rounded-full overflow-hidden">
                  {user && user.profileImage ? (
                    <img src={user.profileImage} alt="User" className="w-5 h-5 object-cover" />
                  ) : (
                    <FiUser className="text-sm" />
                  )}
                </div>
              </div>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden py-2"
                  >
                    {!user ? (
                      <>
                        <Link to="/login" onClick={() => setShowDropdown(false)} className="block px-6 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors">Log in</Link>
                        <Link to="/register" onClick={() => setShowDropdown(false)} className="block px-6 py-3 text-sm text-gray-600 hover:bg-gray-50 transition-colors">Sign up</Link>
                      </>
                    ) : (
                      <>
                        {user.role === 'owner' && (
                          <Link to="/admin" onClick={() => setShowDropdown(false)} className="block px-6 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors">Owner Dashboard</Link>
                        )}
                        {user.role === 'host' && (
                          <Link to="/dashboard" onClick={() => setShowDropdown(false)} className="block px-6 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors">Host Dashboard</Link>
                        )}
                        <Link to="/bookings" onClick={() => setShowDropdown(false)} className="block px-6 py-3 text-sm text-gray-600 hover:bg-gray-50 transition-colors">My Trips</Link>
                        <Link to="/wishlist" onClick={() => setShowDropdown(false)} className="block px-6 py-3 text-sm text-gray-600 hover:bg-gray-50 transition-colors">Wishlist</Link>
                        <div className="border-t border-gray-100 my-2"></div>
                        <button 
                          onClick={() => { logout(); setShowDropdown(false); }}
                          className="w-full text-left px-6 py-3 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                        >
                          Log out
                        </button>
                      </>
                    )}
                    <div className="border-t border-gray-100 my-2"></div>
                    <button className="w-full text-left px-6 py-3 text-sm text-gray-600 hover:bg-gray-50 transition-colors">Host your home</button>
                    <button className="w-full text-left px-6 py-3 text-sm text-gray-600 hover:bg-gray-50 transition-colors">Help Center</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;

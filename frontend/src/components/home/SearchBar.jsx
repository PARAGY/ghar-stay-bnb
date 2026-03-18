import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiMapPin, FiCalendar, FiUsers, FiX } from 'react-icons/fi';

const SearchBar = () => {
  const [activeTab, setActiveTab] = useState('anywhere'); // anywhere, dates, guests
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="relative w-full max-w-4xl mx-auto -mt-10 mb-12 z-20 px-4">
      <motion.div 
        layout
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="glass-dark sm:glass bg-white rounded-full p-2 flex items-center justify-between shadow-2xl airbnb-shadow mx-auto border sm:border-gray-200 border-white/20"
      >
        {/* Where */}
        <div 
          onClick={() => { setActiveTab('anywhere'); setIsExpanded(true); }}
          className={`flex-1 flex flex-col justify-center px-6 py-3 rounded-full cursor-pointer transition-colors ${activeTab === 'anywhere' && isExpanded ? 'bg-white shadow-lg' : 'hover:bg-gray-100 sm:hover:bg-gray-100/50'}`}
        >
          <span className="text-xs font-bold text-gray-800 tracking-wide uppercase">Where</span>
          <input 
            type="text" 
            placeholder="Search destinations" 
            className="bg-transparent border-none outline-none text-sm text-gray-600 placeholder-gray-400 mt-1 w-full"
          />
        </div>

        <div className="w-[1px] h-10 bg-gray-300 hidden sm:block"></div>

        {/* When */}
        <div 
          onClick={() => { setActiveTab('dates'); setIsExpanded(true); }}
          className={`hidden sm:flex flex-1 flex-col justify-center px-6 py-3 rounded-full cursor-pointer transition-colors ${activeTab === 'dates' && isExpanded ? 'bg-white shadow-lg' : 'hover:bg-gray-100/50'}`}
        >
          <span className="text-xs font-bold text-gray-800 tracking-wide uppercase">When</span>
          <span className="text-sm text-gray-400 mt-1 truncate">Add dates</span>
        </div>

        <div className="w-[1px] h-10 bg-gray-300 hidden sm:block"></div>

        {/* Who */}
        <div 
          onClick={() => { setActiveTab('guests'); setIsExpanded(true); }}
          className={`hidden md:flex flex-1 flex-col justify-center px-6 py-3 rounded-full cursor-pointer transition-colors ${activeTab === 'guests' && isExpanded ? 'bg-white shadow-lg' : 'hover:bg-gray-100/50'}`}
        >
          <span className="text-xs font-bold text-gray-800 tracking-wide uppercase">Who</span>
          <span className="text-sm text-gray-400 mt-1">Add guests</span>
        </div>

        {/* Search Button */}
        <button className="bg-[#FF385C] hover:bg-[#E31C5F] text-white p-4 rounded-full flex items-center justify-center transition-transform hover:scale-105 ml-2 shadow-lg">
          <FiSearch className="text-xl" />
          <span className="hidden lg:block ml-2 font-semibold">Search</span>
        </button>
      </motion.div>

      {/* Expanded Dropdown Area */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-24 left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 sm:w-[500px] bg-white rounded-3xl p-8 shadow-2xl z-30 border border-gray-100"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">
                {activeTab === 'anywhere' && 'Search by region'}
                {activeTab === 'dates' && 'Select your dates'}
                {activeTab === 'guests' && 'Who is coming?'}
              </h3>
              <button onClick={() => setIsExpanded(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <FiX />
              </button>
            </div>
            
            {/* Mock Content based on tab */}
            {activeTab === 'anywhere' && (
              <div className="grid grid-cols-3 gap-4">
                {['Goa', 'Jaipur', 'Manali', 'Kerala', 'Rishikesh', 'Mumbai'].map(region => (
                  <div key={region} className="flex flex-col items-center gap-2 cursor-pointer group" onClick={() => setIsExpanded(false)}>
                    <div className="w-full aspect-square bg-[#F7F7F9] rounded-xl overflow-hidden border border-gray-200 group-hover:border-[var(--primary)] transition-colors flex items-center justify-center">
                      <FiMapPin className="text-3xl text-gray-400 group-hover:text-[var(--primary)] transition-colors" />
                    </div>
                    <span className="text-sm font-medium text-center">{region}</span>
                  </div>
                ))}
              </div>
            )}
            
            {activeTab === 'dates' && (
              <div className="text-center py-8 text-gray-500">
                <FiCalendar className="text-5xl mx-auto mb-4 text-gray-300" />
                <p>Interactive calendar would go here.</p>
              </div>
            )}
            
            {activeTab === 'guests' && (
              <div className="flex flex-col gap-6">
                {['Adults', 'Children', 'Infants'].map((type, i) => (
                  <div key={type} className="flex justify-between items-center border-b pb-4 last:border-0 last:pb-0">
                    <div>
                      <p className="font-semibold text-gray-800">{type}</p>
                      <p className="text-sm text-gray-500">{i === 0 ? 'Ages 13 or above' : i === 1 ? 'Ages 2-12' : 'Under 2'}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-gray-800 hover:text-gray-800">-</button>
                      <span>0</span>
                      <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-gray-800 hover:text-gray-800">+</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Backdrop for expanding search */}
      {isExpanded && (
        <div 
          className="fixed inset-0 bg-black/20 z-10 w-screen h-screen" 
          onClick={() => setIsExpanded(false)}
        />
      )}
    </div>
  );
};

// Quick mock for FiGlobe since it wasn't imported above directly for the map
const FiGlobe = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
);

export default SearchBar;

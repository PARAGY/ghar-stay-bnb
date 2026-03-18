import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center -mt-24 pt-24">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1599661046289-e31897c93e11?q=80&w=2070&auto=format&fit=crop" 
          alt="Indian Heritage"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="text-[var(--secondary)] font-bold tracking-widest uppercase text-sm mb-4 block">
            Welcome to GharStay
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Experience India <br />
            <span className="text-[var(--secondary)]">Like Never Before</span>
          </h1>
          <p className="text-xl text-gray-200 mb-10 max-w-lg leading-relaxed">
            Discover unique homes, heritage havelis, and serene resorts across the mystical landscapes of India.
          </p>
        </motion.div>
        
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
        >
          Explore destinations
        </motion.button>
      </div>
    </div>
  );
};

export default Hero;

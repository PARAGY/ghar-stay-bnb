import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiShare, FiHeart } from 'react-icons/fi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const images = [
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80',
  'https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80',
  'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80',
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80',
  'https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80',
];

const ImageGallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="w-full">
      {/* Mobile Swipe Gallery */}
      <div className="block md:hidden -mx-4 sm:mx-0 w-screen sm:w-full h-[60vh] max-h-[80vw]">
        <Swiper 
          modules={[Pagination]} 
          pagination={{ dynamicBullets: true }} 
          className="w-full h-full"
        >
          {images.map((img, i) => (
            <SwiperSlide key={i} onClick={() => openLightbox(i)}>
              <div 
                className="w-full h-full bg-cover bg-center" 
                style={{ backgroundImage: `url(${img})` }} 
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Desktop Bento Grid Gallery */}
      <div className="hidden md:grid grid-cols-4 grid-rows-2 gap-2 h-[50vh] min-h-[400px] max-h-[600px] rounded-2xl overflow-hidden group">
        <div 
          className="col-span-2 row-span-2 relative cursor-pointer overflow-hidden group/main"
          onClick={() => openLightbox(0)}
        >
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-10 pointer-events-none group-hover/main:!bg-transparent" />
          <motion.div 
            whileHover={{ scale: 1.05 }} 
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full h-full bg-cover bg-center" 
            style={{ backgroundImage: `url(${images[0]})` }} 
          />
        </div>
        
        <div className="relative cursor-pointer overflow-hidden group/item" onClick={() => openLightbox(1)}>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-10 pointer-events-none group-hover/item:!bg-transparent" />
          <motion.div 
            whileHover={{ scale: 1.05 }} 
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full h-full bg-cover bg-center" 
            style={{ backgroundImage: `url(${images[1]})` }} 
          />
        </div>
        
        <div className="relative cursor-pointer overflow-hidden group/item" onClick={() => openLightbox(2)}>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-10 pointer-events-none group-hover/item:!bg-transparent" />
          <motion.div 
            whileHover={{ scale: 1.05 }} 
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full h-full bg-cover bg-center" 
            style={{ backgroundImage: `url(${images[2]})` }} 
          />
        </div>
        
        <div className="relative cursor-pointer overflow-hidden group/item" onClick={() => openLightbox(3)}>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-10 pointer-events-none group-hover/item:!bg-transparent" />
          <motion.div 
            whileHover={{ scale: 1.05 }} 
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full h-full bg-cover bg-center" 
            style={{ backgroundImage: `url(${images[3]})` }} 
          />
        </div>
        
        <div className="relative cursor-pointer overflow-hidden group/item" onClick={() => openLightbox(4)}>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-10 pointer-events-none group-hover/item:!bg-transparent" />
          <motion.div 
            whileHover={{ scale: 1.05 }} 
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full h-full bg-cover bg-center" 
            style={{ backgroundImage: `url(${images[4]})` }} 
          />
          <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur border border-black/10 px-4 py-2 rounded flex items-center gap-2 font-semibold text-sm shadow-md z-20 hover:scale-105 transition-transform">
            <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', height: '16px', width: '16px', fill: 'currentcolor' }}><path d="M3 1a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h4v1H5v2h6v-2H9v-1h4a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2zM3 2h10a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z"></path></svg>
            Show all photos
          </button>
        </div>
      </div>

      {/* Floating Header info for mobile (appears over image) */}
      <div className="md:hidden flex justify-between absolute top-4 left-4 right-4 z-10">
        <button className="w-9 h-9 bg-white/50 backdrop-blur rounded-full flex items-center justify-center">
          <FiShare className="text-gray-900" />
        </button>
        <button className="w-9 h-9 bg-white/50 backdrop-blur rounded-full flex items-center justify-center">
          <FiHeart className="text-[#FF385C]" />
        </button>
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#222222] text-white flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-white/10">
              <button 
                onClick={() => setLightboxOpen(false)}
                className="hover:bg-white/10 p-3 rounded-full transition-colors flex items-center gap-2"
              >
                <FiX className="text-xl" />
                <span className="font-semibold text-sm hidden sm:block">Close</span>
              </button>
              <div className="font-semibold text-sm">
                {currentImageIndex + 1} / {images.length}
              </div>
              <div className="w-10"></div> {/* Spacer for centering */}
            </div>
            
            <div className="flex-1 flex items-center justify-center p-4 sm:p-12 pb-24">
              <motion.img 
                key={currentImageIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.3 }}
                src={images[currentImageIndex]} 
                alt="Property gallery image" 
                className="max-h-full max-w-full object-contain drop-shadow-2xl"
              />
            </div>
            
            {/* Gallery Navigation Controls */}
            <div className="absolute inset-y-0 left-0 right-0 pointer-events-none flex justify-between items-center px-4 sm:px-12">
              <button 
                className={`pointer-events-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white p-4 sm:p-6 rounded-full transition-all ${currentImageIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 shadow-xl'}`}
                onClick={() => currentImageIndex > 0 && setCurrentImageIndex(curr => curr - 1)}
              >
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', fill: 'none', height: '20px', width: '20px', stroke: 'currentcolor', strokeWidth: '3', overflow: 'visible' }}><g fill="none"><path d="m20 28-11.29289322-11.2928932c-.39052429-.3905243-.39052429-1.0236893 0-1.4142136l11.29289322-11.2928932"></path></g></svg>
              </button>
              <button 
                className={`pointer-events-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white p-4 sm:p-6 rounded-full transition-all ${currentImageIndex === images.length - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 shadow-xl'}`}
                onClick={() => currentImageIndex < images.length - 1 && setCurrentImageIndex(curr => curr + 1)}
              >
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" style={{ display: 'block', fill: 'none', height: '20px', width: '20px', stroke: 'currentcolor', strokeWidth: '3', overflow: 'visible' }}><g fill="none"><path d="m12 4 11.2928932 11.2928932c.3905243.3905243.3905243 1.0236893 0 1.4142136l-11.2928932 11.2928932"></path></g></svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ImageGallery;

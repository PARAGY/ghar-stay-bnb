import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiHeart, FiStar } from 'react-icons/fi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const PropertyCard = ({ property, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(property.isLiked || false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col gap-2 relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Favorite Button */}
      <button 
        onClick={(e) => { e.preventDefault(); setIsLiked(!isLiked); }}
        className="absolute top-3 right-3 z-10 p-2 transition-transform active:scale-95"
      >
        <FiHeart className={`text-2xl transition-all ${isLiked ? 'fill-[#FF385C] text-[#FF385C] scale-110' : 'fill-black/30 text-white hover:scale-110'}`} />
      </button>

      {/* Guest Favorite Badge */}
      {property.isGuestFavorite && (
        <div className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full shadow-md font-semibold text-sm flex items-center gap-1">
          <span>Guest</span>
          <span className="font-bold">favorite</span>
        </div>
      )}

      <Link to={`/properties/${property.id}`} className="block relative aspect-[20/19] overflow-hidden rounded-2xl mb-2">
        <Swiper
          modules={[Pagination, Navigation]}
          pagination={{ dynamicBullets: true }}
          navigation={isHovered}
          className="w-full h-full"
        >
          {property.images.map((img, i) => (
            <SwiperSlide key={i}>
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105"
                style={{ backgroundImage: `url(${img})` }}
              ></div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Link>

      <Link to={`/properties/${property._id}`} className="flex flex-col gap-0.5 mt-1">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-[#222222] truncate pr-4">
            {property.location.city}, {property.location.state}
          </h3>
          <div className="flex items-center gap-1 text-[#222222] shrink-0">
            <FiStar className="fill-current text-sm" />
            <span className="text-sm">{property.averageRating || 'New'}</span>
          </div>
        </div>
        <p className="text-[#6A6A6A] text-sm truncate">{property.location.country}</p>
        <p className="text-[#6A6A6A] text-sm truncate">Recently added</p>
        <div className="mt-1 flex items-center gap-1">
          <span className="font-bold text-[#222222]">₹{property.pricePerNight.toLocaleString('en-IN')}</span>
          <span className="text-[#222222] text-sm">night</span>
        </div>
      </Link>
    </motion.div>
  );
};

export default PropertyCard;

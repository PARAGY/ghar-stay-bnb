import { Link } from 'react-router-dom';
import { Star, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const ListingCard = ({ property }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group cursor-pointer"
    >
      <Link to={`/properties/${property._id}`}>
        <div className="relative aspect-square overflow-hidden rounded-xl">
          <img 
            src={property.images[0]} 
            alt={property.title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
          />
          <button className="absolute top-3 right-3 text-white/70 hover:text-primary hover:scale-110 transition">
            <Heart size={24} strokeWidth={2} />
          </button>
        </div>
        
        <div className="mt-3 flex justify-between items-start">
          <div className="flex flex-col">
            <h3 className="font-semibold text-gray-900 truncate">
              {property.location?.city || property.location}, {property.location?.state || ''}
            </h3>
            <p className="text-gray-500 text-sm">{property.type}</p>
            <p className="text-gray-500 text-sm">Recently added</p>
            <p className="mt-1 font-semibold text-gray-900">
              ₹{(property.pricePerNight || property.price)?.toLocaleString('en-IN')} <span className="font-normal text-gray-500">night</span>
            </p>
          </div>
          <div className="flex items-center gap-1 text-sm font-medium">
            <Star size={14} className="fill-current" />
            <span>{property.averageRating || 'New'}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ListingCard;

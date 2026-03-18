import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaHome, FaWater, FaTree, FaCampground, FaUmbrellaBeach, 
  FaCity, FaSkiing, FaSwimmingPool, FaCoffee 
} from 'react-icons/fa';
import { MdOutlineVilla, MdOutlineCabin, MdCastle } from 'react-icons/md';
import { FiChevronRight, FiChevronLeft, FiFilter } from 'react-icons/fi';

const filters = [
  { name: 'Amazing views', icon: FaHome },
  { name: 'Lakefront', icon: FaWater },
  { id: 'all', name: 'All', icon: '🏠' },
  { id: 'haveli', name: 'Havelis', icon: '🏰' },
  { id: 'houseboat', name: 'Houseboats', icon: '⛵' },
  { id: 'resort', name: 'Resorts', icon: '🏖️' },
  { id: 'tea-estate', name: 'Tea Estates', icon: '🍃' },
  { id: 'mountain', name: 'Mountains', icon: '🏔️' },
  { id: 'beach', name: 'Beaches', icon: '🌊' },
  { name: 'National parks', icon: FaTree },
  { name: 'Cabins', icon: MdOutlineCabin },
  { name: 'Beachfront', icon: FaUmbrellaBeach },
  { name: 'Villas', icon: MdOutlineVilla },
  { name: 'Castles', icon: MdCastle },
  { name: 'Camping', icon: FaCampground },
  { name: 'Iconic cities', icon: FaCity },
  { name: 'Skiing', icon: FaSkiing },
  { name: 'Amazing pools', icon: FaSwimmingPool },
  { name: 'Bed & breakfasts', icon: FaCoffee },
];

const FilterPanel = () => {
  const scrollRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('Amazing views');
  const [showLeftScroll, setShowLeftScroll] = useState(false);
  const [showRightScroll, setShowRightScroll] = useState(true);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftScroll(scrollLeft > 0);
      setShowRightScroll(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 mb-8">
      <div className="flex items-center gap-4">
        
        {/* Categories Scroll Area */}
        <div className="relative flex-grow overflow-hidden">
          {showLeftScroll && (
            <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-r from-white via-white to-transparent pr-8 py-2">
              <button 
                onClick={() => handleScroll('left')}
                className="w-8 h-8 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:shadow-md transition-shadow"
              >
                <FiChevronLeft />
              </button>
            </div>
          )}
          
          <div 
            ref={scrollRef}
            onScroll={checkScroll}
            className="flex gap-8 overflow-x-auto hide-scrollbar scroll-smooth py-4 transition-all"
          >
            {filters.map((filter, index) => (
              <motion.div
                key={filter.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setActiveFilter(filter.name)}
                className={`flex flex-col items-center gap-2 min-w-max cursor-pointer group pb-2 border-b-2 transition-colors ${
                  activeFilter === filter.name 
                    ? 'border-gray-900 text-gray-900' 
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-900'
                }`}
              >
                <div className={`text-2xl transition-transform group-hover:scale-110 ${activeFilter === filter.name ? 'text-gray-900' : 'text-gray-500 group-hover:text-gray-800'}`}>
                  {typeof filter.icon === 'string' ? (
                    filter.icon
                  ) : (
                    <filter.icon />
                  )}
                </div>
                <span className="text-sm font-medium">{filter.name}</span>
              </motion.div>
            ))}
          </div>

          {showRightScroll && (
            <div className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-l from-white via-white to-transparent pl-8 py-2">
              <button 
                onClick={() => handleScroll('right')}
                className="w-8 h-8 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:shadow-md transition-shadow"
              >
                <FiChevronRight />
              </button>
            </div>
          )}
        </div>

        {/* Filter Button */}
        <button className="hidden md:flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-xl hover:border-gray-900 transition-colors ml-4 bg-white whitespace-nowrap">
          <FiFilter />
          <span className="text-sm font-medium">Filters</span>
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;

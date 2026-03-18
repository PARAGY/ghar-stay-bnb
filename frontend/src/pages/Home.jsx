import React from 'react';
import Hero from '../components/home/Hero';
import SearchBar from '../components/home/SearchBar';
import FilterPanel from '../components/home/FilterPanel';
import PropertyList from '../components/property/PropertyList';
import PropertyMap from '../components/map/PropertyMap';

const Home = () => {
  return (
    <div className="w-full">
      <Hero />
      <SearchBar />
      <FilterPanel />
      
      {/* Container for Properties List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pb-24 relative">
        <PropertyList />
        
        {/* We can place the Map in a modal or floating layout later, or as a split screen. 
            For now, let's just make the Show Map button floating. */}
      </div>
      
      {/* Sticky map toggle button (fixed at bottom center) */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
        <button className="bg-gray-900 text-white rounded-full px-6 py-4 flex items-center gap-2 font-semibold shadow-2xl hover:scale-105 transition-transform">
          Show map
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"></polygon><line x1="9" y1="3" x2="9" y2="18"></line><line x1="15" y1="6" x2="15" y2="21"></line></svg>
        </button>
      </div>
    </div>
  );
};

export default Home;

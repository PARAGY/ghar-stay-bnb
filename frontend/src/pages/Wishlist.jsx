import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import ListingCard from '../components/ListingCard';
import { FiHeart } from 'react-icons/fi';

const Wishlist = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const { data } = await axios.get('/api/wishlist');
        setProperties(data.data.properties);
      } catch (error) {
        console.error('Error fetching wishlist:', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchWishlist();
  }, [user]);

  if (loading) return <div className="p-10 text-center">Loading your wishlist...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8 font-poppins">GharStay Wishlist</h1>
      
      {properties.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-300">
          <FiHeart className="text-5xl text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-2 text-gray-800">Your wishlist is empty</h2>
          <p className="text-gray-500 mb-8 max-w-sm mx-auto">Click the heart icon on any property to save it for your next Indian getaway.</p>
          <button className="bg-[var(--primary)] text-white font-bold py-3 px-8 rounded-xl hover:shadow-lg transition">Explore India</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {properties.map((property) => (
            <ListingCard key={property._id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;

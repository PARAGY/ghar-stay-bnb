import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await axios.get('/api/bookings/my-bookings');
        setBookings(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (loading) return <div className="p-10 text-center">Loading your trips...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8 font-poppins">My Indian Trips</h1>
      
      {bookings.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-300">
          <p className="text-xl text-gray-500 mb-6">No trips booked yet.</p>
          <button className="bg-[var(--primary)] text-white font-bold py-3 px-8 rounded-xl">Explore Destinations</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {bookings.map(booking => (
            <motion.div 
              key={booking._id} 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col sm:flex-row gap-6 p-6 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-md transition"
            >
              <div className="w-full sm:w-48 h-32 overflow-hidden rounded-2xl">
                <img 
                  src={booking.propertyId.images[0]} 
                  alt="Property" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold line-clamp-1">{booking.propertyId.title}</h3>
                  <span className="text-xs font-bold uppercase py-1 px-2 bg-green-100 text-green-700 rounded-lg flex items-center gap-1">
                    <FiCheckCircle /> {booking.bookingStatus}
                  </span>
                </div>
                <p className="text-gray-500 text-sm flex items-center gap-1 mb-4">
                  <FiMapPin /> {booking.propertyId.location.city}, India
                </p>
                <div className="flex items-center gap-4 text-xs font-bold text-gray-700">
                  <span className="flex items-center gap-1"><FiCalendar /> {new Date(booking.checkInDate).toLocaleDateString()}</span>
                  <span>-</span>
                  <span>{new Date(booking.checkOutDate).toLocaleDateString()}</span>
                </div>
                <div className="mt-4 pt-4 border-t flex justify-between items-center">
                  <span className="font-bold">Total: ₹{booking.totalPrice}</span>
                  <button className="text-[var(--primary)] font-bold text-sm hover:underline">View Receipt</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;

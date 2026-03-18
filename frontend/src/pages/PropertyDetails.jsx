import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiStar, FiHeart, FiShare, FiMapPin, FiWifi, FiCoffee, FiMonitor, FiWind } from 'react-icons/fi';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import ImageGallery from '../components/property/ImageGallery';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProperty = async () => {
      try {
        const { data } = await axios.get(`/api/properties/${id}`);
        setProperty(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  const handleBooking = async () => {
    if (!user) return navigate('/login');
    setBookingLoading(true);

    try {
      // 1. Create Booking
      const bookData = {
        propertyId: id,
        checkInDate: new Date(),
        checkOutDate: new Date(new Date().getTime() + 2 * 24 * 60 * 60 * 1000), // 2 nights
        numberOfGuests: 2,
      };

      const { data: bookingRes } = await axios.post('/api/bookings', bookData);
      const bookingId = bookingRes.data._id;

      // 2. Create Razorpay Order
      const { data: orderRes } = await axios.post('/api/payments/create-order', { bookingId });

      // 3. Open Razorpay Checkout
      const options = {
        key: orderRes.key_id, // Ensure your backend sends RAZORPAY_KEY_ID
        amount: orderRes.amount,
        currency: orderRes.currency,
        name: 'GharStay',
        description: `Booking for ${property.title}`,
        order_id: orderRes.orderId,
        handler: async (response) => {
          try {
            await axios.post('/api/payments/verify', {
              ...response,
              paymentId: orderRes.paymentId
            });
            alert('Booking Confirmed!');
            navigate('/bookings');
          } catch (err) {
            alert('Payment verification failed');
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
          contact: user.phone || ''
        },
        theme: {
          color: '#C04A30'
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      alert(err.response?.data?.error || 'Booking failed');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (!property) return <div className="p-10 text-center">Property not found</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2 mb-24"
    >
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#222222] mb-2 font-poppins">{property.title}</h1>
        <div className="flex items-center gap-4 text-sm font-medium">
          <span className="flex items-center gap-1"><FiStar className="text-[var(--secondary)]"/> {property.averageRating || 'New'}</span>
          <span className="text-gray-400">•</span>
          <span className="underline">{property.numReviews} reviews</span>
          <span className="text-gray-400">•</span>
          <span className="underline flex items-center gap-1">
            <FiMapPin/> {property.location.city}, {property.location.state}, India
          </span>
        </div>
      </div>

      <ImageGallery images={property.images} />

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          <div className="pb-6 border-b">
            <h2 className="text-2xl font-semibold mb-2">Heritage Stay hosted by Indian Host</h2>
            <p className="text-gray-500">{property.maxGuests} guests · {property.bedrooms} bedrooms · {property.bathrooms} baths</p>
          </div>
          
          <div className="py-8 border-b leading-relaxed text-gray-700">
            {property.description}
          </div>

          <div className="py-8">
            <h3 className="text-xl font-bold mb-6">What this place offers</h3>
            <div className="grid grid-cols-2 gap-4">
              {property.amenities.map(amenity => (
                <div key={amenity} className="flex items-center gap-3">
                  <FiWifi /> <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-1">
          <div className="sticky top-28 p-6 bg-white border border-gray-200 rounded-2xl shadow-xl">
            <div className="flex justify-between items-baseline mb-6">
              <span className="text-2xl font-bold">₹{property.pricePerNight}</span>
              <span className="text-gray-500">night</span>
            </div>

            <button 
              onClick={handleBooking}
              disabled={bookingLoading}
              className="w-full bg-[var(--primary)] text-white font-bold py-3.5 rounded-xl hover:shadow-lg transition"
            >
              {bookingLoading ? 'Processing...' : 'Reserve Now'}
            </button>
            <p className="text-center text-sm text-gray-400 mt-4">Secure payment with Razorpay</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyDetails;

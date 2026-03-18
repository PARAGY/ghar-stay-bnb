import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Property from './models/Property.js';

dotenv.config();

const properties = [
  {
    title: 'Heritage Haveli with Royal Courtyard',
    description: 'Experience the grandeur of Rajasthan in this 200-year-old haveli. Traditional architecture meets modern luxury.',
    location: {
      address: 'Johari Bazar',
      city: 'Jaipur',
      state: 'Rajasthan',
      country: 'India',
    },
    pricePerNight: 8500,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    amenities: ['Wifi', 'Pool', 'Breakfast', 'Air Conditioning'],
    images: ['https://images.unsplash.com/photo-1598450844431-da3cd1f44728?q=80&w=1000&auto=format&fit=crop'],
    isApproved: true,
  },
  {
    title: 'Luxury Houseboat on Vembanad Lake',
    description: 'Serene stay in a traditional Kettuvallam. Enjoy Kerala backwaters with a private chef.',
    location: {
      address: 'Alleppey Backwaters',
      city: 'Alleppey',
      state: 'Kerala',
      country: 'India',
    },
    pricePerNight: 12000,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['Full Board Meals', 'Air Conditioning', 'Sunset Deck'],
    images: ['https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1000&auto=format&fit=crop'],
    isApproved: true,
  },
  {
    title: 'Modern Villa with Himalayan Views',
    description: 'Breathtaking views of the Dhauladhar range. Perfect for a peaceful mountain getaway.',
    location: {
      address: 'Old Manali',
      city: 'Manali',
      state: 'Himachal Pradesh',
      country: 'India',
    },
    pricePerNight: 5500,
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 3,
    amenities: ['Wifi', 'Fireplace', 'Heater', 'Trekking Gear'],
    images: ['https://images.unsplash.com/photo-1591941749156-fd1293d4ad0a?q=80&w=1000&auto=format&fit=crop'],
    isApproved: true,
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB...');

    // Just check if we can insert one property
    await Property.deleteMany({ 'location.country': 'India' });
    
    // Create a dummy host if none exists for seeding purposes
    let host = await User.findOne({ role: 'host' });
    if (!host) {
      host = await User.create({
        name: 'GharStay Host',
        email: `host_${Date.now()}@gharstay.com`,
        password: 'password123',
        role: 'host',
        phone: '+91 00000 00000'
      });
    }

    const seededProperties = properties.map(p => ({ ...p, hostId: host._id }));
    await Property.insertMany(seededProperties);
    
    console.log('Seeding Success!');
    process.exit();
  } catch (err) {
    console.error('Seeding Error:', err.message);
    process.exit(1);
  }
};

seedDB();

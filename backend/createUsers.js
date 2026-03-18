import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import User from './models/User.js';

dotenv.config();

const createUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected...');

    // Delete existing users (optional, but good for a fresh start)
    await User.deleteMany({ email: { $in: ['owner@gharstay.com', 'host@gharstay.com'] } });

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('password123', salt);

    const users = [
      {
        name: 'Parag Yadav',
        email: 'owner@gharstay.com',
        phone: '+91 99999 00000',
        password: 'password123', // Pre-save hook will hash it again if we don't handle it
        role: 'owner',
      },
      {
        name: 'Indian Host',
        email: 'host@gharstay.com',
        phone: '+91 88888 11111',
        password: 'password123',
        role: 'host',
      }
    ];

    // Note: User model has a pre-save hook that hashes password. 
    // So we don't need to manual hash here unless it's direct mongo insert.
    // We'll use .create() which triggers hooks.
    await User.create(users);

    console.log('GharStay Owner and Host users created!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

createUsers();

import mongoose from 'mongoose';
import User from './models/User.js';

try {
  console.log('User model loaded:', User.modelName);
  process.exit(0);
} catch (err) {
  console.error('Failed to load User model:', err);
  process.exit(1);
}

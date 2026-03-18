import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['guest', 'host', 'owner', 'admin'],
    default: 'guest'
  }
});

try {
  const User = mongoose.model('User', userSchema);
  console.log('User model with enum compiled successfully');
} catch (err) {
  console.error('Mongoose compilation error:', err);
}

const propertySchema = new mongoose.Schema({
  location: {
    city: String,
    state: String,
    country: { type: String, default: 'India' }
  }
});

try {
  const Property = mongoose.model('Property', propertySchema);
  console.log('Property model with nested location compiled successfully');
} catch (err) {
  console.error('Mongoose selection error:', err);
}
process.exit(0);

import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true,
    },
    propertyId: {
      type: mongoose.Schema.ObjectId,
      ref: 'Property',
      required: true,
    },
    checkInDate: {
      type: Date,
      required: true,
    },
    checkOutDate: {
      type: Date,
      required: true,
    },
    numberOfGuests: {
      type: Number,
      required: true,
    },
    totalPrice: {
      type: Number,
      required: true,
    },
    bookingStatus: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending',
    },
    paymentId: {
      type: mongoose.Schema.ObjectId,
      ref: 'Payment',
    },
  },
  {
    timestamps: true,
  }
);

// Prevent double booking logic can be implemented manually in controller or via pre-save hooks
const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;

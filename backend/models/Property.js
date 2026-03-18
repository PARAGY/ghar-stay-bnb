import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a property title'],
      trim: true,
      maxlength: [100, 'Title can not be more than 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
      maxlength: [2000, 'Description can not be more than 2000 characters'],
    },
    location: {
      address: {
        type: String,
        required: [true, 'Please add an address'],
      },
      city: {
        type: String,
        required: [true, 'Please add a city'],
      },
      state: {
        type: String,
        required: [true, 'Please add a state'],
      },
      country: {
        type: String,
        default: 'India',
      },
      coordinates: {
        lat: Number,
        lng: Number,
      },
    },
    pricePerNight: {
      type: Number,
      required: [true, 'Please add price per night'],
    },
    maxGuests: {
      type: Number,
      required: [true, 'Please specify max number of guests'],
    },
    bedrooms: {
      type: Number,
      required: [true, 'Please specify number of bedrooms'],
    },
    bathrooms: {
      type: Number,
      required: [true, 'Please specify number of bathrooms'],
    },
    amenities: {
      type: [String],
      required: true,
    },
    images: {
      type: [String],
      required: [true, 'Please add at least one image'],
    },
    hostId: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true,
    },
    averageRating: {
      type: Number,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating can not be more than 5'],
      default: null,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for getting the reviews for a property
propertySchema.virtual('reviews', {
  ref: 'Review',
  localField: '_id',
  foreignField: 'propertyId',
  justOne: false,
});

propertySchema.index({ 'location.city': 1, pricePerNight: 1 });

const Property = mongoose.model('Property', propertySchema);
export default Property;

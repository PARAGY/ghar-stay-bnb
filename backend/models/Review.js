import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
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
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: [true, 'Please add a rating between 1 and 5'],
    },
    comment: {
      type: String,
      required: [true, 'Please add a comment'],
    },
  },
  {
    timestamps: true,
  }
);

// Prevent user from submitting more than one review per property
reviewSchema.index({ propertyId: 1, userId: 1 }, { unique: true });

// Static method to get avg rating and save
reviewSchema.statics.getAverageRating = async function (propertyId) {
  const obj = await this.aggregate([
    {
      $match: { propertyId: propertyId },
    },
    {
      $group: {
        _id: '$propertyId',
        averageRating: { $avg: '$rating' },
        numReviews: { $sum: 1 },
      },
    },
  ]);

  try {
    if (obj[0]) {
      await mongoose.model('Property').findByIdAndUpdate(propertyId, {
        averageRating: Math.round(obj[0].averageRating * 10) / 10,
        numReviews: obj[0].numReviews,
      });
    } else {
      await mongoose.model('Property').findByIdAndUpdate(propertyId, {
        averageRating: null,
        numReviews: 0,
      });
    }
  } catch (err) {
    console.error(err);
  }
};

// Call getAverageRating after save
reviewSchema.post('save', async function () {
  await this.constructor.getAverageRating(this.propertyId);
});

// Call getAverageRating after remove
reviewSchema.post('remove', async function () {
  await this.constructor.getAverageRating(this.propertyId);
});

const Review = mongoose.model('Review', reviewSchema);
export default Review;

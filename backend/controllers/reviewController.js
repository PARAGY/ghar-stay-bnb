import Review from '../models/Review.js';
import Property from '../models/Property.js';
import Booking from '../models/Booking.js';
import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../utils/catchAsync.js';

// @desc      Get reviews for a property
// @route     GET /api/properties/:propertyId/reviews
// @access    Public
export const getReviews = asyncHandler(async (req, res, next) => {
  const reviews = await Review.find({ propertyId: req.params.propertyId }).populate({
    path: 'userId',
    select: 'name profileImage',
  });

  res.status(200).json({
    success: true,
    count: reviews.length,
    data: reviews,
  });
});

// @desc      Add review
// @route     POST /api/properties/:propertyId/reviews
// @access    Private
export const addReview = asyncHandler(async (req, res, next) => {
  req.body.propertyId = req.params.propertyId;
  req.body.userId = req.user.id;

  const property = await Property.findById(req.params.propertyId);

  if (!property) {
    return next(new ErrorResponse(`No property with the id of ${req.params.propertyId}`, 404));
  }

  // Check if they booked the property and completed the stay
  const hasBooked = await Booking.findOne({
    userId: req.user.id,
    propertyId: req.params.propertyId,
    bookingStatus: { $in: ['confirmed', 'completed'] }
  });

  if (!hasBooked) {
    return next(new ErrorResponse('You can only review properties you have booked for a stay', 400));
  }

  const review = await Review.create(req.body);

  res.status(201).json({
    success: true,
    data: review,
  });
});

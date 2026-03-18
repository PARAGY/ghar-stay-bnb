import User from '../models/User.js';
import Property from '../models/Property.js';
import Booking from '../models/Booking.js';
import Payment from '../models/Payment.js';
import asyncHandler from '../utils/catchAsync.js';
import ErrorResponse from '../utils/errorResponse.js';

// @desc      Get platform analytics
// @route     GET /api/admin/analytics
// @access    Private / Admin
export const getAnalytics = asyncHandler(async (req, res, next) => {
  const userCount = await User.countDocuments();
  const propertyCount = await Property.countDocuments();
  const bookingCount = await Booking.countDocuments();
  
  // Calculate total revenue
  const revenueAggregation = await Payment.aggregate([
    { $match: { paymentStatus: 'completed' } },
    { $group: { _id: null, totalRevenue: { $sum: '$amount' } } }
  ]);

  const totalRevenue = revenueAggregation.length > 0 ? revenueAggregation[0].totalRevenue : 0;

  // Recent bookings
  const recentBookings = await Booking.find()
    .sort('-createdAt')
    .limit(5)
    .populate('userId', 'name email')
    .populate('propertyId', 'title');

  res.status(200).json({
    success: true,
    data: {
      stats: {
        users: userCount,
        properties: propertyCount,
        bookings: bookingCount,
        revenue: totalRevenue
      },
      recentBookings
    }
  });
});

// @desc      Get all users
// @route     GET /api/admin/users
// @access    Private / Admin
export const getUsers = asyncHandler(async (req, res, next) => {
  const users = await User.find({}).select('-password').sort('-createdAt');

  res.status(200).json({
    success: true,
    count: users.length,
    data: users
  });
});

// @desc      Delete User
// @route     DELETE /api/admin/users/:id
// @access    Private / Admin / Owner
export const deleteUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return next(new ErrorResponse('User not found', 404));
  }

  await user.deleteOne();

  res.status(200).json({
    success: true,
    data: {}
  });
});

// @desc      Delete Property (Admin/Owner control)
// @route     DELETE /api/admin/properties/:id
// @access    Private / Admin / Owner
export const deleteAdminProperty = asyncHandler(async (req, res, next) => {
  const property = await Property.findById(req.params.id);

  if (!property) {
    return next(new ErrorResponse('Property not found', 404));
  }

  await property.deleteOne();

  res.status(200).json({
    success: true,
    data: {}
  });
});

// @desc      Approve or Reject Property
// @route     PUT /api/admin/properties/:id/status
// @access    Private / Admin / Owner
export const updatePropertyStatus = asyncHandler(async (req, res, next) => {
  const { isApproved } = req.body;

  const property = await Property.findByIdAndUpdate(req.params.id, { 
    isApproved: isApproved 
  }, {
    new: true,
    runValidators: true
  });

  if (!property) {
    return next(new ErrorResponse('Property not found', 404));
  }

  res.status(200).json({
    success: true,
    data: property
  });
});

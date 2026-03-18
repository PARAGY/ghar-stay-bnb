import Booking from '../models/Booking.js';
import Property from '../models/Property.js';
import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../utils/catchAsync.js';

// @desc      Create a booking
// @route     POST /api/bookings
// @access    Private (Guest)
export const createBooking = asyncHandler(async (req, res, next) => {
  const { propertyId, checkInDate, checkOutDate, numberOfGuests } = req.body;

  const property = await Property.findById(propertyId);

  if (!property) {
    return next(new ErrorResponse(`No property with the id of ${propertyId}`, 404));
  }

  // Ensure user is not the host booking their own place
  if (property.hostId.toString() === req.user.id) {
    return next(new ErrorResponse('Host cannot book their own property', 400));
  }

  if (numberOfGuests > property.maxGuests) {
    return next(new ErrorResponse(`This property only allows up to ${property.maxGuests} guests`, 400));
  }

  const checkIn = new Date(checkInDate);
  const checkOut = new Date(checkOutDate);

  if (checkIn >= checkOut) {
    return next(new ErrorResponse('Check-out date must be after check-in date', 400));
  }

  // Prevent double booking logic
  // Look for any existing booking overlapping with these dates
  const overlappingBookings = await Booking.find({
    propertyId,
    bookingStatus: { $in: ['pending', 'confirmed'] },
    $or: [
      { checkInDate: { $lte: checkOut }, checkOutDate: { $gte: checkIn } }, // Generic overlap
    ],
  });

  if (overlappingBookings.length > 0) {
    return next(new ErrorResponse('Property is already booked for these dates', 400));
  }

  const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
  const totalPrice = nights * property.pricePerNight;

  const booking = await Booking.create({
    userId: req.user.id,
    propertyId,
    checkInDate,
    checkOutDate,
    numberOfGuests,
    totalPrice,
  });

  res.status(201).json({
    success: true,
    data: booking,
  });
});

// @desc      Get logged in user bookings
// @route     GET /api/bookings/me
// @access    Private
export const getMyBookings = asyncHandler(async (req, res, next) => {
  const bookings = await Booking.find({ userId: req.user.id })
    .populate({
      path: 'propertyId',
      select: 'title location pricePerNight images',
    })
    .sort('-createdAt');

  res.status(200).json({
    success: true,
    count: bookings.length,
    data: bookings,
  });
});

// @desc      Get bookings for host's properties
// @route     GET /api/bookings/host
// @access    Private (Host)
export const getHostBookings = asyncHandler(async (req, res, next) => {
  // Find all properties owned by this host
  const properties = await Property.find({ hostId: req.user.id }).select('_id');
  const propertyIds = properties.map(p => p._id);

  // Find all bookings for these properties
  const bookings = await Booking.find({ propertyId: { $in: propertyIds } })
    .populate({
      path: 'userId',
      select: 'name email profileImage',
    })
    .populate({
      path: 'propertyId',
      select: 'title',
    })
    .sort('-createdAt');

  res.status(200).json({
    success: true,
    count: bookings.length,
    data: bookings,
  });
});

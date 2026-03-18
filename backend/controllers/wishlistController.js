import Wishlist from '../models/Wishlist.js';
import Property from '../models/Property.js';
import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../utils/catchAsync.js';

// @desc      Get logged in user wishlist
// @route     GET /api/wishlist
// @access    Private
export const getWishlist = asyncHandler(async (req, res, next) => {
  const wishlist = await Wishlist.find({ userId: req.user.id }).populate({
    path: 'propertyId',
    select: 'title location pricePerNight images averageRating numReviews'
  });

  res.status(200).json({
    success: true,
    count: wishlist.length,
    data: wishlist,
  });
});

// @desc      Toggle wishlist item (add/remove)
// @route     POST /api/wishlist/:propertyId
// @access    Private
export const toggleWishlistItem = asyncHandler(async (req, res, next) => {
  const propertyId = req.params.propertyId;

  const property = await Property.findById(propertyId);

  if (!property) {
    return next(new ErrorResponse(`No property with the id of ${propertyId}`, 404));
  }

  const existing = await Wishlist.findOne({ userId: req.user.id, propertyId });

  if (existing) {
    await existing.deleteOne();
    return res.status(200).json({ success: true, message: 'Removed from wishlist' });
  }

  const wishlistItem = await Wishlist.create({
    userId: req.user.id,
    propertyId,
  });

  res.status(201).json({
    success: true,
    data: wishlistItem,
  });
});

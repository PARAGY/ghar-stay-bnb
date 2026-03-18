import Property from '../models/Property.js';
import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../utils/catchAsync.js';
import APIFeatures from '../utils/apiFeatures.js';

// @desc      Get all properties
// @route     GET /api/properties
// @access    Public
export const getProperties = asyncHandler(async (req, res, next) => {
  const features = new APIFeatures(Property.find(), req.query)
    .filter()
    .search()
    .sort()
    .paginate();

  const properties = await features.query;

  // Execute secondary query for total count (for pagination frontend)
  const countQuery = new APIFeatures(Property.find(), req.query).filter().search();
  const total = await countQuery.query.countDocuments();

  res.status(200).json({
    success: true,
    count: properties.length,
    total,
    pagination: {
      page: parseInt(req.query.page, 10) || 1,
      limit: parseInt(req.query.limit, 10) || 12,
      totalPages: Math.ceil(total / (parseInt(req.query.limit, 10) || 12))
    },
    data: properties,
  });
});

// @desc      Get single property
// @route     GET /api/properties/:id
// @access    Public
export const getProperty = asyncHandler(async (req, res, next) => {
  const property = await Property.findById(req.params.id).populate({
    path: 'reviews',
    populate: {
      path: 'userId',
      select: 'name profileImage'
    }
  });

  if (!property) {
    return next(new ErrorResponse(`Property not found with id of ${req.params.id}`, 404));
  }

  res.status(200).json({
    success: true,
    data: property,
  });
});

// @desc      Create new property
// @route     POST /api/properties
// @access    Private/Host
export const createProperty = asyncHandler(async (req, res, next) => {
  // Add user to req.body
  req.body.hostId = req.user.id;

  // Handle uploaded images via multer-storage-cloudinary
  if (req.files && req.files.length > 0) {
    req.body.images = req.files.map((file) => file.path);
  } else {
    return next(new ErrorResponse('Please upload at least one image', 400));
  }

  // Handle nested location parsing if it comes as a flat string from multipart/form-data
  if (typeof req.body.location === 'string') {
     try {
       req.body.location = JSON.parse(req.body.location);
     } catch (e) {
       return next(new ErrorResponse('Location must be valid JSON', 400));
     }
  }

  // Handle amenities parsing 
  if (typeof req.body.amenities === 'string') {
    try {
      req.body.amenities = JSON.parse(req.body.amenities);
    } catch (e) {
      req.body.amenities = req.body.amenities.split(',').map(item => item.trim());
    }
  }

  const property = await Property.create(req.body);

  res.status(201).json({
    success: true,
    data: property,
  });
});

// @desc      Update property
// @route     PUT /api/properties/:id
// @access    Private/Host/Admin
export const updateProperty = asyncHandler(async (req, res, next) => {
  let property = await Property.findById(req.params.id);

  if (!property) {
    return next(new ErrorResponse(`Property not found with id of ${req.params.id}`, 404));
  }

  // Make sure user is property owner or admin
  if (property.hostId.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse(`User ${req.user.id} is not authorized to update this property`, 401));
  }

  // Parse fields similar to create
  if (typeof req.body.location === 'string') {
    try { req.body.location = JSON.parse(req.body.location); } catch (e) {}
  }
  if (typeof req.body.amenities === 'string') {
    try { req.body.amenities = JSON.parse(req.body.amenities); } 
    catch (e) { req.body.amenities = req.body.amenities.split(',').map(item => item.trim()); }
  }

  // Handle new images if provided
  if (req.files && req.files.length > 0) {
    const newImages = req.files.map((file) => file.path);
    // Optionally append or replace depending on your preference. Replacing for simplicity here.
    req.body.images = newImages;
  }

  property = await Property.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    data: property,
  });
});

// @desc      Delete property
// @route     DELETE /api/properties/:id
// @access    Private/Host/Admin
export const deleteProperty = asyncHandler(async (req, res, next) => {
  const property = await Property.findById(req.params.id);

  if (!property) {
    return next(new ErrorResponse(`Property not found with id of ${req.params.id}`, 404));
  }

  // Make sure user is property owner or admin
  if (property.hostId.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse(`User ${req.user.id} is not authorized to delete this property`, 401));
  }

  await property.deleteOne();

  res.status(200).json({
    success: true,
    data: {},
  });
});

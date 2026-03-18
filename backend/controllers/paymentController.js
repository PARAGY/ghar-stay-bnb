import razorpay from '../config/razorpay.js';
import crypto from 'crypto';
import Booking from '../models/Booking.js';
import Payment from '../models/Payment.js';
import ErrorResponse from '../utils/errorResponse.js';
import asyncHandler from '../utils/catchAsync.js';

// @desc      Create Razorpay Order
// @route     POST /api/payments/create-order
// @access    Private
export const createOrder = asyncHandler(async (req, res, next) => {
  const { bookingId } = req.body;

  const booking = await Booking.findById(bookingId).populate('propertyId');

  if (!booking) {
    return next(new ErrorResponse(`No booking with the id of ${bookingId}`, 404));
  }

  if (booking.userId.toString() !== req.user.id) {
    return next(new ErrorResponse('Not authorized to access this booking', 401));
  }

  // Create Razorpay Order
  const options = {
    amount: booking.totalPrice * 100, // Amount in paise (INR)
    currency: 'INR',
    receipt: `receipt_${bookingId}`,
    notes: {
      bookingId: bookingId.toString(),
      userId: req.user.id.toString(),
    },
  };

  const order = await razorpay.orders.create(options);

  // Create a pending payment record
  const payment = await Payment.create({
    bookingId: booking._id,
    userId: req.user.id,
    amount: booking.totalPrice,
    transactionId: order.id, // Razorpay Order ID for initial tracking
    paymentStatus: 'pending',
  });

  // Attach paymentId to booking
  booking.paymentId = payment._id;
  await booking.save();

  res.status(200).json({
    success: true,
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    paymentId: payment._id
  });
});

// @desc      Verify Razorpay Payment Signature
// @route     POST /api/payments/verify
// @access    Private
export const verifyPayment = asyncHandler(async (req, res, next) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, paymentId } = req.body;

  const body = razorpay_order_id + '|' + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'rzp_test_mock_secret')
    .update(body.toString())
    .digest('hex');

  const isAuthentic = expectedSignature === razorpay_signature;

  if (isAuthentic) {
    // Update Payment
    const payment = await Payment.findById(paymentId);
    if (!payment) return next(new ErrorResponse('Payment record not found', 404));

    payment.paymentStatus = 'completed';
    payment.transactionId = razorpay_payment_id;
    await payment.save();

    // Update Booking
    await Booking.findByIdAndUpdate(payment.bookingId, {
      bookingStatus: 'confirmed',
    });

    res.status(200).json({
      success: true,
      message: 'Payment verified successfully',
    });
  } else {
    // Update Payment as failed
    await Payment.findByIdAndUpdate(paymentId, {
      paymentStatus: 'failed',
    });

    return next(new ErrorResponse('Payment verification failed', 400));
  }
});

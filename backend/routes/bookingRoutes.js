const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  bookTicket,
  getUserBookings,
  cancelBooking
} = require('../controllers/bookingController');

router.post('/', protect, bookTicket);
router.get('/', protect, getUserBookings);
router.delete('/:id', protect, cancelBooking);

module.exports = router;

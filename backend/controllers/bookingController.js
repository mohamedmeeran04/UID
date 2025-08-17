const Booking = require('../models/Booking');
const Bus = require('../models/Bus');

// POST /api/bookings
const bookTicket = async (req, res) => {
  const { busId, selectedSeats } = req.body; // array of seatNos
  const userId = req.user.userId;

  const bus = await Bus.findById(busId);
  if (!bus) return res.status(404).json({ error: 'Bus not found' });

  // check availability
  const unavailable = selectedSeats.some(seatNo => {
    const seat = bus.seats.find(s => s.seatNo === seatNo);
    return !seat || seat.isBooked;
  });

  if (unavailable) return res.status(400).json({ error: 'Some seats already booked' });

  // mark seats booked
  bus.seats.forEach(seat => {
    if (selectedSeats.includes(seat.seatNo)) seat.isBooked = true;
  });

  bus.seatsAvailable -= selectedSeats.length;
  await bus.save();

  const booking = new Booking({ userId, busId, seatsBooked: selectedSeats.length });
  await booking.save();

  res.status(201).json({ message: 'Booking confirmed', booking });
};


// GET /api/bookings
const getUserBookings = async (req, res) => {
  const userId = req.user.userId;
  const bookings = await Booking.find({ userId }).populate('busId');
  res.json(bookings);
};

// DELETE /api/bookings/:id
const cancelBooking = async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking || booking.userId.toString() !== req.user.userId) {
    return res.status(403).json({ error: 'Unauthorized' });
  }

  const bus = await Bus.findById(booking.busId);
  if (bus) {
    bus.seatsAvailable += booking.seatsBooked;
    await bus.save();
  }

  await booking.deleteOne();
  res.json({ message: 'Booking cancelled' });
};

module.exports = { bookTicket, getUserBookings, cancelBooking };

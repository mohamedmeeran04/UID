const Bus = require('../models/Bus');

// GET /api/buses?source=...&destination=...&date=...
const getBuses = async (req, res) => {
  const { source, destination, date } = req.query;
  const query = {};
  if (source) query.source = source;
  if (destination) query.destination = destination;
  if (date) query.date = date;

  const buses = await Bus.find(query);
  res.json(buses);
};

// POST /api/buses (admin only)
// POST /api/buses
const addBus = async (req, res) => {
  const { busName, source, destination, date, time, rows, cols, price } = req.body;

  const seats = [];
  for (let r = 1; r <= rows; r++) {
    for (let c = 1; c <= cols; c++) {
      seats.push({ seatNo: `${String.fromCharCode(64 + r)}${c}`, isBooked: false });
    }
  }

  const bus = new Bus({
    busName,
    source,
    destination,
    date,
    time,
    seatsAvailable: rows * cols,
    price,
    rows,
    cols,
    seats
  });

  await bus.save();
  res.status(201).json(bus);
};


// PUT /api/buses/:id (admin only)
const updateBus = async (req, res) => {
  try {
    const bus = await Bus.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Bus updated', bus });
  } catch {
    res.status(400).json({ error: 'Could not update bus' });
  }
};

// DELETE /api/buses/:id (admin only)
const deleteBus = async (req, res) => {
  try {
    await Bus.findByIdAndDelete(req.params.id);
    res.json({ message: 'Bus deleted' });
  } catch {
    res.status(400).json({ error: 'Could not delete bus' });
  }
};

module.exports = { getBuses, addBus, updateBus, deleteBus };

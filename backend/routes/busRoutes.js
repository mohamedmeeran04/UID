const express = require('express');
const router = express.Router();
const {
  getBuses,
  addBus,
  updateBus,
  deleteBus
} = require('../controllers/busController');
const { protect } = require('../middleware/authMiddleware');

// All users can view buses
router.get('/', getBuses);

// Admin-only routes
router.post('/', protect, addBus);
router.put('/:id', protect, updateBus);
router.delete('/:id', protect, deleteBus);

module.exports = router;

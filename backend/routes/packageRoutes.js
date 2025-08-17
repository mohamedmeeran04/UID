const express = require('express');
const Package = require('../models/Package');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// Get all packages (public)
router.get('/', async (req, res) => {
  const packages = await Package.find();
  res.json(packages);
});

// Add a package (admin only)
router.post('/', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Only admins can add packages' });
    }
    const pkg = new Package(req.body);
    await pkg.save();
    res.json(pkg);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete a package (admin only)
router.delete('/:id', authMiddleware, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Only admins can delete packages' });
  }
  await Package.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;

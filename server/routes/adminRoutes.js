const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const { registerAdmin, loginAdmin } = require('../controllers/authAdminController');

// Public Routes
router.post('/register', registerAdmin);
router.post('/login', loginAdmin);

// Admin-Only Route
router.get('/register', authMiddleware, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied. Admins only.' });
  }

  res.json({ message: 'Welcome to the admin!', user: req.user });
});

module.exports = router;

const express = require('express');
const router = express.Router();
const { createOrder } = require('../controllers/authController');
const { protect } = require('../middlerware/auth');

// @route   POST api/orders
// @desc    Create new order
// @access  Private
router.post('/', protect, createOrder);

module.exports = router;

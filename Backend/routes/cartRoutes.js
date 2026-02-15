const express = require('express');
const router = express.Router();
const { getCart, addToCart } = require('../controllers/authController');
const { protect } = require('../middlerware/auth');

// @route   GET api/cart
// @desc    Get user cart
// @access  Private
router.get('/', protect, getCart);

// @route   POST api/cart
// @desc    Add item to cart
// @access  Private
router.post('/', protect, addToCart);

module.exports = router;

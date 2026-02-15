const express = require('express');
const router = express.Router();
const { getProducts, createProduct } = require('../controllers/authController');
const { protect, admin } = require('../middlerware/auth');

// @route   GET api/products
// @desc    Get all products
// @access  Public
router.get('/', getProducts);

// @route   POST api/products
// @desc    Create a product
// @access  Private/Admin
router.post('/', protect, admin, createProduct);

module.exports = router;

const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const { 
  getDashboardStats, 
  createProduct, 
  deleteProduct 
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

// --- Admin Stats Route ---
router.route('/stats').get(protect, admin, getDashboardStats);

// --- Product Routes ---

// POST: Create a new product (with image upload middleware)
// This MUST have upload.single('image') to parse the FormData
router.route('/products').post(protect, admin, upload.single('image'), createProduct);

// DELETE: Remove a product by ID
router.route('/products/:id').delete(protect, admin, deleteProduct);

module.exports = router;
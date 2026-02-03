const express = require('express');
const router = express.Router();
const { addOrderItems, getOrders } = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

// Public can place orders
router.route('/').post(addOrderItems);

// Only Admin can see all orders
router.route('/').get(protect, admin, getOrders);

module.exports = router;
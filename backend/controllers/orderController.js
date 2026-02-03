const Order = require('../models/Order');

// @desc    Create new order
// @route   POST /api/orders
// @access  Public (since you want guest checkout)
const addOrderItems = async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod, totalPrice } = req.body;

  if (orderItems && orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items');
  } else {
    const order = new Order({
      orderItems,
      shippingAddress,
      paymentMethod,
      totalPrice,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  }
};

// @desc    Get all orders (For your Admin Dashboard)
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = async (req, res) => {
  const orders = await Order.find({}).sort('-createdAt'); // Latest orders first
  res.json(orders);
};

module.exports = { addOrderItems, getOrders };
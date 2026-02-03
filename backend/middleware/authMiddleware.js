const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // Check if the request has a "Bearer Token" in the header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Extract the token: "Bearer eyJhbG..." -> "eyJhbG..."
      token = req.headers.authorization.split(' ')[1];

      // Decode the token to get the User ID
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Fetch the user from DB (excluding password) and attach to the request
      req.user = await User.findById(decoded.id).select('-password');

      next(); // Move to the next function (the controller)
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// Specifically for checking if the user is an Admin
const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(401).json({ message: 'Not authorized as an admin' });
  }
};

module.exports = { protect, admin };
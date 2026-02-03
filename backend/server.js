// const express = require('express');
// const dotenv = require('dotenv');
// const colors = require('colors');
// const cors = require('cors');
// const connectDB = require('./config/db');

// // Route Imports
// const productRoutes = require('./routes/productRoutes');
// const userRoutes = require('./routes/userRoutes');
// const { notFound, errorHandler } = require('./middleware/errorMiddleware');
// const orderRoutes = require('./routes/orderRoutes');

// // Load environment variables from .env
// dotenv.config();

// // Connect to the MongoDB Cloud Vault
// connectDB();

// const app = express();

// /**
//  * Middleware
//  */
// // Allows the server to accept and read JSON data in the body of requests
// app.use(express.json());

// // Allows your Frontend (port 8080) to communicate with this Backend (port 5000)
// app.use(cors());

// /**
//  * Routes
//  */
// // Mount Product Routes (e.g., http://localhost:5000/api/products)
// app.use('/api/products', productRoutes);
// app.use('/api/users', userRoutes);// for the user route
// app.use(notFound);
// app.use(errorHandler);
// app.use('/api/orders', orderRoutes);

// // Base API Route to verify the server is alive
// app.get('/', (req, res) => {
//   res.send('Aurex.gen Professional API is running...');
// });

// /**
//  * Error Handling for undefined routes (Optional but professional)
//  */
// app.use((req, res, next) => {
//   const error = new Error(`Not Found - ${req.originalUrl}`);
//   res.status(404);
//   next(error);
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(
//     `--- Server running in ${process.env.NODE_ENV} mode on port ${PORT} ---`.yellow.bold
//   );
// });


















// const express = require('express');
// const dotenv = require('dotenv');
// const colors = require('colors');
// const cors = require('cors');
// const connectDB = require('./config/db');

// // Route Imports
// // const productRoutes = require('./routes/productRoutes');
// const userRoutes = require('./routes/userRoutes');
// const orderRoutes = require('./routes/orderRoutes');
// // const adminRoutes = require('./routes/adminRoutes');
// const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// // Load environment variables
// dotenv.config();

// // Connect to MongoDB
// connectDB();

// const app = express();

// /**
//  * Middleware
//  */
// app.use(express.json());
// app.use(cors());

// /**
//  * Routes
//  */
// // app.use('/api/products', productRoutes);
// app.use('/api/users', userRoutes);
// app.use('/api/orders', orderRoutes);
// // app.use('/api/admin', adminRoutes);
// app.use('/api/admin', require('./routes/adminRoutes'));

// // Base API Route
// app.get('/', (req, res) => {
//   res.send('Aurex.gen Professional API is running...');
// });

// /**
//  * Error Handling (Must be AFTER routes)
//  */
// app.use(notFound);
// app.use(errorHandler);

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(
//     `--- Server running in ${process.env.NODE_ENV} mode on port ${PORT} ---`.yellow.bold
//   );
// });


const express = require('express');
const dotenv = require('dotenv');
const colors = require('colors');
const cors = require('cors');
const connectDB = require('./config/db');

// Route Imports
const productRoutes = require('./routes/productRoutes'); // uncomment if needed
const userRoutes = require('./routes/userRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes');

const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

/* Middleware */
app.use(express.json());
app.use(cors());

/* Routes */
app.use('/api/products', productRoutes);     // public products (GET mostly)
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);          // protected admin routes

// Base API Route
app.get('/', (req, res) => {
  res.send('Aurex.gen Professional API is running...');
});

/* Error Handling (must be last) */
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Catch Multer errors globally
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    console.error('Multer Error:', err.message, err.code);
    return res.status(400).json({ message: `File upload error: ${err.message}` });
  }
  if (err) {
    console.error('Global Error:', err.stack);
    return res.status(500).json({ message: 'Server error during upload' });
  }
  next();
});

app.listen(PORT, () => {
  console.log(
    `--- Server running in ${process.env.NODE_ENV} mode on port ${PORT} ---`.yellow.bold
  );
  console.log('Admin routes mounted at /api/admin'.cyan);
});
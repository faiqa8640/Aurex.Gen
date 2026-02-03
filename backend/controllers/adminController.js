// const Product = require('../models/Product');
// const User = require('../models/User');

// // @desc    Get dashboard stats
// // @route   GET /api/admin/stats
// const getDashboardStats = async (req, res) => {
//   try {
//     const totalProducts = await Product.countDocuments();
//     const totalUsers = await User.countDocuments();
//     // In a real app, you'd calculate revenue from an Orders model
//     res.json({
//       totalProducts,
//       totalUsers,
//       totalRevenue: "$124,592", // Placeholder until you have an Order model
//       totalOrders: 1482
//     });
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching stats' });
//   }
// };

// // @desc    Create new product

// const createProduct = async (req, res) => {
//   try {
//     // If req.body is undefined, it means your route doesn't have the 'upload' middleware
//     if (!req.body || Object.keys(req.body).length === 0) {
//        return res.status(400).json({ message: "Form data is missing. Check your middleware." });
//     }

//     const { name, price, description, category, stock } = req.body;
    
//     // Check if file was uploaded via Cloudinary/Multer
//     const imageUrl = req.file ? req.file.path : '';

//     if (!imageUrl) {
//       return res.status(400).json({ message: "Image upload failed. Please try again." });
//     }

//     const product = new Product({
//       name,
//       price: Number(price),
//       description,
//       category,
//       stock: Number(stock), 
//       image: imageUrl,
//       user: req.user._id // Ensure you're passing the admin user ID
//     });

//     const createdProduct = await product.save();
//     res.status(201).json(createdProduct);
//   } catch (error) {
//     console.error("Backend Error:", error);
//     res.status(400).json({ message: error.message || "Failed to create product"});
//   }
// };



// // @desc    Delete product
// const deleteProduct = async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (product) {
//       await product.deleteOne();
//       res.json({ message: 'Product removed' });
//     } else {
//       res.status(404).json({ message: 'Product not found' });
//     }
//   } catch (error) {
//     res.status(500).json({ message: 'Server Error' });
//   }
// };

// module.exports = { getDashboardStats, createProduct, deleteProduct };



















// const Product = require('../models/Product');
// const User = require('../models/User');

// // @desc    Get dashboard stats
// const getDashboardStats = async (req, res) => {
//   try {
//     const totalProducts = await Product.countDocuments();
//     const totalUsers = await User.countDocuments();
//     res.json({
//       totalProducts,
//       totalUsers,
//       totalRevenue: "$124,592",
//       totalOrders: 1482
//     });
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching stats' });
//   }
// };

// // @desc    Create new product
// const createProduct = async (req, res) => {
//   try {
//     // req.body and req.file are populated by the 'upload' middleware
//     const { name, price, description, category, stock } = req.body;
    
//     const imageUrl = req.file ? req.file.path : '';

//     if (!imageUrl) {
//       return res.status(400).json({ message: "Image upload failed. Please try again." });
//     }

//     const product = new Product({
//       name,
//       price: Number(price),
//       description,
//       category,
//       stock: Number(stock), 
//       image: imageUrl,
//       user: req.user._id 
//     });

//     const createdProduct = await product.save();
//     res.status(201).json(createdProduct);
//   } catch (error) {
//     console.error("Backend Error:", error);
//     res.status(400).json({ message: error.message || "Failed to create product" });
//   }
// };

// // @desc    Delete product
// const deleteProduct = async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (product) {
//       await product.deleteOne();
//       res.json({ message: 'Product removed' });
//     } else {
//       res.status(404).json({ message: 'Product not found' });
//     }
//   } catch (error) {
//     res.status(500).json({ message: 'Server Error' });
//   }
// };

// // Clean single export
// module.exports = { getDashboardStats, createProduct, deleteProduct };
















const Product = require('../models/Product');
const User = require('../models/User');

// @desc    Get dashboard stats
const getDashboardStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalUsers = await User.countDocuments();
    res.json({
      totalProducts,
      totalUsers,
      totalRevenue: "$124,592",
      totalOrders: 1482
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats' });
  }
};

const createProduct = async (req, res) => {
  console.log('=== createProduct called ===');
  console.log('Headers:', req.headers);
  console.log('Body keys:', Object.keys(req.body));
  console.log('File received:', req.file ? 'YES - ' + req.file.originalname : 'NO / undefined');
  console.log('File path if any:', req.file?.path || 'none');

  try {
    const { name, price, description, category, stock } = req.body;
    
    if (!name || !price || !description || !category || !stock) {
      console.log('Missing form fields');
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const imageUrl = req.file?.path || req.file?.secure_url || '';

    if (!imageUrl) {
      console.log('Image missing – rejecting request');
      return res.status(400).json({ message: 'Image upload failed or missing. Check file field name is "image"' });
    }

    const product = new Product({
      name,
      price: Number(price),
      description,
      category,
      stock: Number(stock),
      image: imageUrl,
      user: req.user._id 
    });

    const createdProduct = await product.save();
    console.log('Product created successfully:', createdProduct._id);
    res.status(201).json(createdProduct);
  } catch (error) {
    console.error('createProduct CRASH:', error.message);
    console.error('Full error stack:', error.stack);
    res.status(500).json({ 
      message: 'Server error during product creation',
      error: error.message 
    });
  }
};

// @desc    Delete product
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      await product.deleteOne();
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { getDashboardStats, createProduct, deleteProduct };
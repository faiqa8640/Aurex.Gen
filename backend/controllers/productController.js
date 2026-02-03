// const Product = require('../models/Product.js');

// const getProducts = async (req, res) => {
//   try {
//     const categoryQuery = req.query.category;
//     let query = {};

//     // Logic: If category is present AND it's not the string "all" or "undefined"
//     if (categoryQuery && 
//         categoryQuery.toLowerCase() !== 'all' && 
//         categoryQuery !== 'undefined') {
      
//       // This regex handles "Rings" (DB) matching "ring" (URL) 
//       // and "Pendant" (DB) matching "pendant" (URL)
//       query.category = { $regex: new RegExp(`^${categoryQuery}$`, 'i') };
//     }

//     const products = await Product.find(query);
//     console.log(`Found ${products.length} products for category: ${categoryQuery}`); // Check your terminal!
//     res.json(products);
//   } catch (error) {
//     res.status(500).json({ message: 'Server Error: Could not fetch products' });
//   }
// };

// const getProductById = async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (product) {
//       res.json(product);
//     } else {
//       res.status(404).json({ message: 'Product not found' });
//     }
//   } catch (error) {
//     res.status(500).json({ message: 'Server Error' });
//   }
// };

// module.exports = { getProducts, getProductById };


const Product = require('../models/Product.js');

const getProducts = async (req, res) => {
  try {
    const { category, minPrice, maxPrice } = req.query;
    let query = {};

    // 1. Category Filter
    if (category && category.toLowerCase() !== 'all' && category !== 'undefined') {
      query.category = { $regex: new RegExp(`^${category}$`, 'i') };
    }

    // 2. Price Range Filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const products = await Product.find(query);
    console.log(`Filters: ${category}, Price: ${minPrice}-${maxPrice} | Found: ${products.length}`);
    
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server Error: Could not fetch products' });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { getProducts, getProductById };
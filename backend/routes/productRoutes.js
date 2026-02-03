
// const express = require('express');
// const router = express.Router();
// const { getProducts, getProductById } = require('../controllers/productController');
// const { createProduct, deleteProduct } = require('../controllers/adminController'); // We will create this
// const { protect, admin } = require('../middleware/authMiddleware');

// // Public routes
// router.get('/', getProducts);
// router.get('/:id', getProductById);

// // Admin only routes
// router.post('/', protect, admin, createProduct);
// router.delete('/:id', protect, admin, deleteProduct);

// module.exports = router;








// const express = require('express');
// const router = express.Router();
// const { getProducts, getProductById } = require('../controllers/productController');
// const { createProduct, deleteProduct } = require('../controllers/adminController');
// const { protect, admin } = require('../middleware/authMiddleware');
// const upload = require('../middleware/uploadMiddleware'); // ADD THIS

// // Public routes
// router.get('/', getProducts);
// router.get('/:id', getProductById);

// // Admin only routes - ADD upload.single('image') HERE
// router.post('/', protect, admin, upload.single('image'), createProduct);
// router.delete('/:id', protect, admin, deleteProduct);

// module.exports = router;









// const express = require('express');
// const router = express.Router();
// const { getProducts, getProductById } = require('../controllers/productController');
// const { createProduct, deleteProduct } = require('../controllers/adminController');
// const { protect, admin } = require('../middleware/authMiddleware');
// const upload = require('../middleware/uploadMiddleware');

// // Public routes
// router.get('/', getProducts);
// router.get('/:id', getProductById);

// // Admin only routes
// // This handles POST requests to /api/products
// router.post('/', protect, admin, upload.single('image'), createProduct);
// router.delete('/:id', protect, admin, deleteProduct);

// module.exports = router;



// const express = require('express');
// const router = express.Router();
// const { getProducts, getProductById } = require('../controllers/productController');
// const { createProduct, deleteProduct } = require('../controllers/adminController');
// const { protect, admin } = require('../middleware/authMiddleware');
// const upload = require('../middleware/uploadMiddleware'); // Essential for images

// // Public routes
// router.get('/', getProducts);
// router.get('/:id', getProductById);

// // Admin only routes
// // This handles the POST request from your AdminDashboard
// router.post('/', protect, admin, upload.single('image'), createProduct);
// router.delete('/:id', protect, admin, deleteProduct);

// module.exports = router;


const express = require('express');
const router = express.Router();
const { getProducts, getProductById } = require('../controllers/productController');
const { createProduct, deleteProduct } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware'); // This line is crucial!

// Public routes
router.get('/', getProducts);
router.get('/:id', getProductById);

// Admin only routes
router.post('/', protect, admin, upload.single('image'), createProduct);
router.delete('/:id', protect, admin, deleteProduct);

module.exports = router;
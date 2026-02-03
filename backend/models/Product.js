const mongoose = require('mongoose');

const productSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, default: 0 },
    image: { type: String, required: true }, // This will store the Cloudinary URL
    stock: { type: Number, required: true, default: 0 }, // Changed from countInStock to stock
    material: { type: String, default: "" }, // Made optional
    gemstone: { type: String, default: "" }, // Made optional
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Product = mongoose.model('Product', productSchema);
module.exports = Product;
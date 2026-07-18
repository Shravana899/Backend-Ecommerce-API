const Product = require("../models/Products");

// Add Product

const addProduct = async (req, res) => {
  try {
    const { name, brand, description, price, stockQuantity } = req.body;

    const exists = await Product.findOne({ name });

    if (exists) {
      return res.status(400).json({
        message: "Product already exists",
      });
    }

    const product = await Product.create({
      name,
      brand,
      description,
      price,
      stockQuantity,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Products

const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({
      createdAt: -1,
    });

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Product

const updateProduct = async (req, res) => {
  try {
    const id = req.params.id;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const updatedFields = {};

    const fields = [
      "name",
      "brand",
      "description",
      "price",
      "stockQuantity",
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updatedFields[field] = req.body[field];
      }
    });

    const updated = await Product.findByIdAndUpdate(
      id,
      { $set: updatedFields },
      { new: true }
    );

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Product

const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(400).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct,
};
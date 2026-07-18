const User = require("../models/User");
const Product = require("../models/Products");

// Add to Cart
const addCart = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({ message: "Missing IDs" });
    }

    const user = await User.findById(userId).populate("cart.product");

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const item = user.cart.find(
      (i) => i.product._id.toString() === productId
    );

    if (item) {
      item.quantity += quantity;
    } else {
      user.cart.push({
        product: productId,
        quantity,
      });
    }

    await user.save();

    res.status(201).json(user.cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove Cart
const removeCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({
        message: "Missing IDs",
      });
    }

    const user = await User.findById(userId);

    user.cart = user.cart.filter(
      (item) => item.product.toString() !== productId
    );

    await user.save();

    res.status(201).json(user.cart);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Cart
const getCart = async (req, res) => {
  try {
    const user = await User.findById(req.query.userId).populate(
      "cart.product"
    );

    res.status(200).json(user.cart);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addCart,
  removeCart,
  getCart,
};
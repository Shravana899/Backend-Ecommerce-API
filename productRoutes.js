const express = require("express");

const router = express.Router();

const {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

router.post("/addproduct", addProduct);

router.get("/getproduct", getProducts);

router.put("/updateproduct/:id", updateProduct);

router.delete("/deleteproduct/:id", deleteProduct);

module.exports = router;
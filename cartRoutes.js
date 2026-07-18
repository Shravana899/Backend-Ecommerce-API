const express = require("express");

const router = express.Router();

const {
  addCart,
  removeCart,
  getCart,
} = require("../controllers/cartController");

router.post("/addcart", addCart);

router.post("/removecart", removeCart);

router.get("/", getCart);

module.exports = router;
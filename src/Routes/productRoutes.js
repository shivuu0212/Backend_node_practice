const express = require("express");
const router = express.Router();
const { createProduct } = require("../controllers/productCrud");

router.post("/create-product", createProduct);

module.exports = router;

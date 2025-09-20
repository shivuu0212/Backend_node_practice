const express = require("express");
const router = express.Router();

const userRoutes = require('./userRoutes')
const productRoutes = require('./productRoutes')
const schoolRoutes = require('./schoolRoutes')

router.use("/users", userRoutes);
router.use("/products", productRoutes)
router.use('/schools', schoolRoutes)

module.exports = router;

const { Product } = require("../../models/Product");

const createProduct = async (req, res) => {
    try {
        const { name, price, description } = req.body;

        if (!name || !price) {
            return res.status(400).json({
                success: false,
                message: "Name and price are required"
            });
        }

        const newProduct = new Product({
            name,
            price,
            description
        });

        const savedProduct = await newProduct.save();

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: savedProduct
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error creating product",
            error: error.message
        });
    }
};

module.exports = { createProduct };

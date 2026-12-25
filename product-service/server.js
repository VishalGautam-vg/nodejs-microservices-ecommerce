
const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Temporary product data
const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 }
];

// Get product using ID
app.get("/products/:id", (req, res) => {

    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);

});

// Start Product Service
app.listen(4001, () => {
    console.log("Product Service running on port 4001");
});

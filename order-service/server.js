
const express = require("express");

const app = express();

app.use(express.json());

// Temporary order database
const orders = [];

// Create a new order
app.post("/orders", async (req, res) => {

    try {

        const { productId, quantity } = req.body;

        // Step 1: Request product information
        const response = await fetch(
            `http://localhost:4001/products/${productId}`
        );

        // Step 2: Check whether product exists
        if (!response.ok) {
            return res.status(404).json({
                message: "Product not available"
            });
        }

        // Step 3: Receive product information
        const product = await response.json();

        // Step 4: Calculate total price
        const totalPrice = product.price * quantity;

        // Step 5: Create order
        const order = {

            id: orders.length + 1,

            product: product.name,

            quantity: quantity,

            totalPrice: totalPrice,

            status: "Order Placed"

        };

        // Step 6: Save order
        orders.push(order);

        // Step 7: Send response
        res.status(201).json({

            message: "Order created successfully",

            order: order

        });

    } catch (error) {

        res.status(503).json({

            message: "Product Service unavailable"

        });

    }

});


// Get all orders
app.get("/orders", (req, res) => {

    res.json(orders);

});


// Start Order Service
app.listen(4002, () => {

    console.log("Order Service running on port 4002");

});

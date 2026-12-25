const express = require("express");

const app = express();

app.use(express.json());

// Forward product requests to Product Service
app.get("/products/:id", async (req, res) => {
    try {
        const response = await fetch(
            `http://localhost:4001/products/${req.params.id}`
        );

        const data = await response.json();

        res.status(response.status).json(data);

    } catch (error) {
        res.status(503).json({
            message: "Product Service unavailable"
        });
    }
});

// Forward order requests to Order Service
app.post("/orders", async (req, res) => {
    try {
        const response = await fetch(
            "http://localhost:4002/orders",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(req.body)
            }
        );

        const data = await response.json();

        res.status(response.status).json(data);

    } catch (error) {
        res.status(503).json({
            message: "Order Service unavailable"
        });
    }
});

app.listen(4000, () => {
    console.log("API Gateway running on port 4000");
});
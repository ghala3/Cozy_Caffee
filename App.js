// app.js
import express from 'express';
import connectDB from './db.js'; // Adjust the path if your db.js is in a different folder
import Product from './Product.js'; // Adjust the path if your model is in a different folder

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Connect to MongoDB
connectDB();

// Define the /products endpoint to fetch all products
app.get('/products', async (req, res) => {
    try {
        const products = await Product.find(); // Fetch all products

        if (products.length === 0) {
            return res.status(404).json({ message: "No products found" });
        }

        res.json(products); // Send products as a JSON response
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

// Start the server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

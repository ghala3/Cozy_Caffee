import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
//import Product from "./Product.js"; 
import { Product, User } from "./config.js";
import path from "path"; 
import { fileURLToPath } from "url";
//import collection from "./config.js"; 
import bcrypt from 'bcrypt';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;
const MONGOURL = process.env.MONGO_URL;

if (!MONGOURL) {
    console.error("Error: MONGO_URL is not defined in .env file");
    process.exit(1);
}

// Connect to MongoDB and start server
mongoose.connect(MONGOURL, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log("MongoDB connected");
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch(err => console.error("MongoDB connection error:", err));


app.post("/addProduct", async (req, res) => {
    const sampleProducts = [
        { name: "Product A", price: "10" },
        { name: "Product B", price: "20" },
        ];
    
        try {
            const result = await Product.insertMany(sampleProducts);
            console.log('Inserted products:', result); // Log the inserted products
            res.json({ message: "Sample products added", result });
        } catch (error) {
            console.error('Error adding products:', error);
            res.status(500).json({ message: "Error adding products" });
        }
        });
    

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));

// Set EJS as view engine and configure views directory
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


// Route to get products
app.get("/getProducts", async (req, res) => {
    try {
        const products = await Product.find();
        console.log(products);

        if (!products.length) {
            console.log('No products found');
            return res.status(404).json({ message: 'No products found' });
        }
        console.log('Products found:', products); // Debug log
        res.json(products);
        
    } catch (error) {
        console.error('Error fetching products:', error.message); // Debug log for error
        res.status(500).json({ message: error.message });
    }
});

// Route for signup page
app.get("/signup", (req, res) => {
    res.render("signup");
});

// Route for login page
app.get("/login", (req, res) => {
    res.render("login");
});

// Register User
app.post("/signup", async (req, res) => {
    try {
        const data = {
            name: req.body.username,
            password: req.body.password
        };

        // Check if the username already exists
        const existingUser = await collection.findOne({ name: data.name });
        if (existingUser) {
            return res.send('User already exists. Please choose a different username.');
        }

        // Hash the password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(data.password, saltRounds);

        data.password = hashedPassword; // Replace original password with hashed password
        const userdata = await collection.insertMany(data);
        console.log(userdata);
        res.send('User registered successfully');
    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).send('Server error');
    }
});

// Login User
app.post("/login", async (req, res) => {
    try {
        const check = await collection.findOne({ name: req.body.username });
        if (!check) {
            return res.send("Username not found");
        }

        // Compare hashed password with plaintext password
        const isPasswordMatch = await bcrypt.compare(req.body.password, check.password);
        if (!isPasswordMatch) {
            return res.send("Incorrect password");
        }

        res.render("home");
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).send("Server error");
    }
});


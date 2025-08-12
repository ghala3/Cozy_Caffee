
import mongoose from "mongoose";

// Define the Product schema
const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: false,
    },
    price: {
        type: String,
        required: false,
    },
    image: { 
        type: String,
        required: false, 
    }
});


const Product = mongoose.model("Product", ProductSchema, "Products"); 

export default Product;

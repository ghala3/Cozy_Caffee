import mongoose from 'mongoose';
import Product from './Product.js';
const connect = mongoose.connect("mongodb://localhost:27017/mydb");
//mongodb://localhost:27017/


connect.then(() => {
    console.log("Database Connected Successfully");
})
.catch(() => {
    console.log("Database cannot be Connected");
})


const UserSchema = new mongoose.Schema({
    name: {
        type:String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

const User = new mongoose.model("User", UserSchema);

export { Product, User };

import mongoose from 'mongoose';

const uri = "mongodb://localhost:27017/mydb"; 

const connectDB = async () => {
    try {
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("Database Connected Successfully");
    } catch (err) {
        console.error("Database connection error:", err);
        process.exit(1); 
    }
};

export default connectDB;

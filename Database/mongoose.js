import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/hotel_users');
        console.log("MongoDB Connected");  

    } catch (err) {
        console.log('MongoDB connection failed:', err);
       
    }
};

connectDB();
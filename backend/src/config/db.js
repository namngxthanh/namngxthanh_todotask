import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_CONNECTION_STRING);
        console.log("Connect database Successfully!");
    } catch (error) {
        console.error("Connect to database Fail", error);
        process.exit(1); //exit when error
    }
};

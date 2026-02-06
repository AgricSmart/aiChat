import mongoose from "mongoose";

const dbConnect = async () => {
    try {
        console.log("Attempting to connect to MongoDB...");
        
        const uri = process.env.MONGO_URI || process.env.MONGODB_URI;
        
        if (!uri) {
            console.error("MongoDB URI is missing from environment variables!");
            throw new Error("MongoDB URI is not defined in environment variables");
        }
        
        console.log(`Using URI: ${uri}`);
        
        // Set strict timeout options
        const options = {
            serverSelectionTimeoutMS: 5000,  // 5 seconds timeout
            connectTimeoutMS: 10000,         // 10 seconds timeout
            socketTimeoutMS: 45000           // 45 seconds timeout
        };
        
        // Add a manual timeout to prevent hanging indefinitely
        const connectionPromise = mongoose.connect(uri, options);
        
        // Set a timeout of 15 seconds
        const timeoutPromise = new Promise((_, reject) => {
            setTimeout(() => {
                reject(new Error('MongoDB connection timeout after 15 seconds'));
            }, 15000);
        });
        
        // Race the connection promise against the timeout
        await Promise.race([connectionPromise, timeoutPromise]);
        console.log("MongoDB connected successfully");
        
        return;
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        console.error("Full error details:", {
            name: error.name,
            message: error.message,
            code: error.code || 'N/A'
        });
        throw error;
    }
};

export default dbConnect;

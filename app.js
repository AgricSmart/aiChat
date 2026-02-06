import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

import morgan from "morgan";
import cors from "cors";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import logger from "./src/config/logger/logger-debug.js";
//import rollbarClient from "./src/config/logger/rollbar.js";
import notFoundMiddleware from "./src/middleware/not-found.js";
import errorHandler from "./src/errors/error-handler.js";
import router from "./src/routes/routes.js";


const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.use(express.json());

app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: "Too many requests from this IP, please try again later."
}));

console.log("Starting the server...");
// Comment out this line to see if it's causing issues
// rollbarClient.log("info", "Starting the server...");

// Define your routes FIRST
app.get('/', (req, res) => {
    res.status(200).json({ message: 'Server is running!' });
});

// THEN add the 404 middleware (after all routes)

app.use(router);
app.use(notFoundMiddleware);

// Error handler should be last
app.use(errorHandler);

const PORT = process.env.PORT || 8000;

// Connect to MongoDB directly (using the approach that works in simple-test.js)
console.log("About to connect to MongoDB...");
const uri = process.env.MONGO_URI || process.env.MONGODB_URI;

mongoose.connect(uri, { 
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 10000
})
.then(() => {
    console.log("MongoDB connected successfully");
    logger.info("MongoDB connected successfully");
    
    // Start server after successful connection
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
        logger.info(`Server is running on port ${PORT}`);
    });
})
.catch(error => {
    console.error("Failed to connect to MongoDB:", error.message);
    logger.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
});


import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();

// Basic middleware
app.use(express.json());

// Basic route
app.get('/', (req, res) => {
    res.status(200).json({ message: 'Server is running!' });
});

const PORT = process.env.PORT || 6000;

console.log("Starting minimal server...");
console.log("About to connect to MongoDB...");

const uri = process.env.MONGO_URI || process.env.MONGODB_URI;

// Use the same connection approach that works in simple-test.js
mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log("MongoDB connected successfully");
    
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch(error => {
    console.error("Failed to connect to MongoDB:", error.message);
    process.exit(1);
  }); 
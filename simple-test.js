import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

console.log('Starting test...');
const uri = process.env.MONGO_URI || process.env.MONGODB_URI;

if (!uri) {
  console.error('No MongoDB URI found in environment');
  process.exit(1);
}

console.log(`Connecting to: ${uri}`);

mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log('Connected to MongoDB!');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Connection failed:', err.message);
    process.exit(1);
  }); 
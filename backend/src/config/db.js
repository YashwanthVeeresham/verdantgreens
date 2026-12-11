import mongoose from 'mongoose';

const uri = process.env.MONGO_URI || process.env.MONGODB_URI;

if (!uri) {
  throw new Error('Missing MONGO_URI environment variable');
}

export async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB via Mongoose:', mongoose.connection.name);
  return mongoose.connection;
}

export default mongoose.connection;
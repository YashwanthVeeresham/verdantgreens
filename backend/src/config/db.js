import mongoose from 'mongoose';

export const connectDB = async () => {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is required. Configure backend/.env from backend/.env.example.');
  const conn = await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  console.log(`MongoDB connected to ${conn.connection.name}`);
  return conn;
};

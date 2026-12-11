import { MongoClient } from 'mongodb';

const uri = process.env.MONGO_URI || process.env.MONGODB_URI;

if (!uri) {
  throw new Error('Missing MONGO_URI environment variable');
}

const client = new MongoClient(uri);
let dbInstance = null;

export async function connectDB() {
  if (dbInstance) {
    return dbInstance;
  }

  await client.connect();
  dbInstance = client.db();
  console.log('Connected to MongoDB:', dbInstance.databaseName);
  return dbInstance;
}

export function getDB() {
  if (!dbInstance) {
    throw new Error('Database not initialized. Call connectDB() first.');
  }
  return dbInstance;
}

export default client;
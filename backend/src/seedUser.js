import crypto from 'node:crypto';
import { promisify } from 'node:util';
import mongoose from 'mongoose';
import './config/loadEnv.js';
import { connectDB } from './config/db.js';
import User from './models/User.js';

const scrypt = promisify(crypto.scrypt);

async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const key = await scrypt(password, salt, 64);
  return `${salt}:${key.toString('hex')}`;
}

async function seedUser() {
  const name = process.env.DEFAULT_USER_NAME?.trim();
  const email = process.env.DEFAULT_USER_EMAIL?.trim().toLowerCase();
  const password = process.env.DEFAULT_USER_PASSWORD;

  if (!name || name.length < 2 || name.length > 100) {
    throw new Error('DEFAULT_USER_NAME must be between 2 and 100 characters.');
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Set a valid DEFAULT_USER_EMAIL before provisioning the user.');
  }
  if (!password || password.length < 10 || password.length > 128 || password.startsWith('REPLACE_WITH_')) {
    throw new Error('Set a unique DEFAULT_USER_PASSWORD between 10 and 128 characters before provisioning the user.');
  }

  await connectDB();
  const existingUser = await User.findOne({ email }).select('_id');
  if (existingUser) {
    console.log('User already exists; no changes made.');
    return;
  }

  await User.create({ name, email, passwordHash: await hashPassword(password) });
  console.log('Default customer user created.');
}

seedUser()
  .catch((error) => {
    console.error(`Default user provisioning failed: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());

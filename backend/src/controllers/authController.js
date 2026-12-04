import crypto from 'node:crypto';
import { promisify } from 'node:util';
import User from '../models/User.js';
import { clearSessionCookie, setSessionCookie } from '../middleware/auth.js';

const scrypt = promisify(crypto.scrypt);
const passwordHash = async (password) => {
  const salt = crypto.randomBytes(16).toString('hex');
  const key = await scrypt(password, salt, 64);
  return `${salt}:${key.toString('hex')}`;
};
const verifyPassword = async (password, stored) => {
  const [salt, key] = (stored || '').split(':');
  if (!salt || !key) return false;
  const actual = await scrypt(password, salt, 64);
  const expected = Buffer.from(key, 'hex');
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
};
const publicUser = (user) => ({ id: String(user._id), name: user.name, email: user.email || '', phone: user.phone || '' });

export const register = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const cleanPhone = typeof phone === 'string' ? phone.replace(/\s/g, '') : '';
    if (cleanName.length < 2 || typeof password !== 'string' || password.length < 10 || password.length > 128 || (!cleanEmail && !cleanPhone)) return res.status(400).json({ success: false, message: 'Enter your name, a valid email or phone, and a password between 10 and 128 characters.' });
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return res.status(400).json({ success: false, message: 'Enter a valid email address.' });
    if (cleanPhone && !/^\+?[0-9]{10,15}$/.test(cleanPhone)) return res.status(400).json({ success: false, message: 'Enter a valid phone number.' });
    const user = await User.create({ name: cleanName, email: cleanEmail || undefined, phone: cleanPhone || undefined, passwordHash: await passwordHash(password) });
    setSessionCookie(res, user._id, req.body.remember !== false);
    return res.status(201).json({ success: true, user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ success: false, message: 'An account already exists for that email or phone.' });
    console.error('Registration failed:', error.message);
    return res.status(500).json({ success: false, message: 'Could not create your account right now.' });
  }
};

export const login = async (req, res) => {
  const identifier = typeof req.body.identifier === 'string' ? req.body.identifier.trim() : '';
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  if (!identifier || identifier.length > 254 || !password || password.length > 128) return res.status(400).json({ success: false, message: 'Enter your account email or phone and password.' });
  const query = identifier.includes('@') ? { email: identifier.toLowerCase() } : { phone: identifier.replace(/\s/g, '') };
  const user = await User.findOne(query).select('+passwordHash');
  if (!user || !(await verifyPassword(password, user.passwordHash))) return res.status(401).json({ success: false, message: 'Email/phone or password is incorrect.' });
  setSessionCookie(res, user._id, req.body.remember !== false);
  return res.json({ success: true, user: publicUser(user) });
};

export const logout = (_req, res) => { clearSessionCookie(res); res.json({ success: true }); };
export const currentUser = (req, res) => res.json({ success: true, user: publicUser(req.user) });

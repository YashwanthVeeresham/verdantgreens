import crypto from 'node:crypto';
import User from '../models/User.js';

const cookieName = 'verdant_session';
const secret = () => process.env.APP_SESSION_SECRET;
const sign = (value) => crypto.createHmac('sha256', secret()).update(value).digest('base64url');
const cookiePolicy = process.env.NODE_ENV === 'production' ? 'SameSite=None; Secure' : 'SameSite=Lax';

export const setSessionCookie = (res, userId, remember = true) => {
  const payload = Buffer.from(JSON.stringify({ sub: String(userId), exp: Date.now() + (remember ? 30 * 86400000 : 12 * 60 * 60 * 1000) })).toString('base64url');
  const token = `${payload}.${sign(payload)}`;
  res.setHeader('Set-Cookie', `${cookieName}=${token}; HttpOnly; ${cookiePolicy}; Path=/${remember ? '; Max-Age=2592000' : ''}`);
};

export const clearSessionCookie = (res) => res.setHeader('Set-Cookie', `${cookieName}=; HttpOnly; ${cookiePolicy}; Path=/; Max-Age=0`);


const normalizeOrigin = (origin) =>
  String(origin || '')
    .trim()
    .replace(/\/+$/, '')
    .toLowerCase();

const trustedOrigins = (
  process.env.CORS_ORIGINS ||
  [
    'https://verdantnaturalfarms.com',
    'https://www.verdantnaturalfarms.com',
    'http://localhost:5173',
  ].join(',')
)
  .split(',')
  .map(normalizeOrigin)
  .filter(Boolean);

export const requireTrustedOrigin = (req, res, next) => {
  const requestOrigin = normalizeOrigin(req.get('origin'));

  if (requestOrigin && trustedOrigins.includes(requestOrigin)) {
    return next();
  }

  console.warn('Blocked trusted-origin request:', req.get('origin') || '(missing)');

  return res.status(403).json({
    success: false,
    message: 'Request origin is not allowed.',
  });
};


const unauthorized = (res, message, clearCookie = false) => {
  if (clearCookie) clearSessionCookie(res);
  return res.status(401).json({ success: false, message });
};

export const createRequireAuth = (findUser) => async (req, res, next) => {
  const token = (req.headers.cookie || '').split(';').map((part) => part.trim()).find((part) => part.startsWith(`${cookieName}=`))?.slice(cookieName.length + 1);
  if (!token) return unauthorized(res, 'Sign in to view your orders.');

  let data;
  try {
    const parts = token.split('.');
    if (parts.length !== 2 || !parts[0] || !parts[1]) return unauthorized(res, 'Session is invalid. Please sign in again.', true);
    const [payload, signature] = parts;
    const expected = Buffer.from(sign(payload));
    const provided = Buffer.from(signature);
    if (expected.length !== provided.length || !crypto.timingSafeEqual(expected, provided)) return unauthorized(res, 'Session is invalid. Please sign in again.', true);
    data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    if (!data.sub || !Number.isFinite(data.exp) || data.exp < Date.now()) return unauthorized(res, 'Session expired. Please sign in again.', true);
  } catch {
    return unauthorized(res, 'Session is invalid. Please sign in again.', true);
  }

  let user;
  try {
    user = await findUser(data.sub);
  } catch (error) {
    return next(error);
  }
  if (!user) return unauthorized(res, 'Session is invalid. Please sign in again.', true);
  req.user = user;
  return next();
};

export const requireAuth = createRequireAuth((id) => User.findById(id).select('_id name email phone'));

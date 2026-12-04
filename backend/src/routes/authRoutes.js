import express from 'express';
import { currentUser, login, logout, register } from '../controllers/authController.js';
import { requireAuth, requireTrustedOrigin } from '../middleware/auth.js';
import { rateLimit } from 'express-rate-limit';

const router = express.Router();
const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
const signInLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: 'draft-7', legacyHeaders: false, message: { success: false, message: 'Too many sign-in attempts. Please try again in 15 minutes.' } });
router.post('/register', requireTrustedOrigin, signInLimiter, asyncRoute(register));
router.post('/login', requireTrustedOrigin, signInLimiter, asyncRoute(login));
router.post('/logout', requireTrustedOrigin, logout);
router.get('/me', requireAuth, currentUser);
export default router;

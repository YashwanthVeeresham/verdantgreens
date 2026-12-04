import express from 'express';
import { createOrder, verifyPayment } from '../controllers/orderController.js';
import { requireAuth, requireTrustedOrigin } from '../middleware/auth.js';
import Order from '../models/Order.js';
import mongoose from 'mongoose';
import { getCouponRule, orderOwnerQuery } from '../services/orderRules.js';

const router = express.Router();
const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

router.post('/checkout', requireTrustedOrigin, requireAuth, asyncRoute(createOrder));
router.post('/coupons/validate', asyncRoute(async (req, res) => {
  const code = typeof req.body?.code === 'string' ? req.body.code.trim().toUpperCase() : '';
  const subtotal = req.body?.subtotal;
  const result = getCouponRule(code, subtotal);
  if (result.error) return res.status(400).json({ success: false, message: result.error });
  return res.json({ success: true, data: { code, rate: result.coupon.rate, minSubtotal: result.coupon.minSubtotal, label: result.coupon.label } });
}));
router.post('/verify-payment', requireTrustedOrigin, requireAuth, asyncRoute(verifyPayment));
router.get('/', requireAuth, async (req, res, next) => {
  try {
    const orders = await Order.find(orderOwnerQuery(req.user._id)).sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) { next(error); }
});
router.get('/:id', requireAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ success: false, message: 'Order not found.' });
    const order = await Order.findOne(orderOwnerQuery(req.user._id, req.params.id)).lean();
    if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });
    res.json({ success: true, data: order });
  } catch (error) { next(error); }
});

export default router;

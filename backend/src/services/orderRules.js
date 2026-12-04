import { COUPONS } from '../config/coupons.js';

const BOXES = Object.freeze({ petite: { price: 349, capacity: 3 }, pro: { price: 549, capacity: 5 }, chef: { price: 799, capacity: 8 } });
const BOX_RATES = Object.freeze({ weekly: 0.85, biweekly: 0.9 });
export const SHIPPING_THRESHOLD = 399;
export const SHIPPING_FEE = 49;

export const validateOrderItems = (items) => {
  if (!Array.isArray(items) || items.length === 0 || items.length > 30) return 'Your cart must contain between 1 and 30 items.';
  const seen = new Set();
  for (const item of items) {
    if (!item || !Number.isSafeInteger(item.qty) || item.qty < 1 || item.qty > 20) return 'Each item quantity must be a whole number between 1 and 20.';
    const key = item.type === 'box' ? `box:${item.boxSize}:${item.frequency}` : `product:${item.productId}`;
    if (seen.has(key)) return 'Remove duplicate cart lines and try again.';
    seen.add(key);
    if (item.type === 'box') {
      if (!BOXES[item.boxSize] || !BOX_RATES[item.frequency] || !Array.isArray(item.productIds) || item.productIds.length !== BOXES[item.boxSize].capacity || new Set(item.productIds).size !== item.productIds.length) return 'One of your harvest boxes is invalid. Please rebuild it.';
    } else if (item.type || typeof item.productId !== 'string' || !item.productId || item.productId.length > 100) return 'A product in your cart is invalid.';
  }
  return null;
};

export const getCouponRule = (code, subtotal) => {
  const coupon = typeof code === 'string' ? COUPONS[code.trim().toUpperCase()] : null;
  if (!coupon) return { error: 'This coupon code is not valid.' };
  if (!Number.isSafeInteger(subtotal) || subtotal < coupon.minSubtotal) return { error: `${code.trim().toUpperCase()} requires a subtotal of at least ₹${coupon.minSubtotal}.` };
  return { coupon };
};

export const calculateOrderTotals = (subtotal, couponCode = null) => {
  const rule = couponCode ? getCouponRule(couponCode, subtotal) : { coupon: null };
  if (rule.error) return rule;
  const discount = rule.coupon ? Math.round(subtotal * rule.coupon.rate) : 0;
  const shippingFee = subtotal > SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  return { coupon: rule.coupon, discount, shippingFee, finalAmount: subtotal - discount + shippingFee };
};

export const canReserveStock = (product, qty) => Boolean(product?.isAvailable && Number.isSafeInteger(product.stock) && product.stock >= qty);

export const orderOwnerQuery = (customerId, orderId) => ({ customerId, ...(orderId ? { _id: orderId } : {}) });

export const BOX_PRICING = BOXES;
export const BOX_FREQUENCY_RATES = BOX_RATES;

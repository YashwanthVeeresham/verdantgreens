import crypto from 'node:crypto';
import mongoose from 'mongoose';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { BOX_PRICING, BOX_FREQUENCY_RATES, calculateOrderTotals, canReserveStock, validateOrderItems } from '../services/orderRules.js';

const validateCustomer = (customer, user) => {
  const name = typeof customer?.name === 'string' ? customer.name.trim() : '';
  const phone = typeof customer?.phone === 'string' ? customer.phone.trim() : '';
  const street = typeof customer?.address?.street === 'string' ? customer.address.street.trim() : '';
  const locality = typeof customer?.address?.locality === 'string' ? customer.address.locality.trim() : '';
  const pincode = typeof customer?.address?.pincode === 'string' ? customer.address.pincode.trim() : '';
  if (!name || !phone || !street || !locality || !pincode) {
    const error = new Error('Enter a valid name, phone number, delivery address, locality, and serviceable pincode.');
    error.status = 400;
    throw error;
  }
  return { name, phone, email: user.email || undefined, address: { street, locality, pincode } };
};

const resolveProduct = async (identifier, session) => {
  if (typeof identifier !== 'string' || identifier.length > 100) return null;
  const query = mongoose.isValidObjectId(identifier) ? { _id: identifier } : { sku: identifier };
  return Product.findOne(query).session(session);
};

export const createOrder = async (req, res, next) => {
  const { items, coupon, deliverySlot = 'morning_6_30_to_9_00', paymentMethod = 'upi' } = req.body || {};
  const itemsError = validateOrderItems(items);
  if (itemsError) return res.status(400).json({ success: false, message: itemsError });
  if (!['morning_6_30_to_9_00', 'afternoon_12_00_to_2_00', 'evening_5_00_to_7_00'].includes(deliverySlot)) return res.status(400).json({ success: false, message: 'The selected delivery slot is not available.' });
  if (!['upi', 'card', 'cod'].includes(paymentMethod)) return res.status(400).json({ success: false, message: 'The selected payment method is not available.' });
  const customer = (() => { try { return validateCustomer(req.body.customer, req.user); } catch (error) { return error; } })();
  if (customer instanceof Error) return res.status(customer.status || 400).json({ success: false, message: customer.message });
  const couponCode = typeof coupon === 'string' && coupon.trim() ? coupon.trim().toUpperCase() : null;


  const session = await mongoose.startSession();
  let persisted;
  try {
    await session.withTransaction(async () => {
      let subtotal = 0;
      const resolvedItems = [];
      for (const item of items) {
        if (item.type === 'box') {
          const box = BOX_PRICING[item.boxSize];
          const price = Math.round(box.price * BOX_FREQUENCY_RATES[item.frequency]);
          const selectedProducts = [];
          for (const id of item.productIds) selectedProducts.push(await resolveProduct(id, session));
          if (selectedProducts.some((product) => !canReserveStock(product, item.qty))) {
            const error = new Error('A product in your harvest box is no longer available. Please update your selection.'); error.status = 409; throw error;
          }
          for (const product of selectedProducts) {
            const updated = await Product.findOneAndUpdate({ _id: product._id, isAvailable: true, stock: { $gte: item.qty } }, { $inc: { stock: -item.qty } }, { new: true, session });
            if (!updated) { const error = new Error(`${product.name} is out of stock.`); error.status = 409; throw error; }
          }
          subtotal += price * item.qty;
          resolvedItems.push({ name: `${box.capacity}-variety ${item.boxSize} box (${item.frequency})`, productIds: selectedProducts.map((product) => product._id), price, qty: item.qty });
          continue;
        }
        const product = await resolveProduct(item.productId, session);
        if (!product || !product.isAvailable) { const error = new Error('A product in your cart is unavailable.'); error.status = 409; throw error; }
        if (!canReserveStock(product, item.qty)) { const error = new Error(`${product.name} does not have enough stock.`); error.status = 409; throw error; }
        const updated = await Product.findOneAndUpdate({ _id: product._id, isAvailable: true, stock: { $gte: item.qty } }, { $inc: { stock: -item.qty } }, { new: true, session });
        if (!updated) { const error = new Error(`${product.name} does not have enough stock.`); error.status = 409; throw error; }
        subtotal += product.price * item.qty;
        resolvedItems.push({ product: product._id, name: product.name, price: product.price, qty: item.qty });
      }
      const totals = calculateOrderTotals(subtotal, couponCode);
      if (totals.error) { const error = new Error(totals.error); error.status = 400; throw error; }
      const discount = totals.discount;
      const shippingFee = totals.shippingFee;
      const finalAmount = totals.finalAmount;
      const order = new Order({ customerId: req.user._id, customer, items: resolvedItems, deliverySlot, subtotal, discount, shippingFee, finalAmount, couponApplied: couponCode, paymentMethod, paymentStatus: paymentMethod === 'cod' ? 'cod' : 'pending' });
      await order.save({ session });
      persisted = order;
    });
    return res.status(201).json({ success: true, data: persisted.toObject(), orderId: String(persisted._id), finalAmount: persisted.finalAmount });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ success: false, message: error.message });
    return next(error);
  } finally { await session.endSession(); }
};

export const verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body || {};
  const order = await Order.findOne({ _id: orderId, customerId: req.user._id });
  if (!order || !order.razorpayOrderId || order.razorpayOrderId !== razorpay_order_id || !process.env.RAZORPAY_KEY_SECRET) return res.status(404).json({ success: false, message: 'Payment order not found.' });
  const expected = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest();
  const supplied = Buffer.from(String(razorpay_signature || ''), 'hex');
  if (expected.length !== supplied.length || !crypto.timingSafeEqual(expected, supplied)) return res.status(400).json({ success: false, message: 'Payment signature could not be verified.' });
  order.paymentStatus = 'paid'; order.razorpayPaymentId = razorpay_payment_id; await order.save();
  return res.json({ success: true, data: order });
};

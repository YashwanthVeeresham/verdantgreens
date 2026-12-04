import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateOrderTotals, canReserveStock, getCouponRule, orderOwnerQuery, validateOrderItems } from '../src/services/orderRules.js';
import { createRequireAuth, setSessionCookie } from '../src/middleware/auth.js';

process.env.APP_SESSION_SECRET = 'test-only-session-secret-at-least-32-characters';

test('unauthenticated order request is rejected with 401', async () => {
  const middleware = createRequireAuth(async () => ({ _id: 'user-id' }));
  const response = { statusCode: 200, status(code) { this.statusCode = code; return this; }, json(value) { this.body = value; } };
  let advanced = false;
  await middleware({ headers: {} }, response, () => { advanced = true; });
  assert.equal(response.statusCode, 401);
  assert.equal(advanced, false);
});

test('verified session attaches the server-resolved user, never a request user id', async () => {
  const user = { _id: '64b000000000000000000001', name: 'Customer' };
  const response = { setHeader(name, value) { this.cookie = value; } };
  setSessionCookie(response, user._id);
  const cookie = response.cookie.split(';')[0];
  let lookedUp;
  const middleware = createRequireAuth(async (id) => { lookedUp = id; return user; });
  const req = { headers: { cookie }, body: { customerId: 'attacker-id' } };
  let advanced = false;
  await middleware(req, {}, () => { advanced = true; });
  assert.equal(advanced, true);
  assert.equal(lookedUp, user._id);
  assert.equal(req.user, user);
});

test('tampered session is rejected', async () => {
  const response = { setHeader(_name, value) { this.cookie = value; } };
  setSessionCookie(response, '64b000000000000000000001');
  const token = response.cookie.split(';')[0].replace(/.$/, 'x');
  const middleware = createRequireAuth(async () => ({ _id: 'user-id' }));
  const result = { statusCode: 200, status(code) { this.statusCode = code; return this; }, json(value) { this.body = value; }, setHeader(name, value) { this[name] = value; } };
  await middleware({ headers: { cookie: token } }, result, () => assert.fail('tampered session must not authenticate'));
  assert.equal(result.statusCode, 401);
  assert.match(result['Set-Cookie'], /Max-Age=0/);
});

test('user database lookup failures are forwarded instead of misreported as 401', async () => {
  const response = { statusCode: 200, status(code) { this.statusCode = code; return this; }, json(value) { this.body = value; } };
  const cookieResponse = { setHeader(_name, value) { this.cookie = value; } };
  setSessionCookie(cookieResponse, '64b000000000000000000001');
  const databaseError = new Error('database unavailable');
  const middleware = createRequireAuth(async () => { throw databaseError; });
  let forwarded;
  await middleware({ headers: { cookie: cookieResponse.cookie.split(';')[0] } }, response, (error) => { forwarded = error; });
  assert.equal(forwarded, databaseError);
  assert.equal(response.statusCode, 200);
});

test('order queries are always scoped to the authenticated customer', () => {
  assert.deepEqual(orderOwnerQuery('customer-a'), { customerId: 'customer-a' });
  assert.deepEqual(orderOwnerQuery('customer-a', 'order-1'), { customerId: 'customer-a', _id: 'order-1' });
});

test('checkout rejects zero, fractional, negative, and excessive quantities', () => {
  for (const qty of [0, -1, 1.5, 21, '2']) assert.match(validateOrderItems([{ productId: 'sku-1', qty }]), /quantity/i);
  assert.equal(validateOrderItems([{ productId: 'sku-1', qty: 2, price: 0 }]), null);
});

test('stock reservation rejects unavailable and insufficient inventory', () => {
  assert.equal(canReserveStock({ isAvailable: false, stock: 20 }, 1), false);
  assert.equal(canReserveStock({ isAvailable: true, stock: 1 }, 2), false);
  assert.equal(canReserveStock({ isAvailable: true, stock: 2 }, 2), true);
});

test('coupon validation enforces active codes and minimums, totals are server-calculated', () => {
  assert.equal(getCouponRule('NOTREAL', 500).error, 'This coupon code is not valid.');
  assert.match(getCouponRule('MORNING20', 298).error, /299/);
  assert.deepEqual(calculateOrderTotals(500, 'HYD15'), { coupon: { rate: 0.15, minSubtotal: 0, label: '15% OFF' }, discount: 75, shippingFee: 0, finalAmount: 425 });
  assert.deepEqual(calculateOrderTotals(399), { coupon: null, discount: 0, shippingFee: 0, finalAmount: 399 });
  assert.equal(calculateOrderTotals(398).shippingFee, 49);
  assert.equal(calculateOrderTotals(299, 'MORNING20').discount, 60);
});

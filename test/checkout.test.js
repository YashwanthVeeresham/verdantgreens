import test from 'node:test';
import assert from 'node:assert/strict';
import { confirmPersistedCheckout } from '../src/services/checkout.js';
import { buildCheckoutPayload, validateCheckoutProfile } from '../src/services/checkoutPayload.js';
import { calculateTotals } from '../src/utils/pricing.js';

test('free delivery starts at the configured threshold', () => {
  assert.deepEqual(calculateTotals(398), { discount: 0, shipping: 49, total: 447 });
  assert.deepEqual(calculateTotals(399), { discount: 0, shipping: 0, total: 399 });
});

test('checkout validates required delivery details and locality-pincode pairing', () => {
  const valid = { name: 'Customer', phone: '+91 9876543210', street: '12 Green Street', locality: 'Gachibowli', pincode: '500032' };
  assert.equal(validateCheckoutProfile(valid, 'Gachibowli'), null);
  assert.match(validateCheckoutProfile({ ...valid, pincode: '500003' }, 'Gachibowli'), /matching pincode/i);
  assert.match(validateCheckoutProfile({ ...valid, phone: '123' }, 'Gachibowli'), /phone number/i);
  assert.match(validateCheckoutProfile({ ...valid, street: '123' }, 'Gachibowli'), /street address/i);
});

test('checkout payload sends product identifiers and quantities, not client prices', () => {
  const payload = buildCheckoutPayload({ profile: { name: 'Customer', phone: '9876543210', street: 'Long enough address', locality: 'Gachibowli', pincode: '500032' }, cart: [{ id: 'sku-a', price: 1, qty: 2 }], coupon: null });
  assert.deepEqual(payload.items, [{ productId: 'sku-a', qty: 2 }]);
});

test('checkout failure does not clear the cart or publish a confirmation', async () => {
  let successEffects = 0;
  await assert.rejects(confirmPersistedCheckout(async () => { throw new Error('network failed'); }, () => { successEffects += 1; }), /network failed/);
  assert.equal(successEffects, 0);
});

test('an unsuccessful or incomplete API response does not confirm or clear the cart', async () => {
  for (const response of [{ success: false }, { success: true, data: { finalAmount: 123 } }]) {
    let successEffects = 0;
    await assert.rejects(confirmPersistedCheckout(async () => response, () => { successEffects += 1; }));
    assert.equal(successEffects, 0);
  }
});

test('only a persisted server order triggers success effects', async () => {
  const persisted = { _id: 'order-123', finalAmount: 299 };
  let placed = null;
  const result = await confirmPersistedCheckout(async () => ({ success: true, data: persisted }), (order) => { placed = order; });
  assert.equal(result, persisted);
  assert.equal(placed, persisted);
});

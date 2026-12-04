import { useCallback, useMemo, useState } from 'react';
import { BOX_CAPACITIES } from '../constants/config';
import { calculateTotals, getBoxPrice, getCartCount, getCartSubtotal } from '../utils/pricing';
import { getId } from '../utils/filters';
import { validateCouponApi } from '../services/api';

export function useCart() {
  const [cart, setCart] = useState([]);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [appliedCouponDetails, setAppliedCouponDetails] = useState(null);
  const [couponError, setCouponError] = useState(null);

  const addToCart = useCallback((product, quantity = 1) => {
    const id = getId(product);
    setCart((prev) => {
      const existing = prev.find((i) => getId(i) === id);
      if (existing) return prev.map((i) => (getId(i) === id ? { ...i, qty: i.qty + quantity } : i));
      return [...prev, { ...product, id, _id: id, qty: quantity }];
    });
  }, []);

  const updateQty = useCallback((id, delta) => {
    setCart((prev) =>
      prev.map((i) => (getId(i) === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    );
  }, []);

  const addBoxToCart = useCallback(({ boxSize, frequency, items }) => {
    const config = BOX_CAPACITIES[boxSize];
    const id = `box-${boxSize}-${Date.now()}`;
    setCart((prev) => [
      ...prev,
      {
        id,
        _id: id,
        name: `${config.name} (${frequency})`,
        tagline: items.map((c) => c.name.split(' ')[0]).join(', '),
        price: getBoxPrice(boxSize, frequency),
        qty: 1,
        badge: 'Weekly Subscription',
        productType: 'subscriptionBox',
        boxSize,
        frequency,
        productIds: items.map((item) => getId(item))
      }
    ]);
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const applyCoupon = useCallback(
    async (override) => {
      const code = (typeof override === 'string' ? override : couponInput).trim().toUpperCase();
      try {
        const result = await validateCouponApi(code, getCartSubtotal(cart));
        setCouponInput(code);
        setAppliedCoupon(code);
        setAppliedCouponDetails(result.data);
        setCouponError(null);
      } catch (error) {
        setCouponError(error.message);
        setAppliedCoupon(null);
        setAppliedCouponDetails(null);
      }
    },
    [couponInput, cart]
  );

  const totals = useMemo(() => {
    const subtotal = getCartSubtotal(cart);
    return { subtotal, count: getCartCount(cart), ...calculateTotals(subtotal, appliedCouponDetails) };
  }, [cart, appliedCouponDetails]);

  return {
    cart,
    totals,
    couponInput,
    setCouponInput,
    appliedCoupon,
    appliedCouponDetails,
    couponError,
    addToCart,
    updateQty,
    addBoxToCart,
    clearCart,
    applyCoupon
  };
}

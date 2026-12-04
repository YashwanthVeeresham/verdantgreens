export const buildCheckoutPayload = ({ profile, locality, cart, coupon }) => ({
  customer: {
    name: profile.name,
    phone: profile.phone,
    address: {
      street: profile.street,
      locality: profile.locality || locality,
      pincode: profile.pincode
    }
  },
  items: cart.map((item) => ({
    ...(item.productType === 'subscriptionBox'
      ? { type: 'box', boxSize: item.boxSize, frequency: item.frequency, productIds: item.productIds }
      : { productId: item._id || item.id }),
    qty: item.qty
  })),
  coupon: coupon || null,
  deliverySlot: profile.deliverySlot,
  paymentMethod: 'upi'
});

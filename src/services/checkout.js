export async function confirmPersistedCheckout(sendRequest, onPersisted) {
  const response = await sendRequest();
  const order = response?.data;
  if (!response?.success || !order?._id || !Number.isFinite(order.finalAmount)) {
    throw new Error('The server did not confirm a saved order. Your basket is unchanged.');
  }
  onPersisted(order);
  return order;
}

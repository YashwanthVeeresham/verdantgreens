import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchOrdersApi } from '../services/api';

export function useOrders(authUser) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    if (!authUser?.id) { setOrders([]); setLoading(false); setError(null); return; }
    setLoading(true);
    setError(null);
    try {
      setOrders(await fetchOrdersApi());
    } catch (err) {
      console.warn('Orders fetch error:', err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [authUser?.id]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const totalRevenue = useMemo(() => orders.reduce((sum, o) => sum + (o.finalAmount || 0), 0), [orders]);

  const userOrders = useMemo(
    () =>
      orders.filter(
        (o) =>
          String(o.customerId) === authUser?.id
      ),
    [orders, authUser?.id]
  );

  return { orders, userOrders, totalRevenue, loading, error, refresh };
}

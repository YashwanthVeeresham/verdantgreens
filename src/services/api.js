
import { API_BASE_URL } from '../constants/config';

export { buildCheckoutPayload } from './checkoutPayload';

export class ApiError extends Error {
  constructor(message, status = 0, code = 'API_ERROR') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

async function request(path, options = {}) {
  let res;

  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      credentials: 'include',
      ...options,
    });
  } catch {
    throw new ApiError(
      'Could not reach the server. Check your connection and try again.',
      0,
      'NETWORK_ERROR'
    );
  }

  if (res.status === 204) return null;

  const contentType = res.headers.get('content-type') || '';
  let data = null;

  if (contentType.includes('application/json')) {
    try {
      data = await res.json();
    } catch {
      throw new ApiError(
        'The server returned an unreadable response.',
        res.status,
        'INVALID_RESPONSE'
      );
    }
  } else {
    const body = await res.text().catch(() => '');

    if (body.trim()) {
      throw new ApiError(
        'The server returned an unexpected response.',
        res.status,
        'INVALID_RESPONSE'
      );
    }
  }

  if (!res.ok || data?.success === false) {
    throw new ApiError(
      data?.message || `Request failed (${res.status}).`,
      res.status,
      'HTTP_ERROR'
    );
  }

  return data;
}

// ==========================================
// PRODUCTS
// ==========================================

export const fetchProductsApi = async () => {
  const data = await request('/products');

  if (data?.success && data.data?.length > 0) {
    return data.data;
  }

  throw new Error(data?.message || 'Failed to fetch items');
};

// ==========================================
// ORDERS
// ==========================================

export const fetchOrdersApi = async () => {
  const data = await request('/orders');

  if (data?.success && data.data) {
    return data.data;
  }

  throw new Error(data?.message || 'Could not fetch orders list');
};

// ==========================================
// CHECKOUT
// ==========================================

export const checkoutApi = (payload) =>
  request('/orders/checkout', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

// ==========================================
// COUPONS
// ==========================================

export const validateCouponApi = (code, subtotal) =>
  request('/orders/coupons/validate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ code, subtotal }),
  });

// ==========================================
// AUTHENTICATION
// ==========================================

export const registerApi = (payload) =>
  request('/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

export const loginApi = (payload) =>
  request('/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

export const currentUserApi = () =>
  request('/auth/me');

export const logoutApi = () =>
  request('/auth/logout', {
    method: 'POST',
  });

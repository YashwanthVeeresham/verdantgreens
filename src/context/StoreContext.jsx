import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import { useOrders } from '../hooks/useOrders';
import { useUserProfile } from '../hooks/useUserProfile';
import { useCart } from '../hooks/useCart';
import { useReviews } from '../hooks/useReviews';
import { buildCheckoutPayload, checkoutApi, currentUserApi, loginApi, logoutApi, registerApi } from '../services/api';
import { confirmPersistedCheckout } from '../services/checkout';
import { useLocation, useNavigate } from 'react-router-dom';

const StoreContext = createContext(null);
const TAB_PATHS = { home: '/', shop: '/shop', 'box-builder': '/box-builder', health: '/health', farm: '/farm', orders: '/orders', profile: '/profile', about: '/about' };
const PATH_TABS = Object.fromEntries(Object.entries(TAB_PATHS).map(([tab, path]) => [path, tab]));

export function StoreProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const productState = useProducts();
  const profileState = useUserProfile();
  const { profile, updateProfile, signOut: signOutProfile } = profileState;
  const [authUser, setAuthUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState(null);
  const [checkoutError, setCheckoutError] = useState(null);
  const submitLock = useRef(false);
  const authBootstrapStarted = useRef(false);
  const authStateVersion = useRef(0);
  const ordersState = useOrders(authUser);
  const cartState = useCart();
  const { addToCart: addItem, addBoxToCart: addBox, clearCart, cart, appliedCoupon } = cartState;
  const { refresh: refreshOrders } = ordersState;
  const reviewState = useReviews();

  const activeTab = PATH_TABS[location.pathname.replace(/\/$/, '') || '/'] || 'home';
  const setActiveTab = useCallback((tab) => navigate(TAB_PATHS[tab] || '/', { replace: false }), [navigate]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocality, setSelectedLocality] = useState(profileState.profile.locality || 'Gachibowli');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  useEffect(() => {
    if (authBootstrapStarted.current) return;
    authBootstrapStarted.current = true;
    const bootstrapVersion = authStateVersion.current;
    currentUserApi().then((data) => {
      if (authStateVersion.current !== bootstrapVersion) return;
      setAuthUser(data.user);
      updateProfile({ name: data.user.name, email: data.user.email, phone: data.user.phone });
    }).catch((error) => {
      if (authStateVersion.current !== bootstrapVersion) return;
      if (error.status === 401) {
        setAuthUser(null);
        setAuthError(null);
        return;
      }
      setAuthError(error.message);
    }).finally(() => setAuthLoading(false));
  }, [updateProfile]);

  const authenticate = useCallback(async ({ name, identifier, password, remember, isNew }) => {
    setAuthError(null);
    const payload = isNew
      ? { name, email: identifier.includes('@') ? identifier : undefined, phone: identifier.includes('@') ? undefined : identifier, password, remember }
      : { identifier, password, remember };
    try {
      const result = isNew ? await registerApi(payload) : await loginApi(payload);
      authStateVersion.current += 1;
      setAuthUser(result.user);
      updateProfile({ name: result.user.name, email: result.user.email, phone: result.user.phone });
      await refreshOrders();
      return result.user;
    } catch (error) {
      setAuthError(error.message);
      throw error;
    }
  }, [updateProfile, refreshOrders]);

  const signOut = useCallback(async () => {
    try {
      await logoutApi();
      authStateVersion.current += 1;
      setAuthUser(null);
      signOutProfile();
      setActiveTab('home');
      setAuthError(null);
      return true;
    } catch (error) {
      setAuthError(error.message);
      return false;
    }
  }, [signOutProfile, setActiveTab]);

  useEffect(() => {
    if (profile.locality) setSelectedLocality(profile.locality);
  }, [profile.locality]);

  const changeLocality = useCallback(
    (locality) => {
      setSelectedLocality(locality);
      updateProfile({ locality });
    },
    [updateProfile]
  );

  const addToCart = useCallback(
    (product, qty = 1) => {
      addItem(product, qty);
      setIsCartOpen(true);
    },
    [addItem]
  );

  const addBoxToCart = useCallback(
    (args) => {
      addBox(args);
      setIsCartOpen(true);
    },
    [addBox]
  );

  const checkout = useCallback(async () => {
    setCheckoutError(null);
    if (!authUser) {
      setCheckoutError('Sign in to place your order. Your basket will be kept.');
      setIsLoginOpen(true);
      return;
    }
    if (submitLock.current || isSubmitting) return;
    submitLock.current = true;
    setIsSubmitting(true);
    try {
      const payload = buildCheckoutPayload({
        profile,
        locality: selectedLocality,
        cart,
        coupon: appliedCoupon
      });
      await confirmPersistedCheckout(() => checkoutApi(payload), (order) => {
        setPlacedOrder(order);
        clearCart();
      });
      await refreshOrders();
    } catch (err) {
      setCheckoutError(err.message || 'Checkout failed. Your basket is unchanged; please retry.');
    } finally {
      submitLock.current = false;
      setIsSubmitting(false);
    }
  }, [authUser, isSubmitting, profile, selectedLocality, cart, appliedCoupon, clearCart, refreshOrders]);

  const value = useMemo(
    () => ({
      ...productState,
      ...profileState,
      authUser,
      authLoading,
      authError,
      checkoutError,
      authenticate,
      signOut,
      ...cartState,
      ...reviewState,
      orders: ordersState,
      addToCart,
      addBoxToCart,
      activeTab,
      setActiveTab,
      searchQuery,
      setSearchQuery,
      selectedLocality,
      changeLocality,
      isCartOpen,
      setIsCartOpen,
      isLoginOpen,
      setIsLoginOpen,
      selectedProduct,
      setSelectedProduct,
      isSubmitting,
      checkout,
      placedOrder,
      dismissPlacedOrder: () => setPlacedOrder(null)
    }),
    [
      productState,
      profileState,
      authUser,
      authLoading,
      authError,
      checkoutError,
      authenticate,
      signOut,
      cartState,
      reviewState,
      ordersState,
      addToCart,
      addBoxToCart,
      activeTab,
      searchQuery,
      selectedLocality,
      changeLocality,
      isCartOpen,
      isLoginOpen,
      selectedProduct,
      isSubmitting,
      checkout,
      placedOrder
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}

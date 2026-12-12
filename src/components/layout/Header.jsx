import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Home,
  LogIn,
  LogOut,
  MapPin,
  Menu,
  Package,
  Search,
  Shield,
  ShoppingBag,
  User,
  X
} from 'lucide-react';
import logo from '../../../public/logo1.png';
import { useStore } from '../../context/StoreContext';
import { useClickOutside } from '../../hooks/useClickOutside';
import { FREE_SHIPPING_THRESHOLD, LOCALITIES, TABS } from '../../constants/config';

function ProfileMenu() {
  const { profile, orders, setActiveTab, setIsLoginOpen, signOut } = useStore();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useClickOutside(ref, close);

  const name = profile.name || 'Guest';
  const initial = name ? name.charAt(0).toUpperCase() : 'G';

  const go = (tab) => {
    setActiveTab(tab);
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
        title={name}
        className="group relative flex h-9 shrink-0 items-center gap-0.5 rounded-full border border-white/85 bg-[#E3F0E1]/85 px-1 text-xs font-bold text-[#1E462A] ring-1 ring-[#153B2B]/10 backdrop-blur-md transition hover:bg-white hover:ring-2 hover:ring-[#2C6E49]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A] sm:h-10 sm:gap-1.5 sm:pr-2"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1E462A] text-xs font-bold text-[#98E59E] sm:h-7 sm:w-7">
          {initial}
        </span>
        <ChevronDown
          size={13}
          aria-hidden="true"
          className={`h-3 w-3 text-[#285935] transition-transform duration-200 sm:h-[13px] sm:w-[13px] ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute -right-10 z-50 mt-3 w-60 sm:right-0 sm:w-64 overflow-hidden rounded-3xl border border-white/85 bg-white/90 py-2 shadow-[0_24px_60px_-16px_rgba(21,59,43,0.3)] ring-1 ring-[#153B2B]/10 backdrop-blur-xl"
        >
          <div className="mb-1 flex items-center gap-3 border-b border-[#153B2B]/10 px-4 pb-3 pt-2">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1E462A] text-sm font-bold text-[#98E59E]">
              {initial}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#17211A]">{profile.name || 'Guest Farmer'}</p>
              {profile.email && <p className="truncate text-xs text-[#5C6C60]">{profile.email}</p>}
              <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#E3F0E1] px-2 py-0.5 text-[10px] font-semibold text-[#285935]">
                <Shield size={10} aria-hidden="true" />
                <span>{profile.memberTier || 'Morning Member'}</span>
              </div>
            </div>
          </div>

          <div className="space-y-0.5 px-1.5 text-xs">
            <button
              type="button"
              role="menuitem"
              onClick={() => go('profile')}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left font-medium text-[#17211A] transition hover:bg-[#EBF3E8]/80"
            >
              <User size={15} className="text-[#285935]" aria-hidden="true" />
              <span>Profile &amp; Address</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => go('orders')}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left font-medium text-[#17211A] transition hover:bg-[#EBF3E8]/80"
            >
              <span className="flex items-center gap-2.5">
                <Package size={15} className="text-[#285935]" aria-hidden="true" />
                <span>Orders Dashboard</span>
              </span>
              <span className="rounded-full bg-[#E3F0E1] px-2 py-0.5 text-[10px] font-bold text-[#285935]">
                {orders.orders.length}
              </span>
            </button>

            <div className="my-1 border-t border-[#153B2B]/10" />

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setIsLoginOpen(true);
                setOpen(false);
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left font-bold text-[#1E462A] transition hover:bg-[#EBF3E8]/80"
            >
              <LogIn size={15} aria-hidden="true" />
              <span>Login / Signup</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                signOut();
                go('home');
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left font-semibold text-red-600 transition hover:bg-red-50/80"
            >
              <LogOut size={15} aria-hidden="true" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function HubSelect({ value, onChange, className = '', variant = 'pill' }) {
  if (variant === 'strip') {
    return (
      <label className={`inline-flex items-center gap-1.5 text-xs font-medium text-white/85 ${className}`}>
        <MapPin size={12} className="shrink-0 text-[#98E59E]" aria-hidden="true" />
        <span>Delivering to</span>
        <select
          value={value}
          onChange={onChange}
          aria-label="Delivery hub"
          className="cursor-pointer rounded bg-transparent font-bold text-[#98E59E] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#98E59E]"
        >
          {LOCALITIES.map((loc) => (
            <option key={loc} value={loc} className="bg-[#133A29] text-white">
              {loc}
            </option>
          ))}
        </select>
      </label>
    );
  }

  return (
    <label
      className={`flex h-10 items-center gap-1.5 rounded-full border border-white/80 bg-[#E3F0E1]/85 px-3.5 text-xs font-semibold text-[#1E462A] backdrop-blur-md transition focus-within:ring-2 focus-within:ring-[#2C6E49] ${className}`}
    >
      <MapPin size={14} className="shrink-0 text-[#285935]" aria-hidden="true" />
      <span className="sr-only">Delivery hub</span>
      <select
        value={value}
        onChange={onChange}
        aria-label="Delivery hub"
        className="max-w-[120px] cursor-pointer truncate bg-transparent font-bold focus:outline-none"
      >
        {LOCALITIES.map((loc) => (
          <option key={loc} value={loc}>
            {loc}
          </option>
        ))}
      </select>
    </label>
  );
}

function SearchField({ value, onChange, onClear, autoFocus = false, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <Search
        size={15}
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-1/2 z-10 -translate-y-1/2 text-[#5C6C60]"
      />
      <input
        type="text"
        autoFocus={autoFocus}
        value={value}
        onChange={onChange}
        placeholder="Search microgreens, sprouts, power bowls..."
        aria-label="Search products"
        className="h-10 w-full rounded-full border border-white/85 bg-white/80 pl-10 pr-9 text-sm text-[#17211A] placeholder-[#7D8F82] backdrop-blur-md transition focus:border-[#1E462A] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1E462A]/10"
      />
      {value && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#5C6C60] transition hover:bg-[#EBF3E8] hover:text-[#17211A]"
        >
          <X size={15} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default function Header() {
  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    selectedLocality,
    changeLocality,
    setIsCartOpen,
    totals,
    orders
  } = useStore();

  const topRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const amount = [totals.total, totals.grandTotal, totals.subtotal].find((n) => typeof n === 'number');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen && !searchOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = (e) => e.matches && setMenuOpen(false);
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  const isTabActive = (tabId) => activeTab === tabId;

  const goTab = (id) => {
    setActiveTab(id);
    setMenuOpen(false);
  };

  const handleBrandClick = () => {
    setActiveTab('home');
    setMenuOpen(false);
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    if (activeTab !== 'shop') setActiveTab('shop');
  };

  const clearSearch = () => setSearchQuery('');

  return (
    <>
      {/* Top Announcement & Hub Bar */}
      <div className="bg-[#133A29]/95 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[100rem] items-center justify-center md:grid md:grid-cols-3">
          <p className="hidden text-left text-white/75 md:block">
            Free delivery at <span className="font-bold text-[#98E59E]">₹{FREE_SHIPPING_THRESHOLD}</span>+
          </p>
          <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-center text-[11px] sm:text-xs">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#98E59E] opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#98E59E]" />
            </span>
            5:00 AM Harvest <span className="text-white/30">•</span> 6:30–9:00 AM Delivery
          </span>
          <div className="hidden justify-end md:flex">
            <HubSelect variant="strip" value={selectedLocality} onChange={(e) => changeLocality(e.target.value)} />
          </div>
        </div>
      </div>

      {/* Main Floating Glass Header */}
      <header className="pointer-events-none sticky top-0 z-40 px-2 pt-3 sm:px-6">
        <div className="relative mx-auto max-w-[100rem]">
          <div
            className={`pointer-events-auto relative flex min-w-0 items-center justify-between gap-1 rounded-full border border-white/85 px-2.5 sm:gap-3 sm:px-4 ring-1 ring-[#153B2B]/10 backdrop-blur-xl transition-all duration-300 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:gap-3 sm:px-3 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] ${
              scrolled
                ? 'h-[72px] bg-white/90 shadow-[0_16px_38px_-14px_rgba(15,45,32,0.28)]'
                : 'h-20 bg-white/90 shadow-[0_10px_28px_-14px_rgba(15,45,32,0.18)]'
            }`}
          >
            {/* Left Zone: Brand Mark & Wordmark */}
            <button
              type="button"
              onClick={handleBrandClick}
              aria-label="Verdant Natural Farms home, scroll to top"
              className="group relative z-10 flex select-none items-center shrink-0 justify-center gap-1 rounded-full px-0 py-1 transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A] sm:px-1"
            >
              <img
                src={logo}
                alt=""
                className="h-8 w-auto object-contain min-[360px]:h-9 min-[390px]:h-10 sm:h-14 lg:h-10 xl:h-14 min-[1440px]:h-16"
              />
            </button>

            {/* Center Zone: Desktop Nav Pills */}
            <div className="hidden min-w-0 flex-1 items-center justify-center lg:flex">
              <nav
                aria-label="Main"
                className="hidden min-w-0 max-w-full items-center gap-0.5 overflow-x-auto overscroll-x-contain rounded-full border border-white/80 bg-[#F1F6F0]/75 p-1 xl:gap-1.5 backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex"
              >
                {TABS.map((tab) => {
                  const active = isTabActive(tab.id);
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => goTab(tab.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`shrink-0 whitespace-nowrap rounded-full px-2 py-2 text-xs font-semibold xl:px-3.5 min-[1440px]:text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A] ${
                        active
                          ? 'bg-[#1E462A] font-bold text-[#B8F5B1] shadow-xs'
                          : 'text-[#445749] hover:bg-white/85 hover:text-[#17211A]'
                      }`}
                    >
                      {tab.id === 'home' ? (
                        <span className="inline-flex items-center gap-1.5">
                          <Home size={13} className="hidden xl:block" aria-hidden="true" />
                          {tab.label}
                        </span>
                      ) : (
                        tab.label
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Right Zone: Search, Basket Pill, Profile Menu */}
            <div className="flex shrink-0 items-center justify-end gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => {
                  setSearchOpen((o) => !o);
                  setMenuOpen(false);
                }}
                aria-label="Toggle search"
                aria-expanded={searchOpen}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition sm:h-10 sm:w-10 ${
                  searchOpen
                    ? 'border-[#1E462A] bg-[#1E462A] text-white'
                    : 'border-white/80 bg-white/70 text-[#1E462A] hover:bg-white'
                }`}
              >
                {searchOpen ? <X size={16} aria-hidden="true" /> : <Search size={16} aria-hidden="true" />}
              </button>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                aria-label={`Open cart${totals.count > 0 ? `, ${totals.count} items` : ''}`}
                className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-[#1E462A] px-0 text-xs font-bold text-white shadow-xs transition hover:bg-[#14321D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A] focus-visible:ring-offset-1 sm:h-10 sm:w-auto sm:px-3.5 lg:px-3 xl:px-4"
              >
                <ShoppingBag size={15} className="text-[#98E59E]" aria-hidden="true" />
                <span className="hidden md:inline lg:hidden xl:inline">Basket</span>
                {amount > 0 && (
                  <span className="hidden rounded-full bg-white/15 px-1.5 py-0.5 text-xs font-extrabold text-[#B8F5B1] sm:inline-flex lg:hidden xl:inline-flex">
                    ₹{Math.round(amount)}
                  </span>
                )}
                {totals.count > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#98E59E] px-1 text-[10px] font-extrabold text-[#0F2D20] sm:static">
                    {totals.count}
                  </span>
                )}
              </button>

              <ProfileMenu />

              <button
                type="button"
                onClick={() => {
                  setMenuOpen((o) => !o);
                  setSearchOpen(false);
                }}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/75 bg-white/60 text-[#1E462A] transition hover:bg-white sm:h-10 sm:w-10 lg:hidden"
              >
                {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
              </button>
            </div>
          </div>

          {/* Search Dropdown Panel */}
          {searchOpen && (
            <div className="pointer-events-auto absolute inset-x-0 top-full mt-2.5 rounded-3xl border border-white/85 bg-white/90 p-3.5 shadow-[0_24px_60px_-16px_rgba(21,59,43,0.28)] ring-1 ring-[#153B2B]/10 backdrop-blur-xl">
              <SearchField autoFocus value={searchQuery} onChange={handleSearch} onClear={clearSearch} />
            </div>
          )}

          {/* Mobile & Tablet Drawer Panel */}
          {menuOpen && (
            <div
              aria-hidden="true"
              onClick={() => setMenuOpen(false)}
              className="pointer-events-auto fixed inset-0 -z-10 bg-[#0F2D20]/30 lg:hidden"
            />
          )}

          {menuOpen && (
            <nav
              aria-label="Mobile"
              className="pointer-events-auto absolute inset-x-0 top-full mt-2.5 max-h-[calc(100dvh-9rem)] w-full max-w-full overflow-y-auto overscroll-contain rounded-3xl border border-white/85 bg-white p-3.5 shadow-[0_24px_60px_-16px_rgba(21,59,43,0.28)] ring-1 ring-[#153B2B]/10 backdrop-blur-xl lg:hidden"
            >
              <SearchField
                className="mb-3 sm:hidden"
                value={searchQuery}
                onChange={handleSearch}
                onClear={clearSearch}
              />
              <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {TABS.map((tab) => {
                  const active = isTabActive(tab.id);
                  return (
                    <li key={tab.id}>
                      <button
                        type="button"
                        onClick={() => goTab(tab.id)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex w-full items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-semibold transition ${
                          active
                            ? 'bg-[#1E462A] font-bold text-[#B8F5B1]'
                            : 'text-[#445749] hover:bg-white/85 hover:text-[#17211A]'
                        }`}
                      >
                        <span>{tab.label}</span>
                        {active && <span className="h-2 w-2 rounded-full bg-[#98E59E]" />}
                      </button>
                    </li>
                  );
                })}
                <li>
                  <button
                    type="button"
                    onClick={() => goTab('orders')}
                    aria-current={activeTab === 'orders' ? 'page' : undefined}
                    className={`flex w-full items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-semibold transition ${
                      activeTab === 'orders'
                        ? 'bg-[#1E462A] font-bold text-[#B8F5B1]'
                        : 'text-[#445749] hover:bg-white/85 hover:text-[#17211A]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Package
                        size={16}
                        className={activeTab === 'orders' ? 'text-[#98E59E]' : 'text-[#285935]'}
                        aria-hidden="true"
                      />
                      <span>Orders</span>
                    </span>
                    <span className="rounded-full bg-[#E3F0E1] px-2 py-0.5 text-xs font-bold text-[#285935]">
                      {orders.orders.length}
                    </span>
                  </button>
                </li>
              </ul>
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#153B2B]/10 pt-3">
                <span className="text-xs font-semibold text-[#5C6C60]">Delivering to</span>
                <HubSelect value={selectedLocality} onChange={(e) => changeLocality(e.target.value)} />
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
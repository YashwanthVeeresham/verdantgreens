import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  Package,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sprout,
  Truck,
  X
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BOX_CAPACITIES } from '../constants/config';
import { getBoxPrice } from '../utils/pricing';
import { getProductImage } from '../utils/images';
import ResilientImage from '../components/ui/ResilientImage';
import { getId } from '../utils/filters';

const FREQUENCIES = [
  {
    id: 'weekly',
    label: 'Weekly Harvest',
    badge: 'Save 15%',
    note: 'Freshly cut every week on your chosen morning'
  },
  {
    id: 'biweekly',
    label: 'Alternate Weeks',
    badge: 'Save 10%',
    note: 'Delivered every 14 days — pause anytime'
  }
];

function GlassStepCard({ step, title, subtitle, rightSlot, children }) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/75 p-6 shadow-[0_20px_50px_-25px_rgba(15,45,32,0.22)] ring-1 ring-[#153B2B]/10 backdrop-blur-xl sm:p-8">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1E462A] text-xs font-extrabold text-[#B8F5B1] shadow-xs">
            {step}
          </span>
          <div>
            <h2 className="font-serif text-xl font-bold text-[#17211A] sm:text-2xl">{title}</h2>
            {subtitle && <p className="mt-0.5 text-xs text-[#5C6C60]">{subtitle}</p>}
          </div>
        </div>
        {rightSlot}
      </div>
      {children}
    </section>
  );
}

export default function BoxBuilderPage() {
  const { products, addBoxToCart, selectedLocality, setIsCartOpen } = useStore();
  const [boxSize, setBoxSize] = useState('pro');
  const [frequency, setFrequency] = useState('weekly');
  const [selected, setSelected] = useState([]);
  const [addedBanner, setAddedBanner] = useState(false);

  const currentTier = BOX_CAPACITIES[boxSize] || Object.values(BOX_CAPACITIES)[0];
  const capacity = currentTier.count;
  const remaining = Math.max(0, capacity - selected.length);
  const isFull = selected.length === capacity;
  const progressPct = Math.min(100, Math.round((selected.length / capacity) * 100));

  const finalPrice = useMemo(() => getBoxPrice(boxSize, frequency), [boxSize, frequency]);
  const savings = Math.max(0, currentTier.price - finalPrice);

  const handleTierChange = (key) => {
    const nextCap = BOX_CAPACITIES[key].count;
    setBoxSize(key);
    setSelected((prev) => prev.slice(0, nextCap));
  };

  const toggle = (product) => {
    const id = getId(product);
    setSelected((prev) => {
      if (prev.some((p) => getId(p) === id)) {
        return prev.filter((p) => getId(p) !== id);
      }
      return prev.length < capacity ? [...prev, product] : prev;
    });
  };

  const handleAutoFill = () => {
    if (!products.length) return;
    setSelected((prev) => {
      const next = [...prev];
      for (const item of products) {
        if (next.length >= capacity) break;
        if (!next.some((p) => getId(p) === getId(item))) {
          next.push(item);
        }
      }
      return next;
    });
  };

  const handleAddBox = () => {
    if (!isFull) return;
    addBoxToCart({ boxSize, frequency, items: selected });
    setSelected([]);
    setAddedBanner(true);
    setTimeout(() => setAddedBanner(false), 3500);
  };

  return (
    <div className="w-full space-y-10 pb-12">
      {/* Glassy Hero Header */}
      <section className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/75 p-6 shadow-[0_24px_60px_-28px_rgba(15,45,32,0.28)] ring-1 ring-[#153B2B]/10 backdrop-blur-xl sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#E6F3E5]/80 via-white/40 to-[#DDF1DF]/70"
        />
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/75 px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#285935] shadow-2xs backdrop-blur-md">
              <Sparkles size={12} aria-hidden="true" />
              <span>Hyderabad Kitchen Subscription • {selectedLocality || 'Hyderabad'}</span>
            </div>
            <h1 className="font-serif text-3xl font-bold leading-tight text-[#17211A] sm:text-5xl">
              Build Your Weekly <span className="text-[#1F4A2B]">Living Harvest Box</span>
            </h1>
            <p className="text-xs leading-relaxed text-[#4D5C51] sm:text-base">
              Pick your favorite microgreens, sprout bowls, and living wheatgrass trays. Cut at 5:00 AM on your
              delivery morning—skip, swap, or pause anytime.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 text-xs font-semibold text-[#1E462A]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/75 px-3.5 py-2 backdrop-blur-md">
              <Truck size={14} className="text-[#285935]" aria-hidden="true" />
              Free 6:30–9 AM Delivery
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/75 px-3.5 py-2 backdrop-blur-md">
              <ShieldCheck size={14} className="text-[#285935]" aria-hidden="true" />
              Zero Lock-in
            </span>
          </div>
        </div>
      </section>

      {addedBanner && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#2C6E49]/30 bg-[#E3F0E1]/90 px-5 py-3.5 text-xs font-bold text-[#17211A] shadow-sm backdrop-blur-md">
          <span className="flex items-center gap-2">
            <Check size={16} className="text-[#1E462A]" aria-hidden="true" />
            Custom harvest box added to your basket!
          </span>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="rounded-full bg-[#1E462A] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#14321D]"
          >
            View Basket
          </button>
        </div>
      )}

      {/* 2-Column Layout: Builder Steps (Left) + Sticky Box Summary (Right) */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          {/* Step 1: Tier */}
          <GlassStepCard
            step="1"
            title="Choose Box Capacity"
            subtitle="Select how many living punnets or ready-to-eat bowls you want per delivery"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {Object.entries(BOX_CAPACITIES).map(([key, val]) => {
                const active = boxSize === key;
                const isPopular = key === 'pro';
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleTierChange(key)}
                    aria-pressed={active}
                    className={`relative flex flex-col justify-between rounded-3xl border p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A] ${
                      active
                        ? 'border-[#1E462A] bg-[#1E462A] text-white shadow-[0_16px_34px_-16px_rgba(30,70,42,0.65)] -translate-y-0.5'
                        : 'border-[#E2EAE4] bg-white/75 text-[#17211A] ring-1 ring-[#153B2B]/8 hover:border-[#8FA88D] hover:bg-white'
                    }`}
                  >
                    {isPopular && (
                      <span
                        className={`absolute -top-2.5 right-4 rounded-full px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider shadow-2xs ${
                          active ? 'bg-[#98E59E] text-[#0F2D20]' : 'bg-[#1E462A] text-[#B8F5B1]'
                        }`}
                      >
                        Most Popular
                      </span>
                    )}
                    <div>
                      <div className="flex items-center justify-between">
                        <p className="font-serif text-lg font-bold">{val.name}</p>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            active ? 'border-[#98E59E] bg-[#98E59E] text-[#0F2D20]' : 'border-[#B6C9B4]'
                          }`}
                        >
                          {active && <Check size={12} aria-hidden="true" />}
                        </span>
                      </div>
                      <p className={`mt-1 text-xs ${active ? 'text-[#D8F8DC]' : 'text-[#5C6C60]'}`}>
                        {val.count} Fresh Living Punnets / Trays
                      </p>
                    </div>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className={`text-2xl font-extrabold ${active ? 'text-white' : 'text-[#1E462A]'}`}>
                        ₹{val.price}
                      </span>
                      <span className={`text-xs ${active ? 'text-white/70' : 'text-[#7D8F82]'}`}>/ base box</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </GlassStepCard>

          {/* Step 2: Frequency */}
          <GlassStepCard
            step="2"
            title="Select Harvest Cadence"
            subtitle="Lock in recurring subscriber savings on every morning drop"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FREQUENCIES.map((f) => {
                const active = frequency === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFrequency(f.id)}
                    aria-pressed={active}
                    className={`flex items-start justify-between gap-3 rounded-3xl border p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A] ${
                      active
                        ? 'border-[#1E462A] bg-[#E3F0E1]/90 text-[#17211A] ring-2 ring-[#1E462A]/20'
                        : 'border-white/85 bg-white/75 text-[#17211A] ring-1 ring-[#153B2B]/8 hover:bg-white'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Calendar size={15} className="text-[#285935]" aria-hidden="true" />
                        <p className="font-serif text-base font-bold">{f.label}</p>
                      </div>
                      <p className="text-xs text-[#5C6C60]">{f.note}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#1E462A] px-2.5 py-1 text-xs font-bold text-[#B8F5B1]">
                      {f.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </GlassStepCard>

          {/* Step 3: Varieties */}
          <GlassStepCard
            step="3"
            title={`Curate ${capacity} Harvest Varieties`}
            subtitle={
              isFull
                ? 'Your box is packed and ready for checkout'
                : `Pick ${remaining} more ${remaining === 1 ? 'variety' : 'varieties'} to complete your box`
            }
            rightSlot={
              <div className="flex items-center gap-2">
                {!isFull && products.length > 0 && (
                  <button
                    type="button"
                    onClick={handleAutoFill}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/80 px-3.5 py-1.5 text-xs font-bold text-[#1E462A] shadow-2xs backdrop-blur-md transition hover:bg-white"
                  >
                    <Sparkles size={12} className="text-[#285935]" aria-hidden="true" />
                    <span>Auto-Fill Chef&apos;s Mix</span>
                  </button>
                )}
                {selected.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelected([])}
                    className="inline-flex items-center gap-1 rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold text-[#5C6C60] transition hover:bg-white hover:text-[#17211A]"
                  >
                    <RotateCcw size={12} aria-hidden="true" />
                    <span>Clear</span>
                  </button>
                )}
              </div>
            }
          >
            {/* Visual Progress Bar */}
            <div className="mb-5 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#1E462A]">
                  {selected.length} of {capacity} slots filled
                </span>
                <span className="text-[#5C6C60]">{progressPct}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E3F0E1]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2C6E49] to-[#1E462A] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Variety Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {products.map((item) => {
                const isSelected = selected.some((c) => getId(c) === getId(item));
                const disabled = !isSelected && isFull;
                return (
                  <div
                    key={getId(item)}
                    role="button"
                    tabIndex={disabled ? -1 : 0}
                    aria-pressed={isSelected}
                    aria-disabled={disabled}
                    onClick={() => !disabled && toggle(item)}
                    onKeyDown={(e) => {
                      if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        toggle(item);
                      }
                    }}
                    className={`group flex h-full min-w-0 items-center justify-between gap-3 rounded-2xl border p-3 transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A] ${
                      isSelected
                        ? 'border-[#1E462A] bg-[#E3F0E1]/90 shadow-sm'
                        : disabled
                          ? 'cursor-not-allowed border-white/60 bg-white/40 opacity-50'
                          : 'cursor-pointer border-[#E2EAE4] bg-white/75 hover:-translate-y-0.5 hover:border-[#8FA88D] hover:bg-white hover:shadow-md'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <ResilientImage
                        src={getProductImage(item)}
                        alt={item.name}
                        className="h-14 w-14 shrink-0 rounded-xl border border-white/80 object-cover bg-[#EBF3E8]"
                      />
                      <div className="min-w-0">
                        <p className="line-clamp-2 font-serif text-sm font-bold leading-tight text-[#17211A]">{item.name.split('/')[0]}</p>
                        <p className="line-clamp-1 text-xs leading-normal text-[#5C6C60]">{item.regional || item.weight || 'Fresh Pack'}</p>
                        {item.protein && (
                          <span className="mt-1 inline-block rounded-full bg-white/80 px-2 py-0.5 text-xs font-bold text-[#285935]">
                            {item.protein} Protein
                          </span>
                        )}
                      </div>
                    </div>

                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition ${
                        isSelected
                          ? 'border-[#1E462A] bg-[#1E462A] text-[#B8F5B1]'
                          : 'border-[#B6C9B4] bg-white/80 text-transparent group-hover:border-[#1E462A]'
                      }`}
                    >
                      <Check size={14} aria-hidden="true" />
                    </span>
                  </div>
                );
              })}
            </div>
          </GlassStepCard>
        </div>

        {/* Sticky Glass Summary Sidebar */}
        <aside className="lg:sticky lg:top-24 lg:col-span-4">
          <div className="overflow-hidden rounded-[2rem] border border-white/85 bg-white/80 p-6 text-[#17211A] shadow-[0_24px_60px_-28px_rgba(15,45,32,0.3)] ring-1 ring-[#153B2B]/10 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-[#153B2B]/10 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#1E462A] text-[#98E59E]">
                  <Package size={17} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-bold leading-tight">{currentTier.name}</h3>
                  <p className="text-xs font-medium text-[#5C6C60]">
                    {FREQUENCIES.find((f) => f.id === frequency)?.label}
                  </p>
                </div>
              </div>
              {savings > 0 && (
                <span className="rounded-full bg-[#E3F0E1] px-2.5 py-1 text-xs font-extrabold text-[#1E462A]">
                  Save ₹{savings}
                </span>
              )}
            </div>

            {/* Selected Slots List */}
            <div className="my-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#5C6C60]">
                Box Contents ({selected.length}/{capacity})
              </p>
              <div className="max-h-60 space-y-2 overflow-y-auto pr-1">
                {Array.from({ length: capacity }).map((_, idx) => {
                  const item = selected[idx];
                  if (item) {
                    return (
                      <div
                        key={`${getId(item)}-${idx}`}
                        className="flex items-center justify-between gap-2 rounded-2xl border border-white/85 bg-white/75 px-3 py-2 text-xs"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <ResilientImage
                            src={getProductImage(item)}
                            alt=""
                            className="h-8 w-8 shrink-0 rounded-lg object-cover"
                          />
                          <span className="truncate font-semibold text-[#17211A]">{item.name.split('/')[0]}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggle(item)}
                          aria-label={`Remove ${item.name}`}
                          className="rounded-full p-1 text-[#7D8F82] transition hover:bg-red-50 hover:text-red-600"
                        >
                          <X size={13} aria-hidden="true" />
                        </button>
                      </div>
                    );
                  }
                  return (
                    <div
                      key={`empty-${idx}`}
                      className="flex items-center gap-2 rounded-2xl border border-dashed border-[#B6C9B4] bg-white/40 px-3 py-2.5 text-xs text-[#7D8F82]"
                    >
                      <Sprout size={13} className="text-[#8FA88D]" aria-hidden="true" />
                      <span>Empty slot #{idx + 1}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Pricing & Submit */}
            <div className="space-y-4 border-t border-[#153B2B]/10 pt-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-xs font-medium text-[#5C6C60]">Total per cycle</p>
                  {savings > 0 && (
                    <p className="text-xs text-[#285935]">Includes subscriber discount</p>
                  )}
                </div>
                <div className="text-right">
                  {savings > 0 && (
                    <span className="mr-1.5 text-xs text-[#7D8F82] line-through">₹{currentTier.price}</span>
                  )}
                  <span className="font-serif text-2xl font-extrabold text-[#1E462A]">₹{finalPrice}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={!isFull}
                onClick={handleAddBox}
                className={`flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs font-bold shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A] sm:text-sm ${
                  isFull
                    ? 'bg-[#1E462A] text-white shadow-[0_12px_28px_-10px_rgba(30,70,42,0.65)] hover:bg-[#14321D]'
                    : 'cursor-not-allowed bg-[#DCE6DA] text-[#7D8F82]'
                }`}
              >
                <ShoppingBag size={16} className={isFull ? 'text-[#98E59E]' : ''} aria-hidden="true" />
                <span>{isFull ? 'Add Subscription to Basket' : `Select ${remaining} More to Unlock`}</span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

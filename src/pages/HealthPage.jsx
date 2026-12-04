import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  HeartPulse,
  Plus,
  ShoppingBag,
  Sparkles
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { HEALTH_GOALS } from '../data/products';
import { getProductImage } from '../utils/images';
import { getId } from '../utils/filters';
import ResilientImage from '../components/ui/ResilientImage';

export default function HealthPage() {
  const { products, addToCart, setSelectedProduct, selectedLocality, setActiveTab, setIsCartOpen } = useStore();
  const goalEntries = useMemo(() => Object.entries(HEALTH_GOALS || {}), []);
  const [goalKey, setGoalKey] = useState(() => (HEALTH_GOALS?.detox ? 'detox' : goalEntries[0]?.[0] || ''));
  const [addedSkus, setAddedSkus] = useState({});

  const goal = HEALTH_GOALS?.[goalKey] || goalEntries[0]?.[1];
  if (!goal) return null;

  const recommendedProducts = useMemo(() => {
    const skus = Array.isArray(goal.recommended) ? goal.recommended : [];
    return skus
      .map((sku) => products.find((p) => p.sku === sku || getId(p) === sku))
      .filter(Boolean);
  }, [goal, products]);

  const handleQuickAdd = (e, prod) => {
    e.stopPropagation();
    const pid = getId(prod);
    addToCart(prod, 1);
    setAddedSkus((prev) => ({ ...prev, [pid]: true }));
    setTimeout(() => {
      setAddedSkus((prev) => ({ ...prev, [pid]: false }));
    }, 1100);
  };

  const handleAddAllRecommended = () => {
    if (!recommendedProducts.length) return;
    recommendedProducts.forEach((prod) => addToCart(prod, 1));
    setIsCartOpen(true);
  };

  const bundleTotal = recommendedProducts.reduce((sum, item) => sum + (Number(item.price) || 0), 0);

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
              <HeartPulse size={12} aria-hidden="true" />
              <span>Targeted Health Solutions • {selectedLocality || 'Hyderabad'}</span>
            </div>
            <h1 className="font-serif text-3xl font-bold leading-tight text-[#17211A] sm:text-5xl">
              Nutrition <span className="text-[#1F4A2B]">Matchmaker</span>
            </h1>
            <p className="text-xs leading-relaxed text-[#4D5C51] sm:text-base">
              Match morning-harvested microgreens, living trays, and sprout bowls to your active wellness and dietary
              goals.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab('box-builder')}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/85 bg-white/75 px-5 py-2.5 text-xs font-bold text-[#1E462A] backdrop-blur-md transition hover:bg-white"
          >
            <span>Customize Weekly Box</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 2-Column Layout matching Weekly Boxes */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          {/* Step 1: Select Wellness Goal */}
          <section className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/75 p-6 shadow-[0_20px_50px_-25px_rgba(15,45,32,0.22)] ring-1 ring-[#153B2B]/10 backdrop-blur-xl sm:p-8">
            <div className="mb-5 flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1E462A] text-xs font-extrabold text-[#B8F5B1] shadow-xs">
                1
              </span>
              <div>
                <h2 className="font-serif text-xl font-bold text-[#17211A] sm:text-2xl">Select Your Wellness Focus</h2>
                <p className="mt-0.5 text-xs text-[#5C6C60]">
                  Switch goals to tailor recommended bowls, sprouts, and trays
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {goalEntries.map(([key, val]) => {
                const active = goalKey === key;
                const shortTitle = (val.title || '').split('&')[0].trim();
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setGoalKey(key)}
                    aria-pressed={active}
                    className={`rounded-2xl border p-4 text-center text-xs font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A] sm:text-sm ${
                      active
                        ? 'border-[#1E462A] bg-[#1E462A] text-white shadow-[0_14px_30px_-14px_rgba(30,70,42,0.65)] -translate-y-0.5'
                        : 'border-white/85 bg-white/75 text-[#445749] ring-1 ring-[#153B2B]/8 hover:bg-white hover:text-[#17211A]'
                    }`}
                  >
                    {shortTitle}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2: Goal Overview & Recommended Items */}
          <section className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/75 p-6 shadow-[0_20px_50px_-25px_rgba(15,45,32,0.22)] ring-1 ring-[#153B2B]/10 backdrop-blur-xl sm:p-8">
            <div className="mb-5 flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1E462A] text-xs font-extrabold text-[#B8F5B1] shadow-xs">
                2
              </span>
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#17211A] sm:text-3xl">{goal.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-[#4D5C51] sm:text-sm">{goal.description}</p>
              </div>
            </div>

            {goal.highlight && (
              <div className="mb-6 rounded-2xl border border-[#2C6E49]/20 bg-[#E3F0E1]/80 p-4 text-xs leading-relaxed text-[#17211A]">
                <strong className="font-bold text-[#1E462A]">Clinical &amp; Nutritional Note: </strong>
                <span>{goal.highlight}</span>
              </div>
            )}

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#285935]">
                  Recommended Bowls &amp; Greens ({recommendedProducts.length})
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('shop')}
                  className="text-xs font-bold text-[#1E462A] hover:underline"
                >
                  Browse Full Catalog
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {recommendedProducts.map((prod) => {
                  const pid = getId(prod);
                  const added = Boolean(addedSkus[pid]);
                  return (
                    <article
                      key={pid}
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedProduct(prod)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedProduct(prod);
                        }
                      }}
                      className="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-white/85 bg-white/80 p-3.5 shadow-2xs backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2C6E49]/40 hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <ResilientImage
                          src={getProductImage(prod)}
                          alt={prod.name}
                          className="h-14 w-14 shrink-0 rounded-xl border border-white/80 bg-[#EBF3E8] object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-serif text-sm font-bold text-[#17211A] group-hover:text-[#1E462A]">
                            {prod.name}
                          </p>
                          {prod.regional && (
                            <p className="truncate text-xs font-semibold text-[#285935]">{prod.regional}</p>
                          )}
                          <p className="mt-0.5 text-xs font-extrabold text-[#1E462A]">₹{prod.price}</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-label={`Add ${prod.name} to basket`}
                        onClick={(e) => handleQuickAdd(e, prod)}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full shadow-xs transition ${
                          added
                            ? 'bg-[#2C6E49] text-white'
                            : 'bg-[#1E462A] text-white hover:bg-[#14321D]'
                        }`}
                      >
                        {added ? <Check size={15} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Sticky Glass Summary Sidebar matching Weekly Boxes */}
        <aside className="lg:sticky lg:top-24 lg:col-span-4">
          <div className="overflow-hidden rounded-[2rem] border border-white/85 bg-white/80 p-6 text-[#17211A] shadow-[0_24px_60px_-28px_rgba(15,45,32,0.3)] ring-1 ring-[#153B2B]/10 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-[#153B2B]/10 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#1E462A] text-[#98E59E]">
                  <Sparkles size={17} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-bold leading-tight">Goal Protocol</h3>
                  <p className="text-xs font-medium text-[#5C6C60]">{goal.title}</p>
                </div>
              </div>
              <span className="rounded-full bg-[#E3F0E1] px-2.5 py-1 text-[10px] font-extrabold text-[#1E462A]">
                {recommendedProducts.length} Items
              </span>
            </div>

            <div className="my-5 space-y-2">
              {recommendedProducts.map((item) => (
                <div
                  key={getId(item)}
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
                  <span className="shrink-0 font-bold text-[#1E462A]">₹{item.price}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4 border-t border-[#153B2B]/10 pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-[#5C6C60]">Full Goal Pack (1 each)</span>
                <span className="font-serif text-2xl font-extrabold text-[#1E462A]">₹{bundleTotal}</span>
              </div>

              <button
                type="button"
                disabled={!recommendedProducts.length}
                onClick={handleAddAllRecommended}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1E462A] py-3.5 text-xs font-bold text-white shadow-[0_12px_28px_-10px_rgba(30,70,42,0.65)] transition hover:bg-[#14321D] disabled:cursor-not-allowed disabled:bg-[#DCE6DA] disabled:text-[#7D8F82] sm:text-sm"
              >
                <ShoppingBag size={16} className="text-[#98E59E]" aria-hidden="true" />
                <span>Add All Recommended to Basket</span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

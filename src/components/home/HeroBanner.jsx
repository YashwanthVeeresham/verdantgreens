import React, { useState, useEffect } from 'react';
import { ArrowRight, Leaf, Sprout, Truck, HeartHandshake, Sparkles, Plus } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { getProductImage } from '../../utils/images';
import { unsplash } from '../../utils/unsplash';
import { PHOTO } from '../../data/products';
import ResilientImage from '../ui/ResilientImage';

const HERO_MEDIA = [
  { id: PHOTO.A, alt: 'Fresh morning harvest bowl with greens and grains' },
  { id: PHOTO.B, alt: 'Living microgreen trays and sprouts' },
  { id: PHOTO.C, alt: 'Nutrient-rich sprout salad bowl' },
  { id: PHOTO.D, alt: 'Crisp organic greens harvested at dawn' },
  { id: PHOTO.E, alt: 'Farm-direct morning harvest in Hyderabad' }
];

const FEATURE_STRIP = [
  { icon: Leaf, label: 'Fresh', sub: 'Ingredients' },
  { icon: Sprout, label: 'Living', sub: 'Microgreens' },
  { icon: Truck, label: '6:30–9 AM', sub: 'Hyderabad Transit' },
  { icon: HeartHandshake, label: 'Better', sub: 'Wellness' }
];

function OrganicBlobFrame({ children }) {
  return (
    <div className="relative mx-auto w-full max-w-full sm:max-w-md lg:max-w-lg">
      {/* Frosted sage aura behind blob */}
      <svg
        viewBox="0 0 500 440"
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] text-[#B8E5BC]/55"
      >
        <path
          fill="currentColor"
          d="M398.5,72.4C446.2,114.8,476.4,182.1,461.8,243.7C447.2,305.3,387.8,361.2,321.5,388.4C255.2,415.6,182,414.1,119.3,383.9C56.6,353.7,4.4,294.8,1.7,232.9C-1,171,45.8,106.1,105.4,65.7C165,25.3,237.4,9.4,298.6,22.8C359.8,36.2,350.8,30,398.5,72.4Z"
        />
      </svg>

      {/* Glassy rim around organic photo frame */}
      <div
        className="relative aspect-[5/4] w-full overflow-hidden border border-white/80 bg-white/40 p-1.5 shadow-[0_20px_45px_-20px_rgba(21,59,43,0.3)] backdrop-blur-md"
        style={{
          borderRadius: '46% 54% 42% 58% / 52% 38% 62% 48%'
        }}
      >
        <div
          className="relative h-full w-full overflow-hidden bg-[#E5F0E3]"
          style={{
            borderRadius: '46% 54% 42% 58% / 52% 38% 62% 48%'
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default function HeroBanner({ onShopNow }) {
  const { products, selectedLocality, setSelectedProduct, addToCart, setActiveTab } = useStore();
  const spotlight = products.find((p) => (p.sku || p.id) === 'bowl-gongura-power') || products[0];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_MEDIA.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [paused]);

  const oldPrice = spotlight ? spotlight.price + 40 : 0;
  const offPct = spotlight ? Math.round((40 / oldPrice) * 100) : 0;
  const current = HERO_MEDIA[currentIndex];

  return (
    <section className="relative w-full min-w-0 overflow-hidden rounded-[2rem] border border-white/80 bg-white/75 px-4 pb-6 pt-7 text-[#18221B] shadow-[0_24px_60px_-28px_rgba(15,45,32,0.28)] ring-1 ring-[#153B2B]/10 backdrop-blur-xl sm:px-10 sm:pt-8 lg:px-12 lg:pt-10">
      {/* Glass sheen & soft botanical highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/75 via-white/35 to-[#DDF1DF]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#98E59E]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#CDEFD2]/45 blur-3xl"
      />

      <div className="relative z-10 grid min-w-0 grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-6">
        {/* Left copy + CTAs */}
        <div className="min-w-0 space-y-5 text-center lg:col-span-5 lg:text-left">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/80 bg-white/70 px-2.5 py-1 text-[10px] leading-normal font-bold uppercase tracking-widest text-[#35563D] shadow-2xs backdrop-blur-md sm:gap-2 sm:px-3.5 sm:text-xs sm:tracking-widest">
            <Sparkles size={13} className="text-[#2D5A36]" aria-hidden="true" />
            <span>Organic • Fresh • {selectedLocality || 'Hyderabad'}</span>
          </div>

          <h1 className="font-serif text-3xl font-bold leading-[1.08] tracking-tight text-[#17211A] sm:text-5xl lg:text-5xl">
            Eat Good,
            <br />
            <span className="text-[#1F4A2B]">Feel Better.</span>
          </h1>

          <p className="mx-auto max-w-md text-sm leading-relaxed text-[#4D5C51] sm:text-base lg:mx-0">
            Wholesome microgreens, living root-intact trays, and fresh sprout bowls harvested at 5:00 AM across
            Hyderabad.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1 lg:justify-start">
            <button
              type="button"
              onClick={onShopNow}
              className="group inline-flex items-center gap-2 rounded-full bg-[#1E462A] px-6 py-3 text-xs font-bold text-white shadow-[0_10px_24px_-8px_rgba(30,70,42,0.55)] transition hover:bg-[#14321D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A] focus-visible:ring-offset-2 sm:text-sm"
            >
              <span>Explore Menu</span>
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/65 px-5 py-3 text-xs font-semibold text-[#1E462A] shadow-2xs backdrop-blur-md transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A] sm:text-sm"
            >
              <span>Our Story</span>
            </button>
          </div>
        </div>

        {/* Center organic blob showcase */}
        <div
          className="relative lg:col-span-4"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <OrganicBlobFrame>
            {HERO_MEDIA.map((item, i) => (
              <ResilientImage
                key={item.id}
                src={unsplash(item.id, 800)}
                alt={item.alt}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                  i === currentIndex ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                }`}
              />
            ))}
          </OrganicBlobFrame>

          <div className="mt-4 flex justify-center sm:mt-0 lg:block">
            <div className="inline-flex items-center gap-2.5 rounded-2xl border border-white/85 bg-white/80 px-3.5 py-2 shadow-lg backdrop-blur-xl sm:absolute sm:-bottom-2 sm:right-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DFEFE0]/90 text-[#265934]">
                <Leaf size={15} aria-hidden="true" />
              </span>
              <div className="text-left leading-tight">
                <p className="text-xs font-extrabold text-[#17211A]">100% Organic</p>
                <p className="text-[10px] font-medium text-[#5B6B60]">
                  {current.alt.split(' ').slice(0, 3).join(' ')}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex justify-center gap-1.5">
            {HERO_MEDIA.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIndex(i)}
                aria-label={`Show hero image ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === currentIndex ? 'w-6 bg-[#1E462A]' : 'w-2 bg-[#B6C9B4] hover:bg-[#8FA88D]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right glassy spotlight pick card */}
        {spotlight && (
          <div className="flex justify-center lg:col-span-3 lg:justify-end">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setSelectedProduct(spotlight)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProduct(spotlight);
                }
              }}
              aria-label={`View ${spotlight.name}`}
              className="group relative w-full max-w-[15rem] cursor-pointer rounded-3xl border border-white/85 bg-white/75 p-3 text-[#152A1B] shadow-[0_14px_34px_-18px_rgba(21,59,43,0.28)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A]"
            >
              <span className="absolute -top-2.5 left-4 z-10 rounded-full bg-[#1E462A] px-3 py-1 text-[10px] leading-normal font-bold uppercase tracking-wider text-[#D8F8DC] shadow-xs">
                Chef&apos;s pick
              </span>
              <div className="relative mb-3 h-28 w-full overflow-hidden rounded-2xl border border-white/70 bg-[#E8F0E7]/80">
              <ResilientImage
                  src={getProductImage(spotlight)}
                  alt={spotlight.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute right-2 top-2 rounded-full border border-white/80 bg-white/85 px-2 py-0.5 text-[10px] font-extrabold text-[#1E462A] backdrop-blur-md">
                  {offPct}% OFF
                </span>
              </div>
              <p className="truncate text-xs font-bold text-[#152A1B]">{spotlight.name}</p>
              <div className="mt-1.5 flex items-center justify-between">
                <div>
                  <span className="text-base font-extrabold text-[#1E462A]">₹{spotlight.price}</span>
                  <span className="ml-1.5 text-[10px] text-[#7D8F82] line-through">₹{oldPrice}</span>
                </div>
                <button
                  type="button"
                  aria-label="Add to basket"
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(spotlight, 1);
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1E462A] text-white shadow-xs transition hover:scale-105 hover:bg-[#14321D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A]"
                >
                  <Plus size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom 4-item glassy feature strip */}
      <div className="relative z-10 mt-8 grid grid-cols-2 gap-3 rounded-2xl border border-white/75 bg-white/55 px-2 py-3.5 backdrop-blur-md sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-[#153B2B]/10">
        {FEATURE_STRIP.map(({ icon: Icon, label, sub }) => (
          <div key={label} className="flex items-center justify-center gap-3 px-3 py-1">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/80 bg-white/80 text-[#285935] shadow-2xs">
              <Icon size={18} aria-hidden="true" />
            </span>
            <div className="text-left leading-tight">
              <p className="text-xs font-bold text-[#17211A] sm:text-sm">{label}</p>
              <p className="text-xs text-[#5C6C60]">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

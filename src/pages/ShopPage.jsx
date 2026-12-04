import React, { useMemo, useRef, useState } from 'react';
import { ArrowUpDown, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { filterByCategory, searchProducts } from '../utils/filters';
import { getId } from '../utils/filters';
import { BEST_SELLER_PILLS } from '../data/products';
import CategoryTiles from '../components/home/CategoryTiles';
import ProductCard from '../components/ui/ProductCard';
import Spinner from '../components/ui/Spinner';
import PromoBanners from '../components/home/PromoBanners';
import CtaBanner from '../components/home/CtaBanner';

const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' }
];

function FilterPills({ value, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
      {BEST_SELLER_PILLS.map((pill) => {
        const active = value === pill.id;
        return (
          <button
            key={pill.id}
            type="button"
            onClick={() => onChange(pill.id)}
            aria-pressed={active}
            className={`rounded-full px-3.5 py-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A] ${
              active
                ? 'bg-[#1E462A] text-white shadow-xs'
                : 'border border-white/85 bg-white/75 text-[#4D5C51] backdrop-blur-md hover:bg-white hover:text-[#17211A]'
            }`}
          >
            {pill.label}
          </button>
        );
      })}
    </div>
  );
}

export default function ShopPage() {
  const { products, loading, searchQuery, setSearchQuery, selectedLocality } = useStore();
  const [activeCategory, setActiveCategory] = useState('all');
  const [collectionPill, setCollectionPill] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const catalogRef = useRef(null);

  const filteredItems = useMemo(() => {
    const searched = searchProducts(products, searchQuery);
    const byCat = filterByCategory(searched, activeCategory);
    const byPill = filterByCategory(byCat, collectionPill);
    const list = [...byPill];
    if (sortBy === 'price-asc') list.sort((a, b) => (a.price || 0) - (b.price || 0));
    if (sortBy === 'price-desc') list.sort((a, b) => (b.price || 0) - (a.price || 0));
    return list;
  }, [products, searchQuery, activeCategory, collectionPill, sortBy]);

  const selectCategory = (id) => {
    setActiveCategory(id);
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetFilters = () => {
    setActiveCategory('all');
    setCollectionPill('all');
    setSortBy('featured');
    setSearchQuery('');
  };

  const hasActiveFilters =
    activeCategory !== 'all' || collectionPill !== 'all' || sortBy !== 'featured' || Boolean(searchQuery.trim());

  return (
    <div className="space-y-10">
      {/* Glassy Shop Header Bar */}
      <section className="rounded-[2rem] border border-white/80 bg-white/75 p-6 shadow-[0_20px_50px_-25px_rgba(15,45,32,0.22)] ring-1 ring-[#153B2B]/10 backdrop-blur-xl sm:p-8">
        <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
          <div className="min-w-0 space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/75 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#285935]">
              <SlidersHorizontal size={12} aria-hidden="true" />
              <span>Daily Harvest Storefront • {selectedLocality}</span>
            </div>
            <h1 className="font-serif text-2xl font-bold leading-tight text-[#17211A] sm:text-4xl">
              Fresh Microgreens, Sprouts &amp; Bowls
            </h1>
            <p className="max-w-2xl text-xs leading-relaxed text-[#4D5C51] sm:text-sm">
              Harvested at 5:00 AM and delivered across Hyderabad. Filter by category, nutrition focus, or sort by price.
            </p>
          </div>

          {/* Search + Sort Controls */}
          <div className="flex min-w-0 flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative w-full min-w-0 sm:min-w-[220px]">
              <Search
                size={15}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C6C60]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter harvest items..."
                aria-label="Filter harvest items"
                className="h-10 w-full rounded-full border border-white/85 bg-white/80 pl-9 pr-8 text-xs font-medium text-[#17211A] placeholder-[#7D8F82] backdrop-blur-md transition focus:border-[#1E462A] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear filter search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#5C6C60] hover:text-[#17211A]"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>

            <label className="inline-flex h-10 w-fit max-w-full items-center gap-2 rounded-full border border-white/85 bg-white/80 px-3.5 text-xs font-semibold text-[#17211A] backdrop-blur-md">
              <ArrowUpDown size={14} className="text-[#285935]" aria-hidden="true" />
              <span className="sr-only">Sort products</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="cursor-pointer bg-transparent font-bold text-[#1E462A] focus:outline-none"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Collection Pills + Count */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#153B2B]/10 pt-4">
          <FilterPills value={collectionPill} onChange={setCollectionPill} />

          <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs text-[#5C6C60]">
            <span>
              Showing <strong className="font-bold text-[#17211A]">{filteredItems.length}</strong>{' '}
              {filteredItems.length === 1 ? 'item' : 'items'}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full bg-[#E3F0E1] px-3 py-1 font-bold text-[#1E462A] transition hover:bg-[#d2e7cf]"
              >
                <RotateCcw size={12} aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </section>

      <CategoryTiles activeCategory={activeCategory} onSelect={selectCategory} />

      {/* Main Catalog Grid */}
      <section id="products" ref={catalogRef} className="space-y-4">
        {loading ? (
          <Spinner label="Loading Hyderabad morning harvest..." />
        ) : filteredItems.length === 0 ? (
          <div className="rounded-[2rem] border border-white/85 bg-white/75 p-10 text-center backdrop-blur-xl">
            <p className="font-serif text-xl font-bold text-[#17211A]">No harvest items match your filters</p>
            <p className="mt-1.5 text-xs text-[#5C6C60]">
              Try clearing your search or switching categories to view all fresh morning items.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#1E462A] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#14321D]"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Show All Harvest</span>
            </button>
          </div>
        ) : (
          <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-4 xl:grid-cols-5">
            {filteredItems.map((item, idx) => (
              <ProductCard key={getId(item)} item={item} highlighted={idx === 0 && collectionPill === 'all'} />
            ))}
          </div>
        )}
      </section>

      <PromoBanners onSelectCategory={selectCategory} />

      <CtaBanner />
    </div>
  );
}

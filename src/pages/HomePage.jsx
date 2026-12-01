import React, { useMemo, useState } from 'react';
import { ArrowRight, Leaf, ShieldCheck, Sparkles, Sprout } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { filterByCategory, searchProducts } from '../utils/filters';
import HeroBanner from '../components/home/HeroBanner';
import ProductMarquee from '../components/home/ProductMarquee';
import CategoryTiles from '../components/home/CategoryTiles';
import PromoBanners from '../components/home/PromoBanners';
import ProductRow from '../components/home/ProductRow';
import CtaBanner from '../components/home/CtaBanner';
import ProcessVideoSection from '../components/home/ProcessVideoSection';
import ReviewsSection from '../components/home/ReviewsSection';

export default function HomePage() {
  const { products, setActiveTab, searchQuery } = useStore();
  const [featuredCategory, setFeaturedCategory] = useState('all');

  const searched = useMemo(() => searchProducts(products, searchQuery), [products, searchQuery]);
  const featuredPicks = useMemo(
    () => filterByCategory(searched, featuredCategory).slice(0, 5),
    [searched, featuredCategory]
  );
  const justForYou = useMemo(() => [...searched].reverse().slice(0, 5), [searched]);

  const handleCategorySelect = (catId) => {
    setFeaturedCategory(catId);
    if (catId !== 'all') {
      setActiveTab('shop');
    }
  };

  return (
    <div className="space-y-12">
      <HeroBanner onShopNow={() => setActiveTab('shop')} />

      <ProductMarquee />

      <CategoryTiles activeCategory={featuredCategory} onSelect={handleCategorySelect} />

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#285935]">
              <Sparkles size={12} aria-hidden="true" />
              Curated Morning Selection
            </span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#17211A] sm:text-3xl">
              Featured Harvest Highlights
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('shop')}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/75 px-4 py-2 text-xs font-bold text-[#1E462A] shadow-2xs backdrop-blur-md transition hover:bg-white"
          >
            <span>Browse Full Shop</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>

        <ProductRow
          title=""
          items={featuredPicks}
          actionLabel="View All"
          onAction={() => setActiveTab('shop')}
        />
      </section>

      <PromoBanners
        onSelectCategory={(cat) => {
          setFeaturedCategory(cat);
          setActiveTab('shop');
        }}
      />

      {/* Glassy Dawn-to-Door Strip */}
      <section className="grid grid-cols-1 gap-4 rounded-[2rem] border border-white/80 bg-white/75 p-6 shadow-[0_18px_45px_-25px_rgba(15,45,32,0.22)] ring-1 ring-[#153B2B]/10 backdrop-blur-xl sm:grid-cols-3 sm:p-8">
        {[
          {
            icon: Sprout,
            title: 'Root-Intact Living Trays',
            desc: 'Snip only what you need at breakfast while roots stay alive in your fridge.'
          },
          {
            icon: ShieldCheck,
            title: 'Triple-RO & Zero Pesticides',
            desc: 'Grown in controlled trays with purified water and OMRI-certified organic mediums.'
          },
          {
            icon: Leaf,
            title: '5:00 AM Dawn Harvest',
            desc: 'Cut hours before delivery so enzymes, chlorophyll, and crunch arrive intact.'
          }
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-3.5 rounded-2xl border border-white/80 bg-white/60 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E3F0E1] text-[#285935]">
              <Icon size={18} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-serif text-base font-bold text-[#17211A]">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4D5C51]">{desc}</p>
            </div>
          </div>
        ))}
      </section>

      <ProductRow
        title="Just For You"
        items={justForYou}
        actionLabel="Shop All"
        onAction={() => setActiveTab('shop')}
      />

      <ProcessVideoSection />

      <CtaBanner />

      <ReviewsSection />
    </div>
  );
}
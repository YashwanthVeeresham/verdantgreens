import React from 'react';
import SectionHeader from '../ui/SectionHeader';
import { POPULAR_CATEGORIES } from '../../data/products';
import ResilientImage from '../ui/ResilientImage';

export default function CategoryTiles({ activeCategory, onSelect }) {
  return (
    <section className="space-y-4">
      <SectionHeader title="Popular Categories" actionLabel="Show All" onAction={() => onSelect('all')} />

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-6">
        {POPULAR_CATEGORIES.map((cat) => {
          const selected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelect(cat.id)}
              className={`group flex h-full min-w-0 flex-col items-center rounded-2xl border p-2.5 text-center transition sm:p-3.5 ${cat.bg} ${
                selected ? 'border-[#153B2B] ring-2 ring-[#153B2B]/20 shadow-sm' : 'border-transparent hover:border-[#C8D9CC]'
              }`}
            >
              <div className="mb-2.5 h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-white bg-white shadow-xs sm:h-14 sm:w-14">
                <ResilientImage
                  src={cat.img}
                  alt={cat.label}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
              </div>
              <p className="flex min-h-8 items-center justify-center break-words text-xs font-bold leading-tight text-[#152A1B]">{cat.label}</p>
              <p className="mt-0.5 min-h-7 break-words text-[10px] leading-tight text-[#687A6D]">{cat.count}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}

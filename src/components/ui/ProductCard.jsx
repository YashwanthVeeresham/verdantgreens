import React from 'react';
import { Plus } from 'lucide-react';
import { getProductImage } from '../../utils/images';
import { useStore } from '../../context/StoreContext';
import ResilientImage from './ResilientImage';

export default function ProductCard({ item, highlighted = false }) {
  const { addToCart, setSelectedProduct } = useStore();
  const isBowl = item.category === 'bowls';

  return (
    <div
      onClick={() => setSelectedProduct(item)}
      className={`group flex h-full min-w-0 cursor-pointer flex-col justify-between rounded-2xl border p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2C6E49]/60 hover:shadow-md active:scale-[0.99] ${
        highlighted
          ? 'bg-white border-[#1B4332] ring-2 ring-[#1B4332]/15 shadow-sm'
          : 'bg-white border-[#E5ECE7]'
      }`}
    >
      <div>
        <div className="relative mb-2 aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F5F8F6]">
          <ResilientImage
            src={getProductImage(item)}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          <span
            className={`absolute left-1.5 top-1.5 max-w-[78%] truncate rounded-full px-2 py-0.5 text-xs font-bold leading-normal backdrop-blur-xs shadow-2xs ${
              isBowl ? 'bg-[#FFF3E6]/95 text-[#B84A14]' : 'bg-[#EAF5EC]/95 text-[#1E5636]'
            }`}
          >
            {item.badge || '5 AM Harvest'}
          </span>
          <span className="absolute bottom-1.5 right-1.5 max-w-[48%] truncate rounded-md bg-black/65 px-1.5 py-0.5 font-mono text-xs font-semibold leading-normal text-white backdrop-blur-xs">
            {isBowl ? 'Fresh Bowl' : `${item.harvestDays || 7}d`}
          </span>
        </div>

        <div className="space-y-0.5 px-0.5">
          <h3
            className="line-clamp-2 font-serif text-sm font-bold leading-tight text-[#152A1B] transition group-hover:text-[#2C6E49]"
            title={item.name}
          >
            {item.name}
          </h3>
          <p className="line-clamp-1 text-xs font-medium leading-normal text-[#2C6E49]">
            {item.regional?.split('(')[0]?.trim() || 'Hyderabad Hub'}
          </p>
          <p className="line-clamp-2 text-xs leading-normal text-[#6B7E70]">{item.biomarker}</p>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between gap-1.5 border-t border-[#F0F4F1] pt-2">
        <div>
          <span className="text-sm font-extrabold text-[#152A1B]">₹{item.price}</span>
          <span className="ml-0.5 text-xs leading-normal text-[#5C6C60]">/{isBowl ? '280g' : '80g'}</span>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            addToCart(item, 1);
          }}
          className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1.5 text-xs font-bold transition duration-150 hover:shadow-sm active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6E49] ${
            highlighted
              ? 'border-[#153B2B] bg-[#153B2B] text-white hover:bg-[#0E291D]'
              : 'border-[#DCE6DF] bg-[#F2F6F3] text-[#152A1B] hover:border-[#153B2B] hover:bg-[#153B2B] hover:text-white'
          }`}
        >
          <Plus size={13} aria-hidden="true" />
          <span>Add</span>
        </button>
      </div>
    </div>
  );
}

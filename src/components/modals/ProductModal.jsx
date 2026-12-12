import React, { useState } from 'react';
import { X, Clock, Minus, Plus, ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useCarousel } from '../../hooks/useCarousel';
import { getProductImages } from '../../utils/images';
import ResilientImage from '../ui/ResilientImage';

export default function ProductModal() {
  const { selectedProduct: product, setSelectedProduct, addToCart } = useStore();
  if (!product) return null;
  return <ProductModalBody key={product._id || product.id} product={product} onClose={() => setSelectedProduct(null)} addToCart={addToCart} />;
}

function ProductModalBody({ product, onClose, addToCart }) {
  const images = getProductImages(product);
  const carousel = useCarousel(images.length);
  const [qty, setQty] = useState(1);
  const isBowl = product.category === 'bowls';

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 md:p-4">
      <div
        onClick={(e) => e.stopPropagation()}
        onMouseEnter={carousel.pause}
        onMouseLeave={carousel.resume}
        className="bg-white rounded-3xl max-w-sm md:max-w-3xl w-full overflow-hidden shadow-2xl border border-[#E2EAE4] relative"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 md:top-4 md:right-4 z-20 w-8 h-8 md:w-9 md:h-9 rounded-full bg-white/90 hover:bg-white text-[#152A1B] flex items-center justify-center shadow-md border border-[#E2EAE4] transition"
        >
          <X size={18} />
        </button>

        <div className="grid max-h-[80dvh] grid-cols-1 overflow-y-auto overscroll-contain md:max-h-[90dvh] md:grid-cols-12">
          <div className="md:col-span-6 bg-[#F4F7F5] p-2.5 md:p-5 flex flex-col justify-between">
            <div className="relative h-36 sm:h-44 md:h-72 w-full rounded-2xl overflow-hidden bg-white border border-[#E2EAE4] shadow-xs">
              <ResilientImage
                src={images[carousel.index]}
                alt={`${product.name} view ${carousel.index + 1}`}
                className="w-full h-full object-cover transition-all duration-500"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#153B2B]/90 text-[#98E59E] backdrop-blur-xs">
                {product.badge || '5 AM Harvest'}
              </span>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={carousel.prev}
                    aria-label="Previous image"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#152A1B] flex items-center justify-center shadow-md transition"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={carousel.next}
                    aria-label="Next image"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#152A1B] flex items-center justify-center shadow-md transition"
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}

              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center space-x-1.5 bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-full">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => carousel.setIndex(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      carousel.index === idx ? 'w-5 bg-[#98E59E]' : 'w-1.5 bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="hidden md:grid grid-cols-3 gap-2.5 mt-3">
              {images.map((url, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => carousel.setIndex(idx)}
                  className={`h-16 rounded-xl overflow-hidden border-2 transition ${
                    carousel.index === idx
                      ? 'border-[#153B2B] ring-2 ring-[#153B2B]/20'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <ResilientImage src={url} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-6 px-4 pt-3 md:p-6 flex flex-col justify-between space-y-2.5 md:space-y-4">
            <div className="space-y-2 md:space-y-3">
              <div>
                <div className="flex items-center space-x-2 text-xs font-bold text-[#2C6E49]">
                  <Clock size={12} />
                  <span>{isBowl ? 'Freshly Assembled at 5:30 AM' : `${product.harvestDays || 7}-Day Hydroponic Harvest`}</span>
                </div>
                <h2 id="product-dialog-title" className="font-serif text-lg md:text-2xl font-bold text-[#152A1B] mt-1 pr-6">{product.name}</h2>
                <p className="text-xs font-semibold text-[#2C6E49]">{product.regional}</p>
              </div>

              <p className="text-xs text-[#4A5D4D] leading-relaxed">{product.tagline}</p>

              <div className="p-2.5 md:p-3.5 rounded-2xl bg-[#F5F8F6] border border-[#E2EAE4] space-y-1 md:space-y-2 text-[11px] md:text-xs">
                <p>
                  <strong className="text-[#152A1B]">Taste & Texture:</strong>{' '}
                  <span className="text-[#4A5D4D]">{product.flavor}</span>
                </p>
                <p>
                  <strong className="text-[#152A1B]">Nutritional Profile:</strong>{' '}
                  <span className="text-[#4A5D4D]">{product.biomarker}</span>
                </p>
                <p>
                  <strong className="text-[#152A1B]">Ideal Culinary Use:</strong>{' '}
                  <span className="text-[#2C6E49] font-medium">{product.idealFor}</span>
                </p>
                <p>
                  <strong className="text-[#152A1B]">Pack Size:</strong>{' '}
                  <span className="text-[#4A5D4D]">
                    {product.unit || (isBowl ? 'Single Serving Bowl (280g)' : 'Living Punnet (80g)')}
                  </span>
                </p>
              </div>
            </div>

            <div className="sticky bottom-0 z-10 -mx-4 border-t border-[#F0F4F1] bg-white px-4 py-2.5 flex items-center justify-between gap-2 md:static md:mx-0 md:gap-3 md:px-0 md:pb-0 md:pt-3">
              <div>
                <span className="text-[10px] text-[#7A8C7E] block">Farm-Direct Price</span>
                <span className="font-serif text-xl md:text-2xl font-bold text-[#152A1B]">₹{product.price * qty}</span>
              </div>

              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1.5 md:space-x-2 bg-[#F5F8F6] border border-[#DCE6DF] rounded-full px-1.5 py-1 md:px-2.5 md:py-1.5">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#152A1B] shadow-2xs transition duration-150 hover:bg-[#EAF5EC] active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6E49]"
                  >
                    <Minus size={13} aria-hidden="true" />
                  </button>
                  <span className="text-xs font-bold w-4 text-center">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#152A1B] shadow-2xs transition duration-150 hover:bg-[#EAF5EC] active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6E49]"
                  >
                    <Plus size={13} aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, qty);
                    onClose();
                  }}
                  className="inline-flex items-center space-x-1.5 rounded-full bg-[#153B2B] whitespace-nowrap px-4 md:px-5 py-2.5 text-xs font-bold text-white shadow transition hover:bg-[#0D261B] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C6E49]"
                >
                  <ShoppingBag size={13} />
                  <span>Add<span className="hidden min-[400px]:inline"> to Basket</span></span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
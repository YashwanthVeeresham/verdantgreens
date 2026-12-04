import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, CheckCircle2, Video, X } from 'lucide-react';
import ResilientImage from '../ui/ResilientImage';

const PROCESS_VIDEOS = [
  {
    id: 'v1',
    title: '5:00 AM Dawn Harvest',
    duration: '0:45',
    category: 'Greenhouse Live',
    thumbnail: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    description: 'Witness our farmers cutting living wheatgrass and microgreen punnets at dawn when phytonutrient concentration peaks.'
  },
  {
    id: 'v2',
    title: 'Triple-RO Sprout Germination',
    duration: '0:60',
    category: 'Growing Biology',
    thumbnail: 'https://images.unsplash.com/photo-1526318896980-cf79972f2e27?auto=format&fit=crop&w=800&q=80',
    description: 'How organic desi moong and chana seeds are soaked in purified triple-RO water to break down phytates and activate enzymes.'
  },
  {
    id: 'v3',
    title: 'Hyderabad Morning Transit',
    duration: '0:30',
    category: 'Doorstep Delivery',
    thumbnail: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    description: 'Packed fresh and dispatched across Gachibowli, Hitec City, and Jubilee Hills for crisp 6:30 AM delivery.'
  }
];

export default function ProcessVideoSection() {
  const [activeVideo, setActiveVideo] = useState(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const scrollerRef = useRef(null);

  const updateArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    const el = scrollerRef.current;
    if (!el) return undefined;
    el.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    return () => {
      el.removeEventListener('scroll', updateArrows);
      window.removeEventListener('resize', updateArrows);
    };
  }, [updateArrows]);

  const scrollByCard = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector('[data-video-card]');
    const step = (card ? card.getBoundingClientRect().width : el.clientWidth * 0.8) + 24;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!activeVideo) return undefined;
    const onKey = (e) => e.key === 'Escape' && setActiveVideo(null);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeVideo]);

  return (
    <section className="relative w-full overflow-hidden rounded-[2rem] border border-white/80 bg-white/75 px-6 pb-8 pt-8 text-[#17211A] shadow-[0_24px_60px_-28px_rgba(15,45,32,0.28)] ring-1 ring-[#153B2B]/10 backdrop-blur-xl sm:px-10 lg:px-12 lg:pt-10">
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

      <div className="relative z-10">
        <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/70 px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#35563D] shadow-2xs backdrop-blur-md">
              <Video size={13} className="text-[#2D5A36]" aria-hidden="true" />
              <span>Transparent Farming</span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#17211A] sm:text-4xl">
              Watch Our Living Harvest Process
            </h2>
            <p className="text-xs leading-relaxed text-[#4D5C51] sm:text-sm">
              From seed imbibition in purified indoor trays to zero-bloat ready-to-eat salad bowls delivered across Hyderabad.
            </p>
          </div>

          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Previous videos"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/85 bg-white/70 text-[#1E462A] shadow-2xs backdrop-blur-md transition hover:bg-[#1E462A] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white/70 disabled:hover:text-[#1E462A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A]"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Next videos"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/85 bg-white/70 text-[#1E462A] shadow-2xs backdrop-blur-md transition hover:bg-[#1E462A] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-white/70 disabled:hover:text-[#1E462A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A]"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative">
          <div
            ref={scrollerRef}
            className="-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PROCESS_VIDEOS.map((vid) => (
              <article
                key={vid.id}
                data-video-card
                className="group flex w-[85%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl border border-white/85 bg-white/70 shadow-[0_14px_34px_-18px_rgba(21,59,43,0.25)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/90 hover:shadow-lg sm:w-[22rem] lg:w-[calc((100%-3rem)/3)]"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-[#E5F0E3]">
                    <ResilientImage
                      src={vid.thumbnail}
                      alt={vid.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />

                    <span className="absolute left-3 top-3 rounded-full border border-white/70 bg-white/80 px-2.5 py-1 text-[10px] font-bold text-[#17211A] backdrop-blur-md">
                      {vid.category}
                    </span>

                    <span className="absolute bottom-3 right-3 rounded-md bg-white/90 px-2 py-0.5 font-mono text-[10px] font-bold text-[#17211A] shadow-2xs">
                      {vid.duration}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveVideo(vid)}
                      aria-label={`Play ${vid.title}`}
                      className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/85 bg-white/85 text-[#1E462A] shadow-xl backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-[#1E462A] group-hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A]"
                    >
                      <Play size={22} className="ml-0.5 fill-current" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="space-y-2 p-5">
                    <h3 className="font-serif text-base font-bold text-[#17211A] transition group-hover:text-[#1F4A2B]">
                      {vid.title}
                    </h3>
                    <p className="line-clamp-2 text-xs leading-relaxed text-[#4D5C51]">{vid.description}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-1.5 px-5 pb-5 pt-0 text-xs font-semibold text-[#285935]">
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>100% Organic &amp; Chemical-Free</span>
                </div>
              </article>
            ))}
          </div>

          {canPrev && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-white/80 to-transparent lg:block"
            />
          )}
          {canNext && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-16 bg-gradient-to-l from-white/80 to-transparent lg:block"
            />
          )}
        </div>

        {activeVideo && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            onClick={() => setActiveVideo(null)}
          >
            <div
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/85 bg-white/90 text-[#17211A] shadow-2xl ring-1 ring-[#153B2B]/15 backdrop-blur-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#E3ECE1] bg-white/70 p-4">
                <h3 className="font-serif text-sm font-bold text-[#17211A]">{activeVideo.title}</h3>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE6DA] bg-white text-[#17211A] transition hover:bg-[#EDF5EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A]"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
              <div className="relative flex aspect-video w-full flex-col items-center justify-center bg-[#EEF6EE]/80 p-6 text-center">
                <p className="text-sm font-bold text-[#17211A]">Video preview coming soon!</p>
                <p className="mt-1 text-xs text-[#526056]">Stay tuned for our live greenhouse tour updates.</p>
              </div>
              <div className="bg-white/75 p-4 text-xs leading-relaxed text-[#4D5C51]">{activeVideo.description}</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Microscope,
  ShoppingBag,
  Sparkles,
  Sprout,
  Sun,
  Droplets
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { GROWTH_STAGES } from '../data/products';
import ResilientImage from '../components/ui/ResilientImage';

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

export default function FarmPage() {
  const { setActiveTab, selectedLocality } = useStore();
  const [stageIdx, setStageIdx] = useState(1);

  const stages = GROWTH_STAGES || [];
  const stage = stages[stageIdx] || stages[0];

  if (!stage) return null;

  const canPrev = stageIdx > 0;
  const canNext = stageIdx < stages.length - 1;
  const progressPct = Math.round(((stageIdx + 1) / stages.length) * 100);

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
              <Microscope size={12} aria-hidden="true" />
              <span>Clean Hydroponic Cultivation • {selectedLocality || 'Hyderabad'}</span>
            </div>
            <h1 className="font-serif text-3xl font-bold leading-tight text-[#17211A] sm:text-5xl">
              The Biology: <span className="text-[#1F4A2B]">Sprouts vs Microgreens</span>
            </h1>
            <p className="text-xs leading-relaxed text-[#4D5C51] sm:text-base">
              Explore how living enzymes, phytonutrients, and flavors evolve from seed awakening to true-leaf
              maturity in our controlled urban farm.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 text-xs font-semibold text-[#1E462A]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/75 px-3.5 py-2 backdrop-blur-md">
              <Droplets size={14} className="text-[#285935]" aria-hidden="true" />
              Triple-RO Water
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/75 px-3.5 py-2 backdrop-blur-md">
              <Sun size={14} className="text-[#285935]" aria-hidden="true" />
              16h Full-Spectrum LED
            </span>
          </div>
        </div>
      </section>

      {/* 2-Column Layout matching Weekly Boxes */}
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          {/* Step 1: Select Growth Stage */}
          <GlassStepCard
            step="1"
            title="Select Growth Stage"
            subtitle="Step through each developmental window from seed imbibition to true leaf"
            rightSlot={
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStageIdx((i) => Math.max(0, i - 1))}
                  disabled={!canPrev}
                  aria-label="Previous growth stage"
                  className="inline-flex h-8 items-center gap-1 rounded-full border border-white/85 bg-white/80 px-3 text-xs font-bold text-[#1E462A] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowLeft size={13} aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStageIdx((i) => Math.min(stages.length - 1, i + 1))}
                  disabled={!canNext}
                  aria-label="Next growth stage"
                  className="inline-flex h-8 items-center gap-1 rounded-full border border-white/85 bg-white/80 px-3 text-xs font-bold text-[#1E462A] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <span>Next</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>
            }
          >
            {/* Progress Track */}
            <div className="mb-5 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#1E462A]">
                  Stage {stageIdx + 1} of {stages.length} • {stage.tab}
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

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {stages.map((s, idx) => {
                const active = stageIdx === idx;
                return (
                  <button
                    key={s.tab}
                    type="button"
                    onClick={() => setStageIdx(idx)}
                    aria-pressed={active}
                    className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E462A] ${
                      active
                        ? 'border-[#1E462A] bg-[#1E462A] text-white shadow-[0_14px_30px_-14px_rgba(30,70,42,0.65)] -translate-y-0.5'
                        : 'border-white/85 bg-white/75 text-[#17211A] ring-1 ring-[#153B2B]/8 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                          active ? 'bg-[#98E59E] text-[#0F2D20]' : 'bg-[#E3F0E1] text-[#285935]'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div>
                        <p className="font-serif text-sm font-bold">{s.tab}</p>
                        <p className={`text-xs ${active ? 'text-[#D8F8DC]' : 'text-[#5C6C60]'}`}>
                          {s.title}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </GlassStepCard>

          {/* Step 2: Visual & Biological Breakdown */}
          <GlassStepCard
            step="2"
            title={stage.title}
            subtitle={stage.tab}
          >
            <div className="space-y-5">
              <div className="relative h-64 w-full overflow-hidden rounded-3xl border-4 border-white/90 bg-[#EBF3E8] shadow-sm sm:h-80">
                <ResilientImage
                  src={stage.image}
                  alt={stage.alt}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1E462A] shadow-2xs backdrop-blur-md">
                  <Sprout size={12} className="text-[#285935]" aria-hidden="true" />
                  {stage.tab}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#4D5C51] sm:text-base">{stage.body}</p>

              {Array.isArray(stage.facts) && stage.facts.length > 0 && (
                <div className="grid grid-cols-1 gap-3.5 pt-1 sm:grid-cols-3">
                  {stage.facts.map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-white/85 bg-white/75 p-4 text-center shadow-2xs backdrop-blur-md"
                    >
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#5C6C60]">{label}</p>
                      <p className="mt-1 font-serif text-base font-extrabold text-[#1E462A] sm:text-lg">{value}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </GlassStepCard>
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
                  <h3 className="font-serif text-lg font-bold leading-tight">{stage.tab}</h3>
                  <p className="text-xs font-medium text-[#5C6C60]">Growth Snapshot</p>
                </div>
              </div>
              <span className="rounded-full bg-[#E3F0E1] px-2.5 py-1 text-[10px] font-extrabold text-[#1E462A]">
                {stageIdx + 1}/{stages.length}
              </span>
            </div>

            <div className="my-5 space-y-2.5">
              {Array.isArray(stage.facts) &&
                stage.facts.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-white/85 bg-white/75 px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-medium text-[#5C6C60]">{label}</span>
                    <span className="font-bold text-[#1E462A]">{value}</span>
                  </div>
                ))}
            </div>

            <div className="space-y-3 border-t border-[#153B2B]/10 pt-4">
              <button
                type="button"
                onClick={() => setActiveTab('shop')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1E462A] py-3 text-xs font-bold text-white shadow-[0_12px_28px_-10px_rgba(30,70,42,0.65)] transition hover:bg-[#14321D] sm:text-sm"
              >
                <ShoppingBag size={16} className="text-[#98E59E]" aria-hidden="true" />
                <span>Shop Today&apos;s Harvest</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('box-builder')}
                className="flex w-full items-center justify-center gap-1.5 rounded-full border border-white/85 bg-white/75 py-2.5 text-xs font-bold text-[#1E462A] backdrop-blur-md transition hover:bg-white"
              >
                <span>Build Weekly Box</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

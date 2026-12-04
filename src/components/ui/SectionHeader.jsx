import React from 'react';
import ArrowButton from './ArrowButton';

export default function SectionHeader({ title, subtitle, actionLabel, onAction }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0 flex-1">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#152A1B]">{title}</h2>
        {subtitle && <p className="text-xs leading-normal text-[#687A6D]">{subtitle}</p>}
      </div>
      {actionLabel && <ArrowButton onClick={onAction} className="shrink-0">{actionLabel}</ArrowButton>}
    </div>
  );
}

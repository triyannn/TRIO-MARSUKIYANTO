import React from 'react';
import halalIndonesiaLogo from '../assets/images/logo_halal_indonesia.svg';

interface HalalBadgeProps {
  className?: string;
}

/**
 * Displays the official Halal Indonesia vector emblem (BPJPH Gunungan mark)
 * sourced locally so it renders reliably offline without external hotlinking.
 */
export const HalalBadge: React.FC<HalalBadgeProps> = ({ className = '' }) => {
  return (
    <div
      className={`inline-flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl border border-[#E8DFD1] bg-white shrink-0 ${className}`}
      aria-label="Logo Halal Indonesia"
    >
      <img
        src={halalIndonesiaLogo}
        alt="Logo resmi Halal Indonesia"
        width={28}
        height={50}
        loading="lazy"
        decoding="async"
        className="h-11 w-auto object-contain shrink-0 select-none"
      />
      <div className="leading-tight text-left whitespace-nowrap pr-0.5">
        <span className="block font-display text-[11px] font-extrabold tracking-wide text-[#652672]">
          HALAL INDONESIA
        </span>
        <span className="block text-[10px] font-medium text-[#5B5149]">
          Bahan &amp; Olahan Higienis
        </span>
      </div>
    </div>
  );
};

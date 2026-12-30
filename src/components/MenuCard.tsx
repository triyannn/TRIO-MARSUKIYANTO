import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import type { MenuItem } from '../data/menuData';
import { formatRupiah } from '../utils/orderLogic';
import { DishIllustration } from './DishIllustration';

interface MenuCardProps {
  item: MenuItem;
  priority?: boolean;
  deferRender?: boolean;
  onCustomize: (item: MenuItem) => void;
}

export const MenuCard: React.FC<MenuCardProps> = React.memo(
  ({ item, priority = false, deferRender = false, onCustomize }) => (
    <article
      className={`group bg-white border border-[#E8DFD1] hover:border-[#D97706] hover:-translate-y-0.5 rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_4px_16px_rgba(30,25,21,0.03)] hover:shadow-[0_12px_28px_rgba(30,25,21,0.08)] transition-[transform,border-color,box-shadow] duration-200 ease-out ${
        deferRender ? 'cv-card' : ''
      }`}
    >
      <div>
        <div className="aspect-[4/3] w-full border-b border-[#E8DFD1] bg-[#F5EFE6] relative overflow-hidden">
          <DishIllustration
            dishId={item.id}
            alt={item.name}
            priority={priority}
            className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="p-4 sm:p-5 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs text-[#5B5149]">
            <span className="min-w-0">
              {item.categoryLabel} · {item.shortSpec}
            </span>
            {item.featuredTag && (
              <span className="font-semibold text-[#EA580C] shrink-0">
                {item.featuredTag}
              </span>
            )}
          </div>

          <h3 className="font-display text-lg font-extrabold text-[#1E1915] tracking-tight">
            {item.name}
          </h3>

          <p className="text-sm text-[#5B5149] leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 border-t border-[#F5EFE6] flex flex-wrap items-center justify-between gap-2.5">
        <span className="font-mono text-base font-bold text-[#1E1915] tabular-nums">
          {formatRupiah(item.price)}
        </span>

        <button
          type="button"
          onClick={() => onCustomize(item)}
          className="inline-flex items-center gap-1.5 bg-[#1E1915] hover:bg-[#C81E1E] active:scale-[0.97] text-white text-xs font-semibold px-3.5 sm:px-4 py-2.5 rounded-xl transition-[transform,background-color] duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {item.isSpicyCustomizable ? 'Pilih Level & Pesan' : 'Pilih & Tambah'}
          </span>
        </button>
      </div>
    </article>
  )
);

MenuCard.displayName = 'MenuCard';

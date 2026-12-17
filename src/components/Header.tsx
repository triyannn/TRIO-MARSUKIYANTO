import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Menu, ShoppingBag, X } from 'lucide-react';

export type AppPage = 'beranda' | 'menu' | 'promo' | 'reservasi' | 'lokasi' | 'contact';

interface HeaderProps {
  activePage: AppPage;
  cartCount: number;
  onNavigate: (page: AppPage) => void;
  onPrefetchPage?: (page: AppPage) => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: Array<{
  id: AppPage;
  label: string;
  accentClass: string;
  barColor: string;
}> = [
  { id: 'beranda', label: 'Beranda', accentClass: 'text-[#166534]', barColor: 'bg-[#166534]' },
  { id: 'menu', label: 'Menu', accentClass: 'text-[#C81E1E]', barColor: 'bg-[#C81E1E]' },
  { id: 'promo', label: 'Galeri & Promo', accentClass: 'text-[#EA580C]', barColor: 'bg-[#EA580C]' },
  { id: 'reservasi', label: 'Reservasi Meja', accentClass: 'text-[#166534]', barColor: 'bg-[#166534]' },
  { id: 'lokasi', label: 'Lokasi', accentClass: 'text-[#166534]', barColor: 'bg-[#166534]' },
  { id: 'contact', label: 'Contact Us', accentClass: 'text-[#C81E1E]', barColor: 'bg-[#C81E1E]' },
];

export const Header: React.FC<HeaderProps> = ({
  activePage,
  cartCount,
  onNavigate,
  onPrefetchPage,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const handleSelectPage = (page: AppPage) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E8DFD1] overflow-x-clip shadow-[0_2px_14px_rgba(30,25,21,0.03)]">
      <div className="h-1 w-full bg-gradient-to-r from-[#166534] via-[#EA580C] to-[#C81E1E]" />
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#/beranda"
          onClick={(e) => {
            e.preventDefault();
            handleSelectPage('beranda');
          }}
          className="group inline-flex items-center gap-1.5 sm:gap-2 font-display text-base sm:text-xl font-extrabold tracking-tight text-[#1E1915] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C81E1E] rounded"
        >
          <img
            src="/assets/aistudio/Logo_Ayam_Ceria_Geprek_Aja_1cb8013f.png"
            alt="Logo Ayam Ceria Geprek Aja"
            width={36}
            height={36}
            decoding="async"
            fetchPriority="high"
            className="w-7 h-7 sm:w-9 sm:h-9 object-contain shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3"
          />
          <span>
            Geprek <span className="text-[#C81E1E]">Aja</span>
          </span>
        </a>

        {/* Zone 2: Page Navigation Links with Gliding Active Underline */}
        <nav
          aria-label="Navigasi halaman utama"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium text-[#5B5149]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#/${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onMouseEnter={() => onPrefetchPage?.(item.id)}
                onFocus={() => onPrefetchPage?.(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectPage(item.id);
                }}
                className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? `font-semibold ${item.accentClass}`
                    : 'hover:text-[#1E1915]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="header-nav-underline"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full ${item.barColor}`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Buka keranjang pesanan, ${cartCount} item`}
            className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#C81E1E] hover:bg-[#991B1B] active:scale-[0.97] text-white text-xs sm:text-sm font-semibold px-2.5 sm:px-4 py-2 rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-[0_4px_12px_rgba(200,30,30,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E1E]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Keranjang</span>
            <span className="font-mono tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#E8DFD1] text-[#1E1915] hover:bg-[#F5EFE6] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile 5-Page Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="lg:hidden border-t border-[#E8DFD1] bg-white px-4 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#/${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectPage(item.id);
                }}
                className={`min-h-[44px] py-2.5 px-3 text-sm rounded-xl flex items-center justify-between ${
                  isActive
                    ? 'bg-[#FAF7F2] font-bold text-[#C81E1E]'
                    : 'font-medium text-[#1E1915] hover:bg-[#FAF7F2]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="text-xs font-mono text-[#166534]">Aktif</span>
                )}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};

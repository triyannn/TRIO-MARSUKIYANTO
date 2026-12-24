import React from 'react';
import { ArrowRight, Check, CheckCircle2, Sparkles } from 'lucide-react';
import { RICE_OPTIONS, type RiceOptionId } from '../data/menuData';

interface RiceShowcaseSectionProps {
  variant: 'beranda' | 'menu';
  selectedRice: RiceOptionId;
  onSelectRice: (riceId: RiceOptionId) => void;
  onGoToMenu?: () => void;
}

export const RiceShowcaseSection: React.FC<RiceShowcaseSectionProps> = ({
  variant,
  selectedRice,
  onSelectRice,
  onGoToMenu,
}) => {
  const isBeranda = variant === 'beranda';

  return (
    <section
      id={isBeranda ? 'pilihan-nasi-beranda' : 'pilihan-nasi-menu'}
      aria-labelledby={
        isBeranda ? 'rice-heading-beranda' : 'rice-heading-menu'
      }
      className={
        isBeranda
          ? 'py-12 sm:py-14 bg-white border-t border-[#E8DFD1]'
          : 'bg-white border border-[#E8DFD1] rounded-3xl p-5 sm:p-8'
      }
    >
      <div className={isBeranda ? 'max-w-6xl mx-auto px-4 sm:px-6 space-y-7' : 'space-y-6'}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-1.5">
            <p className="text-xs font-semibold text-[#166534]">
              Standar Semua Paket · Disajikan Hangat &amp; Pulen
            </p>
            <h2
              id={isBeranda ? 'rice-heading-beranda' : 'rice-heading-menu'}
              className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E1915] tracking-tight"
            >
              Semua Menu Disajikan dengan{' '}
              <span className="font-editorial italic text-[#EA580C]">
                Nasi Putih Pulen
              </span>
            </h2>
            <p className="text-sm text-[#5B5149] leading-relaxed">
              Setiap pesanan ayam geprek maupun paket di Geprek Aja menggunakan nasi putih hangat berkualitas, lengkap dengan taburan bawang goreng dan lalapan segar tanpa biaya tambahan.
            </p>
          </div>

          {isBeranda && onGoToMenu && (
            <button
              type="button"
              onClick={onGoToMenu}
              className="inline-flex items-center gap-2 bg-[#166534] hover:bg-[#14532D] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Pesan Menu Sekarang</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6">
          {RICE_OPTIONS.map((rice) => {
            const isSelected = selectedRice === rice.id;
            return (
              <article
                key={rice.id}
                className="group rounded-2xl overflow-hidden border border-[#EA580C]/40 bg-[#FFFBF7] shadow-[0_10px_24px_rgba(234,88,12,0.07)] grid grid-cols-1 md:grid-cols-12"
              >
                <div className="md:col-span-5 aspect-[4/3] md:aspect-auto w-full overflow-hidden border-b md:border-b-0 md:border-r border-[#E8DFD1] bg-[#F5EFE6] relative">
                  <img
                    src={rice.imagePath}
                    alt={`${rice.name} — ${rice.tagline}`}
                    width={720}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 py-3 text-white flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-white/85">
                        Klasik Hangat Favorit
                      </p>
                      <p className="font-display text-sm font-bold truncate">
                        {rice.tagline}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-bold tabular-nums shrink-0 text-[#FDE68A]">
                      {rice.priceLabel}
                    </span>
                  </div>
                </div>

                <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-[#EA580C]">
                          Termasuk di Semua Paket Nasi
                        </p>
                        <h3 className="font-display text-lg sm:text-2xl font-extrabold text-[#1E1915] mt-0.5">
                          {rice.name}
                        </h3>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#166534] tabular-nums shrink-0">
                        Rp 0
                      </span>
                    </div>

                    <p className="text-sm text-[#5B5149] leading-relaxed">
                      {rice.description}
                    </p>

                    <div className="pt-3 border-t border-[#E8DFD1] space-y-2">
                      <p className="text-xs font-bold text-[#1E1915] flex items-center gap-1.5">
                        <Sparkles
                          className="w-3.5 h-3.5 text-[#EA580C]"
                          aria-hidden="true"
                        />
                        <span>Isian &amp; Topping yang Didapat:</span>
                      </p>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-[#1E1915]">
                        {rice.toppings.map((topping) => (
                          <li key={topping} className="flex items-center gap-2">
                            <CheckCircle2
                              className="w-4 h-4 shrink-0 text-[#EA580C]"
                              aria-hidden="true"
                            />
                            <span>{topping}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectRice(rice.id)}
                    aria-pressed={isSelected}
                    className="w-full sm:w-auto sm:self-start py-2.5 px-5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 bg-[#EA580C] text-white cursor-pointer"
                  >
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Standar Semua Pesanan ({rice.shortLabel})</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

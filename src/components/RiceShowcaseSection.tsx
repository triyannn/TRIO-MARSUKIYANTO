import React from 'react';
import { motion } from 'motion/react';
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
              Pilihan Nasi Saat Checkout · Disajikan Hangat &amp; Wangi
            </p>
            <h2
              id={isBeranda ? 'rice-heading-beranda' : 'rice-heading-menu'}
              className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E1915] tracking-tight"
            >
              Pilih{' '}
              <span className="font-editorial italic text-[#EA580C]">
                Nasi Putih
              </span>{' '}
              atau{' '}
              <span className="font-editorial italic text-[#166534]">
                Nasi Daun Jeruk
              </span>
            </h2>
            <p className="text-sm text-[#5B5149] leading-relaxed">
              Setiap pesanan ayam geprek maupun paket bisa disesuaikan jenis nasinya saat checkout — lengkap dengan racikan taburan dan lalapan segar khas dapur Geprek Aja.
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {RICE_OPTIONS.map((rice, idx) => {
            const isSelected = selectedRice === rice.id;
            const isDaunJeruk = rice.id === 'nasi-daun-jeruk';
            return (
              <motion.article
                key={rice.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                whileHover={{ y: -2 }}
                transition={{
                  duration: 0.28,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group rounded-2xl overflow-hidden border transition-all flex flex-col justify-between ${
                  isSelected
                    ? isDaunJeruk
                      ? 'border-[#166534] bg-[#F7FCF9] shadow-[0_12px_28px_rgba(22,101,52,0.10)]'
                      : 'border-[#EA580C] bg-[#FFFBF7] shadow-[0_12px_28px_rgba(234,88,12,0.09)]'
                    : 'border-[#E8DFD1] bg-[#FAF7F2] hover:border-[#D97706] shadow-[0_4px_16px_rgba(30,25,21,0.03)]'
                }`}
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E8DFD1] bg-[#F5EFE6] relative">
                    <img
                      src={rice.imagePath}
                      alt={`${rice.name} — ${rice.tagline}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 py-3 text-white flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-white/85">
                          {isDaunJeruk ? 'Aromatik Gurih Spesial' : 'Klasik Hangat Favorit'}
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

                  <div className="p-5 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p
                          className={`text-xs font-semibold ${
                            isDaunJeruk ? 'text-[#166534]' : 'text-[#EA580C]'
                          }`}
                        >
                          {isDaunJeruk
                            ? 'Rekomendasi Upgrade Wangi'
                            : 'Termasuk di Semua Paket Nasi'}
                        </p>
                        <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#1E1915] mt-0.5">
                          {rice.name}
                        </h3>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#1E1915] tabular-nums shrink-0">
                        {rice.priceDelta > 0 ? '+Rp 3.000' : 'Rp 0'}
                      </span>
                    </div>

                    <p className="text-sm text-[#5B5149] leading-relaxed">
                      {rice.description}
                    </p>

                    <div className="pt-3 border-t border-[#E8DFD1] space-y-2">
                      <p className="text-xs font-bold text-[#1E1915] flex items-center gap-1.5">
                        <Sparkles
                          className={`w-3.5 h-3.5 ${
                            isDaunJeruk ? 'text-[#166534]' : 'text-[#EA580C]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>Isian &amp; Topping yang Didapat:</span>
                      </p>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-[#1E1915]">
                        {rice.toppings.map((topping) => (
                          <li key={topping} className="flex items-center gap-2">
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 ${
                                isDaunJeruk
                                  ? 'text-[#166534]'
                                  : 'text-[#EA580C]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{topping}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectRice(rice.id)}
                    aria-pressed={isSelected}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      isSelected
                        ? isDaunJeruk
                          ? 'bg-[#166534] text-white'
                          : 'bg-[#EA580C] text-white'
                        : 'bg-white border border-[#E8DFD1] hover:border-[#1E1915] text-[#1E1915]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Dipilih untuk Checkout ({rice.shortLabel})</span>
                      </>
                    ) : (
                      <span>Pilih {rice.shortLabel} untuk Checkout</span>
                    )}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

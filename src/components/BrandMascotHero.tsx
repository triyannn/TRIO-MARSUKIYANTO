import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MapPin, MessageCircle } from 'lucide-react';

const HERO_OUTLET_PHOTO_URL =
  '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.10.44_4c82ff58.jpeg';

const MASCOT_GREETINGS = [
  'Hallo! Mampir ke outlet nyaman kami atau pesan langsung dari sini ya!',
  'Pilih level pedas 0–5 sesuai seleramu, siap tukar kode pesan di kasir!',
  'Ada Ayam Geprek Mozza, Karage, Dimsum & minuman segar menanti!',
];

export const BrandMascotHero: React.FC = () => {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [hopCount, setHopCount] = useState(0);

  const handleMascotClick = () => {
    setHopCount((prev) => prev + 1);
    setGreetingIndex((prev) => (prev + 1) % MASCOT_GREETINGS.length);
  };

  return (
    <div className="relative w-full h-full min-h-0 rounded-3xl overflow-hidden border border-[#E8DFD1] bg-gradient-to-br from-[#FFF9F1] via-[#FFFDF9] to-[#ECFDF5]/75 flex flex-col justify-between gap-4 p-4 sm:p-5 shadow-[0_14px_38px_rgba(30,25,21,0.05)]">
      {/* Lightweight soft radial accents behind the mascot (no multi-pass CSS blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-16 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(253,186,116,0.28)_0%,rgba(254,243,199,0.22)_45%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(187,247,208,0.3)_0%,rgba(254,215,170,0.16)_45%,transparent_72%)]"
      />

      {/* Top Row: Animated Mascot Companion + Interactive Greeting Card */}
      <div className="relative z-10 grid grid-cols-12 gap-3 sm:gap-4 items-center">
        <div className="col-span-12 sm:col-span-4 flex flex-col items-center justify-center text-center">
          <div className="relative flex items-center justify-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 240 240"
              className="w-32 h-32 sm:w-36 sm:h-36 absolute animate-spin-slow text-[#EA580C]/25 pointer-events-none"
            >
              <circle
                cx="120"
                cy="120"
                r="108"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="6 10"
              />
              <circle
                cx="120"
                cy="120"
                r="92"
                fill="none"
                stroke="#166534"
                strokeOpacity="0.16"
                strokeWidth="1"
              />
            </svg>

            <div
              aria-hidden="true"
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[radial-gradient(circle,rgba(254,215,170,0.55)_0%,rgba(254,249,195,0.4)_48%,transparent_72%)] absolute pointer-events-none"
            />

            <motion.button
              type="button"
              onClick={handleMascotClick}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              aria-label="Sapa ayam maskot Geprek Aja untuk melihat pesan sapaan"
              className="relative z-10 animate-mascot-float cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] rounded-2xl"
            >
              <motion.div
                key={hopCount}
                animate={
                  hopCount > 0
                    ? {
                        y: [0, -18, 0, -7, 0],
                        scale: [1, 1.1, 0.96, 1.03, 1],
                        rotate: [0, -7, 7, -3, 0],
                      }
                    : { y: 0, scale: 1, rotate: 0 }
                }
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <img
                  src="/assets/aistudio/Logo_Ayam_Ceria_Geprek_Aja_1cb8013f.png"
                  alt="Maskot Ayam Ceria Geprek Aja menyapa pelanggan"
                  width={420}
                  height={280}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="w-28 sm:w-32 max-w-full h-auto drop-shadow-[0_10px_16px_rgba(30,25,21,0.12)] mx-auto select-none"
                />
              </motion.div>
            </motion.button>
          </div>
          <div
            aria-hidden="true"
            className="w-20 h-1.5 rounded-full bg-[#1E1915]/20 mt-0.5 animate-mascot-shadow"
          />
        </div>

        <div className="col-span-12 sm:col-span-8 bg-white border border-[#E8DFD1] rounded-2xl p-3.5 sm:p-4 text-left shadow-[0_6px_18px_rgba(30,25,21,0.04)]">
          <div className="flex items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#166534]">
              <MessageCircle className="w-3.5 h-3.5 text-[#EA580C]" aria-hidden="true" />
              <span>Hallo, Sobat Geprek!</span>
            </p>
            <button
              type="button"
              onClick={handleMascotClick}
              className="text-[11px] font-semibold text-[#EA580C] hover:text-[#C81E1E] hover:underline cursor-pointer whitespace-nowrap"
            >
              Sapa Lagi &rarr;
            </button>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={greetingIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-[13px] text-[#1E1915] leading-relaxed mt-1.5 min-h-[38px]"
            >
              {MASCOT_GREETINGS[greetingIndex]}
            </motion.p>
          </AnimatePresence>
          <p className="text-[11px] text-[#786B5E] mt-2 pt-2 border-t border-[#F5EFE6]">
            Klik maskot Ayam Ceria untuk sapaan baru
          </p>
        </div>
      </div>

      {/* Full-Width 16:9 Authentic Storefront Photo */}
      <div className="relative z-10 group aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#E8DFD1] bg-[#F5EFE6] shadow-[0_12px_28px_rgba(30,25,21,0.12)] transition-transform duration-300 ease-out hover:-translate-y-0.5 shrink-0">
        <img
          src={HERO_OUTLET_PHOTO_URL}
          alt="Tampak depan outlet restoran Geprek Aja Wonogiri dengan area indoor kaca ber-AC, teras outdoor, dan parkir luas"
          width={1344}
          height={756}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none"
        />
        <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 flex items-center justify-between gap-2 text-white">
          <div className="min-w-0">
            <p className="font-display text-sm sm:text-base font-bold leading-tight truncate">
              Outlet Resto Geprek Aja · Wonogiri
            </p>
            <p className="text-[11px] sm:text-xs text-white/90 truncate">
              Ruang Makan Indoor AC, Teras Outdoor &amp; Parkir Luas
            </p>
          </div>
          <MapPin className="w-4 h-4 text-[#FDBA74] shrink-0" aria-hidden="true" />
        </div>
      </div>

      {/* Clean Bottom Schedule & Branch Bar */}
      <div className="relative z-10 pt-3 border-t border-[#E8DFD1] flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-[#5B5149]">
        <span className="font-semibold text-[#166534] whitespace-nowrap">
          Buka Setiap Hari · 10:00 – 22:00 WIB
        </span>
        <span className="text-[#5B5149] whitespace-nowrap">
          3 Cabang Wonogiri · Level 0–5
        </span>
      </div>
    </div>
  );
};

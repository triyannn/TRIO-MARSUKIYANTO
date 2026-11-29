import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MapPin, MessageCircle } from 'lucide-react';
import heroOutletPhoto from '../assets/images/hero_outlet_resto_1795866357604.jpg';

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
    <div className="relative w-full h-full min-h-0 sm:min-h-[340px] rounded-3xl overflow-hidden border border-[#E8DFD1] bg-gradient-to-br from-[#FFF9F1] via-[#FFFDF9] to-[#ECFDF5]/75 flex flex-col justify-between p-4 sm:p-6 shadow-[0_14px_38px_rgba(30,25,21,0.06)]">
      {/* Subtle warm radial background accent behind the mascot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-16 w-72 h-72 rounded-full bg-gradient-to-br from-[#FDBA74]/30 via-[#FEF3C7]/40 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-72 h-72 rounded-full bg-gradient-to-tl from-[#BBF7D0]/30 via-[#FED7AA]/20 to-transparent blur-2xl"
      />

      <div className="relative z-10 grid grid-cols-12 gap-4 sm:gap-5 items-center flex-1">
        {/* Left: Animated Mascot Companion with Orbiting Culinary Halo & Spring Hop */}
        <div className="col-span-12 sm:col-span-5 flex flex-col items-center justify-center text-center py-2">
          <div className="relative flex items-center justify-center">
            {/* Slow decorative dashed halo ring */}
            <svg
              aria-hidden="true"
              viewBox="0 0 240 240"
              className="w-48 h-48 sm:w-52 sm:h-52 absolute animate-spin-slow text-[#EA580C]/25 pointer-events-none"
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

            {/* Warm breathing glow backdrop */}
            <motion.div
              aria-hidden="true"
              animate={{ scale: [0.94, 1.06, 0.94], opacity: [0.55, 0.85, 0.55] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-[#FED7AA]/55 via-[#FEF9C3]/50 to-[#BBF7D0]/45 blur-md absolute pointer-events-none"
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
                        y: [0, -20, 0, -8, 0],
                        scale: [1, 1.12, 0.96, 1.03, 1],
                        rotate: [0, -7, 7, -3, 0],
                      }
                    : { y: 0, scale: 1, rotate: 0 }
                }
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <img
                  src="/assets/aistudio/Logo_Ayam_Ceria_Geprek_Aja_1cb8013f.png"
                  alt="Maskot Ayam Ceria Geprek Aja menyapa pelanggan"
                  decoding="async"
                  className="w-40 min-[400px]:w-44 sm:w-44 md:w-48 max-w-full h-auto drop-shadow-[0_12px_20px_rgba(30,25,21,0.14)] mx-auto select-none"
                />
              </motion.div>
            </motion.button>
          </div>

          {/* Ground shadow pulsing smoothly with float */}
          <div
            aria-hidden="true"
            className="w-28 h-2.5 rounded-full bg-[#1E1915] blur-sm mt-1 animate-mascot-shadow"
          />
        </div>

        {/* Right: Animated Greeting Card + Prominent Aesthetic Resto Outlet Photo */}
        <div className="col-span-12 sm:col-span-7 flex flex-col gap-3">
          <div className="bg-white/95 backdrop-blur-sm border border-[#E8DFD1] rounded-2xl p-3.5 text-left shadow-[0_6px_18px_rgba(30,25,21,0.04)]">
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
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs sm:text-[13px] text-[#1E1915] leading-relaxed mt-1.5 min-h-[38px]"
              >
                {MASCOT_GREETINGS[greetingIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Authentic Aesthetic Geprek Aja Restaurant Outlet Photo */}
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="group aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#E8DFD1] bg-[#F5EFE6] relative shadow-[0_10px_26px_rgba(30,25,21,0.10)]"
          >
            <img
              src={heroOutletPhoto}
              alt="Tampak depan outlet restoran Geprek Aja yang modern dan hangat di Kabupaten Wonogiri"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none"
            />
            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5 flex items-center justify-between gap-2 text-white">
              <div className="min-w-0">
                <p className="font-display text-xs sm:text-sm font-bold leading-tight truncate">
                  Outlet Resto Geprek Aja
                </p>
                <p className="text-[11px] text-white/85 truncate">
                  Suasana Dine-In Hangat &amp; Nyaman
                </p>
              </div>
              <MapPin className="w-4 h-4 text-[#FDBA74] shrink-0" aria-hidden="true" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Clean Bottom Schedule & Branch Bar */}
      <div className="relative z-10 mt-4 pt-3 border-t border-[#E8DFD1] flex flex-wrap items-center justify-start gap-x-4 gap-y-1 text-xs text-[#5B5149]">
        <span className="font-semibold text-[#166534]">
          Buka Setiap Hari · 10:00 – 22:00 WIB
        </span>
        <span aria-hidden="true" className="text-[#D8CBB8]">·</span>
        <span className="text-[#5B5149]">
          3 Cabang Wonogiri · Sambal Level 0–5
        </span>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MapPin, MessageCircle } from 'lucide-react';
import standingMascotImg from '../assets/images/mascot_standing_transparent.png';

const HERO_OUTLET_PHOTO_URL =
  '/assets/aistudio/WhatsApp_Image_2026-12-24_at_21.10.44_4c82ff58.jpeg';

const MASCOT_GREETINGS = [
  'Hallo! Mampir ke outlet nyaman kami atau pesan langsung dari sini ya!',
  'Pilih level pedas 0–5 sesuai seleramu, siap tukar kode pesan di kasir!',
  'Ada Ayam Geprek Mozza, Karage, Dimsum & minuman segar menanti!',
  'Pesan rombongan 100+ box otomatis hemat diskon 10% lho!',
];

/** Small inline decorative chili pepper SVG */
const MiniChiliSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M23.5 11.5C25.5 14.2 26.8 20.5 21.8 25.8C16.8 31.1 10.6 31.4 7.8 29.7C11.4 27.6 15.2 24.4 17.5 19.6C19.3 15.8 19.8 12.6 21.1 10.7C21.8 9.8 22.8 10.5 23.5 11.5Z"
      fill="#C81E1E"
      stroke="#7F1D1D"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M21.8 10.9C22.4 8.2 24.3 5.8 27.1 5"
      stroke="#166534"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M19.9 10.8C20.5 12 22.7 12.5 23.8 11.8"
      stroke="#166534"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M21.3 16.4C21.6 19.2 20.5 22.1 18.2 24.6"
      stroke="#FCA5A5"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

/** Crisp four-point golden crunch spark SVG */
const CrispSparkSvg: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#F59E0B',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
      fill={color}
    />
  </svg>
);

export const BrandMascotHero: React.FC = () => {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [hopCount, setHopCount] = useState(0);

  const handleMascotClick = () => {
    setHopCount((prev) => prev + 1);
    setGreetingIndex((prev) => (prev + 1) % MASCOT_GREETINGS.length);
  };

  return (
    <div className="relative w-full h-full min-h-0 rounded-3xl overflow-hidden border border-[#E8DFD1] bg-gradient-to-br from-[#FFF9F1] via-[#FFFDF9] to-[#ECFDF5]/70 flex flex-col justify-between gap-4 p-4 sm:p-5 shadow-[0_14px_38px_rgba(30,25,21,0.05)]">
      {/* Lightweight soft radial accents behind the mascot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-16 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(253,186,116,0.32)_0%,rgba(254,243,199,0.2)_45%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(187,247,208,0.34)_0%,rgba(254,215,170,0.16)_45%,transparent_72%)]"
      />

      {/* Top Row: Full-Body Standing Animated Mascot + Interactive Greeting Bubble */}
      <div className="relative z-10 grid grid-cols-12 gap-3 sm:gap-4 items-end">
        <div className="col-span-12 sm:col-span-5 flex flex-col items-center justify-end text-center relative min-h-[168px] sm:min-h-[192px]">
          {/* Rotating subtle dashed ring behind standing mascot */}
          <svg
            aria-hidden="true"
            viewBox="0 0 240 240"
            className="w-40 h-40 sm:w-44 sm:h-44 absolute bottom-2 animate-spin-slow text-[#EA580C]/22 pointer-events-none"
          >
            <circle
              cx="120"
              cy="120"
              r="106"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="6 10"
            />
            <circle
              cx="120"
              cy="120"
              r="90"
              fill="none"
              stroke="#166534"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
          </svg>

          {/* Warm aura behind character */}
          <div
            aria-hidden="true"
            className="w-36 h-36 rounded-full bg-[radial-gradient(circle,rgba(254,215,170,0.58)_0%,rgba(254,249,195,0.35)_52%,transparent_74%)] absolute bottom-3 pointer-events-none"
          />

          {/* Floating playful chili & golden crunch spark decorative elements */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1 sm:left-2 top-3 animate-float-element"
          >
            <MiniChiliSvg className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-sm" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-2 sm:right-3 top-6 animate-float-element-alt"
          >
            <MiniChiliSvg className="w-6 h-6 -scale-x-100 drop-shadow-sm" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-5 bottom-12 animate-spark-twinkle"
          >
            <CrispSparkSvg className="w-4 h-4" color="#EA580C" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-1 animate-spark-twinkle"
            style={{ animationDelay: '0.9s' }}
          >
            <CrispSparkSvg className="w-4 h-4" color="#166534" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-16 animate-spark-twinkle"
            style={{ animationDelay: '1.5s' }}
          >
            <CrispSparkSvg className="w-3.5 h-3.5" color="#F59E0B" />
          </div>

          {/* Grounded standing full-body animated mascot button */}
          <motion.button
            type="button"
            onClick={handleMascotClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Sapa maskot berdiri Geprek Aja untuk melihat pesan sapaan"
            className="relative z-10 animate-mascot-stand cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] rounded-2xl"
          >
            <motion.div
              key={hopCount}
              animate={
                hopCount > 0
                  ? {
                      y: [0, -22, 0, -9, 0],
                      scaleY: [1, 1.09, 0.91, 1.04, 1],
                      scaleX: [1, 0.94, 1.08, 0.97, 1],
                      rotate: [0, -6, 6, -2, 0],
                    }
                  : { y: 0, scaleX: 1, scaleY: 1, rotate: 0 }
              }
              transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'bottom center' }}
            >
              <img
                src={standingMascotImg}
                alt="Maskot Ayam Geprek Aja berdiri melambaikan tangan dengan ceria"
                width={320}
                height={420}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="h-40 sm:h-48 w-auto object-contain mx-auto select-none drop-shadow-[0_10px_16px_rgba(30,25,21,0.14)]"
              />
            </motion.div>
          </motion.button>

          {/* Grounded floor shadow syncing with sway */}
          <div
            aria-hidden="true"
            className="w-24 h-2 rounded-full bg-[#1E1915]/25 -mt-1 animate-mascot-shadow"
          />
        </div>

        {/* Speech Bubble Greeting Card */}
        <div className="col-span-12 sm:col-span-7 mb-2 bg-white border border-[#E8DFD1] rounded-2xl p-3.5 sm:p-4 text-left shadow-[0_8px_22px_rgba(30,25,21,0.05)] relative">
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
              className="text-xs sm:text-[13px] text-[#1E1915] leading-relaxed mt-1.5 min-h-[40px]"
            >
              {MASCOT_GREETINGS[greetingIndex]}
            </motion.p>
          </AnimatePresence>

          <p className="text-[11px] text-[#786B5E] mt-2 pt-2 border-t border-[#F5EFE6]">
            Klik maskot berdiri untuk lompat &amp; ganti sapaan
          </p>
        </div>
      </div>

      {/* Full-Width 16:9 Authentic Storefront Photo with Gentle Rising Steam Accents */}
      <div className="relative z-10 group aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#E8DFD1] bg-[#F5EFE6] shadow-[0_12px_28px_rgba(30,25,21,0.12)] transition-transform duration-300 ease-out hover:-translate-y-0.5 shrink-0">
        <img
          src={HERO_OUTLET_PHOTO_URL}
          alt="Tampak depan outlet restoran Geprek Aja Wonogiri dengan area indoor kaca ber-AC, teras outdoor, dan parkir luas"
          width={1344}
          height={756}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
        {/* Subtle warm rising aroma wisps */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-4 flex items-center gap-1.5"
        >
          {[0, 0.8, 1.6].map((delay) => (
            <svg
              key={delay}
              viewBox="0 0 12 24"
              fill="none"
              className="w-2.5 h-5 text-white/75 animate-steam-rise"
              style={{ animationDelay: `${delay}s` }}
            >
              <path
                d="M6 22C2 17 10 13 6 7C4 4 6 2 6 2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          ))}
        </div>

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

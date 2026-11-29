import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronDown,
  Flame,
  Package,
  X,
} from 'lucide-react';
import mascotWavingImg from '../assets/images/geprek_mascot_waving_1795680129000.jpg';

interface FloatingPromoDockProps {
  visible: boolean;
  onGoPromo: () => void;
  onGoNasiBox: () => void;
}

const MASCOT_CALLOUTS = [
  'Halo! Cek Promo Hemat yuk!',
  'Nasi Box Rombongan -10%!',
  'Tap aku buat lihat kejutan!',
];

export const FloatingPromoDock: React.FC<FloatingPromoDockProps> = ({
  visible,
  onGoPromo,
  onGoNasiBox,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [calloutIdx, setCalloutIdx] = useState(0);
  const [hopCount, setHopCount] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setInterval(() => {
      setCalloutIdx((prev) => (prev + 1) % MASCOT_CALLOUTS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [visible]);

  const handleMascotTap = () => {
    setHopCount((prev) => prev + 1);
    setCalloutIdx((prev) => (prev + 1) % MASCOT_CALLOUTS.length);
  };

  if (!visible) return null;

  return (
    <>
      {/* Desktop (>=768px): Animated Mascot Companion at Bottom-Right */}
      <aside
        aria-label="Akses cepat promo dan pesanan rombongan"
        className="hidden md:block fixed bottom-4 right-4 z-30"
      >
        <AnimatePresence mode="wait" initial={false}>
          {collapsed ? (
            <motion.button
              key="desktop-collapsed"
              type="button"
              onClick={() => setCollapsed(false)}
              initial={{ opacity: 0, y: 24, scale: 0.86 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.88 }}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 340, damping: 22 }}
              aria-label="Buka pintasan Promo dan Pesanan Rombongan"
              className="group relative flex items-center gap-3 bg-[#1E1915] hover:bg-[#C81E1E] text-white pl-2 pr-4 py-2 rounded-full shadow-[0_18px_40px_rgba(30,25,21,0.28)] border-2 border-[#FDBA74]/85 transition-colors cursor-pointer"
            >
              <motion.span
                animate={{ y: [0, -5, 0], rotate: [-4, 4, -4] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-16 h-16 -my-2 rounded-full bg-white border-[2.5px] border-[#FDBA74] shadow-md flex items-center justify-center p-1 overflow-hidden shrink-0"
              >
                <img
                  src={mascotWavingImg}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-contain select-none"
                />
              </motion.span>
              <div className="text-left">
                <span className="block font-display text-sm font-extrabold leading-tight whitespace-nowrap">
                  Promo &amp; Rombongan
                </span>
                <span className="block text-[11px] text-[#FDBA74] font-medium leading-tight mt-0.5 whitespace-nowrap">
                  Klik buka pintasan
                </span>
              </div>
            </motion.button>
          ) : (
            <motion.div
              key="desktop-expanded"
              initial={{ opacity: 0, y: 36, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 26, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="relative w-[224px] bg-gradient-to-b from-[#FFFDF9] via-[#FFF9F2] to-[#FFF2E2] border-2 border-[#FDBA74]/85 rounded-3xl p-3 pt-[68px] shadow-[0_22px_50px_rgba(30,25,21,0.18)]"
            >
              {/* Minimize Button */}
              <button
                type="button"
                onClick={() => setCollapsed(true)}
                aria-label="Kecilkan plugin pintasan"
                className="absolute top-3 right-3 z-20 w-7 h-7 inline-flex items-center justify-center rounded-full bg-white hover:bg-[#FEE2E2] text-[#786B5E] hover:text-[#C81E1E] border border-[#E8DFD1] shadow-xs transition-colors cursor-pointer"
              >
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>

              {/* Popping Mascot Medallion with Double Warm Pulse */}
              <div className="absolute -top-16 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [0.92, 1.18, 0.92], opacity: [0.6, 0.18, 0.6] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 rounded-full bg-[#FB923C]/45 blur-md pointer-events-none"
                />

                <button
                  type="button"
                  onClick={handleMascotTap}
                  aria-label="Sapa maskot Geprek Aja untuk lihat info promo"
                  className="group relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] rounded-full"
                >
                  <motion.div
                    key={hopCount}
                    initial={
                      hopCount > 0
                        ? { y: 0, scale: 1, rotate: 0 }
                        : { y: 20, scale: 0.65, opacity: 0 }
                    }
                    animate={
                      hopCount > 0
                        ? {
                            y: [0, -18, 0, -6, 0],
                            scale: [1, 1.14, 0.94, 1.04, 1],
                            rotate: [0, -8, 8, -3, 0],
                          }
                        : {
                            y: 0,
                            scale: 1,
                            opacity: 1,
                          }
                    }
                    transition={
                      hopCount > 0
                        ? { duration: 0.65, ease: 'easeOut' }
                        : { type: 'spring', stiffness: 340, damping: 18, delay: 0.08 }
                    }
                    whileHover={{ scale: 1.07 }}
                    className="relative w-32 h-32 rounded-full bg-white border-[3px] border-[#FDBA74] shadow-[0_14px_32px_rgba(200,30,30,0.22)] flex items-center justify-center p-1.5 overflow-hidden"
                  >
                    <motion.img
                      src={mascotWavingImg}
                      alt="Maskot Ayam Ceria Geprek Aja melambaikan tangan"
                      animate={{ y: [0, -4, 0], rotate: [-2.5, 2.5, -2.5] }}
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="w-full h-full object-contain select-none"
                    />
                  </motion.div>
                </button>
              </div>

              {/* Animated Speech Callout Banner */}
              <div className="mb-3">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.button
                    key={calloutIdx}
                    type="button"
                    onClick={handleMascotTap}
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.22 }}
                    className="w-full text-center bg-white border border-[#FDBA74] text-[#C81E1E] font-display text-xs font-extrabold px-3 py-2 rounded-2xl shadow-xs cursor-pointer hover:bg-[#FFF7ED] transition-colors"
                  >
                    {MASCOT_CALLOUTS[calloutIdx]}
                  </motion.button>
                </AnimatePresence>
              </div>

              {/* Action Cards */}
              <div className="space-y-2.5">
                {/* Action 1: Promo with gentle sheen */}
                <motion.button
                  type="button"
                  onClick={onGoPromo}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative overflow-hidden w-full text-left bg-gradient-to-r from-[#C81E1E] to-[#EA580C] hover:from-[#B91C1C] hover:to-[#C2410C] text-white rounded-2xl p-3 shadow-[0_10px_22px_rgba(200,30,30,0.24)] transition-all cursor-pointer flex items-center gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-promo-shimmer"
                  />
                  <span className="relative w-10 h-10 rounded-xl bg-white/18 backdrop-blur-sm inline-flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Flame className="w-5 h-5 text-white" aria-hidden="true" />
                  </span>
                  <div className="relative min-w-0 flex-1">
                    <p className="font-display text-sm font-extrabold leading-tight">
                      Promo Spesial
                    </p>
                    <p className="text-[11px] text-white/90 mt-0.5 leading-snug">
                      Hemat s/d Rp 5.000
                    </p>
                  </div>
                  <ArrowUpRight
                    className="relative w-4 h-4 text-white/85 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                    aria-hidden="true"
                  />
                </motion.button>

                {/* Action 2: Pesanan Rombongan */}
                <motion.button
                  type="button"
                  onClick={onGoNasiBox}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="group w-full text-left bg-white hover:bg-[#ECFDF5] border border-[#E8DFD1] hover:border-[#166534] rounded-2xl p-3 shadow-xs transition-all cursor-pointer flex items-center gap-3"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#166534] text-white inline-flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Package className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm font-extrabold text-[#1E1915] leading-tight">
                      Pesanan Rombongan
                    </p>
                    <p className="text-[11px] text-[#5B5149] mt-0.5 leading-snug">
                      Nasi Box · Diskon 10%
                    </p>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#166534] opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                    aria-hidden="true"
                  />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </aside>

      {/* Mobile (<768px): Animated Mascot Medallion Bar at Bottom-Right */}
      <aside
        aria-label="Pintasan mobile promo dan pesanan rombongan"
        className="md:hidden fixed bottom-3 right-3 z-30"
      >
        <AnimatePresence mode="wait" initial={false}>
          {collapsed ? (
            <motion.button
              key="mobile-collapsed"
              type="button"
              onClick={() => setCollapsed(false)}
              initial={{ opacity: 0, y: 16, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.88 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              aria-label="Tampilkan pintasan Promo dan Rombongan"
              className="min-h-[46px] inline-flex items-center gap-2 bg-[#1E1915] text-white text-xs font-bold pl-1.5 pr-3.5 py-1.5 rounded-full shadow-[0_12px_28px_rgba(30,25,21,0.26)] border border-[#FDBA74]/70 cursor-pointer"
            >
              <motion.span
                animate={{ y: [0, -3, 0], rotate: [-4, 4, -4] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-10 h-10 -my-1 rounded-full bg-white border border-[#FDBA74] flex items-center justify-center p-0.5 overflow-hidden shrink-0"
              >
                <img
                  src={mascotWavingImg}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-contain"
                />
              </motion.span>
              <span>Promo &amp; Box</span>
            </motion.button>
          ) : (
            <motion.div
              key="mobile-expanded"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 340, damping: 24 }}
              className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-md border border-[#FDBA74]/80 rounded-2xl p-1.5 shadow-[0_14px_34px_rgba(30,25,21,0.22)]"
            >
              <button
                type="button"
                onClick={handleMascotTap}
                aria-label="Sapa maskot Geprek Aja"
                className="relative shrink-0 cursor-pointer"
              >
                <motion.span
                  key={`m-${hopCount}`}
                  animate={
                    hopCount > 0
                      ? { y: [0, -10, 0], scale: [1, 1.18, 1], rotate: [0, -10, 10, 0] }
                      : { y: [0, -3, 0], rotate: [-3, 3, -3] }
                  }
                  transition={
                    hopCount > 0
                      ? { duration: 0.45 }
                      : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="w-12 h-12 -mt-3 rounded-full bg-white border-2 border-[#FDBA74] shadow-md flex items-center justify-center p-0.5 overflow-hidden"
                >
                  <img
                    src={mascotWavingImg}
                    alt="Maskot Geprek Aja"
                    className="w-full h-full object-contain select-none"
                  />
                </motion.span>
              </button>
              <motion.button
                type="button"
                onClick={onGoPromo}
                whileTap={{ scale: 0.95 }}
                className="min-h-[42px] inline-flex items-center gap-1.5 bg-gradient-to-r from-[#C81E1E] to-[#EA580C] text-white text-xs font-bold px-3 py-2 rounded-xl whitespace-nowrap shadow-xs cursor-pointer"
              >
                <Flame className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Promo</span>
              </motion.button>
              <motion.button
                type="button"
                onClick={onGoNasiBox}
                whileTap={{ scale: 0.95 }}
                className="min-h-[42px] inline-flex items-center gap-1.5 bg-[#166534] text-white text-xs font-bold px-3 py-2 rounded-xl whitespace-nowrap cursor-pointer"
              >
                <Package className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Rombongan</span>
              </motion.button>
              <button
                type="button"
                onClick={() => setCollapsed(true)}
                aria-label="Tutup pintasan promo"
                className="w-8 h-10 inline-flex items-center justify-center text-[#786B5E] hover:text-[#1E1915] rounded-xl cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </aside>
    </>
  );
};

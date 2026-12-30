import React, { useEffect, useRef, useState } from 'react';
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

const AUTO_CLOSE_MS = 3500;

export const FloatingPromoDock: React.FC<FloatingPromoDockProps> = ({
  visible,
  onGoPromo,
  onGoNasiBox,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [calloutIdx, setCalloutIdx] = useState(0);
  const [hopCount, setHopCount] = useState(0);
  const hasAutoClosedRef = useRef(false);

  useEffect(() => {
    if (!visible || collapsed || hasAutoClosedRef.current) return;
    const autoCloseTimer = window.setTimeout(() => {
      hasAutoClosedRef.current = true;
      setCollapsed(true);
    }, AUTO_CLOSE_MS);
    return () => window.clearTimeout(autoCloseTimer);
  }, [visible, collapsed]);

  useEffect(() => {
    if (!visible || collapsed) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setCalloutIdx((prev) => (prev + 1) % MASCOT_CALLOUTS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [visible, collapsed]);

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
              initial={{ opacity: 0, y: 16, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.92 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Buka pintasan Promo dan Pesanan Rombongan"
              className="group relative flex items-center gap-3 bg-[#1E1915] hover:bg-[#C81E1E] text-white pl-2 pr-4 py-2 rounded-full shadow-[0_14px_30px_rgba(30,25,21,0.24)] border-2 border-[#FDBA74]/85 transition-colors cursor-pointer"
            >
              <span className="w-16 h-16 -my-2 rounded-full bg-white border-[2.5px] border-[#FDBA74] shadow-md flex items-center justify-center p-1 overflow-hidden shrink-0 animate-mascot-float">
                <img
                  src={mascotWavingImg}
                  alt=""
                  width={128}
                  height={128}
                  loading="lazy"
                  decoding="async"
                  aria-hidden="true"
                  className="w-full h-full object-contain select-none"
                />
              </span>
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
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.94 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[208px] bg-gradient-to-b from-[#FFFDF9] via-[#FFF9F2] to-[#FFF2E2] border-2 border-[#FDBA74]/85 rounded-3xl p-2.5 pt-[60px] shadow-[0_18px_38px_rgba(30,25,21,0.16)]"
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

              {/* Popping Mascot Medallion */}
              <div className="absolute -top-16 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
                <span
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.36)_0%,transparent_70%)] pointer-events-none"
                />

                <button
                  type="button"
                  onClick={handleMascotTap}
                  aria-label="Sapa maskot Geprek Aja untuk lihat info promo"
                  className="group relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] rounded-full"
                >
                  <motion.div
                    key={hopCount}
                    animate={
                      hopCount > 0
                        ? {
                            y: [0, -16, 0, -6, 0],
                            scale: [1, 1.12, 0.95, 1.04, 1],
                            rotate: [0, -7, 7, -3, 0],
                          }
                        : { y: 0, scale: 1 }
                    }
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                    whileHover={{ scale: 1.06 }}
                    className="relative w-32 h-32 rounded-full bg-white border-[3px] border-[#FDBA74] shadow-[0_12px_26px_rgba(200,30,30,0.20)] flex items-center justify-center p-1.5 overflow-hidden"
                  >
                    <img
                      src={mascotWavingImg}
                      alt="Maskot Ayam Ceria Geprek Aja melambaikan tangan"
                      width={128}
                      height={128}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-contain select-none animate-mascot-float"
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
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="w-full text-center bg-white border border-[#FDBA74] text-[#C81E1E] font-display text-xs font-extrabold px-3 py-2 rounded-2xl shadow-xs cursor-pointer hover:bg-[#FFF7ED] transition-colors"
                  >
                    {MASCOT_CALLOUTS[calloutIdx]}
                  </motion.button>
                </AnimatePresence>
              </div>

              {/* Action Cards */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={onGoPromo}
                  className="group relative overflow-hidden w-full text-left bg-gradient-to-r from-[#C81E1E] to-[#EA580C] hover:from-[#B91C1C] hover:to-[#C2410C] hover:-translate-y-0.5 active:scale-[0.98] text-white rounded-2xl p-3 shadow-[0_10px_22px_rgba(200,30,30,0.22)] transition-[transform,opacity,background-color] duration-150 ease-out cursor-pointer flex items-center gap-3"
                >
                  <span className="relative w-10 h-10 rounded-xl bg-white/18 inline-flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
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
                </button>

                <button
                  type="button"
                  onClick={onGoNasiBox}
                  className="group w-full text-left bg-white hover:bg-[#ECFDF5] hover:-translate-y-0.5 active:scale-[0.98] border border-[#E8DFD1] hover:border-[#166534] rounded-2xl p-3 shadow-xs transition-[transform,border-color,background-color] duration-150 ease-out cursor-pointer flex items-center gap-3"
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
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </aside>

      {/* Mobile (<768px): Compact Mascot Bar at Bottom-Right */}
      <aside
        aria-label="Pintasan mobile promo dan pesanan rombongan"
        className="md:hidden fixed bottom-3 right-3 z-30"
      >
        {collapsed ? (
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            aria-label="Tampilkan pintasan Promo dan Rombongan"
            className="min-h-[46px] inline-flex items-center gap-2 bg-[#1E1915] active:scale-[0.97] text-white text-xs font-bold pl-1.5 pr-3.5 py-1.5 rounded-full shadow-[0_12px_28px_rgba(30,25,21,0.24)] border border-[#FDBA74]/70 cursor-pointer transition-transform"
          >
            <span className="w-10 h-10 -my-1 rounded-full bg-white border border-[#FDBA74] flex items-center justify-center p-0.5 overflow-hidden shrink-0">
              <img
                src={mascotWavingImg}
                alt=""
                width={80}
                height={80}
                loading="lazy"
                decoding="async"
                aria-hidden="true"
                className="w-full h-full object-contain"
              />
            </span>
            <span>Promo &amp; Box</span>
          </button>
        ) : (
          <div className="inline-flex items-center gap-1.5 bg-white border border-[#FDBA74]/80 rounded-2xl p-1.5 shadow-[0_14px_34px_rgba(30,25,21,0.20)]">
            <button
              type="button"
              onClick={handleMascotTap}
              aria-label="Sapa maskot Geprek Aja"
              className="relative shrink-0 cursor-pointer"
            >
              <span className="w-12 h-12 -mt-3 rounded-full bg-white border-2 border-[#FDBA74] shadow-md flex items-center justify-center p-0.5 overflow-hidden block animate-mascot-float">
                <img
                  src={mascotWavingImg}
                  alt="Maskot Geprek Aja"
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain select-none"
                />
              </span>
            </button>
            <button
              type="button"
              onClick={onGoPromo}
              className="min-h-[42px] inline-flex items-center gap-1.5 bg-gradient-to-r from-[#C81E1E] to-[#EA580C] active:scale-[0.97] text-white text-xs font-bold px-3 py-2 rounded-xl whitespace-nowrap shadow-xs cursor-pointer"
            >
              <Flame className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Promo</span>
            </button>
            <button
              type="button"
              onClick={onGoNasiBox}
              className="min-h-[42px] inline-flex items-center gap-1.5 bg-[#166534] active:scale-[0.97] text-white text-xs font-bold px-3 py-2 rounded-xl whitespace-nowrap cursor-pointer"
            >
              <Package className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Rombongan</span>
            </button>
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Tutup pintasan promo"
              className="w-8 h-10 inline-flex items-center justify-center text-[#786B5E] hover:text-[#1E1915] rounded-xl cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

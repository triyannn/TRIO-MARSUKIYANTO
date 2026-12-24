import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  Pause,
  Play,
  Users,
  X,
} from 'lucide-react';
import {
  ROOM_TOUR_SPOTS,
  type RoomTourCategory,
  type RoomTourSpot,
} from '../data/facilityData';
import type { ReservationAreaOption } from '../utils/reservationLogic';

interface RoomTourShowcaseProps {
  onSelectBookingArea: (area: ReservationAreaOption) => void;
}

const TOUR_TABS: Array<{ id: RoomTourCategory; label: string }> = [
  { id: 'semua', label: 'Semua Spot' },
  { id: 'ruang-makan', label: 'Ruang Makan' },
  { id: 'keluarga-acara', label: 'Keluarga & Acara' },
  { id: 'fasilitas', label: 'Fasad & Fasilitas' },
];

export const RoomTourShowcase: React.FC<RoomTourShowcaseProps> = ({
  onSelectBookingArea,
}) => {
  const [category, setCategory] = useState<RoomTourCategory>('semua');
  const [activeId, setActiveId] = useState<string>(ROOM_TOUR_SPOTS[0].id);
  const [slideDir, setSlideDir] = useState<number>(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const visibleSpots = useMemo(
    () =>
      category === 'semua'
        ? ROOM_TOUR_SPOTS
        : ROOM_TOUR_SPOTS.filter((spot) => spot.category === category),
    [category]
  );

  const activeIndex = useMemo(() => {
    const idx = visibleSpots.findIndex((s) => s.id === activeId);
    return idx >= 0 ? idx : 0;
  }, [visibleSpots, activeId]);

  const activeSpot: RoomTourSpot = visibleSpots[activeIndex] ?? ROOM_TOUR_SPOTS[0];

  const handleSelectSpot = (spotId: string) => {
    const nextIdx = visibleSpots.findIndex((s) => s.id === spotId);
    if (nextIdx === -1 || spotId === activeSpot.id) return;
    setSlideDir(nextIdx > activeIndex ? 1 : -1);
    setActiveId(spotId);
  };

  const handleStep = (delta: number) => {
    if (visibleSpots.length <= 1) return;
    setSlideDir(delta);
    const nextIdx = (activeIndex + delta + visibleSpots.length) % visibleSpots.length;
    setActiveId(visibleSpots[nextIdx].id);
  };

  const handleChangeCategory = (nextCat: RoomTourCategory) => {
    setCategory(nextCat);
    const nextList =
      nextCat === 'semua'
        ? ROOM_TOUR_SPOTS
        : ROOM_TOUR_SPOTS.filter((spot) => spot.category === nextCat);
    if (nextList.length > 0 && !nextList.some((s) => s.id === activeId)) {
      setSlideDir(1);
      setActiveId(nextList[0].id);
    }
  };

  // Optional gentle auto-tour
  useEffect(() => {
    if (!isAutoPlaying || isHovered || lightboxOpen || visibleSpots.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setSlideDir(1);
      setActiveId((prevId) => {
        const idx = visibleSpots.findIndex((s) => s.id === prevId);
        const safeIdx = idx >= 0 ? idx : 0;
        return visibleSpots[(safeIdx + 1) % visibleSpots.length].id;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, lightboxOpen, visibleSpots]);

  // Keyboard navigation inside lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      else if (e.key === 'ArrowRight') handleStep(1);
      else if (e.key === 'ArrowLeft') handleStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div
      data-testid="reservasi-room-tour"
      className="w-full bg-white border border-[#E8DFD1] rounded-2xl p-5 sm:p-7 space-y-5 shadow-[0_6px_22px_rgba(30,25,21,0.03)]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#F5EFE6] pb-4">
        <div className="space-y-1.5">
          <p className="inline-flex items-start gap-1.5 text-xs font-semibold text-[#EA580C]">
            <Camera className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>Room Tour Interaktif · {ROOM_TOUR_SPOTS.length} Area Outlet Wonogiri</span>
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E1915] text-balance">
            Intip Kenyamanan Ruang Makan{' '}
            <span className="font-editorial italic text-[#166534]">
              Sebelum Booking
            </span>
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter area room tour outlet"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#F5EFE6] border border-[#E8DFD1] rounded-xl self-start lg:self-auto"
        >
          {TOUR_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleChangeCategory(tab.id)}
                className={`relative px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#1E1915]' : 'text-[#5B5149] hover:text-[#1E1915]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="room-tour-filter-bg"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 bg-white rounded-lg shadow-xs"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Preview Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl overflow-hidden items-stretch">
        {/* Left: Smooth Crossfade Photo Viewer */}
        <div className="lg:col-span-7 relative aspect-[16/10] bg-[#1E1915] overflow-hidden group">
          <AnimatePresence mode="wait" initial={false} custom={slideDir}>
            <motion.img
              key={activeSpot.id}
              src={activeSpot.imagePath}
              alt={`${activeSpot.title} — ${activeSpot.subtitle}`}
              custom={slideDir}
              initial={{ opacity: 0.25, scale: 1.03, x: slideDir * 18 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0.25, scale: 0.99, x: slideDir * -18 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover select-none"
            />
          </AnimatePresence>

          {/* Subtle gradient scrims for legible controls */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/45 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
          />

          {/* Top Bar inside Photo */}
          <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-bold text-white px-2.5 py-1 rounded-lg shadow-xs ${activeSpot.badgeBg}`}
            >
              <span className="font-mono opacity-85">{activeSpot.orderLabel}</span>
              <span>{activeSpot.badgeLabel}</span>
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-label={
                  isAutoPlaying ? 'Jeda tur otomatis' : 'Mulai tur otomatis'
                }
                aria-pressed={isAutoPlaying}
                className="inline-flex items-center gap-1 bg-black/55 hover:bg-black/75 text-white text-[11px] font-semibold px-2.5 py-1.5 rounded-lg backdrop-blur-xs transition-colors cursor-pointer"
              >
                {isAutoPlaying ? (
                  <Pause className="w-3 h-3" aria-hidden="true" />
                ) : (
                  <Play className="w-3 h-3" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">
                  {isAutoPlaying ? 'Jeda Tur' : 'Auto Tur'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Perbesar foto ruangan layar penuh"
                className="inline-flex items-center justify-center w-8 h-8 bg-black/55 hover:bg-black/75 text-white rounded-lg backdrop-blur-xs transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Prev / Next Arrows */}
          {visibleSpots.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Area room tour sebelumnya"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#1E1915] shadow-md flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Area room tour berikutnya"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#1E1915] shadow-md flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          )}

          {/* Bottom Bar: Spot Counter & Progress Dots */}
          <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2 text-white">
            <span className="font-mono text-xs font-bold tabular-nums">
              {activeIndex + 1} / {visibleSpots.length}
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {visibleSpots.map((spot, idx) => (
                <button
                  key={`dot-${spot.id}`}
                  type="button"
                  tabIndex={-1}
                  onClick={() => handleSelectSpot(spot.id)}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-5 bg-white'
                      : 'w-1.5 bg-white/55 hover:bg-white/85'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Balanced Spot Info & Direct Booking Action */}
        <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-center gap-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`meta-${activeSpot.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#5B5149]">
                  <span className="inline-flex items-center gap-1 text-[#166534]">
                    <Users className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{activeSpot.capacityLabel}</span>
                  </span>
                  <span aria-hidden="true" className="text-[#D8CBB8]">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#EA580C]" aria-hidden="true" />
                    <span>{activeSpot.zoneLabel}</span>
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#1E1915] leading-snug">
                  {activeSpot.title}
                </h3>
                <p className="text-xs font-medium text-[#5B5149]">
                  {activeSpot.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-[#5B5149] leading-relaxed pt-1">
                  {activeSpot.description}
                </p>
              </div>

              <ul className="space-y-2 text-xs text-[#1E1915] border-t border-[#E8DFD1] pt-3.5">
                {activeSpot.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#166534] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectBookingArea(activeSpot.recommendedAreaId)}
                  className="inline-flex items-center justify-center gap-2 bg-[#1E1915] hover:bg-[#C81E1E] active:scale-[0.98] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Booking Area Ini</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 bg-white border border-[#E8DFD1] hover:border-[#1E1915] text-[#1E1915] text-xs font-semibold px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Perbesar Foto</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Thumbnail Strip (6 Spots) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {visibleSpots.map((spot) => {
          const isSelected = spot.id === activeSpot.id;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => handleSelectSpot(spot.id)}
              aria-pressed={isSelected}
              className={`group text-left rounded-xl overflow-hidden border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C81E1E] ${
                isSelected
                  ? 'border-[#C81E1E] bg-[#FEF2F2]/70 ring-1 ring-[#C81E1E]/25 -translate-y-0.5 shadow-sm'
                  : 'border-[#E8DFD1] bg-[#FAF7F2] hover:border-[#1E1915] hover:-translate-y-0.5'
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#F5EFE6]">
                <img
                  src={spot.imagePath}
                  alt={spot.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.06]"
                />
                <span
                  className={`absolute top-1.5 left-1.5 font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                    isSelected
                      ? 'bg-[#C81E1E] text-white'
                      : 'bg-black/60 text-white'
                  }`}
                >
                  {spot.orderLabel}
                </span>
              </div>
              <div className="p-2.5 space-y-0.5">
                <span
                  className={`block text-[10px] font-bold truncate ${
                    isSelected ? 'text-[#C81E1E]' : spot.accentColor
                  }`}
                >
                  {spot.badgeLabel}
                </span>
                <p className="font-display text-[11px] sm:text-xs font-bold text-[#1E1915] truncate">
                  {spot.zoneLabel}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau foto ${activeSpot.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-[#1E1915] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Tutup pratinjau layar penuh"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/65 hover:bg-[#C81E1E] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/10] bg-black overflow-hidden">
                <img
                  src={activeSpot.imagePath}
                  alt={activeSpot.title}
                  className="w-full h-full object-cover"
                />
                {visibleSpots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Foto sebelumnya"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#1E1915] flex items-center justify-center shadow-lg cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Foto berikutnya"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#1E1915] flex items-center justify-center shadow-lg cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white">
                <div className="min-w-0 space-y-0.5">
                  <p className="text-[11px] font-mono text-[#FDBA74]">
                    Spot {activeIndex + 1} / {visibleSpots.length} · {activeSpot.capacityLabel}
                  </p>
                  <h4 className="font-display text-base sm:text-lg font-extrabold truncate">
                    {activeSpot.title}
                  </h4>
                  <p className="text-xs text-white/75 line-clamp-2">
                    {activeSpot.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxOpen(false);
                    onSelectBookingArea(activeSpot.recommendedAreaId);
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-[#C81E1E] hover:bg-[#991B1B] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Booking Area Ini</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

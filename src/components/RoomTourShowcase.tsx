import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Baby,
  CarFront,
  Film,
  Maximize2,
  Pause,
  Play,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { ReservationAreaOption } from '../utils/reservationLogic';

interface RoomTourShowcaseProps {
  onSelectBookingArea: (area: ReservationAreaOption) => void;
}

const ROOM_TOUR_VIDEO_MP4 = '/assets/videos/room-tour-geprek-aja.mp4';
const ROOM_TOUR_VIDEO_MOV = '/assets/aistudio/IMG_3059_de98abd2.MOV';
const ROOM_TOUR_POSTER = '/assets/videos/room-tour-geprek-aja-poster.jpg';

const OUTLET_HIGHLIGHTS: Array<{
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;
  accentClass: string;
  areaId: ReservationAreaOption;
}> = [
  {
    id: 'keluarga',
    title: 'Indoor AC & Kursi Anak',
    description: 'Sejuk, bersih, tersedia high chair khusus balita.',
    icon: Baby,
    accentClass: 'text-[#EA580C]',
    areaId: 'Area Keluarga + Kursi Anak (High Chair)',
  },
  {
    id: 'rombongan',
    title: 'Kapasitas s/d 40 Orang',
    description: 'Meja panjang gabungan untuk bukber, arisan & rapat.',
    icon: Users,
    accentClass: 'text-[#C81E1E]',
    areaId: 'Area Rombongan / Bukber / Arisan',
  },
  {
    id: 'musholla',
    title: 'Musholla Bersih & Rapi',
    description: 'Lengkap sajadah, mukena, sarung & akses mudah.',
    icon: Sparkles,
    accentClass: 'text-[#166534]',
    areaId: 'Dekat Musholla & Akses Mudah',
  },
  {
    id: 'parkir',
    title: 'Teras & Parkir Luas',
    description: 'Area semi-outdoor santai, parkir motor & mobil lega.',
    icon: CarFront,
    accentClass: 'text-[#1E1915]',
    areaId: 'Sofa Booth AC Indoor',
  },
];

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const RoomTourShowcase: React.FC<RoomTourShowcaseProps> = ({
  onSelectBookingArea,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);
  const isVisibleRef = useRef(true);
  const lastTimeRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(26.9);

  const progressPct =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  useEffect(() => {
    const node = containerRef.current;
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;

    const tryPlay = () => {
      if (userPausedRef.current || document.hidden) return;
      const p = el.play();
      if (p && typeof p.catch === 'function') {
        p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    };

    if (!node || typeof IntersectionObserver === 'undefined') {
      isVisibleRef.current = true;
      tryPlay();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        isVisibleRef.current = visible;
        if (visible && !userPausedRef.current && !document.hidden) {
          tryPlay();
        } else if (!visible && !el.paused) {
          el.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);

    const handleVisibility = () => {
      if (document.hidden) {
        if (!el.paused) {
          el.pause();
          setIsPlaying(false);
        }
      } else if (isVisibleRef.current && !userPausedRef.current) {
        tryPlay();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      userPausedRef.current = false;
      const p = el.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => setIsPlaying(false));
      }
    } else {
      userPausedRef.current = true;
      el.pause();
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleSeek = (nextSec: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = nextSec;
    lastTimeRef.current = nextSec;
    setCurrentTime(nextSec);
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (typeof el.requestFullscreen === 'function') {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div
      ref={containerRef}
      data-testid="reservasi-room-tour"
      className="w-full bg-white border border-[#E8DFD1] rounded-2xl p-5 sm:p-7 space-y-5 shadow-[0_6px_22px_rgba(30,25,21,0.03)]"
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#F5EFE6] pb-4">
        <div className="space-y-1.5">
          <p className="inline-flex items-start gap-1.5 text-xs font-semibold text-[#EA580C]">
            <Film className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>Video Room Tour · Outlet Geprek Aja Wonogiri</span>
          </p>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E1915] text-balance">
            Intip Suasana Outlet Langsung{' '}
            <span className="font-editorial italic text-[#166534]">
              Sebelum Booking
            </span>
          </h2>
        </div>

        <button
          type="button"
          onClick={() =>
            onSelectBookingArea('Area Keluarga + Kursi Anak (High Chair)')
          }
          className="inline-flex items-center justify-center gap-2 bg-[#1E1915] hover:bg-[#C81E1E] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-all self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Booking Meja Sekarang</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Main Video Player Stage */}
      <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl overflow-hidden shadow-[0_10px_28px_rgba(30,25,21,0.06)]">
        <div className="relative aspect-video w-full bg-[#1E1915] overflow-hidden group">
          <video
            ref={videoRef}
            poster={ROOM_TOUR_POSTER}
            width={1280}
            height={720}
            playsInline
            loop
            muted={isMuted}
            preload="metadata"
            aria-label="Video Room Tour Outlet Geprek Aja Wonogiri"
            onClick={togglePlay}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onTimeUpdate={(e) => {
              const t = e.currentTarget.currentTime;
              if (Math.abs(t - lastTimeRef.current) >= 0.45 || e.currentTarget.ended) {
                lastTimeRef.current = t;
                setCurrentTime(t);
              }
            }}
            onLoadedMetadata={(e) => {
              if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
                setDuration(e.currentTarget.duration);
              }
            }}
            className="w-full h-full object-cover block cursor-pointer"
          >
            <source src={ROOM_TOUR_VIDEO_MP4} type="video/mp4" />
            <source src={ROOM_TOUR_VIDEO_MOV} type="video/quicktime" />
          </video>

          {/* Center Play Overlay when paused */}
          {!isPlaying && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Putar video room tour Geprek Aja"
              className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors cursor-pointer"
            >
              <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#C81E1E]/95 hover:bg-[#991B1B] text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105 active:scale-95">
                <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-white" aria-hidden="true" />
              </span>
            </button>
          )}
        </div>

        {/* Progress Bar + Clean Playback Controls */}
        <div className="px-4 sm:px-5 pt-3 pb-3.5 border-t border-[#E8DFD1] space-y-2.5 bg-white">
          <div className="relative flex items-center">
            <input
              type="range"
              min={0}
              max={duration || 26.9}
              step={0.1}
              value={currentTime}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label="Geser posisi video room tour"
              className="w-full h-1.5 rounded-full accent-[#C81E1E] cursor-pointer"
              style={{
                background: `linear-gradient(to right, #C81E1E ${progressPct}%, #E8DFD1 ${progressPct}%)`,
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[#5B5149]">
              <span className="font-semibold text-[#1E1915]">
                {isPlaying ? 'Sedang diputar' : 'Siap diputar'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-[#166534] font-semibold">
                HD
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Jeda video room tour' : 'Putar video room tour'}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E8DFD1] hover:border-[#1E1915] text-xs font-semibold text-[#1E1915] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{isPlaying ? 'Jeda' : 'Putar'}</span>
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Nyalakan suara video' : 'Bisukan suara video'}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E8DFD1] hover:border-[#1E1915] text-xs font-semibold text-[#1E1915] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-3.5 h-3.5 text-[#786B5E]" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#166534]" aria-hidden="true" />
                )}
                <span>{isMuted ? 'Nyalakan Suara' : 'Suara Aktif'}</span>
              </button>

              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Tampilkan video layar penuh"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1E1915] hover:bg-[#C81E1E] text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Layar Penuh</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Facility Highlight Strip linked to reservation area */}
      <div className="pt-1 border-t border-[#F5EFE6] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#F0E8DC]">
        {OUTLET_HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectBookingArea(item.areaId)}
              className="group text-left py-3.5 sm:px-4 first:sm:pl-0 last:sm:pr-0 flex items-start gap-3 transition-colors hover:bg-[#FAF7F2]/70 rounded-xl cursor-pointer"
            >
              <Icon
                className={`w-5 h-5 shrink-0 mt-0.5 ${item.accentClass} transition-transform group-hover:scale-110`}
                aria-hidden="true"
              />
              <div className="min-w-0 space-y-0.5">
                <p className="font-display text-sm font-bold text-[#1E1915] group-hover:text-[#C81E1E] transition-colors">
                  {item.title}
                </p>
                <p className="text-xs text-[#5B5149] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

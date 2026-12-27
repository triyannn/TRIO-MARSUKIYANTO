import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Maximize2,
  Pause,
  Play,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MENU_ITEMS, type MenuItem } from '../data/menuData';
import { HD_SHOWCASE_VIDEO, type ShowcaseVideoAsset } from '../data/videoData';
import { formatRupiah } from '../utils/orderLogic';

interface VideoShowcaseSectionProps {
  videoAsset?: ShowcaseVideoAsset;
  sectionId?: string;
  embedded?: boolean;
  onSelectDish: (item: MenuItem) => void;
  onGoToMenu: () => void;
}

function formatVideoTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const VideoShowcaseSection: React.FC<VideoShowcaseSectionProps> = ({
  videoAsset = HD_SHOWCASE_VIDEO,
  sectionId = 'video-sajian',
  embedded = false,
  onSelectDish,
  onGoToMenu,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);
  const isVisibleRef = useRef(false);
  const lastTimeRef = useRef(0);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(90.0);

  const featuredDishes = videoAsset.featuredMenuIds
    .map((id) => MENU_ITEMS.find((item) => item.id === id))
    .filter((item): item is MenuItem => Boolean(item));

  // Defer downloading multi-MB MP4 until near viewport, and pause offscreen to stop decoding
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      isVisibleRef.current = true;
      setShouldLoadVideo(true);
      return;
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoadVideo(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );

    const playObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        isVisibleRef.current = visible;
        const el = videoRef.current;
        if (!el) return;
        if (visible && !userPausedRef.current && !document.hidden) {
          const p = el.play();
          if (p && typeof p.catch === 'function') {
            p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
          }
        } else if (!visible && !el.paused) {
          el.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.15 }
    );

    loadObserver.observe(node);
    playObserver.observe(node);

    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      const el = videoRef.current;
      if (!el) return;
      if (document.hidden) {
        if (!el.paused) {
          el.pause();
          setIsPlaying(false);
        }
      } else if (isVisibleRef.current && !userPausedRef.current) {
        const p = el.play();
        if (p && typeof p.catch === 'function') {
          p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        }
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    if (!shouldLoadVideo || !isVisibleRef.current || userPausedRef.current || document.hidden) return;
    const el = videoRef.current;
    if (!el) return;
    const tryPlay = el.play();
    if (tryPlay && typeof tryPlay.catch === 'function') {
      tryPlay
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [shouldLoadVideo, videoAsset.videoSrc]);

  const togglePlay = () => {
    if (!shouldLoadVideo) {
      userPausedRef.current = false;
      setShouldLoadVideo(true);
      return;
    }
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      userPausedRef.current = false;
      const p = el.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
      setIsPlaying(true);
    } else {
      userPausedRef.current = true;
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    const el = videoRef.current;
    if (el) {
      el.muted = nextMuted;
    }
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (typeof el.requestFullscreen === 'function') {
      el.requestFullscreen().catch(() => {});
    }
  };

  const handleSeek = (nextSec: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = nextSec;
    lastTimeRef.current = nextSec;
    setCurrentTime(nextSec);
  };

  const progressPct =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  const headingId = `${sectionId}-heading`;
  const dishGridCols =
    featuredDishes.length >= 3 ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2';

  const innerContent = (
    <div
      ref={containerRef}
      className={embedded ? 'max-w-5xl mx-auto space-y-6' : 'max-w-5xl mx-auto px-4 sm:px-6 space-y-6'}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-1.5">
          <p className="text-xs font-semibold text-[#C81E1E]">
            {videoAsset.kicker}
          </p>
          <h2
            id={headingId}
            className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E1915] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {videoAsset.headingLead}{' '}
            <span className="font-editorial italic text-[#C81E1E]">
              {videoAsset.headingHighlight}
            </span>
          </h2>
          <p className="text-sm text-[#5B5149] leading-relaxed">
            {videoAsset.subtitle}
          </p>
        </div>

        {!embedded && (
          <button
            type="button"
            onClick={onGoToMenu}
            className="inline-flex items-center gap-2 bg-[#1E1915] hover:bg-[#C81E1E] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Lihat Semua {MENU_ITEMS.length} Menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Full Crisp 16:9 HD Cinema Player */}
      <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl overflow-hidden shadow-[0_10px_28px_rgba(30,25,21,0.06)]">
        <div className="aspect-video w-full bg-[#1E1915] relative overflow-hidden">
          <video
            ref={videoRef}
            src={shouldLoadVideo ? videoAsset.videoSrc : undefined}
            poster={videoAsset.posterSrc}
            width={videoAsset.width}
            height={videoAsset.height}
            muted={isMuted}
            loop
            playsInline
            preload={shouldLoadVideo ? 'metadata' : 'none'}
            aria-label={videoAsset.title}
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
              if (e.currentTarget.duration) {
                setDuration(e.currentTarget.duration);
              }
            }}
            className="w-full h-full object-cover block"
          />
        </div>

        <div className="px-4 sm:px-6 pt-3 pb-3.5 border-t border-[#E8DFD1] space-y-2.5 bg-white">
          <div className="relative flex items-center">
            <input
              type="range"
              min={0}
              max={duration || 90.0}
              step={0.1}
              value={currentTime}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label="Geser posisi video"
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
              {formatVideoTime(currentTime)} / {formatVideoTime(duration)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-[#166534] font-semibold">
              HD 720p
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Jeda video sajian' : 'Putar video sajian'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#E8DFD1] hover:border-[#1E1915] text-xs font-semibold text-[#1E1915] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#E8DFD1] hover:border-[#1E1915] text-xs font-semibold text-[#1E1915] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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

      {/* Quick Order Strip for the Dishes Featured in the Video */}
      <div className={`grid ${dishGridCols} gap-4`}>
        {featuredDishes.map((dish) => (
          <div
            key={dish.id}
            className="bg-[#FAF7F2] border border-[#E8DFD1] hover:border-[#D97706] rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 transition-colors"
          >
            <div className="min-w-0 space-y-0.5">
              <p className="text-xs font-medium text-[#EA580C] truncate">
                Sajian di Video · {dish.shortSpec}
              </p>
              <h3 className="font-display text-base font-extrabold text-[#1E1915] truncate">
                {dish.name}
              </h3>
              <p className="font-mono text-sm font-bold text-[#1E1915] tabular-nums pt-0.5">
                {formatRupiah(dish.price)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectDish(dish)}
              aria-label={`Pesan ${dish.name}`}
              className="inline-flex items-center gap-1.5 bg-[#1E1915] hover:bg-[#C81E1E] text-white text-xs font-semibold px-3.5 py-2.5 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pesan</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div id={sectionId} aria-labelledby={headingId} className="pt-8 border-t border-[#E8DFD1]">
        {innerContent}
      </div>
    );
  }

  return (
    <section
      id={sectionId}
      aria-labelledby={headingId}
      className="py-14 sm:py-16 bg-white border-b border-[#E8DFD1]"
    >
      {innerContent}
    </section>
  );
};

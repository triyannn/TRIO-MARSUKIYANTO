import React from 'react';
import { ArrowRight, Clock, ExternalLink, MapPin } from 'lucide-react';
import { OUTLETS, type OutletLocation } from '../data/menuData';

interface HomeLocationPluginProps {
  selectedOutletId: string;
  onSelectOutlet: (id: string) => void;
  onOpenFullLocation: () => void;
}

export const HomeLocationPlugin: React.FC<HomeLocationPluginProps> = ({
  selectedOutletId,
  onSelectOutlet,
  onOpenFullLocation,
}) => {
  const activeOutlet: OutletLocation =
    OUTLETS.find((o) => o.id === selectedOutletId) ?? OUTLETS[0];

  const shortOutletLabel = (outlet: OutletLocation) =>
    outlet.id === 'wonogiri-kota'
      ? 'Wonogiri Kota'
      : outlet.id === 'selogiri'
        ? 'Selogiri'
        : 'Baturetno';

  return (
    <section
      id="beranda-lokasi-plugin"
      aria-labelledby="beranda-lokasi-heading"
      className="py-8 sm:py-10 bg-white border-t border-[#E8DFD1]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5">
          {/* Left: Mini Map Badge + Active Outlet Info */}
          <div className="flex items-start gap-3.5 min-w-0 flex-1">
            <div
              className="w-11 h-11 rounded-xl bg-[#ECFDF5] border border-[#BBF7D0] flex items-center justify-center shrink-0 relative overflow-hidden"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 44 44"
                className="w-full h-full absolute inset-0 opacity-35"
              >
                <path
                  d="M0 14 L44 10 M0 30 L44 26 M16 0 L12 44 M32 0 L28 44"
                  stroke="#166534"
                  strokeWidth="1.2"
                  fill="none"
                />
              </svg>
              <MapPin className="w-5 h-5 text-[#166534] relative z-10" />
            </div>

            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                <span className="text-[11px] font-semibold text-[#166534]">
                  Cabang Outlet Wonogiri
                </span>
                <span aria-hidden="true" className="text-[#D8CBB8]">·</span>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#5B5149]">
                  <Clock className="w-3 h-3 text-[#EA580C]" aria-hidden="true" />
                  <span>{activeOutlet.hours}</span>
                </span>
              </div>
              <h2
                id="beranda-lokasi-heading"
                className="font-display text-base sm:text-lg font-extrabold text-[#1E1915] leading-snug"
              >
                {activeOutlet.name}
              </h2>
              <p className="text-xs text-[#5B5149] leading-relaxed line-clamp-1 sm:line-clamp-none">
                {activeOutlet.address}
              </p>
            </div>
          </div>

          {/* Center: Compact 3-Outlet Switcher */}
          <div
            role="tablist"
            aria-label="Pilih cepat cabang Geprek Aja Wonogiri"
            className="flex flex-wrap items-center gap-1 bg-white border border-[#E8DFD1] p-1 rounded-xl shrink-0 self-start lg:self-center"
          >
            {OUTLETS.map((outlet) => {
              const active = outlet.id === activeOutlet.id;
              return (
                <button
                  key={outlet.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectOutlet(outlet.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#166534] text-white'
                      : 'text-[#5B5149] hover:text-[#1E1915]'
                  }`}
                >
                  {shortOutletLabel(outlet)}
                </button>
              );
            })}
          </div>

          {/* Right: Compact Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={activeOutlet.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-white border border-[#E8DFD1] hover:border-[#166534] text-[#1E1915] text-xs font-semibold px-3.5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
            >
              <span>Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#166534]" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenFullLocation}
              className="inline-flex items-center gap-1.5 bg-[#1E1915] hover:bg-[#166534] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Reservasi Meja</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

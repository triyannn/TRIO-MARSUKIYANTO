import React, { useCallback, useEffect, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
  type MapCameraChangedEvent,
} from '@vis.gl/react-google-maps';
import {
  Clock,
  ExternalLink,
  Globe2,
  Layers,
  MapPin,
  MessageCircle,
  Navigation,
} from 'lucide-react';
import { OUTLETS, type OutletLocation } from '../data/menuData';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string) || '';

type MapViewType = 'hybrid' | 'satellite' | 'roadmap' | 'terrain';

const VIEW_MODES: { id: MapViewType; label: string }[] = [
  { id: 'hybrid', label: 'Satelit + Label' },
  { id: 'satellite', label: 'Satelit Murni' },
  { id: 'roadmap', label: 'Peta Jalan' },
  { id: 'terrain', label: 'Medan' },
];

// Official Places API (New) lookup queries anchored to public Wonogiri landmarks
const OUTLET_PLACE_QUERIES: Record<string, string> = {
  'wonogiri-kota': 'Alun-Alun Giri Krida Bakti, Wonogiri, Jawa Tengah, Indonesia',
  selogiri: 'Terminal Giri Adipura, Selogiri, Wonogiri, Jawa Tengah, Indonesia',
  baturetno: 'Pasar Baturetno, Wonogiri, Jawa Tengah, Indonesia',
};

type LatLngLiteral = { lat: number; lng: number };

interface ResolvedOutletPlace {
  position: LatLngLiteral;
  formattedAddress?: string;
}

interface OutletMarkerProps {
  outlet: OutletLocation;
  position: LatLngLiteral;
  isActive: boolean;
  showInfo: boolean;
  onSelect: () => void;
  onCloseInfo: () => void;
}

const OutletMarkerWithInfo: React.FC<OutletMarkerProps> = ({
  outlet,
  position,
  isActive,
  showInfo,
  onSelect,
  onCloseInfo,
}) => {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        title={outlet.name}
        zIndex={isActive ? 20 : 10}
        onClick={onSelect}
      >
        <Pin
          background={isActive ? '#C81E1E' : '#166534'}
          borderColor="#FFFFFF"
          glyphColor="#FFFFFF"
          scale={isActive ? 1.3 : 1.05}
        />
      </AdvancedMarker>

      {isActive && showInfo && marker && (
        <InfoWindow anchor={marker} maxWidth={230} onCloseClick={onCloseInfo}>
          <div className="p-0.5 space-y-1 text-left font-sans">
            <p className="text-[11px] font-bold uppercase tracking-wide text-[#166534]">
              Geprek Aja · {outlet.district}
            </p>
            <p className="text-sm font-bold text-[#1E1915] leading-snug">
              {outlet.name}
            </p>
            <p className="text-xs text-[#5B5149] leading-relaxed">
              {outlet.address}
            </p>
            <p className="text-[11px] text-[#EA580C] font-semibold">
              Buka {outlet.hours} · Estimasi ~{outlet.prepMinutes} menit
            </p>
            <a
              href={outlet.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#C81E1E] hover:underline pt-0.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#166534]"
            >
              <span>Buka Rute Google Maps</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

interface InteractiveSatelliteCanvasProps {
  activeOutlet: OutletLocation;
  mapViewMode: MapViewType;
  onSelectOutlet: (id: string) => void;
  showAllTrigger: number;
}

const InteractiveSatelliteCanvas: React.FC<InteractiveSatelliteCanvasProps> = ({
  activeOutlet,
  mapViewMode,
  onSelectOutlet,
  showAllTrigger,
}) => {
  const status = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const geocodingLib = useMapsLibrary('geocoding');

  const [resolvedPlaces, setResolvedPlaces] = useState<
    Record<string, ResolvedOutletPlace>
  >({});
  const [regionCenter, setRegionCenter] =
    useState<LatLngLiteral | null>(null);
  const [camera, setCamera] = useState<{
    center: LatLngLiteral;
    zoom: number;
  } | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);

  // Resolve real Wonogiri coordinates dynamically from active Google Maps APIs (no hardcoded coordinates)
  useEffect(() => {
    let cancelled = false;
    if (!placesLib && !geocodingLib) return;

    const resolveLocations = async () => {
      const nextResolved: Record<string, ResolvedOutletPlace> = {};

      if (placesLib) {
        await Promise.all(
          OUTLETS.map(async (outlet) => {
            const textQuery = OUTLET_PLACE_QUERIES[outlet.id];
            if (!textQuery) return;
            try {
              const { places } = await placesLib.Place.searchByText({
                textQuery,
                fields: ['id', 'displayName', 'location', 'formattedAddress'],
                maxResultCount: 1,
                region: 'ID',
              });
              const place = places?.[0];
              if (place?.location) {
                nextResolved[outlet.id] = {
                  position: {
                    lat: place.location.lat(),
                    lng: place.location.lng(),
                  },
                  formattedAddress: place.formattedAddress ?? undefined,
                };
              }
            } catch (err) {
              const msg = String(err);
              if (
                msg.includes('RESOURCE_EXHAUSTED') ||
                msg.includes('OVER_QUERY_LIMIT') ||
                msg.includes('429')
              ) {
                window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
              }
            }
          })
        );
      }

      // If Places API searchByText didn't populate all outlets, resolve via Maps Geocoder JS wrapper
      if (Object.keys(nextResolved).length === 0 && geocodingLib) {
        const geocoder = new geocodingLib.Geocoder();
        await Promise.all(
          OUTLETS.map(async (outlet) => {
            const address = OUTLET_PLACE_QUERIES[outlet.id];
            if (!address) return;
            try {
              const res = await geocoder.geocode({ address, region: 'ID' });
              const loc = res.results?.[0]?.geometry?.location;
              if (loc) {
                nextResolved[outlet.id] = {
                  position: { lat: loc.lat(), lng: loc.lng() },
                  formattedAddress: res.results?.[0]?.formatted_address,
                };
              }
            } catch (err) {
              const msg = String(err);
              if (msg.includes('OVER_QUERY_LIMIT') || msg.includes('429')) {
                window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
              }
            }
          })
        );
      }

      if (cancelled) return;
      if (Object.keys(nextResolved).length > 0) {
        setResolvedPlaces(nextResolved);
        const firstPos =
          nextResolved[activeOutlet.id]?.position ??
          Object.values(nextResolved)[0]?.position;
        if (firstPos) {
          setRegionCenter(firstPos);
          setCamera({ center: firstPos, zoom: 16 });
        }
      }
    };

    void resolveLocations();
    return () => {
      cancelled = true;
    };
  }, [placesLib, geocodingLib]);

  // Smoothly pan & zoom to active outlet whenever user picks another tab or pin
  useEffect(() => {
    const target = resolvedPlaces[activeOutlet.id]?.position;
    if (target) {
      setCamera({ center: target, zoom: 16 });
      setInfoOpen(true);
    }
  }, [activeOutlet.id, resolvedPlaces]);

  // Overview zoom showing all 3 Wonogiri outlets simultaneously
  useEffect(() => {
    if (showAllTrigger === 0) return;
    const allPoints = Object.values(resolvedPlaces).map((r) => r.position);
    if (allPoints.length > 0) {
      const avgLat =
        allPoints.reduce((sum, p) => sum + p.lat, 0) / allPoints.length;
      const avgLng =
        allPoints.reduce((sum, p) => sum + p.lng, 0) / allPoints.length;
      setCamera({ center: { lat: avgLat, lng: avgLng }, zoom: 11 });
      setInfoOpen(false);
    }
  }, [showAllTrigger, resolvedPlaces]);

  const handleCameraChanged = useCallback((ev: MapCameraChangedEvent) => {
    setCamera({
      center: ev.detail.center,
      zoom: ev.detail.zoom,
    });
  }, []);

  if (
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="w-full h-[380px] sm:h-[440px] bg-[#FAF7F2] flex flex-col items-center justify-center p-6 text-center space-y-3">
        <Globe2 className="w-9 h-9 text-[#166534]" aria-hidden="true" />
        <div className="space-y-1 max-w-md">
          <p className="font-display text-base font-bold text-[#1E1915]">
            Peta Satelit Google Maps Belum Dapat Dimuat
          </p>
          <p className="text-xs text-[#5B5149] leading-relaxed">
            Pastikan kunci API Google Maps aktif dan terhubung internet, atau buka lokasi cabang langsung di aplikasi Google Maps.
          </p>
        </div>
        <a
          href={activeOutlet.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors"
        >
          <MapPin className="w-4 h-4" aria-hidden="true" />
          <span>Buka Google Maps Asli</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  if (!camera && !regionCenter) {
    return (
      <div className="w-full h-[380px] sm:h-[440px] bg-[#E8EFEA] flex flex-col items-center justify-center p-6 text-center space-y-2.5">
        <div className="w-8 h-8 rounded-full border-2 border-[#166534] border-t-transparent animate-spin" />
        <p className="text-xs font-semibold text-[#166534]">
          Memuat citra satelit Google Maps Kabupaten Wonogiri...
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-[380px] sm:h-[440px] relative">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        mapTypeId={mapViewMode}
        center={camera?.center ?? regionCenter ?? undefined}
        zoom={camera?.zoom ?? 16}
        onCameraChanged={handleCameraChanged}
        gestureHandling="greedy"
        mapTypeControl={false}
        streetViewControl={true}
        fullscreenControl={true}
        zoomControl={true}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="w-full h-full"
      >
        {OUTLETS.map((outlet) => {
          const resolved = resolvedPlaces[outlet.id];
          if (!resolved) return null;
          return (
            <OutletMarkerWithInfo
              key={outlet.id}
              outlet={outlet}
              position={resolved.position}
              isActive={outlet.id === activeOutlet.id}
              showInfo={infoOpen}
              onSelect={() => {
                onSelectOutlet(outlet.id);
                setInfoOpen(true);
              }}
              onCloseInfo={() => setInfoOpen(false)}
            />
          );
        })}
      </GoogleMap>
    </div>
  );
};

interface LocationMapSectionProps {
  selectedOutletId: string;
  onSelectOutlet: (id: string) => void;
}

export const LocationMapSection: React.FC<LocationMapSectionProps> = ({
  selectedOutletId,
  onSelectOutlet,
}) => {
  const [mapViewMode, setMapViewMode] = useState<MapViewType>('hybrid');
  const [showAllTrigger, setShowAllTrigger] = useState(0);

  const activeOutlet: OutletLocation =
    OUTLETS.find((o) => o.id === selectedOutletId) ?? OUTLETS[0];

  return (
    <section
      id="lokasi"
      aria-labelledby="lokasi-heading"
      className="py-12 sm:py-16 border-t border-[#E8DFD1] bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#166534]">
              Kabupaten Wonogiri, Jawa Tengah · Google Maps Satelit Interaktif
            </p>
            <h2
              id="lokasi-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[#1E1915] mt-1"
            >
              Lokasi Outlet Geprek Aja Wonogiri
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Pilih cabang outlet Wonogiri"
            className="flex flex-wrap gap-1.5 bg-[#F5EFE6] border border-[#E8DFD1] p-1 rounded-xl"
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
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#1E1915] shadow-sm'
                      : 'text-[#5B5149] hover:text-[#1E1915]'
                  }`}
                >
                  {outlet.name.replace('Outlet ', '')}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Real Google Maps Satellite / Hybrid Map */}
          <div className="lg:col-span-7 relative rounded-2xl border border-[#E8DFD1] bg-[#FAF7F2] overflow-hidden flex flex-col justify-between">
            {/* Map Type Bar */}
            <div className="px-3 sm:px-4 py-2.5 bg-white border-b border-[#E8DFD1] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1E1915]">
                <Layers className="w-4 h-4 text-[#166534] shrink-0" aria-hidden="true" />
                <span>Tampilan Peta:</span>
              </div>

              <div className="flex flex-wrap items-center gap-1">
                {VIEW_MODES.map((mode) => {
                  const active = mapViewMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setMapViewMode(mode.id)}
                      className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#166534] text-white'
                          : 'bg-[#F5EFE6] text-[#5B5149] hover:text-[#1E1915]'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setShowAllTrigger((n) => n + 1)}
                  className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-[#FEF2F2] text-[#C81E1E] hover:bg-[#FEE2E2] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Lihat Semua Cabang
                </button>
              </div>
            </div>

            {MAPS_API_KEY ? (
              <APIProvider
                apiKey={MAPS_API_KEY}
                language="id"
                region="ID"
                libraries={['marker', 'places', 'geocoding']}
              >
                <InteractiveSatelliteCanvas
                  activeOutlet={activeOutlet}
                  mapViewMode={mapViewMode}
                  onSelectOutlet={onSelectOutlet}
                  showAllTrigger={showAllTrigger}
                />
              </APIProvider>
            ) : (
              <div className="w-full h-[380px] sm:h-[440px] bg-[#FAF7F2] flex flex-col items-center justify-center p-6 text-center space-y-3">
                <Globe2 className="w-9 h-9 text-[#166534]" aria-hidden="true" />
                <p className="font-display text-base font-bold text-[#1E1915]">
                  Peta Satelit Google Maps
                </p>
                <p className="text-xs text-[#5B5149] max-w-md leading-relaxed">
                  Kunci Google Maps Platform diperlukan untuk menampilkan citra satelit interaktif langsung. Anda tetap dapat membuka petunjuk arah Google Maps cabang di bawah ini.
                </p>
                <a
                  href={activeOutlet.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Buka Google Maps Asli</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}

            <div className="px-4 py-2.5 bg-white border-t border-[#E8DFD1] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B5149]">
              <span>Mode: {VIEW_MODES.find((m) => m.id === mapViewMode)?.label} · Geser &amp; zoom satelit bebas</span>
              <span>Estimasi siap saji: ~{activeOutlet.prepMinutes} menit</span>
            </div>
          </div>

          {/* Outlet Details Card */}
          <div className="lg:col-span-5 bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-medium text-[#EA580C]">
                  {activeOutlet.district} · Buka Setiap Hari
                </p>
                <h3 className="font-display text-xl font-bold text-[#1E1915] mt-0.5">
                  {activeOutlet.name}
                </h3>
              </div>

              <p className="text-sm text-[#5B5149] leading-relaxed">
                {activeOutlet.address}
              </p>

              <div className="space-y-2 text-sm text-[#5B5149] pt-2 border-t border-[#E8DFD1]">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#EA580C] shrink-0" aria-hidden="true" />
                  <span>{activeOutlet.hours}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Navigation className="w-4 h-4 text-[#166534] shrink-0" aria-hidden="true" />
                  <span>{activeOutlet.landmarks.join(' · ')}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E8DFD1]">
                <p className="text-xs font-semibold text-[#786B5E] mb-1.5">
                  Fasilitas Outlet
                </p>
                <p className="text-sm text-[#1E1915]">
                  {activeOutlet.amenities.join(' · ')}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href={activeOutlet.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#1E1915] hover:bg-[#3A3028] text-white text-sm font-semibold py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Buka Petunjuk Arah Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <div className="grid grid-cols-1 min-[400px]:grid-cols-3 gap-2">
                <a
                  href={activeOutlet.shopeeFoodUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border border-[#E8DFD1] hover:border-[#EA580C] text-[#1E1915] text-xs font-semibold py-2.5 px-2 rounded-xl text-center transition-colors"
                >
                  ShopeeFood
                </a>
                <a
                  href={activeOutlet.grabFoodUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border border-[#E8DFD1] hover:border-[#166534] text-[#1E1915] text-xs font-semibold py-2.5 px-2 rounded-xl text-center transition-colors"
                >
                  GrabFood
                </a>
                <a
                  href={`https://wa.me/${activeOutlet.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white border border-[#E8DFD1] hover:border-[#166534] text-[#1E1915] text-xs font-semibold py-2.5 px-2 rounded-xl inline-flex items-center justify-center gap-1 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#166534]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Baby, CheckCircle2, UtensilsCrossed } from 'lucide-react';
import { OUTLET_FACILITIES, type OutletFacility } from '../data/facilityData';

const FacilityImage: React.FC<{ facility: OutletFacility }> = ({ facility }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#ECFDF5] via-[#FFF7ED] to-[#FEF2F2] flex flex-col items-center justify-center p-4 text-center">
        <UtensilsCrossed className="w-7 h-7 text-[#EA580C] mb-1.5" aria-hidden="true" />
        <span className="font-display text-sm font-bold text-[#1E1915]">
          {facility.title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={facility.imagePath}
      alt={`${facility.title} — ${facility.subtitle}`}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.04]"
    />
  );
};

interface FacilitiesSectionProps {
  onNavigateContact: () => void;
}

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({
  onNavigateContact,
}) => {
  return (
    <section
      id="fasilitas"
      aria-labelledby="fasilitas-heading"
      className="py-12 sm:py-16 bg-white border-t border-[#E8DFD1]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#166534]">
              Kenyamanan Keluarga &amp; Anak · Fasilitas Seluruh Cabang Wonogiri
            </p>
            <h2
              id="fasilitas-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E1915]"
            >
              Fasilitas Nyaman untuk{' '}
              <span className="font-editorial italic text-[#EA580C]">
                Anak &amp; Keluarga
              </span>
            </h2>
            <p className="text-sm text-[#5B5149] max-w-2xl leading-relaxed">
              Makan geprek jadi lebih santai bersama buah hati dan keluarga. Outlet kami menyiapkan kursi makan anak, ruang indoor ber-AC, Wi-Fi, parkir luas, serta musholla bersih.
            </p>
          </div>

          <button
            type="button"
            onClick={onNavigateContact}
            className="inline-flex items-center gap-2 border border-[#E8DFD1] hover:border-[#166534] bg-[#FAF7F2] hover:bg-white text-[#1E1915] text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap"
          >
            <Baby className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
            <span>Reservasi Meja Keluarga &rarr;</span>
          </button>
        </div>

        <div
          data-testid="facilities-grid"
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {OUTLET_FACILITIES.map((facility, idx) => (
            <motion.article
              key={facility.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-[#FAF7F2] border border-[#E8DFD1] hover:border-[#D97706] rounded-3xl overflow-hidden flex flex-col justify-between shadow-[0_6px_22px_rgba(30,25,21,0.04)] hover:shadow-[0_14px_32px_rgba(30,25,21,0.08)] transition-all"
            >
              <div>
                <div className="aspect-[16/10] w-full border-b border-[#E8DFD1] bg-[#F5EFE6] relative overflow-hidden">
                  <FacilityImage facility={facility} />
                  <div
                    className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/35 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <span
                    className={`absolute top-3 left-3 ${facility.badgeBg} text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-sm`}
                  >
                    {facility.badgeLabel}
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-2">
                  <p className={`text-xs font-semibold ${facility.accentColor}`}>
                    {facility.subtitle}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#1E1915] leading-snug">
                    {facility.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5B5149] leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </div>

              <ul className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-[#E8DFD1] space-y-1.5 bg-white/60">
                {facility.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-center gap-2 text-xs font-medium text-[#1E1915]"
                  >
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-[#166534] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

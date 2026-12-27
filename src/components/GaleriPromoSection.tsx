import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck2,
  Camera,
  CheckCircle2,
  MessageCircle,
  Package,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { OUTLETS, type MenuItem } from '../data/menuData';
import { GALERI_SHOWCASE_VIDEO } from '../data/videoData';
import { CUSTOMER_NAME_INVALID_REGEX } from '../utils/feedbackLogic';
import { formatRupiah, type CartItem } from '../utils/orderLogic';
import {
  buildEventBundleWhatsAppUrl,
  buildNasiBoxWhatsAppUrl,
  calculateNasiBoxEstimate,
  EVENT_BUNDLING_COMBOS,
  eventBundleToCartItem,
  GALERI_HIGHLIGHTS,
  NASI_BOX_DRINK_OPTIONS,
  NASI_BOX_PACKAGING_GALLERY,
  NASI_BOX_PACKAGES,
  PROMO_BUNDLES,
  promoBundleToCartItem,
  type NasiBoxDrinkOption,
  type NasiBoxPackage,
} from '../utils/promoLogic';
import { VideoShowcaseSection } from './VideoShowcaseSection';

interface GaleriPromoSectionProps {
  onAddBundle: (item: CartItem) => void;
  onSelectDish: (item: MenuItem) => void;
  onGoToMenu: () => void;
}

export const GaleriPromoSection: React.FC<GaleriPromoSectionProps> = ({
  onAddBundle,
  onSelectDish,
  onGoToMenu,
}) => {
  const [selectedPkgId, setSelectedPkgId] =
    useState<NasiBoxPackage['id']>('box-hemat');
  const [boxQty, setBoxQty] = useState<number>(30);
  const [drinkId, setDrinkId] = useState<NasiBoxDrinkOption['id']>('le-minerale');
  const [selectedOutletId, setSelectedOutletId] = useState<string>(OUTLETS[0].id);
  const [customerName, setCustomerName] = useState<string>('');
  const [nameError, setNameError] = useState<string>('');
  const [eventNote, setEventNote] = useState<string>('');

  const selectedPkg =
    NASI_BOX_PACKAGES.find((p) => p.id === selectedPkgId) ?? NASI_BOX_PACKAGES[0];
  const selectedDrink =
    NASI_BOX_DRINK_OPTIONS.find((d) => d.id === drinkId) ??
    NASI_BOX_DRINK_OPTIONS[0];
  const selectedOutlet =
    OUTLETS.find((o) => o.id === selectedOutletId) ?? OUTLETS[0];

  const estimate = calculateNasiBoxEstimate(selectedPkgId, boxQty, drinkId);

  const boxWaUrl = buildNasiBoxWhatsAppUrl({
    customerName,
    eventNote,
    outletName: selectedOutlet.name,
    packageName: selectedPkg.name,
    drinkLabel: selectedPkg.includesDrinkByDefault
      ? 'Sudah termasuk Le Minerale / Es Teh di paket'
      : selectedDrink.label,
    estimate,
  });

  return (
    <div id="galeri-promo" className="bg-[#FAF7F2]">
      {/* Section 1: Editorial Dapur & Galeri Sajian */}
      <section
        aria-labelledby="galeri-heading"
        className="py-10 sm:py-14 bg-white border-b border-[#E8DFD1]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="inline-flex items-start gap-1.5 text-xs font-semibold text-[#C81E1E]">
                <Camera className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Dapur Hangat Geprek Aja · Racikan Fresh Tiap Hari</span>
              </p>
              <h1
                id="galeri-heading"
                className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E1915] tracking-tight text-balance"
              >
                Kriuknya{' '}
                <span className="font-editorial italic text-[#EA580C]">
                  Bikin Nagih,
                </span>{' '}
                Pedasnya Juara Segala Acara!
              </h1>
              <p className="text-sm sm:text-base text-[#5B5149] leading-relaxed">
                Ayam krispi hangat yang baru digeprek di cobek batu, siap dinikmati harian hingga paket rombongan pengajian, arisan, dan makan siang kantor di seluruh Wonogiri.
              </p>
            </div>

            <button
              type="button"
              onClick={onGoToMenu}
              className="inline-flex items-center gap-2 bg-[#1E1915] hover:bg-[#C81E1E] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Jelajahi Semua Menu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GALERI_HIGHLIGHTS.map((item) => (
              <article
                key={item.id}
                className="group bg-[#FAF7F2] border border-[#E8DFD1] hover:border-[#D97706] hover:-translate-y-0.5 rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_4px_16px_rgba(30,25,21,0.03)] hover:shadow-[0_12px_28px_rgba(30,25,21,0.07)] transition-[transform,border-color,box-shadow] duration-200 ease-out"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E8DFD1] bg-[#F5EFE6]">
                  <img
                    src={item.imagePath}
                    alt={item.title}
                    width={720}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-[#EA580C]">
                      {item.kicker}
                    </p>
                    <h2 className="font-display text-lg font-extrabold text-[#1E1915]">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#5B5149] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <p className="pt-3 border-t border-[#E8DFD1] text-xs font-medium text-[#166534]">
                    {item.captionSpec}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <VideoShowcaseSection
            embedded
            sectionId="video-galeri-sajian"
            videoAsset={GALERI_SHOWCASE_VIDEO}
            onSelectDish={onSelectDish}
            onGoToMenu={onGoToMenu}
          />
        </div>
      </section>

      {/* Section 2: Promo Paket Hemat Siap Pesan */}
      <section
        aria-labelledby="promo-bundle-heading"
        className="py-12 sm:py-14 border-b border-[#E8DFD1]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-7">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold text-[#166534]">
              Paket Kombo Pilihan · Langsung Masuk Keranjang
            </p>
            <h2
              id="promo-bundle-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E1915] text-balance"
            >
              Promo{' '}
              <span className="font-editorial italic text-[#C81E1E]">
                Hemat Hari Ini
              </span>
            </h2>
            <p className="text-sm text-[#5B5149]">
              Kombinasi menu terfavorit dengan harga bundling spesial untuk makan sendiri maupun keluarga.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROMO_BUNDLES.map((bundle) => (
              <article
                key={bundle.id}
                className="group bg-white border border-[#E8DFD1] hover:border-[#D97706] hover:-translate-y-0.5 rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_4px_16px_rgba(30,25,21,0.03)] hover:shadow-[0_12px_28px_rgba(30,25,21,0.08)] transition-[transform,border-color,box-shadow] duration-200 ease-out"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E8DFD1] bg-[#F5EFE6]">
                    <img
                      src={bundle.imagePath}
                      alt={bundle.title}
                      width={720}
                      height={540}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <p className="text-xs font-semibold text-[#C81E1E]">
                      {bundle.kicker}
                    </p>
                    <h3 className="font-display text-lg font-extrabold text-[#1E1915]">
                      {bundle.title}
                    </h3>
                    <p className="text-sm text-[#5B5149] leading-relaxed">
                      {bundle.includesSummary}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[#F5EFE6] flex flex-wrap items-center justify-between gap-2.5">
                  <div>
                    <span className="block font-mono text-xs text-[#786B5E] line-through tabular-nums">
                      {formatRupiah(bundle.normalPrice)}
                    </span>
                    <span className="font-mono text-base font-bold text-[#166534] tabular-nums">
                      {formatRupiah(bundle.promoPrice)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddBundle(promoBundleToCartItem(bundle))}
                    className="inline-flex items-center gap-1.5 bg-[#C81E1E] hover:bg-[#991B1B] text-white text-xs font-semibold px-3.5 py-2.5 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pesan Paket Ini</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Paket Bundling Event & Kalkulator Nasi Box (Full 100% Width) */}
      <section
        aria-labelledby="nasibox-heading"
        className="py-12 sm:py-14 bg-white"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Full-Width Info, 3-Photo Packaging & McD-Style Event Bundling Combos */}
          <div className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2.5 max-w-3xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EA580C]">
                <Package className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Layanan Paket Bundling &amp; Box Acara · 4 s/d 500 Orang</span>
              </p>
              <h2
                id="nasibox-heading"
                className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E1915]"
              >
                Paket Bundling Event &amp; Nasi Box Rombongan
              </h2>
              <p className="text-sm text-[#5B5149] leading-relaxed">
                Praktis seperti paket sharing resto cepat saji: pilih bundling siap santap untuk 4 hingga 20 orang (lengkap ayam geprek, nasi putih, snack sharing, dan minuman dingin), atau hitung kebutuhan box satuan hingga 500 kotak dengan diskon otomatis 5% (50+ box) dan 10% (100+ box).
              </p>
            </div>

            {/* Visual Kemasan & Bundling Event (3 Foto Full Width) */}
            <div
              data-testid="nasibox-packaging-showcase"
              className="grid grid-cols-1 md:grid-cols-3 gap-5"
            >
              {NASI_BOX_PACKAGING_GALLERY.map((pack) => (
                <figure
                  key={pack.id}
                  className="group bg-white border border-[#E8DFD1] rounded-2xl overflow-hidden flex flex-col shadow-[0_4px_14px_rgba(30,25,21,0.04)]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#F5EFE6] border-b border-[#E8DFD1]">
                    <img
                      src={pack.imagePath}
                      alt={pack.title}
                      width={720}
                      height={450}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="p-4 space-y-1 flex-1">
                    <span className="block text-[11px] font-bold text-[#EA580C]">
                      {pack.label}
                    </span>
                    <span className="block font-display text-sm sm:text-base font-extrabold text-[#1E1915] leading-snug">
                      {pack.title}
                    </span>
                    <span className="block text-xs text-[#5B5149] leading-relaxed">
                      {pack.description}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* McD-Style Event Bundling Combos (4, 6, 10, 20 Orang) */}
            <div className="space-y-4 pt-2 border-t border-[#E8DFD1]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div className="space-y-1">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C81E1E]">
                    <Users className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Bundling Sharing Siap Pesan</span>
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E1915]">
                    Pilih Paket Bundling Rombongan
                  </h3>
                </div>
                <p className="text-xs text-[#5B5149]">
                  Semua paket termasuk sambal terpisah Lv. 0–5 &amp; snack sharing.
                </p>
              </div>

              <div
                data-testid="event-bundling-combos"
                className="grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                {EVENT_BUNDLING_COMBOS.map((combo, idx) => {
                  const savings = combo.normalPrice - combo.bundlePrice;
                  const perPax = Math.round(combo.bundlePrice / combo.paxCount);
                  const isFeatured = idx === 0;
                  return (
                    <article
                      key={combo.id}
                      className={`group bg-white border hover:border-[#C81E1E]/60 rounded-2xl overflow-hidden shadow-[0_4px_14px_rgba(30,25,21,0.04)] hover:shadow-[0_12px_28px_rgba(30,25,21,0.08)] transition-[transform,border-color,box-shadow] duration-200 ease-out ${
                        isFeatured
                          ? 'md:col-span-2 md:grid md:grid-cols-12 border-[#EA580C]/45'
                          : 'flex flex-col h-full border-[#E8DFD1]'
                      }`}
                    >
                      <div
                        className={`overflow-hidden bg-[#F5EFE6] border-[#E8DFD1] ${
                          isFeatured
                            ? 'md:col-span-6 aspect-[4/3] md:aspect-auto md:min-h-[300px] border-b md:border-b-0 md:border-r'
                            : 'aspect-[16/9] w-full border-b'
                        }`}
                      >
                        <img
                          src={combo.imagePath}
                          alt={combo.name}
                          width={720}
                          height={405}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      <div
                        className={`p-5 sm:p-6 flex-1 flex flex-col gap-4 ${
                          isFeatured ? 'md:col-span-6' : ''
                        }`}
                      >
                        <div className="space-y-1">
                          <p className="text-xs font-medium text-[#5B5149]">
                            <span className="font-semibold text-[#EA580C]">
                              {combo.paxCount} Orang
                            </span>
                            <span aria-hidden="true"> · </span>
                            <span>{combo.occasion}</span>
                          </p>
                          <h4 className="font-display text-lg sm:text-xl font-extrabold text-[#1E1915] leading-snug">
                            {combo.name}
                          </h4>
                          <p className="text-xs text-[#166534] font-semibold">
                            Hemat {formatRupiah(savings)} · {combo.highlightNote}
                          </p>
                        </div>

                        <ul className="space-y-1.5 text-xs sm:text-sm text-[#4A413A] flex-1">
                          {combo.includes.map((entry) => (
                            <li key={entry} className="flex items-start gap-2">
                              <CheckCircle2
                                className="w-4 h-4 text-[#166534] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{entry}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="pt-4 border-t border-[#F0E9DC] flex flex-wrap items-center justify-between gap-x-3 gap-y-3 mt-auto">
                          <div className="min-w-0">
                            <span className="block font-mono text-[11px] text-[#786B5E] line-through tabular-nums whitespace-nowrap">
                              {formatRupiah(combo.normalPrice)}
                            </span>
                            <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                              <span className="font-mono text-[15px] sm:text-base font-extrabold text-[#C81E1E] tabular-nums whitespace-nowrap">
                                {formatRupiah(combo.bundlePrice)}
                              </span>
                              <span className="text-[11px] text-[#5B5149] tabular-nums whitespace-nowrap">
                                ~{formatRupiah(perPax)}/org
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <a
                              href={buildEventBundleWhatsAppUrl(combo)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 bg-[#FAF7F2] hover:bg-[#ECFDF5] border border-[#E8DFD1] hover:border-[#166534] text-[#1E1915] hover:text-[#166534] text-xs font-semibold px-2.5 py-2 rounded-xl transition-colors whitespace-nowrap"
                            >
                              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>Pesan WA</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => onAddBundle(eventBundleToCartItem(combo))}
                              className="inline-flex items-center justify-center gap-1.5 bg-[#C81E1E] hover:bg-[#991B1B] text-white text-xs font-semibold px-3 py-2 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                            >
                              <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>Tambah Paket</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#E8DFD1]">
              <p className="text-xs font-semibold text-[#5B5149]">
                Butuh jumlah custom 10–500 kotak? Pilih paket satuan box acara untuk simulasi di bawah:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {NASI_BOX_PACKAGES.map((pkg) => {
                  const active = pkg.id === selectedPkgId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPkgId(pkg.id)}
                      aria-pressed={active}
                      className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                        active
                          ? 'bg-white border-[#C81E1E] ring-1 ring-[#C81E1E]/20'
                          : 'bg-white/75 border-[#E8DFD1] hover:border-[#1E1915]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#1E1915]">
                          {pkg.name}
                        </span>
                        <span className="font-mono text-sm font-bold text-[#C81E1E] tabular-nums">
                          {formatRupiah(pkg.basePrice)}/box
                        </span>
                      </div>
                      <p className="text-xs text-[#5B5149] mt-1">{pkg.contents}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-[#5B5149] pt-3 border-t border-[#E8DFD1]">
              {[
                'Diskon otomatis 5% (50+ box) & 10% (100+ box)',
                'Level pedas sambal bisa dipisah per kotak',
                'Dimasak segar tepat di jam penjemputan/antar',
                'Mendukung pembayaran QRIS & transfer cabang',
              ].map((benefit) => (
                <li key={benefit} className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-[#166534] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Full-Width 100% Interactive Calculator Form with Bundling Visual */}
          <div className="w-full bg-white border border-[#E8DFD1] rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(30,25,21,0.04)]">
            {/* Visual Banner inside Form: Clickable Package Switcher + Live Preview */}
            <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#E8DFD1] bg-[#FAF7F2]">
              <div className="md:col-span-5 aspect-[16/10] md:aspect-auto md:min-h-[240px] relative overflow-hidden bg-[#F5EFE6]">
                <img
                  key={selectedPkg.id}
                  src={selectedPkg.imagePath}
                  alt={`${selectedPkg.name} — Ayam Geprek khas Geprek Aja`}
                  className="w-full h-full object-cover transition-opacity duration-200 ease-out"
                />
              </div>
              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166534]">
                    <CalendarCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Simulasi &amp; Kirim Pesanan Acara</span>
                  </p>
                  <span className="font-mono text-xs sm:text-sm font-bold text-[#C81E1E] tabular-nums">
                    {formatRupiah(estimate.unitPrice)} / box
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E1915]">
                  Hitung Estimasi Nasi Box &amp; Bundling Acara
                </h3>
                <p className="text-xs sm:text-sm text-[#5B5149] leading-relaxed">
                  Klik salah satu paket di bawah untuk mengganti foto &amp; menghitung ulang harga otomatis. Saat ini terpilih{' '}
                  <strong className="text-[#1E1915]">{selectedPkg.name}</strong> ({selectedPkg.contents}).
                </p>
                <div
                  role="group"
                  aria-label="Pilih paket box acara"
                  data-testid="nasibox-banner-switcher"
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1"
                >
                  {NASI_BOX_PACKAGES.map((pkg) => {
                    const active = pkg.id === selectedPkgId;
                    return (
                      <button
                        key={`form-thumb-${pkg.id}`}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedPkgId(pkg.id)}
                        className={`flex items-center gap-2.5 text-left rounded-xl p-1.5 pr-3 border transition-[border-color,background-color,box-shadow] duration-150 ease-out cursor-pointer ${
                          active
                            ? 'bg-white border-[#C81E1E] ring-2 ring-[#C81E1E]/15 shadow-sm'
                            : 'bg-white/80 border-[#E8DFD1] hover:border-[#1E1915] hover:bg-white'
                        }`}
                      >
                        <img
                          src={pkg.imagePath}
                          alt={pkg.name}
                          className="w-12 h-11 rounded-lg object-cover shrink-0"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[11px] font-bold text-[#1E1915] truncate">
                            {pkg.shortLabel}
                          </span>
                          <span
                            className={`block font-mono text-[11px] font-semibold tabular-nums ${
                              active ? 'text-[#C81E1E]' : 'text-[#5B5149]'
                            }`}
                          >
                            {formatRupiah(pkg.basePrice)}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Full-Width Form Fields */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <div className="md:col-span-2 lg:col-span-1">
                  <label
                    htmlFor="nasibox-qty"
                    className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                  >
                    Jumlah Kotak (10–500 box)
                  </label>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    {[20, 30, 50, 100].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setBoxQty(preset)}
                        className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-lg border cursor-pointer transition-colors ${
                          boxQty === preset
                            ? 'bg-[#1E1915] text-white border-[#1E1915]'
                            : 'bg-[#FAF7F2] text-[#1E1915] border-[#E8DFD1] hover:border-[#1E1915]'
                        }`}
                      >
                        {preset} box
                      </button>
                    ))}
                  </div>
                  <input
                    id="nasibox-qty"
                    type="number"
                    min={10}
                    max={500}
                    value={boxQty}
                    onChange={(e) => setBoxQty(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="nasibox-package"
                    className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                  >
                    Pilihan Paket Acara / Bundling
                  </label>
                  <select
                    id="nasibox-package"
                    value={selectedPkgId}
                    onChange={(e) =>
                      setSelectedPkgId(e.target.value as NasiBoxPackage['id'])
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl bg-white focus:outline-none focus:border-[#1E1915]"
                  >
                    {NASI_BOX_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.name} ({formatRupiah(pkg.basePrice)}/box)
                      </option>
                    ))}
                  </select>
                  <p className="text-[11px] text-[#5B5149] mt-1.5">
                    {selectedPkg.contents}
                  </p>
                </div>

                {!selectedPkg.includesDrinkByDefault ? (
                  <div>
                    <label
                      htmlFor="nasibox-drink"
                      className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                    >
                      Tambahan Minuman Per Box
                    </label>
                    <select
                      id="nasibox-drink"
                      value={drinkId}
                      onChange={(e) =>
                        setDrinkId(e.target.value as NasiBoxDrinkOption['id'])
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl bg-white focus:outline-none focus:border-[#1E1915]"
                    >
                      {NASI_BOX_DRINK_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <span className="block text-xs font-semibold text-[#1E1915] mb-1.5">
                      Minuman Paket
                    </span>
                    <div className="px-3.5 py-2.5 text-xs font-semibold text-[#166534] bg-[#ECFDF5] border border-[#BBF7D0] rounded-xl">
                      Sudah termasuk Le Minerale / Es Teh per kotak
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="nasibox-outlet"
                    className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                  >
                    Cabang Dapur Penyiapan
                  </label>
                  <select
                    id="nasibox-outlet"
                    value={selectedOutletId}
                    onChange={(e) => setSelectedOutletId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl bg-white focus:outline-none focus:border-[#1E1915]"
                  >
                    {OUTLETS.map((outlet) => (
                      <option key={outlet.id} value={outlet.id}>
                        {outlet.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="nasibox-name"
                    className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                  >
                    Nama Pemesan
                  </label>
                  <input
                    id="nasibox-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      const raw = e.target.value;
                      if (CUSTOMER_NAME_INVALID_REGEX.test(raw)) {
                        setNameError('Nama pemesan hanya boleh huruf dan simbol (tanpa angka).');
                        setCustomerName(raw.replace(/\d+/g, ''));
                        return;
                      }
                      setNameError('');
                      setCustomerName(raw);
                    }}
                    aria-invalid={Boolean(nameError)}
                    placeholder="Contoh: Ibu Rina"
                    className={`w-full px-3.5 py-2.5 text-sm border rounded-xl focus:outline-none ${
                      nameError
                        ? 'border-red-600 focus:border-red-600 bg-red-50/40 text-red-900'
                        : 'border-[#E8DFD1] focus:border-[#1E1915]'
                    }`}
                  />
                  {nameError && (
                    <p role="alert" className="text-[11px] font-semibold text-red-600 mt-1">
                      {nameError}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="nasibox-event"
                    className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                  >
                    Tanggal &amp; Jam Acara
                  </label>
                  <input
                    id="nasibox-event"
                    type="text"
                    value={eventNote}
                    onChange={(e) => setEventNote(e.target.value)}
                    placeholder="Sabtu, 11.30 WIB"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
                  />
                </div>
              </div>

              <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5 text-xs sm:text-sm flex-1">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[#5B5149]">
                    <span>
                      Harga Satuan ({estimate.quantity} box):{' '}
                      <strong className="font-mono text-[#1E1915] tabular-nums">
                        {formatRupiah(estimate.unitPrice)}
                      </strong>
                    </span>
                    {estimate.discountAmount > 0 && (
                      <span className="text-[#166534] font-semibold">
                        Diskon Rombongan ({Math.round(estimate.discountRate * 100)}%):{' '}
                        <strong className="font-mono tabular-nums">
                          -{formatRupiah(estimate.discountAmount)}
                        </strong>
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-2 text-base font-extrabold text-[#1E1915]">
                    <span>Estimasi Total:</span>
                    <span className="font-mono text-xl tabular-nums text-[#C81E1E]">
                      {formatRupiah(estimate.total)}
                    </span>
                  </div>
                </div>

                <a
                  href={boxWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="md:w-auto w-full bg-[#166534] hover:bg-[#14532D] text-white font-semibold text-sm py-3.5 px-6 rounded-xl inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Pesan Nasi Box (0838-2184-6574)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

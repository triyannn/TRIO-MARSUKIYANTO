import React from 'react';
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
import type { MenuItem } from '../data/menuData';
import { GALERI_SHOWCASE_VIDEO } from '../data/videoData';
import { formatRupiah, type CartItem } from '../utils/orderLogic';
import {
  buildEventBundleWhatsAppUrl,
  EVENT_BUNDLING_COMBOS,
  eventBundleToCartItem,
  GALERI_HIGHLIGHTS,
  NASI_BOX_PACKAGING_GALLERY,
  NASI_BOX_PACKAGES,
  PROMO_BUNDLES,
  promoBundleToCartItem,
  type NasiBoxPackage,
} from '../utils/promoLogic';
import { VideoShowcaseSection } from './VideoShowcaseSection';
import standingMascotImg from '../assets/images/mascot_standing_transparent.png';

interface GaleriPromoSectionProps {
  onAddBundle: (item: CartItem) => void;
  onSelectDish: (item: MenuItem) => void;
  onGoToMenu: () => void;
  onGoToGroupOrderForm?: (pkgId?: NasiBoxPackage['id']) => void;
}

export const GaleriPromoSection: React.FC<GaleriPromoSectionProps> = ({
  onAddBundle,
  onSelectDish,
  onGoToMenu,
  onGoToGroupOrderForm,
}) => {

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

      {/* Slim Animated Promo Ticker */}
      <div
        aria-label="Sorotan promo dan layanan Geprek Aja"
        className="w-full overflow-hidden bg-[#1E1915] text-[#FAF7F2] border-y border-[#3B312A] py-2.5"
      >
        <div className="animate-promo-marquee flex items-center gap-8 text-xs font-semibold tracking-wide whitespace-nowrap">
          {[
            'Promo Hemat Bundling s/d Rp 5.000',
            'Level Pedas 0–5 Sambal Cobek Ulek Dadakan',
            'Nasi Box 50+ Kotak Diskon 5%',
            'Nasi Box 100+ Kotak Diskon 10%',
            '100% Bahan Halal & Higienis',
            '3 Cabang Wonogiri · Buka 10:00–22:00 WIB',
          ]
            .concat([
              'Promo Hemat Bundling s/d Rp 5.000',
              'Level Pedas 0–5 Sambal Cobek Ulek Dadakan',
              'Nasi Box 50+ Kotak Diskon 5%',
              'Nasi Box 100+ Kotak Diskon 10%',
              '100% Bahan Halal & Higienis',
              '3 Cabang Wonogiri · Buka 10:00–22:00 WIB',
            ])
            .map((label, idx) => (
              <span key={`${label}-${idx}`} className="inline-flex items-center gap-8">
                <span className={idx % 2 === 0 ? 'text-[#FDBA74]' : 'text-white'}>
                  {label}
                </span>
                <span aria-hidden="true" className="text-[#C81E1E]">
                  &#10022;
                </span>
              </span>
            ))}
        </div>
      </div>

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
                Butuh jumlah custom 10–500 kotak? Pilih paket di bawah untuk membuka formulir pemesanan rombongan di halaman Menu:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {NASI_BOX_PACKAGES.map((pkg) => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() =>
                      onGoToGroupOrderForm
                        ? onGoToGroupOrderForm(pkg.id)
                        : onGoToMenu()
                    }
                    className="w-full text-left p-4 rounded-xl border bg-white/85 border-[#E8DFD1] hover:border-[#C81E1E] transition-colors cursor-pointer"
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
                ))}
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

          <div
            data-testid="promo-group-order-cta"
            className="relative overflow-hidden w-full bg-gradient-to-br from-[#FFF7ED] via-white to-[#ECFDF5] border border-[#E8DFD1] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-[0_8px_24px_rgba(30,25,21,0.04)]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 max-w-2xl">
              <div className="hidden sm:flex flex-col items-center shrink-0">
                <img
                  src={standingMascotImg}
                  alt="Maskot Geprek Aja menunjuk formulir pesan rombongan"
                  width={96}
                  height={128}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-24 w-auto object-contain select-none drop-shadow-[0_6px_10px_rgba(30,25,21,0.12)] animate-mascot-stand"
                />
                <div
                  aria-hidden="true"
                  className="w-12 h-1.5 rounded-full bg-[#1E1915]/20 -mt-0.5 animate-mascot-shadow"
                />
              </div>
              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166534]">
                  <CalendarCheck2 className="w-4 h-4" aria-hidden="true" />
                  <span>Formulir Dipindahkan ke Halaman Menu</span>
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E1915]">
                  Hitung &amp; Kirim Pesanan Rombongan (10–500 Box)
                </h3>
                <p className="text-xs sm:text-sm text-[#5B5149] leading-relaxed">
                  Kalkulator estimasi dan formulir pesan rombongan kini berada di bagian bawah katalog Menu agar Anda bisa langsung membandingkan menu satuan sekaligus memesan nasi box acara dalam satu tempat.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onGoToGroupOrderForm ? onGoToGroupOrderForm() : onGoToMenu()
              }
              className="inline-flex items-center justify-center gap-2 bg-[#C81E1E] hover:bg-[#991B1B] text-white text-sm font-semibold px-5 py-3.5 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Buka Formulir Pesan Rombongan</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

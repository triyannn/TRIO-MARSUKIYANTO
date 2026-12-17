import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CalendarCheck2,
  Camera,
  CheckCircle2,
  MessageCircle,
  Package,
  ShoppingBag,
} from 'lucide-react';
import { OUTLETS, type MenuItem } from '../data/menuData';
import { GALERI_SHOWCASE_VIDEO } from '../data/videoData';
import { formatRupiah, type CartItem } from '../utils/orderLogic';
import {
  buildNasiBoxWhatsAppUrl,
  calculateNasiBoxEstimate,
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
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C81E1E]">
                <Camera className="w-3.5 h-3.5" aria-hidden="true" />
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
            {GALERI_HIGHLIGHTS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.28, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-[#FAF7F2] border border-[#E8DFD1] hover:border-[#D97706] rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_4px_16px_rgba(30,25,21,0.03)] hover:shadow-[0_12px_28px_rgba(30,25,21,0.07)] transition-all"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E8DFD1] bg-[#F5EFE6]">
                  <img
                    src={item.imagePath}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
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
              </motion.article>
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
            {PROMO_BUNDLES.map((bundle, idx) => (
              <motion.article
                key={bundle.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.28, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-white border border-[#E8DFD1] hover:border-[#D97706] rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_4px_16px_rgba(30,25,21,0.03)] hover:shadow-[0_12px_28px_rgba(30,25,21,0.08)] transition-all"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E8DFD1] bg-[#F5EFE6]">
                    <img
                      src={bundle.imagePath}
                      alt={bundle.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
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
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Kalkulator & Pemesanan Nasi Box Acara */}
      <section
        aria-labelledby="nasibox-heading"
        className="py-12 sm:py-14 bg-white"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Info & Packages */}
            <div className="lg:col-span-7 bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-2.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EA580C]">
                  <Package className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Layanan Nasi Box Acara · Minimal 10 Kotak</span>
                </p>
                <h2
                  id="nasibox-heading"
                  className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E1915]"
                >
                  Pesan Nasi Kotak Rombongan
                </h2>
                <p className="text-sm text-[#5B5149] leading-relaxed">
                  Cocok untuk pengajian, rapat instansi, acara sekolah, hingga syukuran keluarga di Wonogiri. Pemesanan minimal 50 box otomatis mendapat potongan 5%, dan 100+ box mendapat diskon 10%.
                </p>
              </div>

              {/* Visual Kemasan & Isi Menu Nasi Box Estetik */}
              <div
                data-testid="nasibox-packaging-showcase"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {NASI_BOX_PACKAGING_GALLERY.map((pack) => (
                  <figure
                    key={pack.id}
                    className="group bg-white border border-[#E8DFD1] rounded-2xl overflow-hidden flex flex-col shadow-[0_4px_14px_rgba(30,25,21,0.04)]"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5EFE6] border-b border-[#E8DFD1]">
                      <img
                        src={pack.imagePath}
                        alt={pack.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <figcaption className="p-3.5 space-y-1">
                      <span className="block text-[11px] font-bold text-[#EA580C]">
                        {pack.label}
                      </span>
                      <span className="block font-display text-sm font-extrabold text-[#1E1915] leading-snug">
                        {pack.title}
                      </span>
                      <span className="block text-xs text-[#5B5149] leading-relaxed">
                        {pack.description}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div className="space-y-3">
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
                          ? 'bg-white border-[#C81E1E]'
                          : 'bg-white/70 border-[#E8DFD1] hover:border-[#1E1915]'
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

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#5B5149] pt-2 border-t border-[#E8DFD1]">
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

            {/* Right Interactive Calculator */}
            <div className="lg:col-span-5 bg-white border border-[#E8DFD1] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-1">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166534]">
                  <CalendarCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Simulasi &amp; Kirim Pesanan Acara</span>
                </p>
                <h3 className="font-display text-xl font-bold text-[#1E1915]">
                  Hitung Estimasi Nasi Box
                </h3>
              </div>

              <div className="space-y-3.5">
                <div>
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

                {!selectedPkg.includesDrinkByDefault && (
                  <div>
                    <label
                      htmlFor="nasibox-drink"
                      className="block text-xs font-semibold text-[#1E1915] mb-1"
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
                )}

                <div>
                  <label
                    htmlFor="nasibox-outlet"
                    className="block text-xs font-semibold text-[#1E1915] mb-1"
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="nasibox-name"
                      className="block text-xs font-semibold text-[#1E1915] mb-1"
                    >
                      Nama Pemesan
                    </label>
                    <input
                      id="nasibox-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Contoh: Ibu Rina"
                      className="w-full px-3 py-2 text-sm border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="nasibox-event"
                      className="block text-xs font-semibold text-[#1E1915] mb-1"
                    >
                      Tanggal &amp; Jam Acara
                    </label>
                    <input
                      id="nasibox-event"
                      type="text"
                      value={eventNote}
                      onChange={(e) => setEventNote(e.target.value)}
                      placeholder="Sabtu, 11.30 WIB"
                      className="w-full px-3 py-2 text-sm border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl p-4 space-y-1.5 text-xs">
                <div className="flex justify-between text-[#5B5149]">
                  <span>Harga Satuan ({estimate.quantity} box)</span>
                  <span className="font-mono tabular-nums">
                    {formatRupiah(estimate.unitPrice)}
                  </span>
                </div>
                {estimate.discountAmount > 0 && (
                  <div className="flex justify-between text-[#166534] font-semibold">
                    <span>
                      Diskon Rombongan ({Math.round(estimate.discountRate * 100)}%)
                    </span>
                    <span className="font-mono tabular-nums">
                      -{formatRupiah(estimate.discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-[#1E1915] pt-1.5 border-t border-[#E8DFD1]">
                  <span>Estimasi Total</span>
                  <span className="font-mono tabular-nums text-[#C81E1E]">
                    {formatRupiah(estimate.total)}
                  </span>
                </div>
              </div>

              <a
                href={boxWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#166534] hover:bg-[#14532D] text-white font-semibold text-sm py-3.5 px-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Pesan Nasi Box (0838-2184-6574)</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

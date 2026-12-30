import React, { useEffect, useState } from 'react';
import { CalendarCheck2, MessageCircle, Minus, Plus } from 'lucide-react';
import { DISH_PHOTO_PATHS } from '../data/dishPhotos';
import { OUTLETS } from '../data/menuData';
import { CUSTOMER_NAME_INVALID_REGEX } from '../utils/feedbackLogic';
import { formatRupiah } from '../utils/orderLogic';
import {
  buildNasiBoxWhatsAppUrl,
  calculateGroupAlaCarteSubtotal,
  calculateNasiBoxEstimate,
  EMPTY_GROUP_ALACARTE_QUANTITIES,
  GROUP_ALACARTE_CUTS,
  NASI_BOX_DRINK_OPTIONS,
  NASI_BOX_PACKAGES,
  type GroupAlaCarteCutId,
  type GroupAlaCarteQuantities,
  type NasiBoxDrinkOption,
  type NasiBoxPackage,
} from '../utils/promoLogic';
import { getTodayIsoDate } from '../utils/reservationLogic';

function formatEventSchedule(dateStr: string, timeStr: string): string {
  const parts: string[] = [];
  if (dateStr) {
    const parsed = new Date(`${dateStr}T00:00:00`);
    if (!Number.isNaN(parsed.getTime())) {
      parts.push(
        parsed.toLocaleDateString('id-ID', {
          weekday: 'long',
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })
      );
    } else {
      parts.push(dateStr);
    }
  }
  if (timeStr) {
    parts.push(`${timeStr} WIB`);
  }
  return parts.join(' · ');
}

interface GroupOrderCatalogSectionProps {
  initialPackageId?: NasiBoxPackage['id'];
}

export const GroupOrderCatalogSection: React.FC<GroupOrderCatalogSectionProps> = ({
  initialPackageId = 'box-hemat',
}) => {
  const [selectedPkgId, setSelectedPkgId] =
    useState<NasiBoxPackage['id']>(initialPackageId);
  const [boxQty, setBoxQty] = useState<number>(30);
  const [drinkId, setDrinkId] = useState<NasiBoxDrinkOption['id']>('le-minerale');
  const [selectedOutletId, setSelectedOutletId] = useState<string>(OUTLETS[0].id);
  const todayIso = getTodayIsoDate();
  const [customerName, setCustomerName] = useState<string>('');
  const [nameError, setNameError] = useState<string>('');
  const [eventDate, setEventDate] = useState<string>('');
  const [eventTime, setEventTime] = useState<string>('');
  const [alaCarteQty, setAlaCarteQty] = useState<GroupAlaCarteQuantities>({
    ...EMPTY_GROUP_ALACARTE_QUANTITIES,
  });

  useEffect(() => {
    setSelectedPkgId(initialPackageId);
  }, [initialPackageId]);

  const selectedPkg =
    NASI_BOX_PACKAGES.find((p) => p.id === selectedPkgId) ?? NASI_BOX_PACKAGES[0];
  const selectedDrink =
    NASI_BOX_DRINK_OPTIONS.find((d) => d.id === drinkId) ??
    NASI_BOX_DRINK_OPTIONS[0];
  const selectedOutlet =
    OUTLETS.find((o) => o.id === selectedOutletId) ?? OUTLETS[0];

  const estimate = calculateNasiBoxEstimate(selectedPkgId, boxQty, drinkId);
  const alaCarteSummary = calculateGroupAlaCarteSubtotal(alaCarteQty);
  const grandTotal = estimate.total + alaCarteSummary.subtotal;

  const updateAlaCarteQty = (cutId: GroupAlaCarteCutId, nextQty: number) => {
    const safe = Number.isFinite(nextQty)
      ? Math.max(0, Math.min(500, Math.floor(nextQty)))
      : 0;
    setAlaCarteQty((prev) => ({ ...prev, [cutId]: safe }));
  };

  const eventNote = formatEventSchedule(eventDate, eventTime);

  const boxWaUrl = buildNasiBoxWhatsAppUrl({
    customerName,
    eventNote,
    outletName: selectedOutlet.name,
    packageName: selectedPkg.name,
    drinkLabel: selectedPkg.includesDrinkByDefault
      ? 'Sudah termasuk Le Minerale / Es Teh di paket'
      : selectedDrink.label,
    estimate,
    alaCarte: alaCarteSummary,
  });

  return (
    <section
      id="pesan-rombongan-katalog"
      aria-labelledby="nasibox-heading"
      className="pt-2 scroll-mt-24"
    >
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
                <span>Formulir Pesan Rombongan &amp; Acara</span>
              </p>
              <span className="font-mono text-xs sm:text-sm font-bold text-[#C81E1E] tabular-nums">
                {formatRupiah(estimate.unitPrice)} / box
              </span>
            </div>
            <h2
              id="nasibox-heading"
              className="font-display text-xl sm:text-2xl font-extrabold text-[#1E1915]"
            >
              Hitung Estimasi Nasi Box &amp; Bundling Acara
            </h2>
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

            <div className="md:col-span-2 lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
                  className="w-full min-h-[42px] px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl bg-white focus:outline-none focus:border-[#1E1915]"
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
                  className={`w-full min-h-[42px] px-3.5 py-2.5 text-sm border rounded-xl focus:outline-none ${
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
                  htmlFor="nasibox-date"
                  className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                >
                  Tanggal Acara
                </label>
                <input
                  id="nasibox-date"
                  type="date"
                  min={todayIso}
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full min-h-[42px] px-3.5 py-2.5 text-sm font-mono border border-[#E8DFD1] rounded-xl bg-white focus:outline-none focus:border-[#1E1915]"
                />
              </div>

              <div>
                <label
                  htmlFor="nasibox-time"
                  className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                >
                  Jam Acara (WIB)
                </label>
                <input
                  id="nasibox-time"
                  type="time"
                  value={eventTime}
                  onChange={(e) => setEventTime(e.target.value)}
                  className="w-full min-h-[42px] px-3.5 py-2.5 text-sm font-mono border border-[#E8DFD1] rounded-xl bg-white focus:outline-none focus:border-[#1E1915]"
                />
              </div>
            </div>
          </div>

          {/* Optional Ala Carte Chicken Cuts (Tanpa Nasi) for Group Orders */}
          <div className="pt-5 border-t border-[#E8DFD1] space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
              <div>
                <p className="text-xs font-bold text-[#1E1915]">
                  Tambah Potongan Ayam Ala Carte (Tanpa Nasi)
                </p>
                <p className="text-[11px] text-[#5B5149]">
                  Opsional untuk rombongan — atur jumlah Sayap, Paha Bawah, Paha Atas, atau Dada sesuai kebutuhan.
                </p>
              </div>
              {alaCarteSummary.totalPieces > 0 && (
                <span className="text-xs font-semibold text-[#166534] tabular-nums whitespace-nowrap">
                  {alaCarteSummary.totalPieces} pcs · +{formatRupiah(alaCarteSummary.subtotal)}
                </span>
              )}
            </div>

            <div
              data-testid="group-alacarte-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
            >
              {GROUP_ALACARTE_CUTS.map((cut) => {
                const qty = alaCarteQty[cut.id] ?? 0;
                const photo = DISH_PHOTO_PATHS[cut.id];
                const isSelected = qty > 0;
                return (
                  <div
                    key={cut.id}
                    className={`rounded-xl border p-3 flex flex-col gap-2.5 transition-colors ${
                      isSelected
                        ? 'border-[#C81E1E] bg-[#FEF2F2]/40'
                        : 'border-[#E8DFD1] bg-[#FAF7F2]/65'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {photo && (
                        <img
                          src={photo}
                          alt={`${cut.label} Krispi (Ala Carte)`}
                          className="w-12 h-12 rounded-lg object-cover shrink-0 border border-[#E8DFD1]"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#1E1915] truncate">
                          {cut.label}
                        </p>
                        <p className="text-[11px] font-mono font-semibold text-[#C81E1E] tabular-nums">
                          {formatRupiah(cut.unitPrice)}
                        </p>
                        <p className="text-[10px] text-[#5B5149]">Tanpa Nasi</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-1.5 bg-white border border-[#E8DFD1] rounded-lg p-1">
                      <button
                        type="button"
                        onClick={() => updateAlaCarteQty(cut.id, qty - 1)}
                        disabled={qty <= 0}
                        aria-label={`Kurangi jumlah ${cut.label}`}
                        className="w-7 h-7 inline-flex items-center justify-center rounded-md text-[#1E1915] hover:bg-[#FAF7F2] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <input
                        type="number"
                        min={0}
                        max={500}
                        value={qty}
                        onChange={(e) => updateAlaCarteQty(cut.id, Number(e.target.value))}
                        aria-label={`Jumlah potongan ${cut.label}`}
                        data-testid={`group-alacarte-qty-${cut.id}`}
                        className="w-14 text-center text-xs font-mono font-bold text-[#1E1915] tabular-nums focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => updateAlaCarteQty(cut.id, qty + 1)}
                        aria-label={`Tambah jumlah ${cut.label}`}
                        className="w-7 h-7 inline-flex items-center justify-center rounded-md text-[#1E1915] hover:bg-[#FAF7F2] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 text-xs sm:text-sm flex-1">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[#5B5149]">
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
                {alaCarteSummary.totalPieces > 0 && (
                  <span className="text-[#C81E1E] font-semibold">
                    Ala Carte ({alaCarteSummary.totalPieces} pcs):{' '}
                    <strong className="font-mono tabular-nums">
                      +{formatRupiah(alaCarteSummary.subtotal)}
                    </strong>
                  </span>
                )}
              </div>
              <div className="flex items-baseline gap-2 text-base font-extrabold text-[#1E1915]">
                <span>Estimasi Total:</span>
                <span
                  data-testid="group-order-grand-total"
                  className="font-mono text-xl tabular-nums text-[#C81E1E]"
                >
                  {formatRupiah(grandTotal)}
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
              <span>Pesan Rombongan (0838-2184-6574)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

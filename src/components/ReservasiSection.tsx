import React, { useState } from 'react';
import {
  ArrowRight,
  Baby,
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { RoomTourShowcase } from './RoomTourShowcase';
import { motion } from 'motion/react';
import standingMascotImg from '../assets/images/mascot_standing_transparent.png';
import { OUTLETS, PLATFORM_LINKS } from '../data/menuData';
import {
  CUSTOMER_NAME_INVALID_REGEX,
  CUSTOMER_PHONE_INVALID_REGEX,
  validateCustomerName,
  validateCustomerPhone,
} from '../utils/feedbackLogic';
import {
  buildReservationWaUrl,
  generateReservationCode,
  getTodayIsoDate,
  RESERVATION_AREA_OPTIONS,
  TIME_SLOT_OPTIONS,
  validateReservationPayload,
  type ReservationAreaOption,
  type ReservationRecord,
} from '../utils/reservationLogic';

const RESERVATIONS_STORAGE_KEY = 'geprek_aja_reservations_v1';

interface ReservasiSectionProps {
  selectedOutletId: string;
  onSelectOutlet: (id: string) => void;
  onGoToMenu: () => void;
}

export const ReservasiSection: React.FC<ReservasiSectionProps> = ({
  selectedOutletId,
  onSelectOutlet,
  onGoToMenu,
}) => {
  const todayIso = getTodayIsoDate();
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [date, setDate] = useState(todayIso);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOT_OPTIONS[1]);
  const [guests, setGuests] = useState<number>(4);
  const [areaPreference, setAreaPreference] = useState<ReservationAreaOption>(
    RESERVATION_AREA_OPTIONS[0].id
  );
  const [notes, setNotes] = useState('');
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedRecord, setConfirmedRecord] =
    useState<ReservationRecord | null>(null);
  const [savedHistory, setSavedHistory] = useState<ReservationRecord[]>(() => {
    try {
      const raw = localStorage.getItem(RESERVATIONS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ReservationRecord[]) : [];
    } catch {
      return [];
    }
  });

  const activeOutlet =
    OUTLETS.find((o) => o.id === selectedOutletId) ?? OUTLETS[0];

  const handleSelectBookingArea = (area: ReservationAreaOption) => {
    setAreaPreference(area);
    const el = document.getElementById('form-reservasi');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      outletId: activeOutlet.id,
      outletName: activeOutlet.name,
      customerName,
      customerPhone,
      date,
      timeSlot,
      guests,
      areaPreference,
      notes,
    };

    const nErr = validateCustomerName(customerName);
    const pErr = validateCustomerPhone(customerPhone);
    setNameError(nErr ?? '');
    setPhoneError(pErr ?? '');

    const err = validateReservationPayload(payload, todayIso);
    if (err) {
      setErrorMsg(err);
      return;
    }

    const record: ReservationRecord = {
      ...payload,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      notes: notes.trim(),
      bookingCode: generateReservationCode(new Date()),
      createdAt: new Date().toISOString(),
    };

    setErrorMsg('');
    setConfirmedRecord(record);
    setNotes('');
    setSavedHistory((prev) => {
      const updated = [record, ...prev].slice(0, 6);
      try {
        localStorage.setItem(RESERVATIONS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }
      return updated;
    });
  };

  return (
    <section
      id="reservasi"
      aria-labelledby="reservasi-heading"
      className="py-10 sm:py-14 bg-[#FAF7F2] min-h-[70vh]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Top Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <p className="inline-flex items-start gap-1.5 text-xs font-semibold text-[#166534]">
              <CalendarDays className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Booking Meja Keluarga, Bukber &amp; Rombongan · Tanpa DP (&lt;10 Orang)</span>
            </p>
            <h1
              id="reservasi-heading"
              className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E1915] tracking-tight text-balance"
            >
              Reservasi{' '}
              <span className="font-editorial italic text-[#C81E1E]">
                Meja
              </span>{' '}
              &amp; Acara Outlet
            </h1>
            <p className="text-sm sm:text-base text-[#5B5149] leading-relaxed">
              Lihat suasana ruangan outlet kami terlebih dahulu melalui video Room Tour, lalu amankan meja di cabang Wonogiri Kota, Selogiri, atau Baturetno lengkap dengan kursi makan anak, sofa AC, hingga gabungan meja rombongan.
            </p>
          </div>

          <button
            type="button"
            onClick={onGoToMenu}
            className="inline-flex items-center gap-2 bg-[#1E1915] hover:bg-[#C81E1E] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
            <span>Lihat Menu &amp; Harga</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Video Room Tour Sebelum Formulir */}
        <RoomTourShowcase onSelectBookingArea={handleSelectBookingArea} />

        {/* Clean 4-Step Reservation Flow */}
        <div
          aria-label="Langkah reservasi meja"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {[
            { num: '01', title: 'Pilih Cabang', desc: 'Wonogiri Kota, Selogiri, atau Baturetno' },
            { num: '02', title: 'Atur Jam & Area', desc: 'Indoor AC, kursi balita, atau meja rombongan' },
            { num: '03', title: 'Dapat Kode Booking', desc: 'Kode RSV instan tanpa DP (<10 orang)' },
            { num: '04', title: 'Meja Siap Menyambut', desc: 'Konfirmasi WhatsApp lalu datang sesuai jadwal' },
          ].map((step) => (
            <div
              key={step.num}
              className="bg-white border border-[#E8DFD1] rounded-2xl p-4 hover:-translate-y-0.5 hover:border-[#166534]/60 transition-[transform,border-color] duration-200"
            >
              <span className="font-mono text-xs font-bold text-[#C81E1E] tabular-nums">
                {step.num}
              </span>
              <h3 className="font-display text-sm font-bold text-[#1E1915] mt-1">
                {step.title}
              </h3>
              <p className="text-[11px] text-[#5B5149] mt-0.5 leading-snug">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Full-Width 100% Reservation Form */}
        <div
          id="form-reservasi"
          className="scroll-mt-24 w-full bg-white border border-[#E8DFD1] rounded-2xl p-6 sm:p-8 space-y-5 shadow-[0_6px_22px_rgba(30,25,21,0.03)]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[#F5EFE6] pb-4">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#1E1915]">
                Formulir Booking Meja Dine-In
              </h2>
              <p className="text-xs text-[#5B5149] mt-0.5">
                Dapatkan kode reservasi instan dan teruskan ke WhatsApp cabang tujuan.
              </p>
            </div>
            <CalendarDays className="w-6 h-6 text-[#C81E1E] shrink-0" aria-hidden="true" />
          </div>

          {confirmedRecord && (
            <motion.div
              role="status"
              data-testid="rsv-success-banner"
              initial={{ opacity: 0, scale: 0.97, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#ECFDF5] border border-[#BBF7D0] rounded-xl p-4 sm:p-5 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
                <img
                  src={standingMascotImg}
                  alt="Maskot Geprek Aja merayakan booking meja berhasil"
                  width={76}
                  height={102}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-20 w-auto object-contain select-none drop-shadow-[0_6px_10px_rgba(30,25,21,0.12)] animate-mascot-stand shrink-0"
                />
                <div className="space-y-1 text-xs sm:text-sm min-w-0 flex-1">
                  <p className="inline-flex items-center gap-1.5 font-bold text-[#166534]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#166534] shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Booking Meja Tercatat · Kode{' '}
                      <span className="font-mono">{confirmedRecord.bookingCode}</span>
                    </span>
                  </p>
                  <p className="text-[#14532D]">
                    <strong>{confirmedRecord.customerName}</strong> ({confirmedRecord.guests} orang) ·{' '}
                    {confirmedRecord.outletName} pada{' '}
                    <strong className="font-mono">{confirmedRecord.date}</strong> pukul{' '}
                    <strong className="font-mono">{confirmedRecord.timeSlot}</strong>.
                  </p>
                  <p className="text-xs text-[#166534]">
                    Area: {confirmedRecord.areaPreference}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={buildReservationWaUrl(
                    activeOutlet.whatsapp || PLATFORM_LINKS.whatsappMain,
                    confirmedRecord
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Konfirmasi Booking via WhatsApp (0838-2184-6574)</span>
                </a>
                <button
                  type="button"
                  onClick={() => setConfirmedRecord(null)}
                  className="text-xs font-semibold text-[#166534] hover:underline px-2 py-2 cursor-pointer"
                >
                  Buat Reservasi Baru
                </button>
              </div>
            </motion.div>
          )}

          {errorMsg && (
            <div
              role="alert"
              data-testid="rsv-error-banner"
              className="bg-[#FEF2F2] border border-[#FECACA] text-[#C81E1E] text-xs font-semibold px-3.5 py-2.5 rounded-xl"
            >
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Outlet Selector */}
            <div>
              <label
                htmlFor="rsv-outlet"
                className="block text-xs font-semibold text-[#1E1915] mb-1.5"
              >
                Pilih Cabang Geprek Aja Wonogiri
              </label>
              <select
                id="rsv-outlet"
                value={activeOutlet.id}
                onChange={(e) => onSelectOutlet(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl bg-white focus:outline-none focus:border-[#1E1915]"
              >
                {OUTLETS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name} ({o.hours})
                  </option>
                ))}
              </select>
            </div>

            {/* Name, Phone, Date, Guests */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label
                  htmlFor="rsv-name"
                  className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                >
                  Nama Pemesan <span className="text-[#C81E1E]">*</span>
                </label>
                <input
                  id="rsv-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    const raw = e.target.value;
                    if (CUSTOMER_NAME_INVALID_REGEX.test(raw)) {
                      setNameError('Nama hanya boleh huruf dan simbol (tanpa angka).');
                      setCustomerName(raw.replace(/\d+/g, ''));
                      return;
                    }
                    setCustomerName(raw);
                    if (nameError) setNameError(validateCustomerName(raw) ?? '');
                  }}
                  aria-invalid={Boolean(nameError)}
                  placeholder="Contoh: Ibu Rina / Pak Budi"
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
                  htmlFor="rsv-phone"
                  className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                >
                  Nomor WhatsApp Aktif <span className="text-[#C81E1E]">*</span>
                </label>
                <input
                  id="rsv-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={15}
                  value={customerPhone}
                  onChange={(e) => {
                    const raw = e.target.value;
                    if (CUSTOMER_PHONE_INVALID_REGEX.test(raw)) {
                      setPhoneError('No. WhatsApp hanya boleh angka (0–9).');
                      setCustomerPhone(raw.replace(/\D+/g, '').slice(0, 15));
                      return;
                    }
                    setCustomerPhone(raw.slice(0, 15));
                    if (phoneError) setPhoneError(validateCustomerPhone(raw) ?? '');
                  }}
                  aria-invalid={Boolean(phoneError)}
                  placeholder="081234567890"
                  className={`w-full px-3.5 py-2.5 text-sm font-mono border rounded-xl focus:outline-none ${
                    phoneError
                      ? 'border-red-600 focus:border-red-600 bg-red-50/40 text-red-900'
                      : 'border-[#E8DFD1] focus:border-[#1E1915]'
                  }`}
                />
                {phoneError && (
                  <p role="alert" className="text-[11px] font-semibold text-red-600 mt-1">
                    {phoneError}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="rsv-date"
                  className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                >
                  Tanggal Kedatangan
                </label>
                <input
                  id="rsv-date"
                  type="date"
                  min={todayIso}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-mono border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
                />
              </div>
              <div>
                <label
                  htmlFor="rsv-guests"
                  className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                >
                  Jumlah Tamu (1 – 60 Orang)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    id="rsv-guests"
                    type="number"
                    min={1}
                    max={60}
                    value={guests}
                    onChange={(e) =>
                      setGuests(Math.max(1, Math.min(60, Number(e.target.value) || 1)))
                    }
                    className="w-16 px-2 py-2.5 text-sm font-mono font-bold text-center border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915] shrink-0"
                  />
                  <div className="flex items-center gap-1 flex-1 min-w-0">
                    {[2, 4, 8, 15].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setGuests(preset)}
                        className={`flex-1 py-2.5 px-1 rounded-lg text-[11px] font-mono font-bold border transition-colors cursor-pointer whitespace-nowrap text-center ${
                          guests === preset
                            ? 'border-[#C81E1E] bg-[#FEF2F2] text-[#C81E1E]'
                            : 'border-[#E8DFD1] bg-[#FAF7F2] text-[#5B5149] hover:border-[#1E1915]'
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Time Slot Chips */}
            <fieldset>
              <legend className="text-xs font-semibold text-[#1E1915] mb-2">
                Jam Kedatangan
              </legend>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {TIME_SLOT_OPTIONS.map((slot) => {
                  const active = timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      aria-pressed={active}
                      className={`py-2.5 px-2 rounded-xl border text-xs font-mono font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[#166534] bg-[#ECFDF5] text-[#166534]'
                          : 'border-[#E8DFD1] bg-[#FAF7F2] text-[#5B5149] hover:border-[#1E1915]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Seating / Area Preference */}
            <fieldset>
              <legend className="text-xs font-semibold text-[#1E1915] mb-2">
                Pilihan Area &amp; Fasilitas Meja
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {RESERVATION_AREA_OPTIONS.map((opt) => {
                  const active = areaPreference === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAreaPreference(opt.id)}
                      aria-pressed={active}
                      className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#C81E1E] bg-[#FEF2F2]/70 text-[#1E1915]'
                          : 'border-[#E8DFD1] bg-[#FAF7F2] text-[#5B5149] hover:border-[#D8CBB8]'
                      }`}
                    >
                      <span
                        className={`block text-xs font-bold ${
                          active ? 'text-[#C81E1E]' : 'text-[#1E1915]'
                        }`}
                      >
                        {opt.label}
                      </span>
                      <span className="block text-[11px] text-[#5B5149] mt-0.5">
                        {opt.capacityHint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Notes */}
            <div>
              <label
                htmlFor="rsv-notes"
                className="block text-xs font-semibold text-[#1E1915] mb-1.5"
              >
                Catatan Khusus / Pre-Order Menu (Opsional)
              </label>
              <textarea
                id="rsv-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Contoh: Siapkan 1 kursi makan balita, pesan 4 Geprek Mozza & Es Seger Mbok Sri saat datang..."
                className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#C81E1E] hover:bg-[#991B1B] text-white font-semibold text-sm py-3.5 px-5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-[0_8px_20px_rgba(200,30,30,0.18)]"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Konfirmasi Booking Meja</span>
            </button>
          </form>
        </div>

        {/* Full-Width Outlet Details & Terms Below Form */}
        <div className="w-full bg-white border border-[#E8DFD1] rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#EA580C]">
              Detail Cabang Pilihan Anda
            </p>
            <h2 className="font-display text-xl font-extrabold text-[#1E1915]">
              {activeOutlet.name}
            </h2>

            <div className="space-y-2.5 text-xs sm:text-sm text-[#5B5149]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{activeOutlet.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Buka Setiap Hari · {activeOutlet.hours}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Baby className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{activeOutlet.amenities.join(' · ')}</span>
              </div>
            </div>

            <a
              href={activeOutlet.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166534] hover:underline pt-1"
            >
              <span>Buka Petunjuk Arah di Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="border-t md:border-t-0 md:border-l border-[#F5EFE6] pt-4 md:pt-0 md:pl-6 space-y-2.5 text-xs sm:text-sm text-[#5B5149]">
            <p className="font-bold text-[#1E1915] inline-flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#166534]" aria-hidden="true" />
              <span>Ketentuan Singkat Reservasi:</span>
            </p>
            <ul className="space-y-1.5">
              <li>✓ Toleransi keterlambatan meja 20 menit dari jam booking.</li>
              <li>✓ Gratis booking tanpa DP untuk reservasi 1–9 orang.</li>
              <li>✓ Rombongan 10+ orang bisa langsung pre-order menu agar siap hangat.</li>
              <li>✓ Seluruh cabang dilengkapi area indoor AC, high chair balita, dan musholla.</li>
            </ul>
          </div>
        </div>

        {savedHistory.length > 0 && (
          <div className="w-full bg-white border border-[#E8DFD1] rounded-2xl p-6 space-y-3">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166534]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Riwayat Booking Meja Anda</span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {savedHistory.slice(0, 3).map((rec) => (
                <div
                  key={rec.bookingCode}
                  className="p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E8DFD1] text-xs space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <strong className="font-mono text-[#1E1915]">
                      {rec.bookingCode}
                    </strong>
                    <span className="font-mono text-[#166534] font-semibold">
                      {rec.date} · {rec.timeSlot}
                    </span>
                  </div>
                  <p className="text-[#5B5149]">
                    {rec.customerName} ({rec.guests} org) · {rec.outletName}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

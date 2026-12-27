import {
  validateCustomerName,
  validateCustomerPhone,
} from './feedbackLogic';

export type ReservationAreaOption =
  | 'Area Keluarga + Kursi Anak (High Chair)'
  | 'Sofa Booth AC Indoor'
  | 'Area Rombongan / Bukber / Arisan'
  | 'Dekat Musholla & Akses Mudah';

export const RESERVATION_AREA_OPTIONS: Array<{
  id: ReservationAreaOption;
  label: string;
  capacityHint: string;
}> = [
  {
    id: 'Area Keluarga + Kursi Anak (High Chair)',
    label: 'Area Keluarga + Kursi Anak',
    capacityHint: 'Tersedia high chair balita & meja luas',
  },
  {
    id: 'Sofa Booth AC Indoor',
    label: 'Sofa Booth AC Indoor',
    capacityHint: 'Nyaman, sejuk AC, dekat stopkontak & Wi-Fi',
  },
  {
    id: 'Area Rombongan / Bukber / Arisan',
    label: 'Area Rombongan / Acara',
    capacityHint: 'Meja panjang gabungan hingga 40 orang',
  },
  {
    id: 'Dekat Musholla & Akses Mudah',
    label: 'Dekat Musholla & Akses Mudah',
    capacityHint: 'Akses ramah lansia dan keluarga besar',
  },
];

export const TIME_SLOT_OPTIONS: string[] = [
  '11:00 WIB',
  '12:30 WIB',
  '15:00 WIB',
  '17:30 WIB',
  '19:00 WIB',
  '20:30 WIB',
];

export interface ReservationPayload {
  outletId: string;
  outletName: string;
  customerName: string;
  customerPhone: string;
  date: string;
  timeSlot: string;
  guests: number;
  areaPreference: ReservationAreaOption;
  notes: string;
}

export interface ReservationRecord extends ReservationPayload {
  bookingCode: string;
  createdAt: string;
}

export function getTodayIsoDate(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function generateReservationCode(now = new Date(), seq?: number): string {
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand =
    seq !== undefined
      ? String(seq).padStart(4, '0').slice(-4)
      : String((now.getTime() % 8999) + 1000);
  return `RSV-${mm}${dd}-${rand}`;
}

export function validateReservationPayload(
  payload: ReservationPayload,
  referenceDateIso = getTodayIsoDate()
): string | null {
  const nameErr = validateCustomerName(payload.customerName);
  if (nameErr) {
    return nameErr;
  }
  const phoneErr = validateCustomerPhone(payload.customerPhone);
  if (phoneErr) {
    return phoneErr;
  }
  if (!payload.date || !/^\d{4}-\d{2}-\d{2}$/.test(payload.date)) {
    return 'Mohon pilih tanggal kedatangan yang valid.';
  }
  if (payload.date < referenceDateIso) {
    return 'Tanggal reservasi tidak boleh lebih awal dari hari ini.';
  }
  if (!payload.timeSlot.trim()) {
    return 'Mohon pilih jam kedatangan.';
  }
  if (!Number.isFinite(payload.guests) || payload.guests < 1 || payload.guests > 60) {
    return 'Jumlah tamu harus antara 1 sampai 60 orang.';
  }
  return null;
}

export function buildReservationWaUrl(
  phone: string,
  record: ReservationRecord
): string {
  const lines = [
    `Halo Geprek Aja Wonogiri! Saya ingin *Reservasi Meja* (${record.bookingCode})`,
    `Outlet: ${record.outletName}`,
    `Nama: ${record.customerName} (${record.customerPhone})`,
    `Tanggal & Jam: ${record.date} pukul ${record.timeSlot}`,
    `Jumlah Tamu: ${record.guests} orang`,
    `Area Pilihan: ${record.areaPreference}`,
  ];
  if (record.notes.trim()) {
    lines.push(`Catatan / Pre-Order: ${record.notes.trim()}`);
  }
  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

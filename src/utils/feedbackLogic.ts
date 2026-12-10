export type FeedbackCategory =
  | 'Tanya Menu & Pesanan'
  | 'Kritik & Keluhan'
  | 'Saran & Masukan'
  | 'Pesan Nasi Kotak / Acara';

export interface ServiceIssueOption {
  id: string;
  label: string;
  hint: string;
}

export const SERVICE_ISSUE_OPTIONS: ServiceIssueOption[] = [
  {
    id: 'kasir-kurang-ramah',
    label: 'Kasir / Staf Kurang Ramah',
    hint: 'Pelayanan kasir atau pramusaji galak, ketus, atau kurang sopan.',
  },
  {
    id: 'ayam-tidak-layak',
    label: 'Ayam Tidak Layak Konsumsi',
    hint: 'Ayam kurang matang, bau, dingin, atau bahan tidak layak dimakan.',
  },
  {
    id: 'pesanan-salah',
    label: 'Pesanan Salah / Kurang',
    hint: 'Menu tertukar, level pedas keliru, atau item pesanan kurang.',
  },
  {
    id: 'antrean-lama',
    label: 'Penyajian Terlalu Lama',
    hint: 'Waktu tunggu antrean atau penyajian melebihi estimasi normal.',
  },
  {
    id: 'kebersihan-outlet',
    label: 'Kebersihan Outlet Kurang',
    hint: 'Meja makan, kursi anak, musholla, atau area toilet kurang bersih.',
  },
  {
    id: 'keluhan-lainnya',
    label: 'Kendala Lainnya',
    hint: 'Masalah pembayaran QRIS, kembalian kasir, atau keluhan lain.',
  },
];

export interface CustomerFeedbackPayload {
  category: FeedbackCategory;
  serviceIssue?: string;
  outletName: string;
  rating: number;
  customerName: string;
  customerPhone: string;
  message: string;
}

export interface FeedbackSubmissionRecord extends CustomerFeedbackPayload {
  ticketCode: string;
  submittedAt: string;
}

export function generateCsTicketCode(now = new Date(), seq?: number): string {
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand =
    seq !== undefined
      ? String(seq).padStart(4, '0').slice(-4)
      : String((now.getTime() % 8999) + 1000);
  return `CS-${mm}${dd}-${rand}`;
}

export function validateFeedbackPayload(
  payload: CustomerFeedbackPayload
): string | null {
  if (
    payload.category === 'Kritik & Keluhan' &&
    payload.serviceIssue !== undefined &&
    !payload.serviceIssue.trim()
  ) {
    return 'Mohon pilih aspek servis atau kendala yang ingin Anda laporkan.';
  }
  if (!payload.customerName.trim()) {
    return 'Mohon isi nama lengkap Anda agar tim CS dapat menyapa dengan tepat.';
  }
  if (payload.customerPhone.replace(/\D/g, '').length < 9) {
    return 'Mohon masukkan nomor WhatsApp aktif (minimal 9 digit).';
  }
  if (payload.message.trim().length < 8) {
    return 'Mohon tuliskan pertanyaan, kritik, atau saran minimal 8 karakter.';
  }
  if (payload.rating < 1 || payload.rating > 5) {
    return 'Penilaian kepuasan harus antara 1 sampai 5 bintang.';
  }
  return null;
}

export function buildCustomerServiceWaUrl(
  phone: string,
  record: FeedbackSubmissionRecord
): string {
  const lines = [
    `Halo Customer Service Geprek Aja Wonogiri! (${record.ticketCode})`,
    `Kategori: ${record.category}`,
  ];
  if (record.category === 'Kritik & Keluhan' && record.serviceIssue?.trim()) {
    lines.push(`Keluhan Servis / Kualitas: ${record.serviceIssue.trim()}`);
  }
  lines.push(
    `Outlet: ${record.outletName}`,
    `Nama: ${record.customerName} (${record.customerPhone})`,
    `Penilaian: ${record.rating}/5 Bintang`,
    `Pesan: ${record.message}`
  );
  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

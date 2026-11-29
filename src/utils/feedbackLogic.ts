export type FeedbackCategory =
  | 'Tanya Menu & Pesanan'
  | 'Kritik & Keluhan'
  | 'Saran & Masukan'
  | 'Pesan Nasi Kotak / Acara';

export interface CustomerFeedbackPayload {
  category: FeedbackCategory;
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
  const text = [
    `Halo Customer Service Geprek Aja Wonogiri! (${record.ticketCode})`,
    `Kategori: ${record.category}`,
    `Outlet: ${record.outletName}`,
    `Nama: ${record.customerName} (${record.customerPhone})`,
    `Penilaian: ${record.rating}/5 Bintang`,
    `Pesan: ${record.message}`,
  ].join('\n');
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

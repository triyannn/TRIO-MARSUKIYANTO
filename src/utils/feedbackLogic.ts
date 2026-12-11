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

export interface ServiceComplaintItem {
  id: string;
  label: string;
}

export interface ServiceComplaintGroup {
  id: 'kasir' | 'makanan' | 'pesanan' | 'fasilitas';
  serviceName: string;
  shortLabel: string;
  description: string;
  items: ServiceComplaintItem[];
}

export const SERVICE_COMPLAINT_GROUPS: ServiceComplaintGroup[] = [
  {
    id: 'kasir',
    serviceName: 'Servis Kasir & Pramusaji',
    shortLabel: 'Kasir & Staf',
    description: 'Sikap, keramahan, ketelitian transaksi, dan kesigapan staf outlet.',
    items: [
      {
        id: 'kasir-tidak-sopan',
        label: 'Kasir tidak sopan / nada bicara ketus',
      },
      {
        id: 'kasir-salah-hitung',
        label: 'Kasir salah hitung kembalian atau lupa memberi struk',
      },
      {
        id: 'pramusaji-kurang-ramah',
        label: 'Pramusaji kurang sigap & kurang ramah melayani',
      },
      {
        id: 'respon-bantuan-lambat',
        label: 'Permintaan tisu, sendok, atau kursi anak lambat dibantu',
      },
    ],
  },
  {
    id: 'makanan',
    serviceName: 'Kualitas Ayam, Sambal & Minuman',
    shortLabel: 'Makanan & Minuman',
    description: 'Kelayakan konsumsi, kematangan ayam, kesegaran sambal, dan rasa minuman.',
    items: [
      {
        id: 'ayam-tidak-layak',
        label: 'Ayam tidak layak konsumsi (berbau, basi, atau kurang matang)',
      },
      {
        id: 'ayam-keras-dingin',
        label: 'Daging ayam keras, dingin, atau tepung kurang renyah',
      },
      {
        id: 'sambal-keliru-basi',
        label: 'Level pedas sambal keliru atau rasa sambal kurang segar',
      },
      {
        id: 'minuman-kurang-pas',
        label: 'Minuman hambar, terlalu manis, atau es kurang dingin',
      },
    ],
  },
  {
    id: 'pesanan',
    serviceName: 'Ketepatan & Kecepatan Pesanan',
    shortLabel: 'Pesanan & Antrean',
    description: 'Kesesuaian item pesanan, durasi penyajian, dan keamanan kemasan.',
    items: [
      {
        id: 'menu-tertukar-kurang',
        label: 'Menu pesanan tertukar atau ada item yang kurang',
      },
      {
        id: 'penyajian-lama',
        label: 'Waktu penyajian terlalu lama melebihi estimasi normal',
      },
      {
        id: 'kemasan-bocor',
        label: 'Kemasan kotak atau cup sambal bocor saat dibawa pulang',
      },
      {
        id: 'catatan-terlewat',
        label: 'Catatan khusus (sambal dipisah / tanpa timun) terlewat dapur',
      },
    ],
  },
  {
    id: 'fasilitas',
    serviceName: 'Kebersihan Outlet, Fasilitas & Pembayaran',
    shortLabel: 'Kebersihan & Bayar',
    description: 'Kebersihan meja, area anak, musholla, toilet, dan sistem pembayaran.',
    items: [
      {
        id: 'meja-kotor',
        label: 'Meja makan masih kotor atau lengket sisa pelanggan',
      },
      {
        id: 'area-anak-kotor',
        label: 'Kursi makan anak (high chair) atau area keluarga kurang bersih',
      },
      {
        id: 'musholla-toilet',
        label: 'Musholla atau toilet berbau / kurang terawat',
      },
      {
        id: 'kendala-qris-va',
        label: 'Kendala verifikasi QRIS atau transfer Virtual Account',
      },
    ],
  },
];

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
  serviceIssues?: string[];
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

export function resolveSelectedComplaints(
  payload: Pick<CustomerFeedbackPayload, 'serviceIssue' | 'serviceIssues'>
): string[] {
  const fromArray = (payload.serviceIssues ?? [])
    .map((s) => s.trim())
    .filter(Boolean);
  if (fromArray.length > 0) {
    return Array.from(new Set(fromArray));
  }
  if (payload.serviceIssue && payload.serviceIssue.trim()) {
    return [payload.serviceIssue.trim()];
  }
  return [];
}

export function validateFeedbackPayload(
  payload: CustomerFeedbackPayload
): string | null {
  if (payload.category === 'Kritik & Keluhan') {
    const hasExplicitIssueField =
      payload.serviceIssues !== undefined || payload.serviceIssue !== undefined;
    if (hasExplicitIssueField && resolveSelectedComplaints(payload).length === 0) {
      return 'Mohon centang minimal satu poin keluhan servis atau kualitas makanan.';
    }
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
  const complaints = resolveSelectedComplaints(record);
  if (record.category === 'Kritik & Keluhan' && complaints.length > 0) {
    lines.push(`Keluhan Servis / Kualitas (${complaints.length} poin):`);
    for (const item of complaints) {
      lines.push(`- ${item}`);
    }
  }
  lines.push(
    `Outlet: ${record.outletName}`,
    `Nama: ${record.customerName} (${record.customerPhone})`,
    `Penilaian: ${record.rating}/5 Bintang`,
    `Pesan: ${record.message}`
  );
  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

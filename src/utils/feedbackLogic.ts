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

export const COMPLAINT_RESOLUTION_OPTIONS = [
  'Ganti Produk Baru / Masak Ulang',
  'Pengembalian Dana (Refund)',
  'Evaluasi Staf & Perbaikan Layanan',
] as const;

export type ComplaintResolutionOption =
  (typeof COMPLAINT_RESOLUTION_OPTIONS)[number];

export interface CustomerFeedbackPayload {
  category: FeedbackCategory;
  serviceIssue?: string;
  serviceIssues?: string[];
  complainedProducts?: string[];
  orderRef?: string;
  resolutionRequest?: string;
  uploadedPhotoNames?: string[];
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

export const MAX_COMPLAINT_PHOTOS = 5;
export const MAX_COMPLAINT_PHOTO_BYTES = 5 * 1024 * 1024;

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

export function validateComplaintPhotoFiles(
  files: ReadonlyArray<{ name: string; type: string; size: number }>,
  existingCount = 0
): string | null {
  if (existingCount + files.length > MAX_COMPLAINT_PHOTOS) {
    return `Maksimal ${MAX_COMPLAINT_PHOTOS} foto bukti komplain yang dapat dilampirkan.`;
  }
  for (const file of files) {
    const isImageMime = file.type.startsWith('image/');
    const isImageExt = /\.(jpe?g|png|webp|gif)$/i.test(file.name);
    if (!isImageMime && !isImageExt) {
      return `File "${file.name}" bukan gambar. Gunakan format JPG, PNG, atau WEBP.`;
    }
    if (file.size > MAX_COMPLAINT_PHOTO_BYTES) {
      return `Ukuran foto "${file.name}" melebihi 5 MB.`;
    }
  }
  return null;
}

export function validateFeedbackPayload(
  payload: CustomerFeedbackPayload
): string | null {
  if (payload.category === 'Kritik & Keluhan') {
    const hasExplicitIssueField =
      payload.serviceIssues !== undefined || payload.serviceIssue !== undefined;
    const hasProductSelection = (payload.complainedProducts ?? []).length > 0;
    if (
      hasExplicitIssueField &&
      resolveSelectedComplaints(payload).length === 0 &&
      !hasProductSelection
    ) {
      return 'Mohon pilih produk atau centang minimal satu poin keluhan servis, produk, atau lainnya.';
    }
  }
  if (!payload.customerName.trim()) {
    return 'Mohon isi nama lengkap Anda agar tim CS dapat menyapa dengan tepat.';
  }
  if (payload.customerPhone.replace(/\D/g, '').length < 9) {
    return 'Mohon masukkan nomor WhatsApp aktif (minimal 9 digit).';
  }
  if (payload.message.trim().length < 8) {
    return 'Mohon tuliskan detail keluhan, pertanyaan, atau saran minimal 8 karakter.';
  }
  if (payload.rating < 1 || payload.rating > 5) {
    return 'Penilaian kepuasan harus antara 1 sampai 5 bintang.';
  }
  return null;
}

export function buildComplaintEvidenceFilename(ticketCode: string): string {
  const safeCode = ticketCode.trim().replace(/[^A-Za-z0-9_-]/g, '') || 'TIKET';
  return `Bukti-Komplain-${safeCode}.png`;
}

export function buildCustomerServiceWaMessage(
  record: FeedbackSubmissionRecord
): string {
  const lines = [
    `Halo Customer Service Geprek Aja Wonogiri! (${record.ticketCode})`,
    `Kategori: ${record.category}`,
  ];
  if (record.orderRef && record.orderRef.trim()) {
    lines.push(`No. Pesanan / Struk: ${record.orderRef.trim()}`);
  }
  const products = (record.complainedProducts ?? []).filter(Boolean);
  if (record.category === 'Kritik & Keluhan' && products.length > 0) {
    lines.push(`Produk Dikomplain (${products.length} menu):`);
    for (const prod of products) {
      lines.push(`- ${prod}`);
    }
  }
  const complaints = resolveSelectedComplaints(record);
  if (record.category === 'Kritik & Keluhan' && complaints.length > 0) {
    lines.push(`Keluhan Servis / Kualitas (${complaints.length} poin):`);
    for (const item of complaints) {
      lines.push(`- ${item}`);
    }
  }
  if (record.category === 'Kritik & Keluhan' && record.resolutionRequest) {
    lines.push(`Solusi Diharapkan: ${record.resolutionRequest}`);
  }
  if (
    record.category === 'Kritik & Keluhan' &&
    record.uploadedPhotoNames &&
    record.uploadedPhotoNames.length > 0
  ) {
    lines.push(
      `Lampiran Foto Bukti Pelanggan (${record.uploadedPhotoNames.length} foto): ${record.uploadedPhotoNames.join(', ')}`
    );
  }
  lines.push(
    `Outlet: ${record.outletName}`,
    `Nama: ${record.customerName} (${record.customerPhone})`,
    `Penilaian: ${record.rating}/5 Bintang`,
    `Pesan: ${record.message}`
  );
  return lines.join('\n');
}

export function buildCustomerServiceWaUrl(
  phone: string,
  record: FeedbackSubmissionRecord
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(
    buildCustomerServiceWaMessage(record)
  )}`;
}

// Strict customer identity validators for Contact Us, Checkout & Reservation
export const CUSTOMER_NAME_INVALID_REGEX = /\d/;
export const CUSTOMER_NAME_HAS_LETTER_REGEX = /[A-Za-zÀ-ÿ]/;
export const CUSTOMER_PHONE_INVALID_REGEX = /[^0-9]/;
export const CUSTOMER_PHONE_ALL_SAME_REGEX = /^(\d)\1+$/;
export const CUSTOMER_EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

// Domain keluarga Yahoo yang tidak diizinkan
const BLOCKED_YAHOO_DOMAIN_REGEX = /(^|\.)(yahoo|ymail|rocketmail|myyahoo)(\.[a-z]{2,})+$/i;

// Daftar typo domain populer -> saran domain benar
export const EMAIL_DOMAIN_TYPO_MAP: Record<string, string> = {
  'gmal.com': 'gmail.com',
  'gmial.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmaill.com': 'gmail.com',
  'gmali.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'ggmail.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmail.con': 'gmail.com',
  'gmail.cm': 'gmail.com',
  'gmail.om': 'gmail.com',
  'gmail.c': 'gmail.com',
  'gmail.id': 'gmail.com',
  'gmail.co.id': 'gmail.com',
  'gmail.cim': 'gmail.com',
  'gmail.vom': 'gmail.com',
  'gmail.xom': 'gmail.com',
  'outlok.com': 'outlook.com',
  'outlook.con': 'outlook.com',
  'outlook.co': 'outlook.com',
  'hotmial.com': 'hotmail.com',
  'hotmail.con': 'hotmail.com',
  'hotmail.co': 'hotmail.com',
  'iclud.com': 'icloud.com',
  'icloud.con': 'icloud.com',
  'icloud.co': 'icloud.com',
};

// Daftar TLD & domain tingkat dua resmi yang valid
const ALLOWED_EMAIL_TLDS = new Set([
  'com',
  'net',
  'org',
  'edu',
  'gov',
  'info',
  'biz',
  'me',
  'io',
  'dev',
  'app',
  'ai',
  'id',
  'co.id',
  'ac.id',
  'sch.id',
  'go.id',
  'or.id',
  'web.id',
  'my.id',
  'biz.id',
  'co.uk',
  'org.uk',
  'ac.uk',
  'com.sg',
  'com.my',
  'com.au',
  'co.jp',
  'sg',
  'my',
  'au',
  'jp',
  'de',
  'fr',
  'nl',
  'xyz',
  'store',
  'shop',
  'site',
  'online',
  'tech',
  'email',
]);

/**
 * Menentukan apakah pengguna sudah mengetik alamat email yang tampak lengkap
 * (mis. memiliki "@", domain, titik, dan akhiran TLD minimal 3 huruf seperti ".com"
 * atau TLD lengkap yang dikenali seperti ".id", ".co.id", ".ac.id") agar validasi
 * tidak memunculkan error merah saat pengguna masih mengetik (mis. "budi@gmail.co").
 */
export function isEmailInputComplete(email: string): boolean {
  const trimmed = email.trim().toLowerCase();
  if (!trimmed || !trimmed.includes('@')) return false;
  const parts = trimmed.split('@');
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || !domain || !domain.includes('.') || domain.endsWith('.')) return false;
  const labels = domain.split('.');
  const lastLabel = labels[labels.length - 1] ?? '';
  if (!/^[a-z]{2,}$/.test(lastLabel)) return false;
  // Jika pengguna sedang mengetik TLD 2 huruf (mis. ".co" sebelum menjadi ".com"),
  // hanya anggap selesai bila akhiran domain tepat dikenal lengkap (mis. ".id", ".co.id", ".me").
  if (lastLabel.length === 2) {
    const lastTwo = labels.length >= 2 ? `${labels[labels.length - 2]}.${lastLabel}` : lastLabel;
    if (lastLabel === 'co' && lastTwo !== 'co.id' && lastTwo !== 'co.uk' && lastTwo !== 'co.jp') {
      return false;
    }
    return ALLOWED_EMAIL_TLDS.has(lastTwo) || ALLOWED_EMAIL_TLDS.has(lastLabel);
  }
  return lastLabel.length >= 3;
}

function validateFullEmailDomain(trimmed: string): string | null {
  if (!CUSTOMER_EMAIL_REGEX.test(trimmed)) {
    return 'Format email tidak valid (contoh: nama@gmail.com).';
  }

  const [localRaw, domainRaw] = trimmed.split('@');
  const local = localRaw ?? '';
  const domain = (domainRaw ?? '').toLowerCase();

  // Validasi bagian lokal (sebelum @)
  if (
    !local ||
    local.startsWith('.') ||
    local.endsWith('.') ||
    local.includes('..')
  ) {
    return 'Format nama email tidak valid (periksa titik sebelum @).';
  }

  // Validasi struktur label domain
  if (
    !domain ||
    domain.startsWith('.') ||
    domain.endsWith('.') ||
    domain.includes('..') ||
    domain.split('.').some((lbl) => !lbl || lbl.startsWith('-') || lbl.endsWith('-'))
  ) {
    return 'Domain email tidak valid (contoh: nama@gmail.com).';
  }

  // Blokir seluruh domain Yahoo & turunannya
  if (BLOCKED_YAHOO_DOMAIN_REGEX.test(domain)) {
    return 'Domain Yahoo tidak didukung. Gunakan email aktif lain (contoh: @gmail.com, @outlook.com, atau @icloud.com).';
  }

  // Deteksi typo umum domain Gmail / Outlook / Hotmail / iCloud
  const suggested = EMAIL_DOMAIN_TYPO_MAP[domain];
  if (suggested) {
    return `Domain "${domain}" tidak valid. Apakah maksud Anda ${local}@${suggested}?`;
  }

  // Deteksi domain gmail palsu atau tidak lengkap (selain gmail.com / googlemail.com)
  if (/^gmail\./i.test(domain) && domain !== 'gmail.com') {
    return `Domain Gmail harus lengkap "@gmail.com" (bukan "@${domain}").`;
  }

  // Validasi khusus akun Gmail (minimal 3 karakter sebelum @)
  if ((domain === 'gmail.com' || domain === 'googlemail.com') && local.length < 3) {
    return 'Nama akun Gmail tidak valid (terlalu singkat).';
  }

  // Cek TLD / ekstensi domain resmi yang dikenali
  const labels = domain.split('.');
  const lastLabel = labels[labels.length - 1] ?? '';
  const lastTwo =
    labels.length >= 2 ? `${labels[labels.length - 2]}.${lastLabel}` : lastLabel;
  if (!ALLOWED_EMAIL_TLDS.has(lastTwo) && !ALLOWED_EMAIL_TLDS.has(lastLabel)) {
    return `Domain "@${domain}" tidak dikenali atau belum lengkap (contoh: @gmail.com, @outlook.com, @contoh.id).`;
  }

  return null;
}

export function validateCustomerName(name: string): string | null {
  const trimmed = name.trim();
  if (!trimmed) {
    return 'Nama lengkap wajib diisi.';
  }
  if (CUSTOMER_NAME_INVALID_REGEX.test(trimmed)) {
    return 'Nama lengkap hanya boleh berisi huruf dan simbol (tanpa angka).';
  }
  const letterCount = (trimmed.match(/[A-Za-zÀ-ÿ]/g) ?? []).length;
  if (letterCount < 2) {
    return 'Nama lengkap minimal terdiri dari 2 huruf.';
  }
  return null;
}

export function validateCustomerPhone(phone: string): string | null {
  const trimmed = phone.trim();
  if (!trimmed) {
    return 'Nomor HP / WhatsApp wajib diisi.';
  }
  if (CUSTOMER_PHONE_INVALID_REGEX.test(trimmed)) {
    return 'Nomor HP hanya boleh berisi angka (0–9).';
  }
  if (trimmed.length < 9) {
    return 'Nomor HP / WhatsApp minimal 9 digit angka.';
  }
  if (trimmed.length > 15) {
    return 'Nomor HP / WhatsApp maksimal 15 digit angka.';
  }
  if (!/^(0|62)\d+$/.test(trimmed)) {
    return 'Nomor HP harus diawali 0 atau 62 (contoh: 081234567890).';
  }
  if (CUSTOMER_PHONE_ALL_SAME_REGEX.test(trimmed)) {
    return 'Masukkan nomor HP / WhatsApp yang valid dan aktif.';
  }
  return null;
}

export function validateCustomerEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return null; // Email opsional, tapi bila diisi wajib valid
  }
  return validateFullEmailDomain(trimmed);
}

export function validateRequiredCustomerEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Email wajib diisi.';
  }
  return validateFullEmailDomain(trimmed);
}

export function validateDeliveryAddress(address: string): string | null {
  const trimmed = address.trim();
  if (!trimmed) {
    return 'Alamat lengkap pengantaran wajib diisi.';
  }
  if (trimmed.length < 10) {
    return 'Alamat pengantaran terlalu singkat (minimal 10 karakter, sertakan jalan & patokan).';
  }
  if (!CUSTOMER_NAME_HAS_LETTER_REGEX.test(trimmed)) {
    return 'Alamat pengantaran harus mencantumkan nama jalan atau lokasi.';
  }
  return null;
}

export interface MultiTopicCsPayload {
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  outletName: string;
  rating: number;
  // Tab 1: Komplain Resto (opsional)
  complaintProducts?: string[];
  complaintIssues?: string[];
  complaintResolution?: string;
  complaintOrderRef?: string;
  complaintNote?: string;
  // Tab 2: Tanya Menu (opsional)
  menuQuestionNote?: string;
  // Tab 3: Saran Layanan (opsional)
  suggestionNote?: string;
  // Tab 4: Nasi Kotak (opsional)
  nasiKotakNote?: string;
}

export interface MultiTopicCsRecord extends MultiTopicCsPayload {
  ticketCode: string;
  submittedAt: string;
  filledTopics: FeedbackCategory[];
}

export function detectFilledCsTopics(
  payload: MultiTopicCsPayload
): FeedbackCategory[] {
  const filled: FeedbackCategory[] = [];
  const hasComplaint =
    (payload.complaintProducts?.length ?? 0) > 0 ||
    (payload.complaintIssues?.length ?? 0) > 0 ||
    Boolean(payload.complaintOrderRef?.trim()) ||
    Boolean(payload.complaintNote?.trim());
  if (hasComplaint) filled.push('Kritik & Keluhan');
  if (payload.menuQuestionNote?.trim()) filled.push('Tanya Menu & Pesanan');
  if (payload.suggestionNote?.trim()) filled.push('Saran & Masukan');
  if (payload.nasiKotakNote?.trim()) filled.push('Pesan Nasi Kotak / Acara');
  return filled;
}

export function buildCombinedCustomerServiceWaMessage(
  record: MultiTopicCsRecord
): string {
  const lines: string[] = [
    `Halo Customer Service Geprek Aja Wonogiri! (${record.ticketCode})`,
    `Topik Terkirim (${record.filledTopics.length}): ${record.filledTopics.join(', ')}`,
    `Nama: ${record.customerName}`,
    `No. HP / WA: ${record.customerPhone}`,
  ];
  if (record.customerEmail?.trim()) {
    lines.push(`Email: ${record.customerEmail.trim()}`);
  }
  lines.push(
    `Outlet: ${record.outletName}`,
    `Penilaian: ${record.rating}/5 Bintang`
  );

  if (record.filledTopics.includes('Kritik & Keluhan')) {
    lines.push('', '--- [1] KOMPLAIN RESTO ---');
    if (record.complaintOrderRef?.trim()) {
      lines.push(`No. Pesanan / Struk: ${record.complaintOrderRef.trim()}`);
    }
    if ((record.complaintProducts?.length ?? 0) > 0) {
      lines.push(`Produk Dikomplain: ${record.complaintProducts!.join(', ')}`);
    }
    if ((record.complaintIssues?.length ?? 0) > 0) {
      lines.push(`Poin Keluhan: ${record.complaintIssues!.join('; ')}`);
    }
    if (record.complaintResolution?.trim()) {
      lines.push(`Solusi Diharapkan: ${record.complaintResolution.trim()}`);
    }
    if (record.complaintNote?.trim()) {
      lines.push(`Catatan Komplain: ${record.complaintNote.trim()}`);
    }
  }

  if (record.filledTopics.includes('Tanya Menu & Pesanan')) {
    lines.push(
      '',
      '--- [2] TANYA MENU ---',
      record.menuQuestionNote!.trim()
    );
  }

  if (record.filledTopics.includes('Saran & Masukan')) {
    lines.push(
      '',
      '--- [3] SARAN LAYANAN ---',
      record.suggestionNote!.trim()
    );
  }

  if (record.filledTopics.includes('Pesan Nasi Kotak / Acara')) {
    lines.push(
      '',
      '--- [4] NASI KOTAK / ACARA ---',
      record.nasiKotakNote!.trim()
    );
  }

  return lines.join('\n');
}

export function buildCombinedCustomerServiceWaUrl(
  phone: string,
  record: MultiTopicCsRecord
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(
    buildCombinedCustomerServiceWaMessage(record)
  )}`;
}


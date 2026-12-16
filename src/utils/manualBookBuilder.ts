import { MENU_ITEMS, OUTLETS, SPICE_LEVELS } from '../data/menuData';

export const MANUAL_BOOK_AUTHOR = {
  name: 'TRIO MARSIUKIYANTO',
  nim: '062502035',
  university: 'UNIVERSITAS SUGENG HARTONO',
  edition: 'Edisi Buku Panduan 15 Halaman · 2026',
  copyright: 'Copyright Universitas Sugeng Hartono @ 2026',
  whatsappDisplay: '0838-2184-6574',
  vaNumber: '083821846574',
  instagram: '@geprek_aja.id',
  tiktok: '@geprek_aja',
  vercelUrl: 'https://trio-marsukiyanto.vercel.app/',
  googleDriveUrl:
    'https://drive.google.com/drive/folders/1FemowrQ7ZESHorhAOgNO5mW-PtqMbLmz?usp=drive_link',
  githubUrl: 'https://github.com/triyannn/TRIO-MARSUKIYANTO',
} as const;

export interface ManualBookChapter {
  number: string;
  section: string;
  title: string;
  page: number;
}

export const MANUAL_BOOK_CHAPTERS: ManualBookChapter[] = [
  {
    number: '01',
    section: 'Bagian 1 · Profil Bisnis, Produk & Arsitektur Sistem',
    title: 'Cover Depan: Manual Book Website Geprek Aja',
    page: 1,
  },
  {
    number: '02',
    section: 'Bagian 1 · Profil Bisnis, Produk & Arsitektur Sistem',
    title: 'Salam Pembuka & Daftar Isi Buku Panduan',
    page: 2,
  },
  {
    number: '03',
    section: 'Bagian 1 · Profil Bisnis, Produk & Arsitektur Sistem',
    title: 'Deskripsi Website, Market (Target Pasar) & Goal Project',
    page: 3,
  },
  {
    number: '04',
    section: 'Bagian 1 · Profil Bisnis, Produk & Arsitektur Sistem',
    title: 'Harga (Pricing), Plan Pembayaran & Jenis Sistem (System Type)',
    page: 4,
  },
  {
    number: '05',
    section: 'Bagian 1 · Profil Bisnis, Produk & Arsitektur Sistem',
    title: 'Tabel Produk & Layanan (Menu Geprek, Paket & 6 Layanan Outlet)',
    page: 5,
  },
  {
    number: '06',
    section: 'Bagian 1 · Profil Bisnis, Produk & Arsitektur Sistem',
    title: 'Tabel Lanjutan Menu Olahan, Minuman & Tampilan Halaman Shop',
    page: 6,
  },
  {
    number: '07',
    section: 'Bagian 2 · Panduan Fitur & Halaman Website',
    title: 'Panduan Halaman Home / Beranda (#/beranda)',
    page: 7,
  },
  {
    number: '08',
    section: 'Bagian 2 · Panduan Fitur & Halaman Website',
    title: 'Panduan Checkout & Plan Pembayaran QRIS Nasional (#/menu)',
    page: 8,
  },
  {
    number: '09',
    section: 'Bagian 2 · Panduan Fitur & Halaman Website',
    title: 'Panduan Halaman Promo & Galeri Video HD 2 (#/promo)',
    page: 9,
  },
  {
    number: '10',
    section: 'Bagian 2 · Panduan Fitur & Halaman Website',
    title: 'Panduan Kalkulator Pesanan Nasi Kotak Rombongan (#/promo)',
    page: 10,
  },
  {
    number: '11',
    section: 'Bagian 2 · Panduan Fitur & Halaman Website',
    title: 'Panduan Halaman Reservasi Meja & Ruang Keluarga (#/reservasi)',
    page: 11,
  },
  {
    number: '12',
    section: 'Bagian 2 · Panduan Fitur & Halaman Website',
    title: 'Panduan Halaman Lokasi Peta Satelit 3 Cabang (#/lokasi)',
    page: 12,
  },
  {
    number: '13',
    section: 'Bagian 2 · Panduan Fitur & Halaman Website',
    title: 'Panduan Contact Us, Komplain Ala Shopee & Upload Foto (#/contact)',
    page: 13,
  },
  {
    number: '14',
    section: 'Bagian 3 · Tabel Referensi & Cover Penutup',
    title: 'Tabel Referensi Resmi (Drive, GitHub & Vercel) & Salam Penutup',
    page: 14,
  },
  {
    number: '15',
    section: 'Bagian 3 · Tabel Referensi & Cover Penutup',
    title: 'Cover Penutup & Copyright Universitas Sugeng Hartono @ 2026',
    page: 15,
  },
];

export interface ManualBookAssets {
  logoDataUri: string;
  ushLogoDataUri: string;
  shotBerandaDataUri: string;
  shotMenuDataUri: string;
  shotQrisDataUri: string;
  shotPromoDataUri: string;
  shotNasiBoxDataUri: string;
  shotReservasiDataUri: string;
  shotLokasiDataUri: string;
  shotContactDataUri: string;
  coverTabletDataUri: string;
  coverMobileDataUri: string;
}

interface CalloutMarker {
  num: number;
  box: { x: number; y: number; w: number; h: number };
  arrowFrom: { x: number; y: number };
  arrowTo: { x: number; y: number };
  title: string;
  detail: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatRp(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

function renderBookHeader(): string {
  return `
  <header class="book-top-header">
    <div class="bth-title">MANUAL BOOK WEBSITE KULINER GEPREK AJA</div>
    <div class="bth-rule" aria-hidden="true"></div>
  </header>`;
}

function renderBookFooter(pageLabel: string): string {
  return `
  <div class="corner-quarter" aria-hidden="true"></div>
  <footer class="book-bottom-bar">
    <span class="bbb-side">Geprek Aja · Wonogiri</span>
    <span class="bbb-page">${escapeHtml(pageLabel)}</span>
    <span class="bbb-side">Universitas Sugeng Hartono</span>
  </footer>`;
}

function renderAnnotatedShot(
  dataUri: string,
  urlLabel: string,
  altText: string,
  callouts: CalloutMarker[],
  maxWidthMm = 166
): string {
  const imgTag = dataUri
    ? `<img src="${dataUri}" alt="${escapeHtml(altText)}" />`
    : `<div class="shot-placeholder">${escapeHtml(altText)}</div>`;

  const svgOverlay = `
    <svg class="shot-svg" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <marker id="red-arrow-tip" markerWidth="10" markerHeight="10" refX="7.5" refY="5" orient="auto">
          <path d="M1,1.5 L8.5,5 L1,8.5 Z" fill="#DC2626" stroke="#FFFFFF" stroke-width="0.9" />
        </marker>
      </defs>
      ${callouts
        .map(
          (c) => `
      <rect x="${c.box.x}" y="${c.box.y}" width="${c.box.w}" height="${c.box.h}" rx="10"
            fill="rgba(220,38,38,0.06)" stroke="#FFFFFF" stroke-width="7" />
      <rect x="${c.box.x}" y="${c.box.y}" width="${c.box.w}" height="${c.box.h}" rx="10"
            fill="none" stroke="#DC2626" stroke-width="4" />
      <line x1="${c.arrowFrom.x}" y1="${c.arrowFrom.y}" x2="${c.arrowTo.x}" y2="${c.arrowTo.y}"
            stroke="#FFFFFF" stroke-width="8.5" stroke-linecap="round" />
      <line x1="${c.arrowFrom.x}" y1="${c.arrowFrom.y}" x2="${c.arrowTo.x}" y2="${c.arrowTo.y}"
            stroke="#DC2626" stroke-width="4.5" stroke-linecap="round" marker-end="url(#red-arrow-tip)" />
      <circle cx="${c.arrowFrom.x}" cy="${c.arrowFrom.y}" r="22" fill="#DC2626" stroke="#FFFFFF" stroke-width="4" />
      <text x="${c.arrowFrom.x}" y="${c.arrowFrom.y + 8}" text-anchor="middle"
            font-family="JetBrains Mono, monospace" font-size="22" font-weight="800" fill="#FFFFFF">${c.num}</text>`
        )
        .join('')}
    </svg>`;

  return `
  <figure class="shot-frame" style="width:${maxWidthMm}mm;margin:0 auto;">
    <div class="sf-chrome">
      <div class="sf-dots">
        <span class="r"></span><span class="y"></span><span class="g"></span>
      </div>
      <div class="sf-url">${escapeHtml(urlLabel)}</div>
    </div>
    <div class="shot-stage">
      ${imgTag}
      ${svgOverlay}
    </div>
  </figure>`;
}

function renderLegend(callouts: CalloutMarker[], columns: 1 | 2 | 3 = 2): string {
  const gridClass = columns === 1 ? 'is-one' : columns === 3 ? 'is-three' : '';
  return `
  <div class="legend-block ${columns === 3 ? 'is-compact' : ''}">
    <div class="legend-heading">Keterangan Gambar (Tombol &amp; Fitur yang Diklik):</div>
    <div class="legend-grid ${gridClass}">
      ${callouts
        .map(
          (c) => `
      <div class="legend-item">
        <span class="legend-badge">${c.num}</span>
        <div class="legend-text">
          <strong>${escapeHtml(c.title)}</strong>
          <span>${escapeHtml(c.detail)}</span>
        </div>
      </div>`
        )
        .join('')}
    </div>
  </div>`;
}

export function buildManualBookHtml(assets: ManualBookAssets): string {
  const ayamItems = MENU_ITEMS.filter((m) => m.category === 'ayam');
  const paketItems = MENU_ITEMS.filter((m) => m.category === 'paket');
  const olahanItems = MENU_ITEMS.filter((m) => m.category === 'olahan');
  const minumanItems = MENU_ITEMS.filter((m) => m.category === 'minuman');

  const frontTableRows = [...ayamItems, ...paketItems];
  const backTableRows = [...olahanItems, ...minumanItems];

  const tocPart1 = MANUAL_BOOK_CHAPTERS.slice(0, 6);
  const tocPart2 = MANUAL_BOOK_CHAPTERS.slice(6, 13);
  const tocPart3 = MANUAL_BOOK_CHAPTERS.slice(13);

  const shopCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 682, y: 184, w: 615, h: 48 },
      arrowFrom: { x: 565, y: 208 },
      arrowTo: { x: 672, y: 208 },
      title: 'Klik Tab Kategori Menu',
      detail: 'Menyaring 27 produk berdasar Ayam Geprek, Paket, Olahan, atau Minuman.',
    },
    {
      num: 2,
      box: { x: 396, y: 560, w: 122, h: 36 },
      arrowFrom: { x: 595, y: 578 },
      arrowTo: { x: 526, y: 578 },
      title: 'Klik "Ambil Promo"',
      detail: 'Langsung memasukkan paket bundling hemat (contoh: Mozza + Es Jeruk) ke keranjang.',
    },
    {
      num: 3,
      box: { x: 168, y: 672, w: 352, h: 192 },
      arrowFrom: { x: 615, y: 748 },
      arrowTo: { x: 528, y: 748 },
      title: 'Kartu Menu 27 Sajian (Lv.0–5)',
      detail: 'Klik foto menu untuk memilih potongan ayam, sambal Level 0–5, dan Keranjang.',
    },
  ];

  const berandaCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 446, y: 16, w: 540, h: 40 },
      arrowFrom: { x: 716, y: 112 },
      arrowTo: { x: 716, y: 64 },
      title: 'Bilah Navigasi & Keranjang',
      detail: 'Klik menu atas untuk berpindah antar halaman (Menu, Galeri & Promo, Reservasi, Lokasi, Contact Us).',
    },
    {
      num: 2,
      box: { x: 180, y: 522, w: 508, h: 38 },
      arrowFrom: { x: 742, y: 468 },
      arrowTo: { x: 692, y: 520 },
      title: 'Tab Uji Level Pedas (Lv.0–Lv.5)',
      detail: 'Klik tombol Lv.0 hingga Lv.5 untuk mengecek keterangan intensitas pedas sebelum memesan.',
    },
    {
      num: 3,
      box: { x: 168, y: 620, w: 220, h: 50 },
      arrowFrom: { x: 278, y: 754 },
      arrowTo: { x: 278, y: 678 },
      title: 'Tombol "Pesan Menu Sekarang"',
      detail: 'Klik untuk langsung masuk ke halaman katalog 27 menu atau gunakan tombol WhatsApp di sebelahnya.',
    },
    {
      num: 4,
      box: { x: 1004, y: 244, w: 246, h: 120 },
      arrowFrom: { x: 912, y: 204 },
      arrowTo: { x: 998, y: 256 },
      title: 'Maskot Ayam Ceria ("Sapa Lagi")',
      detail: 'Klik tombol Sapa Lagi untuk menyapa maskot; bagian bawah halaman juga memuat Video HD Utama.',
    },
  ];

  const qrisCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 482, y: 146, w: 472, h: 46 },
      arrowFrom: { x: 356, y: 169 },
      arrowTo: { x: 472, y: 169 },
      title: 'Identitas Outlet & Batas Waktu',
      detail: 'Menampilkan NMID resmi GEPREK AJA, outlet tujuan (Wonogiri Kota/Selogiri/Baturetno), serta timer 15 menit.',
    },
    {
      num: 2,
      box: { x: 572, y: 200, w: 296, h: 430 },
      arrowFrom: { x: 356, y: 400 },
      arrowTo: { x: 562, y: 400 },
      title: 'Kode QRIS Standar Nasional',
      detail: 'Pindai QR dinamis ini via aplikasi GoPay, OVO, DANA, ShopeePay, BCA Mobile, BRI, atau Livin Mandiri.',
    },
    {
      num: 3,
      box: { x: 822, y: 691, w: 103, h: 32 },
      arrowFrom: { x: 1068, y: 707 },
      arrowTo: { x: 934, y: 707 },
      title: 'Klik "Kirim Bukti" WhatsApp',
      detail: 'Klik untuk mengirim konfirmasi bukti bayar dan kode pesanan (GPA-*) ke nomor 0838-2184-6574.',
    },
    {
      num: 4,
      box: { x: 488, y: 745, w: 444, h: 58 },
      arrowFrom: { x: 1068, y: 774 },
      arrowTo: { x: 942, y: 774 },
      title: 'Total Tagihan & "Simpan QRIS"',
      detail: 'Memeriksa nominal total akhir serta mengunduh gambar QRIS ke galeri apabila ingin membayar dari galeri HP.',
    },
  ];

  const promoCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 209, y: 70, w: 1022, h: 575 },
      arrowFrom: { x: 108, y: 355 },
      arrowTo: { x: 199, y: 355 },
      title: 'Pemutar Video HD 2 (Olahan Katsu, Karage & Dimsum)',
      detail: 'Menampilkan cuplikan dapur HD 1280×720 yang berbeda dari beranda untuk melihat tekstur olahan ayam dan cocolan.',
    },
    {
      num: 2,
      box: { x: 866, y: 656, w: 345, h: 42 },
      arrowFrom: { x: 1320, y: 677 },
      arrowTo: { x: 1220, y: 677 },
      title: 'Kontrol Putar, Suara & Layar Penuh',
      detail: 'Klik tombol Jeda/Putar, Nyalakan Suara, atau Layar Penuh untuk mengatur pemutaran video sesuai kebutuhan.',
    },
    {
      num: 3,
      box: { x: 428, y: 762, w: 96, h: 48 },
      arrowFrom: { x: 476, y: 866 },
      arrowTo: { x: 476, y: 818 },
      title: 'Klik "Pesan" Menu di Bawah Video',
      detail: 'Setiap kartu menu yang tampil di video (Chicken Katsu Geprek, Karage, Dimsum) memiliki tombol Pesan langsung.',
    },
  ];

  const nasiboxCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 197, y: 624, w: 572, h: 80 },
      arrowFrom: { x: 108, y: 664 },
      arrowTo: { x: 188, y: 664 },
      title: 'Klik Pilihan Paket Nasi Kotak',
      detail: 'Pilih Box Geprek Hemat (Rp 20.000), Mozza/Matah (Rp 25.000), atau Box Komplit Acara + Minum (Rp 28.000).',
    },
    {
      num: 2,
      box: { x: 860, y: 195, w: 382, h: 38 },
      arrowFrom: { x: 1325, y: 214 },
      arrowTo: { x: 1250, y: 214 },
      title: 'Pilih Jumlah Kotak (10–500 Box)',
      detail: 'Klik pintasan 20/30/50/100 box atau ketik angka langsung. Diskon otomatis 5% (50+ box) & 10% (100+ box).',
    },
    {
      num: 3,
      box: { x: 860, y: 310, w: 382, h: 124 },
      arrowFrom: { x: 1325, y: 372 },
      arrowTo: { x: 1250, y: 372 },
      title: 'Atur Tambahan Minuman & Cabang',
      detail: 'Tentukan opsi minuman per kotak (Le Minerale / Es Teh) dan pilih outlet dapur Wonogiri penyiap acara.',
    },
    {
      num: 4,
      box: { x: 856, y: 842, w: 390, h: 52 },
      arrowFrom: { x: 1325, y: 868 },
      arrowTo: { x: 1254, y: 868 },
      title: 'Cek Estimasi & Klik "Pesan Nasi Box"',
      detail: 'Setelah memantau Estimasi Total (contoh Rp 720.000), tekan tombol hijau untuk mengirim pesanan ke WhatsApp cabang.',
    },
  ];

  const reservasiCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 195, y: 274, w: 578, h: 48 },
      arrowFrom: { x: 108, y: 298 },
      arrowTo: { x: 185, y: 298 },
      title: 'Pilih Cabang Outlet & Tanggal/Jam',
      detail: 'Tentukan lokasi cabang tujuan, masukkan nama, nomor WhatsApp, tanggal kedatangan, dan jam makan (11:00–20:30).',
    },
    {
      num: 2,
      box: { x: 482, y: 430, w: 292, h: 48 },
      arrowFrom: { x: 858, y: 454 },
      arrowTo: { x: 784, y: 454 },
      title: 'Klik Jumlah Tamu (1–60 Orang)',
      detail: 'Gunakan tombol cepat 2, 4, 8, atau 15 orang (mendukung pengisian manual rombongan hingga 60 tamu).',
    },
    {
      num: 3,
      box: { x: 194, y: 586, w: 580, h: 138 },
      arrowFrom: { x: 108, y: 650 },
      arrowTo: { x: 184, y: 650 },
      title: 'Pilih Zona Meja & Kursi Balita',
      detail: 'Pilih Area Keluarga + Kursi Anak, Sofa Booth AC Indoor, Area Rombongan/Acara, atau Dekat Musholla.',
    },
    {
      num: 4,
      box: { x: 195, y: 838, w: 578, h: 52 },
      arrowFrom: { x: 858, y: 864 },
      arrowTo: { x: 783, y: 864 },
      title: 'Klik "Konfirmasi Booking Meja"',
      detail: 'Menerbitkan kode booking resmi RSV-* dan langsung membuka draf konfirmasi ke WhatsApp pengelola cabang.',
    },
  ];

  const lokasiCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 834, y: 148, w: 468, h: 44 },
      arrowFrom: { x: 745, y: 170 },
      arrowTo: { x: 824, y: 170 },
      title: 'Klik Tab 3 Cabang Wonogiri',
      detail: 'Berpindah seketika antara Outlet Wonogiri Kota (Pusat), Selogiri, dan Baturetno lengkap dengan alamat & jam buka.',
    },
    {
      num: 2,
      box: { x: 284, y: 226, w: 500, h: 38 },
      arrowFrom: { x: 108, y: 245 },
      arrowTo: { x: 274, y: 245 },
      title: 'Pilih Mode Peta Satelit Interaktif',
      detail: 'Klik Satelit + Label, Satelit Murni, Peta Jalan, Medan, atau Lihat Semua Cabang langsung pada kanvas Google Maps.',
    },
    {
      num: 3,
      box: { x: 848, y: 626, w: 402, h: 50 },
      arrowFrom: { x: 1338, y: 651 },
      arrowTo: { x: 1260, y: 651 },
      title: 'Klik "Buka Petunjuk Arah Google Maps"',
      detail: 'Meluncurkan navigasi rute belokan demi belokan, serta akses tombol ShopeeFood, GrabFood, dan WhatsApp outlet.',
    },
  ];

  const contactCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 197, y: 116, w: 569, h: 42 },
      arrowFrom: { x: 855, y: 137 },
      arrowTo: { x: 774, y: 137 },
      title: 'Klik Kategori Servis Komplain',
      detail: 'Pilih bagian Kasir & Staf, Makanan & Minuman, Pesanan & Antrean, atau Kebersihan & Bayar setelah memilih produk.',
    },
    {
      num: 2,
      box: { x: 197, y: 186, w: 285, h: 67 },
      arrowFrom: { x: 108, y: 219 },
      arrowTo: { x: 188, y: 219 },
      title: 'Centang Masalah Spesifik',
      detail: 'Setiap kategori memiliki pilihan centang berbeda (contoh: Kasir tidak sopan, salah kembalian, atau sambal tertukar).',
    },
    {
      num: 3,
      box: { x: 197, y: 388, w: 329, h: 122 },
      arrowFrom: { x: 108, y: 449 },
      arrowTo: { x: 188, y: 449 },
      title: 'Pilih Solusi yang Diharapkan',
      detail: 'Pelanggan dapat memilih Ganti Produk Baru / Masak Ulang, Pengembalian Dana (Refund), atau Evaluasi Staf.',
    },
    {
      num: 4,
      box: { x: 212, y: 618, w: 224, h: 105 },
      arrowFrom: { x: 538, y: 670 },
      arrowTo: { x: 444, y: 670 },
      title: 'Klik "Tambah Foto" Bukti Pelanggan',
      detail: 'Pelanggan memilih foto struk/makanan sendiri (maks. 5 foto), lalu mengisi nama & menekan Kirim Komplain CS.',
    },
  ];

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Manual Book Website Geprek Aja — ${escapeHtml(MANUAL_BOOK_AUTHOR.name)} (${escapeHtml(MANUAL_BOOK_AUTHOR.nim)})</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=JetBrains+Mono:wght@500;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
<style>
  @page {
    size: A4 portrait;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  :root {
    --paper: #FFFFFF;
    --paper-warm: #FFFDF9;
    --tint: #FAF6F0;
    --ink: #1E1915;
    --muted: #574D45;
    --line: #E2D5C4;
    --crimson: #B91C1C;
    --crimson-dark: #7F1D1D;
    --ember: #EA580C;
    --gold: #D97706;
    --leaf: #166534;
    --ush: #1B2B4B;
  }
  html, body {
    margin: 0;
    padding: 0;
    background: #EAE3D9;
    color: var(--ink);
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 9pt;
    line-height: 1.44;
  }
  .book-page {
    width: 210mm;
    height: 297mm;
    background: var(--paper-warm);
    position: relative;
    overflow: hidden;
    margin: 0 auto;
    page-break-after: always;
    break-after: page;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .book-page:last-child {
    page-break-after: auto;
    break-after: auto;
  }
  p { margin: 0; }
  a.ref-link {
    color: #1D4ED8;
    text-decoration: underline;
    word-break: break-all;
  }
  .font-display { font-family: 'Bricolage Grotesque', sans-serif; }
  .font-editorial { font-family: 'Playfair Display', Georgia, serif; font-style: italic; }
  .font-mono { font-family: 'JetBrains Mono', monospace; font-variant-numeric: tabular-nums; }

  /* ======== TOP HEADER & BOTTOM FOOTER (BOOK STYLE MIRRORING E-PERPUS) ======== */
  .book-top-header {
    padding: 10.5mm 14mm 0;
    text-align: center;
    position: relative;
    z-index: 3;
  }
  .bth-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 11.2pt;
    font-weight: 800;
    letter-spacing: 0.05em;
    color: var(--ink);
    text-transform: uppercase;
    margin-bottom: 2.2mm;
  }
  .bth-rule {
    height: 1.35mm;
    width: 100%;
    background: linear-gradient(90deg, var(--crimson) 0%, var(--ember) 65%, var(--gold) 100%);
    border-radius: 1mm;
  }
  .page-content {
    flex: 1;
    padding: 4.5mm 14mm 3.5mm;
    display: flex;
    flex-direction: column;
    gap: 3.4mm;
    position: relative;
    z-index: 3;
  }
  .corner-quarter {
    position: absolute;
    right: 0;
    bottom: 14mm;
    width: 11mm;
    height: 11mm;
    background: var(--gold);
    border-top-left-radius: 11mm;
    opacity: 0.85;
    z-index: 2;
  }
  .book-bottom-bar {
    height: 14mm;
    width: 100%;
    background: linear-gradient(90deg, var(--crimson-dark) 0%, var(--crimson) 55%, #991B1B 100%);
    color: #FFFFFF;
    padding: 0 14mm;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
    z-index: 3;
  }
  .bbb-side {
    font-size: 7.4pt;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.84);
    letter-spacing: 0.02em;
  }
  .bbb-page {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 11.5pt;
    font-weight: 800;
    color: #FFFFFF;
  }

  /* ======== TYPOGRAPHY & BOOK SECTIONS ======== */
  .sec-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 13.5pt;
    font-weight: 800;
    color: var(--ink);
    text-transform: uppercase;
    letter-spacing: 0.015em;
    line-height: 1.18;
    margin: 0 0 1.4mm;
  }
  .sec-title .red {
    color: var(--crimson);
  }
  .sec-intro {
    font-size: 8.8pt;
    color: #362E28;
    line-height: 1.5;
  }
  .sub-head {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 10.5pt;
    font-weight: 800;
    color: var(--crimson);
    margin: 0 0 1.3mm;
    display: flex;
    align-items: center;
    gap: 2mm;
  }
  .sub-head .tag-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 5.5mm;
    height: 5.5mm;
    border-radius: 1.4mm;
    background: var(--ink);
    color: #FFFFFF;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.4pt;
    font-weight: 700;
  }
  .clean-card {
    background: #FFFFFF;
    border: 0.75pt solid var(--line);
    border-radius: 2.2mm;
    padding: 3mm 3.8mm;
  }
  .clean-tint {
    background: var(--tint);
    border: 0.75pt solid var(--line);
    border-radius: 2.2mm;
    padding: 2.8mm 3.6mm;
  }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; }
  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2.4mm; }

  /* ======== COVER DEPAN (PAGE 1 — E-PERPUS INSPIRED) ======== */
  .cover-front {
    background: #FFFFFF;
    display: block;
  }
  .cf-watermark {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.032;
    filter: grayscale(25%);
    z-index: 1;
  }
  .cf-swirl {
    position: absolute;
    top: -18mm;
    right: -18mm;
    width: 138mm;
    height: 138mm;
    z-index: 2;
    pointer-events: none;
  }
  .cf-top-row {
    position: relative;
    z-index: 4;
    padding: 14mm 15mm 0;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }
  .cf-manual-book {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 27pt;
    font-weight: 800;
    line-height: 1.02;
    letter-spacing: 0.03em;
    color: var(--ink);
    text-transform: uppercase;
  }
  .cf-manual-bar {
    width: 24mm;
    height: 1.8mm;
    background: var(--crimson);
    border-radius: 1mm;
    margin-top: 2.5mm;
  }
  .cf-ush-badge {
    width: 29mm;
    height: 29mm;
    border-radius: 4.5mm;
    background: #FFFFFF;
    border: 1pt solid #D9D0C3;
    box-shadow: 0 8px 22px rgba(27, 43, 75, 0.14);
    padding: 2.2mm;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .cf-ush-badge img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .cf-hero {
    position: relative;
    z-index: 4;
    padding: 9mm 15mm 0;
  }
  .cf-brand-lockup {
    display: inline-flex;
    align-items: center;
    gap: 3.5mm;
    margin-bottom: 4.5mm;
  }
  .cf-brand-lockup img {
    width: 20mm;
    height: 20mm;
    object-fit: contain;
    background: #FFFFFF;
    border: 1pt solid #EADBC6;
    border-radius: 4mm;
    padding: 1.5mm;
    box-shadow: 0 4px 12px rgba(200, 30, 30, 0.12);
  }
  .cf-brand-text {
    display: flex;
    flex-direction: column;
  }
  .cf-brand-name {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 13pt;
    font-weight: 800;
    color: var(--ink);
  }
  .cf-brand-sub {
    font-size: 8.2pt;
    font-weight: 600;
    color: var(--ember);
  }
  .cf-main-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 36pt;
    font-weight: 800;
    line-height: 1.03;
    letter-spacing: -0.015em;
    text-transform: uppercase;
    color: var(--ink);
    margin: 0;
  }
  .cf-main-title .crimson {
    color: var(--crimson);
  }
  .cf-subtitle {
    margin-top: 4.5mm;
    font-size: 12pt;
    font-weight: 600;
    color: #2E2620;
    line-height: 1.4;
  }
  .cf-meta-line {
    margin-top: 2mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.6pt;
    font-weight: 700;
    color: var(--ush);
  }

  /* Precision multi-device showcase: MacBook (16:10) + Tablet (3:4) + Smartphone (390:844) */
  .cf-devices {
    position: absolute;
    left: 7mm;
    right: 7mm;
    bottom: 9mm;
    height: 104mm;
    z-index: 4;
  }
  .dev-macbook {
    position: absolute;
    left: 51.8%;
    bottom: 10mm;
    transform: translateX(-50%);
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .mac-lid {
    width: 127.6mm;
    background: linear-gradient(180deg, #1E1C1A 0%, #141210 100%);
    border-radius: 3.4mm 3.4mm 0.8mm 0.8mm;
    padding: 3.1mm 2.8mm 2.5mm;
    border: 0.7pt solid #4B4641;
    box-shadow: 0 12px 28px rgba(17, 24, 39, 0.24);
    position: relative;
  }
  .mac-cam {
    width: 1.3mm;
    height: 1.3mm;
    border-radius: 99px;
    background: #3F3B36;
    border: 0.3pt solid #6B655E;
    position: absolute;
    top: 1.0mm;
    left: 50%;
    transform: translateX(-50%);
  }
  .mac-screen {
    width: 122mm;
    aspect-ratio: 16 / 10;
    background: #FFFFFF;
    border-radius: 1.4mm;
    overflow: hidden;
    position: relative;
    border: 0.4pt solid #0C0A09;
  }
  .mac-base {
    width: 144mm;
    height: 4.4mm;
    background: linear-gradient(180deg, #E5E7EB 0%, #CBD5E1 48%, #94A3B8 100%);
    border-radius: 0.5mm 0.5mm 3.5mm 3.5mm;
    border: 0.5pt solid #94A3B8;
    border-top-color: #64748B;
    box-shadow: 0 7px 18px rgba(17, 24, 39, 0.22);
    position: relative;
  }
  .mac-notch {
    width: 22mm;
    height: 1.5mm;
    background: #64748B;
    border-radius: 0 0 1.4mm 1.4mm;
    margin: 0 auto;
  }
  .dev-tablet {
    position: absolute;
    left: 0;
    bottom: 0;
    z-index: 4;
    width: 47.4mm;
    background: linear-gradient(180deg, #27272A 0%, #18181B 100%);
    border-radius: 3.5mm;
    padding: 2.5mm 2.2mm 2.5mm;
    border: 0.75pt solid #52525B;
    box-shadow: 0 12px 26px rgba(17, 24, 39, 0.28);
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .tab-cam {
    width: 1.05mm;
    height: 1.05mm;
    border-radius: 99px;
    background: #3F3F46;
    margin-bottom: 1.0mm;
  }
  .tab-screen {
    width: 43mm;
    aspect-ratio: 3 / 4;
    background: #FFFFFF;
    border-radius: 1.8mm;
    overflow: hidden;
    position: relative;
    border: 0.35pt solid #09090B;
  }
  .tab-bar {
    width: 13mm;
    height: 0.8mm;
    border-radius: 99px;
    background: rgba(255, 255, 255, 0.25);
    margin-top: 1.1mm;
  }
  .dev-mobile {
    position: absolute;
    right: 0;
    bottom: 0;
    z-index: 5;
    width: 36.2mm;
    background: linear-gradient(180deg, #27272A 0%, #18181B 100%);
    border-radius: 4.5mm;
    padding: 2.3mm 1.6mm 2.1mm;
    border: 0.75pt solid #52525B;
    box-shadow: 0 12px 26px rgba(17, 24, 39, 0.3);
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .mob-speaker {
    width: 8.5mm;
    height: 1.05mm;
    border-radius: 99px;
    background: #09090B;
    border: 0.25pt solid #3F3F46;
    margin-bottom: 1.0mm;
  }
  .mob-screen {
    width: 33mm;
    aspect-ratio: 390 / 844;
    background: #FFFFFF;
    border-radius: 2.6mm;
    overflow: hidden;
    position: relative;
    border: 0.35pt solid #09090B;
  }
  .mob-home {
    width: 10.5mm;
    height: 0.75mm;
    border-radius: 99px;
    background: rgba(255, 255, 255, 0.3);
    margin-top: 1.0mm;
  }
  .mac-screen img,
  .tab-screen img,
  .mob-screen img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: top center;
    display: block;
  }

  /* ======== DAFTAR ISI & SALAM PEMBUKA (PAGE 2 — CLEAN E-PERPUS STYLE) ======== */
  .toc-wrap {
    flex: 1;
    padding: 9mm 16mm 4mm;
    display: flex;
    flex-direction: column;
  }
  .toc-opening-card {
    background: #FFFFFF;
    border: 0.75pt solid var(--line);
    border-left: 3.5pt solid var(--crimson);
    border-radius: 2.2mm;
    padding: 2.8mm 3.8mm;
    margin-bottom: 3.6mm;
  }
  .toc-opening-card p {
    font-size: 8.1pt;
    color: #2E2620;
    line-height: 1.46;
  }
  .toc-opening-sig {
    margin-top: 1.4mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7pt;
    font-weight: 700;
    color: var(--ush);
    text-align: right;
  }
  .toc-head-center {
    text-align: center;
    margin-bottom: 2.5mm;
  }
  .toc-head-center h1 {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 15pt;
    font-weight: 800;
    letter-spacing: 0.08em;
    margin: 0 0 0.8mm;
    color: var(--ink);
  }
  .toc-head-center p {
    font-size: 8.8pt;
    font-weight: 700;
    color: var(--crimson);
  }
  .toc-group-label {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 9pt;
    font-weight: 800;
    color: var(--ink);
    text-align: center;
    margin: 2.8mm 0 1.4mm;
  }
  .toc-item-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8mm;
    padding: 1.55mm 0.5mm;
    border-bottom: 0.8pt solid #2B241F;
    font-size: 8.5pt;
  }
  .toc-item-title {
    color: var(--ink);
    font-weight: 500;
  }
  .toc-item-pg {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 800;
    color: var(--crimson);
    flex-shrink: 0;
  }

  /* ======== TABLES (PRODUCT & SERVICES / PRICING / REFERENCE) ======== */
  table.book-tbl {
    width: 100%;
    border-collapse: collapse;
    font-size: 7.35pt;
    background: #FFFFFF;
    border: 0.75pt solid #D4C3AE;
  }
  table.book-tbl thead th {
    background: var(--ink);
    color: #FFFFFF;
    text-align: left;
    padding: 1.55mm 2.2mm;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 7.3pt;
    font-weight: 700;
  }
  table.book-tbl tbody td {
    padding: 1.25mm 2.2mm;
    border-bottom: 0.55pt solid #EAE0D2;
    vertical-align: top;
    line-height: 1.3;
  }
  table.book-tbl tbody tr:nth-child(even) {
    background: #FCF9F5;
  }
  table.book-tbl.compact tbody td {
    padding: 0.95mm 2mm;
    font-size: 6.95pt;
    line-height: 1.26;
  }
  table.book-tbl.compact thead th {
    padding: 1.25mm 2mm;
    font-size: 7pt;
  }
  table.book-tbl.ultra tbody td {
    padding: 0.65mm 1.7mm;
    font-size: 6.55pt;
    line-height: 1.2;
  }
  table.book-tbl.ultra thead th {
    padding: 0.95mm 1.7mm;
    font-size: 6.7pt;
  }
  .cat-text {
    font-weight: 700;
    color: var(--crimson);
  }
  .price-cell {
    font-family: 'JetBrains Mono', monospace;
    font-weight: 700;
    color: var(--ink);
    white-space: nowrap;
  }

  /* ======== ANNOTATED WEBSITE SCREENSHOT STAGE ======== */
  .shot-frame {
    background: #FFFFFF;
    border: 0.9pt solid #D4C4AF;
    border-radius: 2.6mm;
    overflow: hidden;
    box-shadow: 0 4px 14px rgba(30, 25, 21, 0.08);
  }
  .sf-chrome {
    background: #F4EDE2;
    border-bottom: 0.7pt solid #E2D5C2;
    padding: 1.4mm 2.8mm;
    display: flex;
    align-items: center;
    gap: 2.2mm;
  }
  .sf-dots { display: flex; gap: 1.1mm; }
  .sf-dots span { width: 1.8mm; height: 1.8mm; border-radius: 99px; display: inline-block; }
  .sf-dots .r { background: #EF4444; }
  .sf-dots .y { background: #F59E0B; }
  .sf-dots .g { background: #22C55E; }
  .sf-url {
    flex: 1;
    background: #FFFFFF;
    border: 0.6pt solid #E2D5C2;
    border-radius: 1.1mm;
    padding: 0.35mm 2.2mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.8pt;
    color: #574D45;
  }
  .shot-stage {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 10;
    background: #FAF7F2;
    overflow: hidden;
  }
  .shot-stage img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center;
    display: block;
  }
  .shot-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  .shot-placeholder {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--muted);
    font-size: 8.5pt;
    padding: 8mm;
    text-align: center;
  }

  /* ======== KETERANGAN GAMBAR BLOCK ======== */
  .legend-block {
    background: #FFFFFF;
    border: 0.8pt solid var(--line);
    border-top: 2.2pt solid var(--crimson);
    border-radius: 2mm;
    padding: 2.6mm 3.4mm;
  }
  .legend-heading {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 9pt;
    font-weight: 800;
    color: var(--ink);
    margin-bottom: 1.8mm;
  }
  .legend-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2mm 4mm;
  }
  .legend-grid.is-one {
    grid-template-columns: 1fr;
    gap: 1.4mm;
  }
  .legend-grid.is-three {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.6mm 2.5mm;
  }
  .legend-block.is-compact {
    padding: 1.9mm 2.8mm;
  }
  .legend-block.is-compact .legend-heading {
    font-size: 8.2pt;
    margin-bottom: 1.2mm;
  }
  .legend-block.is-compact .legend-text {
    font-size: 7.1pt;
    line-height: 1.28;
  }
  .legend-block.is-compact .legend-text strong {
    font-size: 7.4pt;
  }
  .legend-block.is-compact .legend-badge {
    width: 4.4mm;
    height: 4.4mm;
    font-size: 6.8pt;
  }
  .legend-item {
    display: flex;
    align-items: flex-start;
    gap: 2mm;
  }
  .legend-badge {
    width: 5.2mm;
    height: 5.2mm;
    border-radius: 99px;
    background: #DC2626;
    color: #FFFFFF;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.4pt;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 0.3mm;
  }
  .legend-text {
    font-size: 7.9pt;
    line-height: 1.36;
    color: #362E28;
  }
  .legend-text strong {
    display: block;
    font-size: 8.1pt;
    color: var(--ink);
    margin-bottom: 0.2mm;
  }

  /* ======== COVER PENUTUP (PAGE 15 — E-PERPUS BACK COVER STYLE) ======== */
  .cover-back {
    background: #FFFFFF;
    justify-content: space-between;
  }
  .cb-center {
    position: relative;
    z-index: 4;
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 18mm 18mm 8mm;
    gap: 6.5mm;
  }
  .cb-logos {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10mm;
  }
  .cb-logo-card {
    width: 36mm;
    height: 36mm;
    border-radius: 5.5mm;
    background: #FFFFFF;
    border: 1pt solid #DFD2C0;
    box-shadow: 0 10px 26px rgba(30, 25, 21, 0.08);
    padding: 3.2mm;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .cb-logo-card img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .cb-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 27pt;
    font-weight: 800;
    line-height: 1.08;
    text-transform: uppercase;
    color: var(--crimson);
    margin: 0;
  }
  .cb-title .dark {
    color: var(--ink);
  }
  .cb-sub {
    font-size: 9.8pt;
    color: var(--muted);
    max-width: 136mm;
    line-height: 1.5;
  }
  .cb-mini-phones {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    gap: 5mm;
    margin-top: 2mm;
  }
  .cb-mini-frame {
    width: 48mm;
    aspect-ratio: 16 / 10;
    border-radius: 2.5mm;
    border: 1.4pt solid #292524;
    overflow: hidden;
    box-shadow: 0 8px 20px rgba(30, 25, 21, 0.14);
    background: #FFFFFF;
  }
  .cb-mini-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    display: block;
  }
  .cb-bottom-band {
    position: relative;
    z-index: 4;
    width: 100%;
    background: linear-gradient(90deg, var(--crimson-dark) 0%, var(--crimson) 55%, #991B1B 100%);
    color: #FFFFFF;
    text-align: center;
    padding: 8.5mm 14mm;
  }
  .cb-band-main {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 16pt;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    margin-bottom: 1.6mm;
  }
  .cb-band-author {
    font-size: 8.6pt;
    font-weight: 600;
    color: #FDE68A;
    margin-bottom: 1mm;
  }
  .cb-band-copy {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8pt;
    font-weight: 700;
    color: rgba(255, 255, 255, 0.92);
  }

  @media print {
    html, body { background: #FFFFFF; }
    .book-page { margin: 0; box-shadow: none; }
  }
</style>
</head>
<body>

<!-- ==================== HALAMAN 1: COVER DEPAN ==================== -->
<section class="book-page cover-front">
  <img class="cf-watermark" src="${assets.shotBerandaDataUri}" alt="" aria-hidden="true" />
  <svg class="cf-swirl" viewBox="0 0 300 300" aria-hidden="true">
    <circle cx="195" cy="95" r="122" fill="none" stroke="rgba(185,28,28,0.11)" stroke-width="34" />
    <circle cx="195" cy="95" r="70" fill="none" stroke="rgba(217,119,6,0.10)" stroke-width="18" />
  </svg>

  <div class="cf-top-row">
    <div>
      <div class="cf-manual-book">MANUAL<br />BOOK</div>
      <div class="cf-manual-bar"></div>
    </div>
    <div class="cf-ush-badge">
      <img src="${assets.ushLogoDataUri}" alt="Logo Universitas Sugeng Hartono" />
    </div>
  </div>

  <div class="cf-hero">
    <div class="cf-brand-lockup">
      <img src="${assets.logoDataUri}" alt="Logo Ayam Ceria Geprek Aja" />
      <div class="cf-brand-text">
        <span class="cf-brand-name">Ayam Geprek &amp; Sambal Ulek Segar</span>
        <span class="cf-brand-sub">Kuliner Wonogiri · 3 Cabang Resmi</span>
      </div>
    </div>

    <h1 class="cf-main-title">
      WEBSITE<br />
      KULINER<br />
      <span class="crimson">GEPREK AJA</span>
    </h1>

    <p class="cf-subtitle">
      Buku Panduan Pengguna &amp; Dokumentasi Sistem Aplikasi Web<br />
      <strong>${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</strong>
    </p>
    <p class="cf-meta-line">
      Penyusun: ${escapeHtml(MANUAL_BOOK_AUTHOR.name)} · NIM ${escapeHtml(MANUAL_BOOK_AUTHOR.nim)} · Edisi 2026
    </p>
  </div>

  <div class="cf-devices" aria-hidden="true">
    <div class="dev-macbook">
      <div class="mac-lid">
        <div class="mac-cam"></div>
        <div class="mac-screen"><img src="${assets.shotBerandaDataUri}" alt="" /></div>
      </div>
      <div class="mac-base"><div class="mac-notch"></div></div>
    </div>
    <div class="dev-tablet">
      <div class="tab-cam"></div>
      <div class="tab-screen"><img src="${assets.coverTabletDataUri}" alt="" /></div>
      <div class="tab-bar"></div>
    </div>
    <div class="dev-mobile">
      <div class="mob-speaker"></div>
      <div class="mob-screen"><img src="${assets.coverMobileDataUri}" alt="" /></div>
      <div class="mob-home"></div>
    </div>
  </div>
</section>

<!-- ==================== HALAMAN 2: SALAM PEMBUKA & DAFTAR ISI ==================== -->
<section class="book-page">
  <div class="toc-wrap">
    <div class="toc-opening-card">
      <h3 class="sub-head" style="margin-bottom:1.2mm;"><span class="tag-num">&#10022;</span> Salam Pembuka</h3>
      <p>
        Puji syukur kehadirat Allah SWT / Tuhan Yang Maha Esa atas segala limpahan rahmat dan karunia-Nya, sehingga penyusunan <strong>Manual Book Website Kuliner Geprek Aja</strong> ini dapat terselesaikan dengan baik sebagai dokumentasi sistem resmi di <strong>Universitas Sugeng Hartono</strong>. Buku panduan 15 halaman ini disusun untuk memudahkan pelanggan, pengelola outlet di Kabupaten Wonogiri, dan pembaca dalam memahami seluruh fitur pemesanan menu, level pedas, pembayaran QRIS, hingga layanan pelanggan secara praktis.
      </p>
      <div class="toc-opening-sig">Wonogiri, 2026 · Penyusun: ${escapeHtml(MANUAL_BOOK_AUTHOR.name)} (NIM ${escapeHtml(MANUAL_BOOK_AUTHOR.nim)})</div>
    </div>

    <div class="toc-head-center">
      <h1>DAFTAR ISI</h1>
      <p>Buku Panduan Website Kuliner Geprek Aja (15 Halaman)</p>
    </div>

    <div class="toc-group-label">Bagian 1 · Profil Bisnis, Produk &amp; Arsitektur Sistem</div>
    ${tocPart1
      .map(
        (c) => `
    <div class="toc-item-row">
      <span class="toc-item-title">${escapeHtml(c.number)}. ${escapeHtml(c.title)}</span>
      <span class="toc-item-pg">${String(c.page).padStart(2, '0')}</span>
    </div>`
      )
      .join('')}

    <div class="toc-group-label">Bagian 2 · Panduan Fitur &amp; Halaman Website (Disertai Panah Interaksi)</div>
    ${tocPart2
      .map(
        (c) => `
    <div class="toc-item-row">
      <span class="toc-item-title">${escapeHtml(c.number)}. ${escapeHtml(c.title)}</span>
      <span class="toc-item-pg">${String(c.page).padStart(2, '0')}</span>
    </div>`
      )
      .join('')}

    <div class="toc-group-label">Bagian 3 · Tabel Referensi &amp; Cover Penutup</div>
    ${tocPart3
      .map(
        (c) => `
    <div class="toc-item-row">
      <span class="toc-item-title">${escapeHtml(c.number)}. ${escapeHtml(c.title)}</span>
      <span class="toc-item-pg">${String(c.page).padStart(2, '0')}</span>
    </div>`
      )
      .join('')}

    <div class="clean-tint" style="margin-top:auto;">
      <p style="font-size:8pt;color:#473E37;line-height:1.45;">
        <strong>Catatan Struktur Buku:</strong> Setiap halaman panduan fitur menyajikan <strong>satu gambar inti</strong> tampilan halaman web beserta kotak dan <strong>arah panah merah</strong> agar pengguna langsung mengetahui tombol yang diklik, tanpa pengulangan gambar yang berlebihan.
      </p>
    </div>
  </div>
  ${renderBookFooter('ii')}
</section>

<!-- ==================== HALAMAN 3: DESKRIPSI, MARKET & GOAL PROJECT ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content">
    <div>
      <h2 class="sec-title">Deskripsi Website, <span class="red">Market</span> &amp; Goal Project</h2>
      <p class="sec-intro">
        Ringkasan konseptual mengenai identitas bisnis, sasaran pasar pelanggan, serta tujuan utama pengembangan Website Geprek Aja.
      </p>
    </div>

    <div class="clean-card">
      <h3 class="sub-head"><span class="tag-num">1</span> Deskripsi Website Geprek Aja</h3>
      <p style="font-size:8.6pt;color:#2E2620;line-height:1.52;">
        <strong>Geprek Aja merupakan</strong> platform pemesanan kuliner digital dan layanan pelanggan resmi milik gerai <em>Ayam Geprek &amp; Sambal Ulek Segar</em> yang beroperasi di tiga wilayah strategis Kabupaten Wonogiri (Wonogiri Kota, Selogiri, dan Baturetno). Melalui satu situs web responsif, pelanggan dapat melihat 27 katalog menu beserta harga pasti, menguji dan memilih tingkat kepedasan sambal Level 0 sampai Level 5, memilih pendamping Nasi Putih atau Nasi Daun Jeruk, menyelesaikan pembayaran digital berbasis QRIS Nasional, menghitung pesanan Nasi Kotak rombongan (10–500 box), memesan meja keluarga, menemukan rute satelit cabang, hingga mengajukan komplain berfoto layaknya aplikasi marketplace.
      </p>
    </div>

    <div>
      <h3 class="sub-head"><span class="tag-num">2</span> Market (Target Pasar)</h3>
      <div class="grid-2">
        <div class="clean-tint">
          <div class="font-mono" style="font-size:7pt;font-weight:700;color:#B91C1C;">SEGMEN 01 · PELAJAR &amp; MAHASISWA</div>
          <p style="font-size:8pt;color:#2E2620;margin-top:0.8mm;line-height:1.42;">
            Pelajar SMP/SMA &amp; mahasiswa berusia 13–24 tahun yang menyukai harga ramah kantong (<em>Paket Pelajar Rp 15.000</em>, Mie Goreng Geprek), tantangan sambal Lv.3–5, Wi-Fi gerai, serta pembayaran praktis QRIS/E-Wallet.
          </p>
        </div>
        <div class="clean-tint">
          <div class="font-mono" style="font-size:7pt;font-weight:700;color:#166534;">SEGMEN 02 · KELUARGA &amp; ANAK</div>
          <p style="font-size:8pt;color:#2E2620;margin-top:0.8mm;line-height:1.42;">
            Orang tua bersama anak-anak yang membutuhkan menu aman tidak pedas (<em>Level 0 Original</em>, Ayam Karage, Paket Ramah Anak + Milo), ruang AC nyaman, kursi balita (<em>high chair</em>), serta fitur Reservasi Meja online.
          </p>
        </div>
        <div class="clean-tint">
          <div class="font-mono" style="font-size:7pt;font-weight:700;color:#EA580C;">SEGMEN 03 · PEKERJA KANTOR &amp; UMKM</div>
          <p style="font-size:8pt;color:#2E2620;margin-top:0.8mm;line-height:1.42;">
            Pegawai dan pekerja aktif yang membutuhkan santap siang cepat tanpa antre lama di kasir (estimasi 10–12 menit), pemesanan cepat dari HP, bundling hemat, serta rute Google Maps ke cabang terdekat.
          </p>
        </div>
        <div class="clean-tint">
          <div class="font-mono" style="font-size:7pt;font-weight:700;color:#1B2B4B;">SEGMEN 04 · PANITIA ACARA &amp; INSTANSI</div>
          <p style="font-size:8pt;color:#2E2620;margin-top:0.8mm;line-height:1.42;">
            Panitia pengajian, rapat dinas, sekolah, dan komunitas yang memerlukan kalkulator estimasi biaya otomatis 10–500 kotak lengkap potongan diskon 5% hingga 10% terhubung langsung ke WhatsApp cabang.
          </p>
        </div>
      </div>
    </div>

    <div class="clean-card" style="display:flex;flex-direction:column;gap:2.4mm;">
      <h3 class="sub-head"><span class="tag-num">3</span> Goal Project (Tujuan Project)</h3>
      <table class="book-tbl">
        <thead>
          <tr>
            <th style="width:7%;">No</th>
            <th style="width:31%;">Tujuan Proyek</th>
            <th style="width:62%;">Indikator Keberhasilan pada Website Geprek Aja</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="font-mono"><strong>01</strong></td>
            <td><strong>Digitalisasi Pemesanan &amp; Pangkas Antrean</strong></td>
            <td>Pelanggan memesan menu lebih awal dari rumah atau meja tanpa menunggu pencatatan manual di kasir.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>02</strong></td>
            <td><strong>Transparansi Menu &amp; Level Pedas</strong></td>
            <td>Seluruh 27 menu tampil lengkap beserta foto nyata, porsi, harga Rupiah, dan pratinjau skala pedas Level 0–5.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>03</strong></td>
            <td><strong>Modernisasi Transaksi Non-Tunai</strong></td>
            <td>Checkout terintegrasi kode QRIS EMVCo dinamis sesuai total tagihan, E-Wallet, Virtual Account, dan tunai kasir.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>04</strong></td>
            <td><strong>Perluasan Layanan Acara &amp; Reservasi</strong></td>
            <td>Otomatisasi hitung anggaran Nasi Box 10–500 kotak dan reservasi meja keluarga kapasitas 1–60 orang.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>05</strong></td>
            <td><strong>Kendali Mutu Layanan 1×24 Jam</strong></td>
            <td>Fitur Komplain ala Shopee mempermudah pelanggan memilih produk, mencentang keluhan staf/produk, dan mengunggah foto bukti.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
  ${renderBookFooter('3')}
</section>

<!-- ==================== HALAMAN 4: HARGA, PLAN PEMBAYARAN & JENIS SISTEM ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content">
    <div>
      <h2 class="sec-title">Harga (Pricing), <span class="red">Plan Pembayaran</span> &amp; Jenis Sistem</h2>
      <p class="sec-intro">
        Penjelasan struktur tarif resmi menu, skema metode pembayaran terintegrasi, serta arsitektur teknologi sistem.
      </p>
    </div>

    <div class="clean-card">
      <h3 class="sub-head"><span class="tag-num">1</span> Harga (Pricing Structure)</h3>
      <table class="book-tbl">
        <thead>
          <tr>
            <th style="width:28%;">Kategori / Skema Tarif</th>
            <th style="width:24%;">Rentang Harga</th>
            <th style="width:48%;">Rincian Aturan Harga Sistem</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="cat-text">Ayam Geprek Signature (7 Menu)</td>
            <td class="price-cell">Rp 22.000 – Rp 26.000</td>
            <td>Termasuk pilihan potongan Dada / Paha Atas / Paha Bawah dan sambal ulek Lv.0–4 gratis.</td>
          </tr>
          <tr>
            <td class="cat-text">Menu Paket &amp; Pelajar (5 Menu)</td>
            <td class="price-cell">Rp 15.000 – Rp 52.000</td>
            <td>Paket Pelajar/KTM (Rp 15.000), Paket Hemat (Rp 25.000), Dower (Rp 29.000), Spesial (Rp 32.000), Duo (Rp 52.000).</td>
          </tr>
          <tr>
            <td class="cat-text">Olahan, Add-ons &amp; Minuman (15 Menu)</td>
            <td class="price-cell">Rp 5.000 – Rp 24.000</td>
            <td>Le Minerale Rp 5.000, Es Teh Rp 6.000, Kulit/Tahu Rp 12.000, Dimsum Rp 15.000, Katsu Rp 24.000.</td>
          </tr>
          <tr>
            <td class="cat-text">Opsi Tambahan &amp; Nasi</td>
            <td class="price-cell">+Rp 0 – +Rp 7.000</td>
            <td>Nasi Putih (Gratis), Upgrade Nasi Daun Jeruk (+Rp 3.000), Sambal Lv.5 (+Rp 2.000), Ekstra Keju (+Rp 6.000–7.000).</td>
          </tr>
          <tr>
            <td class="cat-text">Nasi Kotak Rombongan (10–500 Box)</td>
            <td class="price-cell">Rp 20.000 – Rp 28.000/box</td>
            <td><strong>Diskon otomatis 5%</strong> untuk pemesanan &ge; 50 kotak dan <strong>diskon 10%</strong> untuk &ge; 100 kotak.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div>
      <h3 class="sub-head"><span class="tag-num">2</span> Plan Pembayaran (Payment Plan)</h3>
      <div class="grid-4">
        <div class="clean-tint">
          <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#B91C1C;">PLAN 01 · QRIS DINAMIS</div>
          <p style="font-size:7.6pt;margin-top:0.8mm;line-height:1.38;">
            Menghasilkan kode QRIS EMVCo standar nasional lengkap CRC16 sesuai nominal tagihan + tombol unduh gambar QR.
          </p>
        </div>
        <div class="clean-tint">
          <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#166534;">PLAN 02 · E-WALLET</div>
          <p style="font-size:7.6pt;margin-top:0.8mm;line-height:1.38;">
            Transfer langsung via GoPay, OVO, DANA, atau ShopeePay ke nomor resmi <span class="font-mono">083821846574</span> a.n. Geprek Aja.
          </p>
        </div>
        <div class="clean-tint">
          <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#EA580C;">PLAN 03 · VIRTUAL ACCOUNT</div>
          <p style="font-size:7.6pt;margin-top:0.8mm;line-height:1.38;">
            Nomor VA bank otomatis untuk BCA, BRI, Mandiri, dan BNI disertai tombol salin nomor sekali klik.
          </p>
        </div>
        <div class="clean-tint">
          <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#1B2B4B;">PLAN 04 · BAYAR DI KASIR</div>
          <p style="font-size:7.6pt;margin-top:0.8mm;line-height:1.38;">
            Menerbitkan bukti antrean berkode <span class="font-mono">GPA-*</span> &amp; barcode untuk pelunasan tunai di meja kasir outlet.
          </p>
        </div>
      </div>
    </div>

    <div class="clean-card" style="display:flex;flex-direction:column;gap:3.2mm;">
      <div>
        <h3 class="sub-head"><span class="tag-num">3</span> Jenis Sistem (System Type &amp; Architecture)</h3>
        <p style="font-size:8.2pt;color:#2E2620;line-height:1.48;margin-bottom:2.4mm;">
          Website ini berjenis <strong>E-Commerce Food Ordering &amp; Customer Service Web Application</strong> dengan arsitektur <strong>Client-Side Single-Page Application (SPA)</strong> berbasis <em>React 19, TypeScript, Tailwind CSS, dan Vite</em>. Seluruh perhitungan keranjang, generator string QRIS EMVCo, diskon Nasi Box, penomoran tiket <span class="font-mono">GPA / RSV / CS</span>, dan tautan WhatsApp dieksekusi instan di browser (<em>Zero-Backend Latency</em>), dilengkapi cadangan <strong>Offline Multi-Page HTML</strong> serta hosting CDN Global di Vercel.
        </p>
      </div>

      <svg viewBox="0 0 700 84" style="width:100%;height:auto;display:block;" role="img" aria-label="Diagram Jenis Sistem Website Geprek Aja">
        <rect x="2" y="6" width="206" height="72" rx="7" fill="#FAF6F0" stroke="#D4C3AE" stroke-width="1.2"/>
        <text x="16" y="24" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#B91C1C">ANTARMUKA PENGGUNA (SPA)</text>
        <text x="16" y="43" font-family="Bricolage Grotesque" font-size="11.5" font-weight="800" fill="#1E1915">React 19 + Tailwind CSS</text>
        <text x="16" y="61" font-family="Plus Jakarta Sans" font-size="8.5" fill="#574D45">6 Rute Hash · 2 Video HD · Peta Satelit</text>

        <path d="M214 42 H242 M235 36 L243 42 L235 48" stroke="#B91C1C" stroke-width="2" fill="none" stroke-linecap="round"/>

        <rect x="248" y="6" width="206" height="72" rx="7" fill="#1E1915"/>
        <text x="262" y="24" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#FDBA74">MESIN LOGIKA CLIENT-SIDE</text>
        <text x="262" y="43" font-family="Bricolage Grotesque" font-size="11.5" font-weight="800" fill="#FFFFFF">Modul TypeScript Teruji</text>
        <text x="262" y="61" font-family="JetBrains Mono" font-size="7.8" fill="#E5D9C8">order · qris · promo · reservasi · cs</text>

        <path d="M460 42 H488 M481 36 L489 42 L481 48" stroke="#166534" stroke-width="2" fill="none" stroke-linecap="round"/>

        <rect x="494" y="6" width="204" height="72" rx="7" fill="#ECFDF5" stroke="#86EFAC" stroke-width="1.2"/>
        <text x="508" y="24" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#166534">OUTPUT &amp; OPERASIONAL</text>
        <text x="508" y="43" font-family="Bricolage Grotesque" font-size="11.5" font-weight="800" fill="#1E1915">QRIS + WhatsApp Outlet</text>
        <text x="508" y="61" font-family="Plus Jakarta Sans" font-size="8.5" fill="#166534">Deploy Vercel &amp; Paket Offline HTML</text>
      </svg>
    </div>
  </main>
  ${renderBookFooter('4')}
</section>

<!-- ==================== HALAMAN 5: TABEL PRODUK & LAYANAN (BAGIAN 1) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content">
    <div>
      <h2 class="sec-title">Produk dan Layanan <span class="red">(Tabel Menu Geprek &amp; Paket)</span></h2>
      <p class="sec-intro">
        Daftar terstruktur seluruh sajian kategori Ayam Geprek (7 menu), Menu Paket (5 menu), beserta 6 layanan resmi outlet Geprek Aja.
      </p>
    </div>

    <table class="book-tbl">
      <thead>
        <tr>
          <th style="width:5%;">No</th>
          <th style="width:15%;">Menu</th>
          <th style="width:21%;">Produk</th>
          <th style="width:47%;">Penjelasan &amp; Deskripsi Detail</th>
          <th style="width:12%;">Harga</th>
        </tr>
      </thead>
      <tbody>
        ${frontTableRows
          .map(
            (item, idx) => `
        <tr>
          <td class="font-mono">${String(idx + 1).padStart(2, '0')}</td>
          <td class="cat-text">${escapeHtml(item.categoryLabel)}</td>
          <td><strong>${escapeHtml(item.name)}</strong><br /><span style="font-size:6.5pt;color:#6B6057;">${escapeHtml(item.shortSpec)}</span></td>
          <td>${escapeHtml(item.description)}</td>
          <td class="price-cell">${formatRp(item.price)}</td>
        </tr>`
          )
          .join('')}
      </tbody>
    </table>

    <div>
      <h3 class="sub-head"><span class="tag-num">+</span> Ringkasan 6 Layanan Resmi (Services)</h3>
      <table class="book-tbl compact">
        <thead>
          <tr>
            <th style="width:28%;">Jenis Layanan</th>
            <th style="width:46%;">Deskripsi Detail Layanan</th>
            <th style="width:26%;">Kapasitas / Akses</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. Dine-In Keluarga &amp; Anak</strong></td>
            <td>Ruang indoor AC, kursi balita (<em>high chair</em>), sofa booth, musholla &amp; parkir luas.</td>
            <td>3 Cabang · 10:00–22:00 WIB</td>
          </tr>
          <tr>
            <td><strong>2. Takeaway Kilat Web</strong></td>
            <td>Pesanan dikemas hangat saat tiba di outlet menggunakan kode transaksi QRIS/Kasir.</td>
            <td>Estimasi saji 10–12 menit</td>
          </tr>
          <tr>
            <td><strong>3. Pembayaran Digital QRIS</strong></td>
            <td>QRIS dinamis nasional, E-Wallet, Virtual Account Bank, serta barcode tunai kasir.</td>
            <td>Otomatis + konfirmasi WA</td>
          </tr>
          <tr>
            <td><strong>4. Catering Nasi Box Acara</strong></td>
            <td>Paket nasi kotak pengajian, sekolah &amp; rapat instansi dengan kalkulator diskon otomatis.</td>
            <td>10–500 Kotak · Diskon 5–10%</td>
          </tr>
          <tr>
            <td><strong>5. Reservasi Meja Online</strong></td>
            <td>Booking meja keluarga &amp; rombongan tanpa DP (&lt;10 orang) dengan pilihan zona ruangan.</td>
            <td>1–60 Tamu · Kode <span class="font-mono">RSV-*</span></td>
          </tr>
          <tr>
            <td><strong>6. Pusat Komplain &amp; Garansi</strong></td>
            <td>Layanan aduan berfoto ala marketplace (produk, staf/kasir, kemasan) respon maksimal 1×24 jam.</td>
            <td>Tiket <span class="font-mono">CS-*</span> · Tukar / Refund</td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
  ${renderBookFooter('5')}
</section>

<!-- ==================== HALAMAN 6: LANJUTAN TABEL PRODUK & GAMBARAN HALAMAN SHOP ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content">
    <div>
      <h2 class="sec-title">Lanjutan Produk <span class="red">(Olahan, Minuman &amp; Halaman Shop)</span></h2>
      <p class="sec-intro">
        Kelanjutan tabel menu kategori Olahan &amp; Add-ons serta Minuman Pendamping beserta <strong>satu gambar inti</strong> halaman Shop (<code>#/menu</code>).
      </p>
    </div>

    <table class="book-tbl ultra">
      <thead>
        <tr>
          <th style="width:5%;">No</th>
          <th style="width:16%;">Menu</th>
          <th style="width:21%;">Produk</th>
          <th style="width:46%;">Penjelasan &amp; Deskripsi Detail</th>
          <th style="width:12%;">Harga</th>
        </tr>
      </thead>
      <tbody>
        ${backTableRows
          .map(
            (item, idx) => `
        <tr>
          <td class="font-mono">${String(idx + 13).padStart(2, '0')}</td>
          <td class="cat-text">${escapeHtml(item.categoryLabel)}</td>
          <td><strong>${escapeHtml(item.name)}</strong></td>
          <td>${escapeHtml(item.shortSpec)} — ${escapeHtml(item.description)}</td>
          <td class="price-cell">${formatRp(item.price)}</td>
        </tr>`
          )
          .join('')}
      </tbody>
    </table>

    ${renderAnnotatedShot(
      assets.shotMenuDataUri,
      'trio-marsukiyanto.vercel.app/#/menu · Halaman Shop (27 Produk)',
      'Tampilan Halaman Shop / Menu Website Geprek Aja dengan panah interaksi',
      shopCallouts,
      106
    )}

    ${renderLegend(shopCallouts, 3)}
  </main>
  ${renderBookFooter('6')}
</section>

<!-- ==================== HALAMAN 7: PANDUAN HALAMAN HOME / BERANDA ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content">
    <div>
      <h2 class="sec-title">Panduan Halaman <span class="red">Home / Beranda</span> (#/beranda)</h2>
      <p class="sec-intro">
        Halaman Home (<code>#/beranda</code>) adalah gerbang utama Website Geprek Aja. Di dalamnya terdapat bilah navigasi ke seluruh fitur, penguji level pedas interaktif <strong>Lv.0–Lv.5</strong>, tombol akses cepat pesan &amp; WhatsApp, maskot Ayam Ceria interaktif, cuplikan <strong>Video HD Pertama (1280×720)</strong>, daftar menu favorit, profil fasilitas ramah anak, serta widget cabang Wonogiri.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotBerandaDataUri,
      'trio-marsukiyanto.vercel.app/#/beranda · Tampilan Halaman Home',
      'Tampilan Halaman Home / Beranda Website Geprek Aja dengan panah panduan klik',
      berandaCallouts,
      166
    )}

    ${renderLegend(berandaCallouts, 2)}

    <div class="clean-tint">
      <p style="font-size:8pt;color:#2E2620;line-height:1.45;">
        <strong>Bagian Lanjutan saat Menggulir Halaman Home:</strong> Di bawah seksi hero, pengunjung dapat menonton <em>Video HD Dapur Pertama</em> (Ayam Geprek Mozza, Sambal Matah &amp; Bakar Madu) disertai tombol kontrol video dan kartu pesan cepat, serta melihat daftar lengkap fasilitas outlet (High Chair Balita, Ruang AC, dan Musholla).
      </p>
    </div>
  </main>
  ${renderBookFooter('7')}
</section>

<!-- ==================== HALAMAN 8: PANDUAN PEMBAYARAN QRIS ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content">
    <div>
      <h2 class="sec-title">Panduan Keranjang &amp; <span class="red">Pembayaran QRIS</span> (#/menu)</h2>
      <p class="sec-intro">
        Setelah memilih menu dan mengatur level pedas serta pilihan nasi (<em>Nasi Putih Gratis</em> atau <em>Nasi Daun Jeruk +Rp 3.000</em>) di keranjang, pelanggan menekan <strong>Lanjut ke Pembayaran Digital</strong> untuk memunculkan modal pembayaran QRIS Dinamis seperti tampilan berikut.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotQrisDataUri,
      'trio-marsukiyanto.vercel.app/#/menu · Modal Scan QRIS Standar Nasional',
      'Tampilan Modal Scan QRIS Standar Nasional Website Geprek Aja',
      qrisCallouts,
      166
    )}

    ${renderLegend(qrisCallouts, 2)}

    <div class="clean-tint">
      <p style="font-size:8pt;color:#2E2620;line-height:1.45;">
        <strong>Pilihan Metode Pembayaran Lainnya:</strong> Selain QRIS Standar Nasional, pada formulir sebelumnya pelanggan juga dapat memilih <em>E-Wallet Langsung</em> (GoPay/OVO/DANA/ShopeePay ke <span class="font-mono">083821846574</span>), <em>Transfer Virtual Account</em> (BCA, BRI, Mandiri, BNI), maupun <em>Bayar Tunai di Kasir</em> dengan tiket kode <span class="font-mono">GPA-*</span>.
      </p>
    </div>
  </main>
  ${renderBookFooter('8')}
</section>

<!-- ==================== HALAMAN 9: PANDUAN GALERI VIDEO HD 2 & PROMO ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content">
    <div>
      <h2 class="sec-title">Panduan Halaman <span class="red">Galeri &amp; Promo</span> (#/promo)</h2>
      <p class="sec-intro">
        Halaman <code>#/promo</code> menampilkan dokumentasi mutu dapur (teknik marinasi, sambal ulek cobek batu, dan pengemasan acara), <strong>Pemutar Video HD Kedua</strong> khusus olahan Chicken Katsu, Ayam Karage &amp; Dimsum Kukus, serta deretan kartu <strong>Paket Bundling Hemat</strong>.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotPromoDataUri,
      'trio-marsukiyanto.vercel.app/#/promo · Pemutar Video HD Kedua',
      'Tampilan Pemutar Video HD Kedua di Halaman Galeri & Promo',
      promoCallouts,
      166
    )}

    ${renderLegend(promoCallouts, 1)}
  </main>
  ${renderBookFooter('9')}
</section>

<!-- ==================== HALAMAN 10: PANDUAN KALKULATOR NASI KOTAK ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Kalkulator Nasi Kotak</span> (#/promo)</h2>
      <p class="sec-intro">
        Masih di bagian bawah halaman <code>#/promo</code>, tersedia fitur <strong>Pesan Nasi Kotak Rombongan</strong> yang memudahkan panitia rapat, pengajian, atau acara sekolah menghitung anggaran <strong>10 hingga 500 kotak</strong> secara transparan lengkap dengan diskon otomatis.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotNasiBoxDataUri,
      'trio-marsukiyanto.vercel.app/#/promo · Kalkulator Estimasi Nasi Box',
      'Tampilan Kalkulator Estimasi Nasi Kotak Rombongan Website Geprek Aja',
      nasiboxCallouts,
      166
    )}

    ${renderLegend(nasiboxCallouts, 2)}

    <div class="clean-tint">
      <p style="font-size:8pt;color:#2E2620;line-height:1.45;">
        <strong>Skema Diskon Otomatis:</strong> Pemesanan 50–99 kotak otomatis mendapat potongan harga <strong>5%</strong>, sedangkan pemesanan 100–500 kotak memperoleh diskon <strong>10%</strong> yang langsung tertera di rincian estimasi sebelum dikirim ke admin WhatsApp.
      </p>
    </div>
  </main>
  ${renderBookFooter('10')}
</section>

<!-- ==================== HALAMAN 11: PANDUAN HALAMAN RESERVASI MEJA ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content">
    <div>
      <h2 class="sec-title">Panduan Halaman <span class="red">Reservasi Meja</span> (#/reservasi)</h2>
      <p class="sec-intro">
        Halaman <code>#/reservasi</code> berfungsi untuk mengamankan meja makan lebih awal di cabang Wonogiri Kota, Selogiri, atau Baturetno (kapasitas <strong>1–60 orang</strong>). Booking kurang dari 10 orang bebas DP dan langsung menerbitkan kode reservasi instan.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotReservasiDataUri,
      'trio-marsukiyanto.vercel.app/#/reservasi · Formulir Booking Meja Dine-In',
      'Tampilan Halaman Reservasi Meja Website Geprek Aja',
      reservasiCallouts,
      166
    )}

    ${renderLegend(reservasiCallouts, 2)}

    <div class="clean-tint">
      <p style="font-size:8pt;color:#2E2620;line-height:1.45;">
        <strong>Kolom Detail Cabang di Sisi Kanan:</strong> Saat pelanggan berpindah pilihan outlet di formulir kiri, panel sebelah kanan otomatis memperbarui alamat jalan, fasilitas cabang, serta ketentuan keterlambatan 20 menit.
      </p>
    </div>
  </main>
  ${renderBookFooter('11')}
</section>

<!-- ==================== HALAMAN 12: PANDUAN HALAMAN LOKASI PETA SATELIT ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content">
    <div>
      <h2 class="sec-title">Panduan Halaman <span class="red">Lokasi Peta Satelit</span> (#/lokasi)</h2>
      <p class="sec-intro">
        Halaman <code>#/lokasi</code> menyajikan peta interaktif Google Maps berbasis satelit untuk ketiga cabang resmi Geprek Aja di Kabupaten Wonogiri lengkap dengan penanda patokan (landmark), jam operasional, dan tautan pesan kurir online.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotLokasiDataUri,
      'trio-marsukiyanto.vercel.app/#/lokasi · Google Maps Satelit 3 Cabang',
      'Tampilan Halaman Lokasi Outlet Geprek Aja Wonogiri',
      lokasiCallouts,
      166
    )}

    ${renderLegend(lokasiCallouts, 1)}

    <div class="clean-tint">
      <p style="font-size:8pt;color:#2E2620;line-height:1.45;">
        <strong>Cakupan 3 Cabang Resmi:</strong> ${OUTLETS.map((o) => `<strong>${escapeHtml(o.name)}</strong> (${escapeHtml(o.hours)})`).join(' · ')}.
      </p>
    </div>
  </main>
  ${renderBookFooter('12')}
</section>

<!-- ==================== HALAMAN 13: PANDUAN CONTACT US & KOMPLAIN ALA SHOPEE ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Contact Us &amp; Komplain</span> (#/contact)</h2>
      <p class="sec-intro">
        Halaman <code>#/contact</code> dirancang menyerupai pusat komplain marketplace modern (ala Shopee): pelanggan bisa <strong>mengklik beberapa produk bermasalah</strong>, <strong>mencentang daftar keluhan</strong> sesuai kategori layanan (seperti kasir kurang sopan atau sambal tertukar), serta <strong>mengunggah foto bukti sendiri</strong>.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotContactDataUri,
      'trio-marsukiyanto.vercel.app/#/contact · Formulir Komplain Ala Marketplace',
      'Tampilan Halaman Contact Us dan Formulir Komplain Berfoto Pelanggan',
      contactCallouts,
      166
    )}

    ${renderLegend(contactCallouts, 2)}

    <div class="clean-tint">
      <p style="font-size:8pt;color:#2E2620;line-height:1.45;">
        <strong>Jaminan Tindak Lanjut 1×24 Jam:</strong> Setelah formulir dikirim, sistem menerbitkan tiket resmi bernomor <span class="font-mono">CS-*</span> lengkap dengan rangkuman produk, poin centang keluhan, dan nama file foto pelanggan untuk diproses ke WhatsApp CS (<span class="font-mono">${escapeHtml(MANUAL_BOOK_AUTHOR.whatsappDisplay)}</span>).
      </p>
    </div>
  </main>
  ${renderBookFooter('13')}
</section>

<!-- ==================== HALAMAN 14: TABEL REFERENSI RESMI & SALAM PENUTUP ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content">
    <div>
      <h2 class="sec-title">Tabel <span class="red">Referensi Resmi</span> &amp; Catatan Penutup</h2>
      <p class="sec-intro">
        Berikut merupakan daftar tautan referensi resmi proyek Website Kuliner Geprek Aja yang dapat diakses untuk pengujian sistem, peninjauan kode sumber, maupun pengunduhan arsip dokumentasi.
      </p>
    </div>

    <div class="clean-card" style="padding:3.4mm 4mm;">
      <h3 class="sub-head" style="margin-bottom:2mm;"><span class="tag-num">R</span> Tabel Referensi Tautan Proyek</h3>
      <table class="book-tbl" style="font-size:8pt;">
        <thead>
          <tr>
            <th style="width:6%;padding:2mm 2.4mm;">No</th>
            <th style="width:23%;padding:2mm 2.4mm;">Platform / Sumber</th>
            <th style="width:31%;padding:2mm 2.4mm;">Fungsi &amp; Keterangan</th>
            <th style="width:40%;padding:2mm 2.4mm;">Tautan / URL Resmi</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="font-mono" style="padding:2.2mm 2.4mm;"><strong>01</strong></td>
            <td style="padding:2.2mm 2.4mm;"><strong>Google Drive Manual Book</strong></td>
            <td style="padding:2.2mm 2.4mm;">Folder penyimpanan arsip dokumen PDF Manual Book beserta lampiran presentasi proyek.</td>
            <td style="padding:2.2mm 2.4mm;"><a class="ref-link" href="${escapeHtml(MANUAL_BOOK_AUTHOR.googleDriveUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.googleDriveUrl)}</a></td>
          </tr>
          <tr>
            <td class="font-mono" style="padding:2.2mm 2.4mm;"><strong>02</strong></td>
            <td style="padding:2.2mm 2.4mm;"><strong>GitHub Repository</strong></td>
            <td style="padding:2.2mm 2.4mm;">Repositori kode sumber lengkap Website Geprek Aja (React, TypeScript &amp; utilitas web).</td>
            <td style="padding:2.2mm 2.4mm;"><a class="ref-link" href="${escapeHtml(MANUAL_BOOK_AUTHOR.githubUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.githubUrl)}</a></td>
          </tr>
          <tr>
            <td class="font-mono" style="padding:2.2mm 2.4mm;"><strong>03</strong></td>
            <td style="padding:2.2mm 2.4mm;"><strong>Vercel Live Website</strong></td>
            <td style="padding:2.2mm 2.4mm;">Alamat rilis produksi aplikasi web Geprek Aja yang aktif dan siap diakses online oleh publik.</td>
            <td style="padding:2.2mm 2.4mm;"><a class="ref-link" href="${escapeHtml(MANUAL_BOOK_AUTHOR.vercelUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.vercelUrl)}</a></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="grid-2">
      <div class="clean-tint">
        <h3 class="sub-head" style="margin-bottom:1.4mm;"><span class="tag-num">P</span> Identitas Penyusun</h3>
        <table class="book-tbl compact">
          <tbody>
            <tr><td style="width:36%;"><strong>Nama Penyusun</strong></td><td>${escapeHtml(MANUAL_BOOK_AUTHOR.name)}</td></tr>
            <tr><td><strong>NIM</strong></td><td class="font-mono"><strong>${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}</strong></td></tr>
            <tr><td><strong>Institusi</strong></td><td>${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</td></tr>
            <tr><td><strong>Kontak Outlet</strong></td><td class="font-mono">${escapeHtml(MANUAL_BOOK_AUTHOR.whatsappDisplay)}</td></tr>
            <tr><td><strong>Media Sosial</strong></td><td>IG: ${escapeHtml(MANUAL_BOOK_AUTHOR.instagram)} · TikTok: ${escapeHtml(MANUAL_BOOK_AUTHOR.tiktok)}</td></tr>
          </tbody>
        </table>
      </div>

      <div class="clean-tint">
        <h3 class="sub-head" style="margin-bottom:1.4mm;"><span class="tag-num">L</span> Skala Level Pedas (${SPICE_LEVELS.length} Level)</h3>
        <table class="book-tbl compact">
          <tbody>
            ${SPICE_LEVELS.map(
              (s) => `
            <tr>
              <td class="font-mono" style="width:20%;"><strong>Lv.${s.level}</strong></td>
              <td style="width:42%;">${escapeHtml(s.name)}</td>
              <td>${s.priceDelta > 0 ? `+${formatRp(s.priceDelta)}` : 'Gratis'}</td>
            </tr>`
            ).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="clean-card" style="padding:3mm 3.8mm;">
      <h3 class="sub-head" style="margin-bottom:1.6mm;"><span class="tag-num">C</span> Cakupan 3 Cabang Resmi Wonogiri</h3>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2.4mm;">
        ${OUTLETS.map(
          (o) => `
        <div class="clean-tint" style="padding:2.2mm 2.6mm;">
          <div style="font-size:7.6pt;font-weight:800;color:var(--crimson);margin-bottom:0.6mm;">${escapeHtml(o.name)}</div>
          <div style="font-size:7pt;color:#362E28;line-height:1.34;">${escapeHtml(o.address)}</div>
          <div class="font-mono" style="font-size:6.8pt;color:var(--ush);margin-top:0.8mm;font-weight:700;">${escapeHtml(o.hours)}</div>
        </div>`
        ).join('')}
      </div>
    </div>

    <div class="clean-card" style="border-left:3.5pt solid #B91C1C;padding:4mm 4.8mm;margin-top:auto;">
      <h3 class="sub-head" style="margin-bottom:1.4mm;"><span class="tag-num">&#10022;</span> Salam Penutup</h3>
      <p style="font-size:8.6pt;color:#2E2620;line-height:1.55;">
        Demikian penyusunan <strong>Manual Book Website Kuliner Geprek Aja</strong> ini kami sampaikan sebagai panduan lengkap bagi pengguna, pengelola cabang outlet di Kabupaten Wonogiri, maupun tim penilai akademik di <strong>Universitas Sugeng Hartono</strong>. Semoga dokumentasi 15 halaman ini bermanfaat nyata dalam mendukung pelayanan kuliner yang cepat, transparan, modern, dan memuaskan. Atas perhatian serta kritik dan saran membangun demi pengembangan sistem berkelanjutan, kami ucapkan terima kasih.
      </p>
    </div>
  </main>
  ${renderBookFooter('14')}
</section>

<!-- ==================== HALAMAN 15: COVER PENUTUP ==================== -->
<section class="book-page cover-back">
  <img class="cf-watermark" src="${assets.shotMenuDataUri}" alt="" aria-hidden="true" />
  <svg class="cf-swirl" viewBox="0 0 300 300" aria-hidden="true">
    <circle cx="215" cy="75" r="115" fill="none" stroke="rgba(217,119,6,0.09)" stroke-width="28" />
  </svg>

  <div class="cb-center">
    <div class="cb-logos">
      <div class="cb-logo-card">
        <img src="${assets.logoDataUri}" alt="Logo Ayam Ceria Geprek Aja" />
      </div>
      <div class="cb-logo-card">
        <img src="${assets.ushLogoDataUri}" alt="Logo Universitas Sugeng Hartono" />
      </div>
    </div>

    <div>
      <h2 class="cb-title">
        <span class="dark">WEBSITE KULINER</span><br />
        GEPREK AJA
      </h2>
      <p class="cb-sub" style="margin:3mm auto 0;">
        Dokumentasi Sistem Pemesanan Kuliner, Pembayaran QRIS Nasional, Reservasi Meja &amp; Layanan Pelanggan · Kabupaten Wonogiri
      </p>
    </div>

    <div class="cb-mini-phones" aria-hidden="true">
      <div class="cb-mini-frame"><img src="${assets.shotBerandaDataUri}" alt="" /></div>
      <div class="cb-mini-frame"><img src="${assets.shotReservasiDataUri}" alt="" /></div>
      <div class="cb-mini-frame"><img src="${assets.shotContactDataUri}" alt="" /></div>
    </div>
  </div>

  <footer class="cb-bottom-band">
    <div class="cb-band-main">BUKU PANDUAN WEBSITE GEPREK AJA</div>
    <div class="cb-band-author">
      Disusun oleh ${escapeHtml(MANUAL_BOOK_AUTHOR.name)} · NIM ${escapeHtml(MANUAL_BOOK_AUTHOR.nim)} · ${escapeHtml(MANUAL_BOOK_AUTHOR.university)}
    </div>
    <div class="cb-band-copy">${escapeHtml(MANUAL_BOOK_AUTHOR.copyright)}</div>
  </footer>
</section>

</body>
</html>`;
}

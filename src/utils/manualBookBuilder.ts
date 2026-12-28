import { MENU_ITEMS } from '../data/menuData';

export const MANUAL_BOOK_AUTHOR = {
  name: 'TRIO MARSUKIYANTO',
  nim: '062502035',
  university: 'UNIVERSITAS SUGENG HARTONO',
  prodiFakultas: 'DIGITAL BUSINESS FAKULTAS HUKUM BISNIS DAN TEKNOLOGI',
  edition: 'Edisi Buku Panduan 15 Halaman · 2027',
  copyright: 'Copyright Universitas Sugeng Hartono @ 2027',
  whatsappDisplay: '0838-2184-6574',
  vaNumber: '083821846574',
  instagram: '@geprek_aja.id',
  tiktok: '@geprek_aja',
  vercelUrl: 'https://geprek-aja-wonogiri.vercel.app/',
  googleDriveUrl:
    'https://drive.google.com/drive/folders/1FemowrQ7ZESHorhAOgNO5mW-PtqMbLmz?usp=drive_link',
  githubUrl: 'https://github.com/triyannn/TRIO-MARSUKIYANTO',
  geprekBensuUrl: 'https://geprekbensu.com/',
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
    section: 'Bagian 1 · Identitas, Proposal Bisnis & Galeri Menu',
    title: 'Cover Depan: Manual Book Website Geprek Aja',
    page: 1,
  },
  {
    number: '02',
    section: 'Bagian 1 · Identitas, Proposal Bisnis & Galeri Menu',
    title: 'Identitas Penulis & Program Studi',
    page: 2,
  },
  {
    number: '03',
    section: 'Bagian 1 · Identitas, Proposal Bisnis & Galeri Menu',
    title: 'Daftar Isi Buku Panduan',
    page: 3,
  },
  {
    number: '04',
    section: 'Bagian 1 · Identitas, Proposal Bisnis & Galeri Menu',
    title: 'Proposal Bisnis: Profil Usaha, Segmentasi Pasar & Umur',
    page: 4,
  },
  {
    number: '05',
    section: 'Bagian 1 · Identitas, Proposal Bisnis & Galeri Menu',
    title: 'Proposal Strategi Pricing, Payment Plan, Sistem & Goal Project',
    page: 5,
  },
  {
    number: '06',
    section: 'Bagian 1 · Identitas, Proposal Bisnis & Galeri Menu',
    title: 'Galeri Visual 30 Menu Lengkap & Pilihan Nasi',
    page: 6,
  },
  {
    number: '07',
    section: 'Bagian 2 · Panduan Fitur & Halaman Website',
    title: 'Panduan Home / Beranda & Video Iklan Profil 01:30 (#/beranda)',
    page: 7,
  },
  {
    number: '08',
    section: 'Bagian 2 · Panduan Fitur & Halaman Website',
    title: 'Panduan Halaman Shop & Katalog 30 Menu (#/menu)',
    page: 8,
  },
  {
    number: '09',
    section: 'Bagian 2 · Panduan Fitur & Halaman Website',
    title: 'Panduan Formulir Pesan Cepat Katalog (#/menu)',
    page: 9,
  },
  {
    number: '10',
    section: 'Bagian 2 · Panduan Fitur & Halaman Website',
    title: 'Panduan Checkout & QRIS Standar Nasional (#/menu)',
    page: 10,
  },
  {
    number: '11',
    section: 'Bagian 2 · Panduan Fitur & Halaman Website',
    title: 'Panduan Galeri, Kemasan Nasi Box & Estimasi (#/promo)',
    page: 11,
  },
  {
    number: '12',
    section: 'Bagian 2 · Panduan Fitur & Halaman Website',
    title: 'Panduan Room Tour & Formulir Reservasi Meja (#/reservasi)',
    page: 12,
  },
  {
    number: '13',
    section: 'Bagian 2 · Panduan Fitur & Halaman Website',
    title: 'Panduan Contact Us & Komplain Multi-Topik (#/contact)',
    page: 13,
  },
  {
    number: '14',
    section: 'Bagian 3 · Tabel Referensi & Cover Penutup',
    title: 'Tabel Referensi Resmi (Drive, GitHub, Vercel & Geprek Bensu)',
    page: 14,
  },
  {
    number: '15',
    section: 'Bagian 3 · Tabel Referensi & Cover Penutup',
    title: 'Cover Penutup & Copyright Universitas Sugeng Hartono @ 2027',
    page: 15,
  },
];

export interface MenuGalleryPhoto {
  id: string;
  name: string;
  category: string;
  price: number;
  dataUri: string;
}

export interface ManualBookAssets {
  logoDataUri: string;
  ushLogoDataUri: string;
  shotBerandaDataUri: string;
  shotBerandaVideoDataUri: string;
  shotMenuDataUri: string;
  shotQuickOrderDataUri: string;
  shotQrisDataUri: string;
  shotPromoVideoDataUri: string;
  shotNasiBoxGalleryDataUri: string;
  shotNasiBoxFormDataUri: string;
  shotReservasiRoomTourDataUri: string;
  shotReservasiFormDataUri: string;
  shotContactDataUri: string;
  coverTabletDataUri: string;
  coverMobileDataUri: string;
  catAyamDataUri: string;
  catPaketDataUri: string;
  catOlahanDataUri: string;
  catMinumanDataUri: string;
  catNasiBoxDataUri: string;
  nasiPutihDataUri: string;
  nasiDaunJerukDataUri: string;
  menuGalleryPhotos: MenuGalleryPhoto[];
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

function formatRpCompact(amount: number): string {
  return `Rp${amount.toLocaleString('id-ID')}`;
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

function renderQuickTips(
  heading: string,
  tips: Array<{ label: string; text: string }>,
  accent: 'crimson' | 'leaf' | 'ember' = 'crimson'
): string {
  const accentColor =
    accent === 'leaf' ? '#166534' : accent === 'ember' ? '#C2410C' : '#B91C1C';
  const bg = accent === 'leaf' ? '#F3FAF5' : accent === 'ember' ? '#FFF7ED' : '#FDF8F4';
  const border = accent === 'leaf' ? '#CBE6D3' : accent === 'ember' ? '#F4D8BA' : '#E7D8C8';
  return `
  <div class="tips-strip" style="background:${bg};border-color:${border};border-left-color:${accentColor};">
    <div class="tips-heading" style="color:${accentColor};">${escapeHtml(heading)}</div>
    <div class="tips-grid">
      ${tips
        .map(
          (t, i) => `
      <div class="tip-col">
        <div class="tip-label"><span class="tip-idx" style="background:${accentColor};">${i + 1}</span>${escapeHtml(t.label)}</div>
        <p class="tip-text">${escapeHtml(t.text)}</p>
      </div>`
        )
        .join('')}
    </div>
  </div>`;
}

function renderLegend(
  callouts: CalloutMarker[],
  columns: 1 | 2 | 3 = 1,
  options?: { heading?: string; compact?: boolean }
): string {
  const gridClass =
    columns === 3
      ? 'legend-grid is-horizontal is-col-3'
      : columns === 2
        ? 'legend-grid is-horizontal is-col-2'
        : 'legend-grid';
  const blockClass = options?.compact ? 'legend-block is-compact' : 'legend-block';
  const heading = options?.heading ?? 'Keterangan Gambar (Langkah & Fitur):';
  return `
  <div class="${blockClass}">
    <div class="legend-heading">${escapeHtml(heading)}</div>
    <div class="${gridClass}">
      ${callouts
        .map(
          (c) => `
      <div class="legend-item">
        <span class="legend-badge">${c.num}</span>
        <div class="legend-text">
          <strong>${escapeHtml(c.title)}:</strong> ${escapeHtml(c.detail)}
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
  const totalMenuCount = MENU_ITEMS.length;

  const tocPart1 = MANUAL_BOOK_CHAPTERS.slice(0, 6);
  const tocPart2 = MANUAL_BOOK_CHAPTERS.slice(6, 13);
  const tocPart3 = MANUAL_BOOK_CHAPTERS.slice(13);

  const berandaCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 472, y: 14, w: 492, h: 42 },
      arrowFrom: { x: 718, y: 108 },
      arrowTo: { x: 718, y: 62 },
      title: 'Bilah Navigasi & Keranjang',
      detail: 'Berpindah antar 5 halaman utama aplikasi serta melihat jumlah item keranjang.',
    },
    {
      num: 2,
      box: { x: 180, y: 534, w: 506, h: 40 },
      arrowFrom: { x: 748, y: 494 },
      arrowTo: { x: 692, y: 534 },
      title: 'Tab Uji Level Pedas (Lv.0–5)',
      detail: 'Klik tombol Lv.0 hingga Lv.5 untuk mengecek karakter pedas sebelum memesan.',
    },
    {
      num: 3,
      box: { x: 170, y: 644, w: 215, h: 48 },
      arrowFrom: { x: 277, y: 760 },
      arrowTo: { x: 277, y: 700 },
      title: 'Tombol "Pesan Menu Sekarang"',
      detail: `Langsung membuka katalog ${totalMenuCount} menu atau hubungi cabang lewat tombol WhatsApp.`,
    },
    {
      num: 4,
      box: { x: 738, y: 158, w: 508, h: 120 },
      arrowFrom: { x: 678, y: 196 },
      arrowTo: { x: 730, y: 196 },
      title: 'Maskot Ayam Ceria',
      detail: 'Klik Sapa Lagi untuk sapaan interaktif; foto outlet Wonogiri tampil tepat di bawahnya.',
    },
  ];

  const berandaVideoCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 1008, y: 202, w: 198, h: 40 },
      arrowFrom: { x: 1318, y: 222 },
      arrowTo: { x: 1214, y: 222 },
      title: `Tombol "Lihat Semua ${totalMenuCount} Menu"`,
      detail: `Akses cepat dari pemutar video profil menuju katalog ${totalMenuCount} menu.`,
    },
    {
      num: 2,
      box: { x: 234, y: 266, w: 972, h: 536 },
      arrowFrom: { x: 112, y: 534 },
      arrowTo: { x: 224, y: 534 },
      title: 'Video Iklan Profil 01:30 HD',
      detail: 'Menampilkan menu favorit & harga, filosofi logo, visi-misi, serta layanan ramah.',
    },
    {
      num: 3,
      box: { x: 842, y: 814, w: 344, h: 38 },
      arrowFrom: { x: 1318, y: 833 },
      arrowTo: { x: 1196, y: 833 },
      title: 'Kontrol Putar, Suara & Fullscreen',
      detail: 'Atur jeda, aktifkan musik & narasi kuliner, atau perbesar ke layar penuh.',
    },
  ];

  const shopCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 682, y: 178, w: 590, h: 48 },
      arrowFrom: { x: 565, y: 202 },
      arrowTo: { x: 672, y: 202 },
      title: 'Tab Kategori Semua Menu',
      detail: `Saring ${totalMenuCount} produk: Ayam Geprek, Paket Duo & Hemat, Olahan, atau Minuman.`,
    },
    {
      num: 2,
      box: { x: 396, y: 525, w: 120, h: 34 },
      arrowFrom: { x: 456, y: 594 },
      arrowTo: { x: 456, y: 565 },
      title: 'Tombol "Ambil Promo"',
      detail: 'Masukkan paket bundling hemat Rp4.000–Rp5.000 langsung ke keranjang belanja.',
    },
    {
      num: 3,
      box: { x: 196, y: 604, w: 1048, h: 280 },
      arrowFrom: { x: 110, y: 744 },
      arrowTo: { x: 186, y: 744 },
      title: 'Bundling Ayam Utuh 1 Ekor',
      detail: 'Paket sharing 4–5 orang lengkap sambal ulek terpisah, nasi hangat & pilihan minuman.',
    },
  ];

  const quickOrderCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 200, y: 422, w: 512, h: 44 },
      arrowFrom: { x: 110, y: 444 },
      arrowTo: { x: 192, y: 444 },
      title: `Dropdown Pilih Menu (${totalMenuCount} Produk)`,
      detail: 'Pilih langsung menu favorit tanpa menggulir katalog panjang; harga otomatis tampil.',
    },
    {
      num: 2,
      box: { x: 726, y: 422, w: 514, h: 44 },
      arrowFrom: { x: 1330, y: 444 },
      arrowTo: { x: 1248, y: 444 },
      title: 'Jumlah Porsi & Level Sambal',
      detail: 'Tentukan banyaknya porsi serta level pedas (Lv.0–Lv.5); total otomatis terhitung.',
    },
    {
      num: 3,
      box: { x: 200, y: 500, w: 1040, h: 44 },
      arrowFrom: { x: 110, y: 522 },
      arrowTo: { x: 192, y: 522 },
      title: 'Nama Pemesan & Catatan Khusus',
      detail: 'Opsional: isi nama panggilan serta permintaan seperti "sambal dipisah" atau "tanpa timun".',
    },
    {
      num: 4,
      box: { x: 800, y: 575, w: 440, h: 46 },
      arrowFrom: { x: 678, y: 598 },
      arrowTo: { x: 790, y: 598 },
      title: 'Keranjang / Pesan WA Cepat',
      detail: 'Masukkan item ke keranjang QRIS, atau langsung kirim format pesan ke WhatsApp cabang.',
    },
  ];

  const qrisCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 486, y: 146, w: 468, h: 46 },
      arrowFrom: { x: 344, y: 169 },
      arrowTo: { x: 476, y: 169 },
      title: 'Identitas Outlet & Timer 15 Menit',
      detail: 'Menampilkan NMID resmi GEPREK AJA, terminal outlet Wonogiri, serta batas waktu bayar.',
    },
    {
      num: 2,
      box: { x: 572, y: 200, w: 296, h: 430 },
      arrowFrom: { x: 344, y: 415 },
      arrowTo: { x: 562, y: 415 },
      title: 'Kode QRIS Standar Nasional',
      detail: 'Pindai QR ini lewat GoPay, OVO, DANA, ShopeePay, BCA Mobile, BRI, atau Livin Mandiri.',
    },
    {
      num: 3,
      box: { x: 822, y: 691, w: 106, h: 32 },
      arrowFrom: { x: 1068, y: 707 },
      arrowTo: { x: 938, y: 707 },
      title: 'Tombol Hijau "Kirim Bukti"',
      detail: 'Mengirim konfirmasi bukti bayar dan nomor referensi TRX-* ke WhatsApp 0838-2184-6574.',
    },
    {
      num: 4,
      box: { x: 492, y: 745, w: 438, h: 56 },
      arrowFrom: { x: 1068, y: 773 },
      arrowTo: { x: 940, y: 773 },
      title: 'Total Tagihan & "Simpan QRIS"',
      detail: 'Salin nominal pasti atau unduh gambar QR ke galeri ponsel untuk pembayaran satu perangkat.',
    },
  ];

  const promoShowcaseCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 168, y: 318, w: 1104, h: 516 },
      arrowFrom: { x: 86, y: 576 },
      arrowTo: { x: 158, y: 576 },
      title: 'Galeri Sajian Signature',
      detail: '3 kartu foto asli hidangan favorit geprek, mozza, lombok ijo & piring keramik.',
    },
  ];

  const nasiBoxGalleryCallouts: CalloutMarker[] = [
    {
      num: 2,
      box: { x: 200, y: 136, w: 1040, h: 358 },
      arrowFrom: { x: 108, y: 315 },
      arrowTo: { x: 192, y: 315 },
      title: '3 Foto Kemasan Box & Combo',
      detail: 'Box kraft cetak berlogo resmi, nasi putih food-grade & bundling sharing acara.',
    },
  ];

  const nasiBoxFormCallouts: CalloutMarker[] = [
    {
      num: 3,
      box: { x: 652, y: 314, w: 590, h: 74 },
      arrowFrom: { x: 1330, y: 351 },
      arrowTo: { x: 1252, y: 351 },
      title: 'Pilihan Paket Acara Instan',
      detail: 'Klik Box Hemat, Box Mozza, atau Box Komplit untuk mengganti foto & harga.',
    },
    {
      num: 4,
      box: { x: 196, y: 488, w: 314, h: 42 },
      arrowFrom: { x: 108, y: 509 },
      arrowTo: { x: 188, y: 509 },
      title: 'Tombol Cepat Jumlah Kotak',
      detail: 'Pintasan 20, 30, 50, 100 kotak atau ketik manual 10–500 kotak (diskon 5–10%).',
    },
    {
      num: 5,
      box: { x: 196, y: 730, w: 1048, h: 66 },
      arrowFrom: { x: 1330, y: 763 },
      arrowTo: { x: 1252, y: 763 },
      title: 'Estimasi & Tombol WA Nasi Box',
      detail: 'Nominal akhir berikut diskon tampil jelas sebelum kirim ke 0838-2184-6574.',
    },
  ];

  const reservasiRoomTourCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 1028, y: 168, w: 214, h: 44 },
      arrowFrom: { x: 1344, y: 190 },
      arrowTo: { x: 1252, y: 190 },
      title: 'Pintasan "Booking Meja Sekarang"',
      detail: 'Langsung menggulir menuju formulir reservasi meja dine-in tepat di bawah video room tour.',
    },
    {
      num: 2,
      box: { x: 196, y: 244, w: 1048, h: 590 },
      arrowFrom: { x: 108, y: 540 },
      arrowTo: { x: 186, y: 540 },
      title: 'Video Room Tour Autoplay HD',
      detail: 'Tur fasad & ruangan outlet Wonogiri otomatis diputar saat masuk ke area layar.',
    },
  ];

  const reservasiFormCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 196, y: 270, w: 1048, h: 62 },
      arrowFrom: { x: 108, y: 301 },
      arrowTo: { x: 188, y: 301 },
      title: 'Nama, No. WA, Tanggal & Tamu',
      detail: 'Isi data pemesan dengan validasi ketat dan pintasan tamu 2–15 (maks. 60).',
    },
    {
      num: 2,
      box: { x: 196, y: 374, w: 1048, h: 44 },
      arrowFrom: { x: 1330, y: 396 },
      arrowTo: { x: 1252, y: 396 },
      title: 'Slot Jam Kedatangan',
      detail: 'Pilih jam 11:00–20:30 WIB; toleransi keterlambatan meja 20 menit.',
    },
    {
      num: 3,
      box: { x: 196, y: 454, w: 1048, h: 86 },
      arrowFrom: { x: 108, y: 497 },
      arrowTo: { x: 188, y: 497 },
      title: 'Area & Fasilitas Meja',
      detail: 'Keluarga + Kursi Anak, Sofa Booth AC, Rombongan, atau Dekat Musholla.',
    },
    {
      num: 4,
      box: { x: 196, y: 664, w: 1048, h: 48 },
      arrowFrom: { x: 1330, y: 688 },
      arrowTo: { x: 1252, y: 688 },
      title: 'Konfirmasi Booking Meja',
      detail: 'Menerbitkan kode reservasi RSV-* bebas DP (<10 tamu) & draf WhatsApp.',
    },
  ];

  const contactCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 210, y: 508, w: 1020, h: 72 },
      arrowFrom: { x: 108, y: 544 },
      arrowTo: { x: 200, y: 544 },
      title: 'Isi Identitas Pelanggan (Validasi Ketat)',
      detail: 'Nama hanya huruf & simbol (tanpa angka), No. HP khusus angka (0–9), serta Email opsional.',
    },
    {
      num: 2,
      box: { x: 210, y: 604, w: 1020, h: 72 },
      arrowFrom: { x: 1322, y: 640 },
      arrowTo: { x: 1240, y: 640 },
      title: 'Pilih Cabang Wonogiri & Penilaian',
      detail: 'Tentukan outlet tujuan (Wonogiri Kota, Selogiri, atau Baturetno) dan rating bintang 1–5.',
    },
    {
      num: 3,
      box: { x: 200, y: 748, w: 1040, h: 64 },
      arrowFrom: { x: 108, y: 780 },
      arrowTo: { x: 190, y: 780 },
      title: '4 Tab Topik Layanan (Opsional Gabungan)',
      detail: 'Pilih Komplain Resto, Tanya Menu, Saran Layanan, atau Nasi Kotak; semua isian terkirim sekaligus.',
    },
    {
      num: 4,
      box: { x: 200, y: 828, w: 1040, h: 68 },
      arrowFrom: { x: 1322, y: 862 },
      arrowTo: { x: 1250, y: 862 },
      title: 'Pilih Produk & Isi Detail Komplain',
      detail: 'Saring kategori produk yang dikeluhkan lalu kirim ke WhatsApp CS resmi ber-tiket CS-*.',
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
    padding: 10.5mm 15mm 0;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }
  .cf-manual-book {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 25.5pt;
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
    margin-top: 2.2mm;
  }
  .cf-ush-badge {
    width: 27mm;
    height: 27mm;
    border-radius: 4.5mm;
    background: #FFFFFF;
    border: 1pt solid #D9D0C3;
    box-shadow: 0 8px 22px rgba(27, 43, 75, 0.14);
    padding: 2mm;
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
    padding: 5.5mm 15mm 0;
  }
  .cf-brand-lockup {
    display: inline-flex;
    align-items: center;
    gap: 3.5mm;
    margin-bottom: 3.5mm;
  }
  .cf-brand-lockup img {
    width: 18.5mm;
    height: 18.5mm;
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
    font-size: 12.5pt;
    font-weight: 800;
    color: var(--ink);
  }
  .cf-brand-sub {
    font-size: 8pt;
    font-weight: 600;
    color: var(--ember);
  }
  .cf-main-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 33pt;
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
    margin-top: 3mm;
    font-size: 11pt;
    font-weight: 600;
    color: #2E2620;
    line-height: 1.38;
  }
  .cf-meta-line {
    margin-top: 1.8mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.3pt;
    font-weight: 700;
    color: var(--ush);
  }

  /* Precision multi-device showcase lifted higher (~48mm bottom print/binding clearance) */
  .cf-devices {
    position: absolute;
    left: 7mm;
    right: 7mm;
    bottom: 48mm;
    height: 100mm;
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

  /* ======== HALAMAN IDENTITAS PENULIS (HALAMAN 2 SEBELUM DAFTAR ISI) ======== */
  .author-page-wrap {
    flex: 1;
    padding: 10mm 16mm 8mm;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .author-hero-logos {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8mm;
    margin-bottom: 7mm;
  }
  .author-logo-box {
    width: 28mm;
    height: 28mm;
    border-radius: 5mm;
    background: #FFFFFF;
    border: 1pt solid #DFD2C0;
    box-shadow: 0 8px 20px rgba(30, 25, 21, 0.08);
    padding: 2.8mm;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .author-logo-box img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .author-kicker {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.5pt;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--crimson);
    margin-bottom: 2mm;
  }
  .author-heading {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 22pt;
    font-weight: 800;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    color: var(--ink);
    margin: 0 0 2mm;
    text-align: center;
  }
  .author-subhead {
    font-size: 9.5pt;
    color: var(--muted);
    text-align: center;
    margin-bottom: 8mm;
  }
  .author-card {
    width: 100%;
    max-width: 158mm;
    background: #FFFFFF;
    border: 1pt solid var(--line);
    border-top: 3.5pt solid var(--crimson);
    border-radius: 3.5mm;
    box-shadow: 0 10px 28px rgba(30, 25, 21, 0.07);
    overflow: hidden;
  }
  .author-row {
    display: grid;
    grid-template-columns: 54mm 1fr;
    align-items: center;
    gap: 5mm;
    padding: 6mm 7mm;
    border-bottom: 0.75pt solid #EFE6D8;
  }
  .author-row:last-child {
    border-bottom: none;
  }
  .author-row:nth-child(even) {
    background: #FCF9F5;
  }
  .author-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.2pt;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--crimson);
  }
  .author-value {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 13pt;
    font-weight: 800;
    color: var(--ink);
    line-height: 1.3;
    letter-spacing: 0.01em;
  }
  .author-value-sub {
    margin-top: 1.2mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.2pt;
    font-weight: 600;
    color: var(--ush);
  }
  .author-foot-note {
    margin-top: 8mm;
    text-align: center;
    font-family: 'JetBrains Mono', monospace;
    font-size: 8pt;
    font-weight: 700;
    color: var(--ush);
  }

  /* ======== DAFTAR ISI (HALAMAN 3 — EDITORIAL BOOK TOC) ======== */
  .toc-wrap {
    flex: 1;
    padding: 6.5mm 14mm 5.5mm;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
  }
  .toc-head-center {
    text-align: center;
    margin-bottom: 3.5mm;
    padding-bottom: 2.6mm;
    border-bottom: 0.8pt solid #E6DBCC;
  }
  .toc-kicker {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7pt;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: var(--crimson);
    text-transform: uppercase;
    margin-bottom: 1mm;
  }
  .toc-head-center h1 {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 18pt;
    font-weight: 800;
    letter-spacing: 0.08em;
    margin: 0 0 1mm;
    color: var(--ink);
  }
  .toc-head-center p {
    font-size: 8.2pt;
    font-weight: 600;
    color: var(--muted);
  }
  .toc-group-label {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 8.1pt;
    font-weight: 800;
    color: var(--ink);
    background: #FAF5EE;
    border-left: 3pt solid var(--crimson);
    padding: 1.3mm 2.6mm;
    border-radius: 0 1.4mm 1.4mm 0;
    margin: 3.2mm 0 1.2mm;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .toc-group-label.is-green { border-left-color: var(--leaf); background: #F2F9F4; }
  .toc-group-label.is-navy { border-left-color: var(--ush); background: #F2F5FA; }
  .toc-group-count {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.6pt;
    font-weight: 700;
    color: var(--muted);
    letter-spacing: 0.04em;
  }
  .toc-item-row {
    display: flex;
    align-items: baseline;
    gap: 2mm;
    padding: 1.35mm 1.3mm;
    font-size: 7.7pt;
    border-radius: 1mm;
    line-height: 1.25;
  }
  .toc-item-row:nth-of-type(even) {
    background: rgba(250, 246, 240, 0.55);
  }
  .toc-item-num {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.8pt;
    font-weight: 700;
    color: var(--crimson);
    width: 5.5mm;
    flex-shrink: 0;
  }
  .toc-item-title {
    color: var(--ink);
    font-weight: 600;
    flex-shrink: 1;
  }
  .toc-item-dots {
    flex: 1;
    min-width: 8mm;
    border-bottom: 0.8pt dotted #C7B9A5;
    transform: translateY(-0.8mm);
  }
  .toc-item-pg {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.4pt;
    font-weight: 800;
    color: var(--ink);
    background: #F4EDE2;
    padding: 0.35mm 1.5mm;
    border-radius: 1mm;
    flex-shrink: 0;
  }
  .toc-bottom-note {
    margin-top: auto;
    padding-top: 3mm;
    border-top: 0.7pt solid #E6DBCC;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3mm;
    font-size: 7pt;
    color: var(--muted);
  }
  .toc-bottom-note strong {
    display: block;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 7.5pt;
    color: var(--ink);
    margin-bottom: 0.4mm;
  }

  /* ======== 30-MENU + RICE CLEAN 4x8 PHOTO GRID (HAL 06 — NO DESCENDING TEXT) ======== */
  .menu-photo-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.9mm 2.2mm;
  }
  .mp-card {
    border: 0.7pt solid #E6DBCC;
    border-radius: 1.8mm;
    overflow: hidden;
    background: #FFFFFF;
    display: flex;
    flex-direction: column;
  }
  .mp-card.is-rice {
    border-color: #B7D9C0;
    background: #F4FAF5;
  }
  .mp-img-wrap {
    width: 100%;
    height: 21mm;
    overflow: hidden;
    background: #F5EFE6;
  }
  .mp-img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .mp-body {
    padding: 1.05mm 1.4mm;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 1.2mm;
    min-height: 5.2mm;
  }
  .mp-name {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 5.65pt;
    font-weight: 800;
    color: #1E1915;
    line-height: 1.1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
  }
  .mp-price {
    font-family: 'JetBrains Mono', monospace;
    font-size: 5.3pt;
    font-weight: 700;
    color: #B91C1C;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .mp-price.is-rice { color: #166534; }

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

  /* ======== CATEGORY RANGE TABLE (HALAMAN 6 — MIRRORING CLEAN CATALOG TABLE) ======== */
  table.range-tbl {
    width: 100%;
    border-collapse: collapse;
    background: #FFFFFF;
    border: 0.8pt solid #DFD4C4;
    border-radius: 2mm;
    overflow: hidden;
  }
  table.range-tbl thead th {
    background: #14110E;
    color: #FFFFFF;
    text-align: left;
    padding: 1.55mm 2.5mm;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 7.4pt;
    font-weight: 700;
    letter-spacing: 0.01em;
  }
  table.range-tbl thead th.th-right {
    text-align: right;
  }
  table.range-tbl thead th.th-center {
    text-align: center;
  }
  table.range-tbl tbody td {
    padding: 1.35mm 2.5mm;
    border-bottom: 0.6pt solid #EAE0D2;
    vertical-align: middle;
  }
  table.range-tbl tbody tr:nth-child(even) {
    background: #FCF9F5;
  }
  .range-cat-name {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 8.3pt;
    font-weight: 800;
    color: var(--ink);
    line-height: 1.18;
  }
  .range-cat-count {
    font-size: 6.5pt;
    color: #7A6E63;
    margin-top: 0.4mm;
  }
  .range-photo-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5mm;
  }
  .range-photo-box {
    width: 13.5mm;
    height: 13.5mm;
    border-radius: 2mm;
    background: #F6F1EA;
    border: 0.7pt solid #DACBB7;
    overflow: hidden;
    box-shadow: 0 1.5px 4px rgba(30, 25, 21, 0.08);
  }
  .range-photo-box img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .range-photo-cap {
    font-size: 5.9pt;
    font-weight: 600;
    color: #5C5249;
    text-align: center;
    line-height: 1.12;
    max-width: 26mm;
  }
  .range-desc-main {
    font-size: 7.6pt;
    color: #1E1915;
    line-height: 1.38;
    font-weight: 500;
  }
  .range-price-cell {
    text-align: right;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 7.9pt;
    font-weight: 800;
    color: var(--crimson-dark);
    white-space: nowrap;
    line-height: 1.22;
    font-variant-numeric: tabular-nums;
  }

  /* ======== PROPOSAL GRID HELPERS ======== */
  .prop-kpi-strip {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2.2mm;
  }
  .prop-kpi-box {
    background: var(--tint);
    border: 0.75pt solid var(--line);
    border-top: 2pt solid var(--crimson);
    border-radius: 2mm;
    padding: 2.1mm 2.6mm;
  }
  .prop-kpi-val {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 11.2pt;
    font-weight: 800;
    color: var(--crimson);
    line-height: 1.15;
  }
  .prop-kpi-lbl {
    font-size: 6.7pt;
    font-weight: 600;
    color: #4A4038;
    margin-top: 0.4mm;
    line-height: 1.25;
  }
  .srv-mini-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.6mm;
  }
  .srv-mini-card {
    background: #FFFFFF;
    border: 0.7pt solid var(--line);
    border-radius: 1.8mm;
    padding: 1.35mm 2mm;
  }
  .srv-mini-card strong {
    display: block;
    font-size: 6.95pt;
    color: var(--ink);
    margin-bottom: 0.3mm;
  }
  .srv-mini-card span {
    display: block;
    font-size: 6.2pt;
    color: var(--muted);
    line-height: 1.24;
  }
  .srv-mini-card span .font-mono {
    display: inline;
    font-size: 6.1pt;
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
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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

  /* ======== KETERANGAN GAMBAR BLOCK (HORIZONTAL / COMPACT SUPPORT) ======== */
  .legend-block {
    background: #FDFBF8;
    border: 0.75pt solid #E6D8C8;
    border-radius: 2mm;
    padding: 2.2mm 3mm;
  }
  .legend-block.is-compact {
    padding: 1.5mm 2.3mm;
  }
  .legend-heading {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 7.4pt;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #5C4E42;
    margin-bottom: 1.5mm;
    display: flex;
    align-items: center;
    gap: 1.8mm;
  }
  .legend-block.is-compact .legend-heading {
    font-size: 6.4pt;
    margin-bottom: 1mm;
  }
  .legend-heading::before {
    content: '';
    display: inline-block;
    width: 4.5mm;
    height: 1.4pt;
    background: var(--crimson);
    border-radius: 99px;
  }
  .legend-grid {
    display: flex;
    flex-direction: column;
    gap: 1.35mm;
  }
  .legend-grid.is-horizontal {
    display: grid;
    gap: 1.35mm 1.9mm;
  }
  .legend-grid.is-col-2 {
    grid-template-columns: repeat(2, 1fr);
  }
  .legend-grid.is-col-3 {
    grid-template-columns: repeat(3, 1fr);
  }
  .legend-item {
    display: flex;
    align-items: flex-start;
    gap: 2mm;
    background: #FFFFFF;
    border: 0.7pt solid #E2D5C5;
    border-radius: 1.5mm;
    padding: 1.35mm 2.1mm;
  }
  .legend-block.is-compact .legend-item {
    padding: 1mm 1.6mm;
    gap: 1.5mm;
  }
  .legend-badge {
    width: 4.7mm;
    height: 4.7mm;
    border-radius: 99px;
    background: #DC2626;
    color: #FFFFFF;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7pt;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .legend-block.is-compact .legend-badge {
    width: 4mm;
    height: 4mm;
    font-size: 6.1pt;
  }
  .legend-text {
    font-size: 7.3pt;
    line-height: 1.32;
    color: #362E28;
  }
  .legend-block.is-compact .legend-text {
    font-size: 6.2pt;
    line-height: 1.24;
  }
  .legend-text strong {
    display: inline;
    font-size: 7.4pt;
    color: var(--ink);
  }
  .legend-block.is-compact .legend-text strong {
    font-size: 6.3pt;
  }
  .dual-shot-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3mm;
    align-items: start;
  }

  /* ======== QUICK TIPS STRIP (PANDUAN PAGES 7–13) ======== */
  .tips-strip {
    background: #FDF8F4;
    border: 0.75pt solid #E7D8C8;
    border-left: 3pt solid var(--crimson);
    border-radius: 2mm;
    padding: 3mm 3.6mm;
    margin-top: 0.5mm;
  }
  .tips-heading {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.2pt;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 2mm;
  }
  .tips-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3mm;
  }
  .tip-col {
    padding-right: 1.5mm;
  }
  .tip-label {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 8pt;
    font-weight: 800;
    color: var(--ink);
    display: flex;
    align-items: center;
    gap: 1.4mm;
    margin-bottom: 0.7mm;
  }
  .tip-idx {
    width: 3.9mm;
    height: 3.9mm;
    border-radius: 1mm;
    color: #FFFFFF;
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.4pt;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .tip-text {
    font-size: 7.2pt;
    line-height: 1.38;
    color: #4A4038;
  }

  /* ======== REFERENCE PAGE (HALAMAN 14 — EXECUTIVE SHEET) ======== */
  .ref-card-list {
    display: flex;
    flex-direction: column;
    gap: 2.1mm;
  }
  .ref-item-card {
    background: #FFFFFF;
    border: 0.8pt solid #E2D5C4;
    border-radius: 2.4mm;
    padding: 2.6mm 3.4mm;
    display: grid;
    grid-template-columns: 11.2mm 1fr;
    gap: 3mm;
    align-items: center;
  }
  .ref-badge-box {
    width: 11.2mm;
    height: 11.2mm;
    border-radius: 2.2mm;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'JetBrains Mono', monospace;
    font-size: 9.5pt;
    font-weight: 800;
    color: #FFFFFF;
  }
  .ref-badge-box.is-drive { background: linear-gradient(135deg, #15803D 0%, #166534 100%); }
  .ref-badge-box.is-gh { background: linear-gradient(135deg, #27272A 0%, #09090B 100%); }
  .ref-badge-box.is-vercel { background: linear-gradient(135deg, #B91C1C 0%, #7F1D1D 100%); }
  .ref-badge-box.is-bensu { background: linear-gradient(135deg, #EA580C 0%, #B45309 100%); }
  .ref-item-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 3mm;
    margin-bottom: 0.6mm;
  }
  .ref-item-name {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 10pt;
    font-weight: 800;
    color: var(--ink);
  }
  .ref-item-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.6pt;
    font-weight: 700;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  .ref-item-desc {
    font-size: 7.5pt;
    color: #4A4038;
    line-height: 1.35;
    margin-bottom: 0.9mm;
  }
  .ref-item-url {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7pt;
    color: #1D4ED8;
    text-decoration: underline;
    word-break: break-all;
    display: block;
    background: #F6F8FC;
    border: 0.5pt solid #DCE4F5;
    border-radius: 1.2mm;
    padding: 1mm 2mm;
  }
  .branch-grid-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2.5mm;
  }
  .branch-mini {
    background: #FFFFFF;
    border: 0.7pt solid var(--line);
    border-top: 2pt solid var(--leaf);
    border-radius: 2mm;
    padding: 2.4mm 2.8mm;
  }
  .branch-mini strong {
    display: block;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 8.1pt;
    color: var(--ink);
    margin-bottom: 0.6mm;
  }
  .branch-mini span {
    display: block;
    font-size: 6.9pt;
    color: var(--muted);
    line-height: 1.32;
  }

  /* ======== COVER DEPAN ACCENT & GROUND SHADOW ======== */
  .cf-top-stripe {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2.8mm;
    background: linear-gradient(90deg, var(--crimson-dark) 0%, var(--crimson) 45%, var(--ember) 78%, var(--gold) 100%);
    z-index: 6;
  }
  .cf-floor-shadow {
    position: absolute;
    left: 8%;
    right: 8%;
    bottom: -2.2mm;
    height: 7mm;
    border-radius: 999px;
    background: radial-gradient(ellipse at center, rgba(30, 25, 21, 0.22) 0%, rgba(30, 25, 21, 0) 72%);
    z-index: 1;
    pointer-events: none;
  }

  /* ======== COVER PENUTUP (PAGE 15 — ULTRA-CLEAN TWO LOGOS ONLY) ======== */
  .cover-back {
    background: #FFFFFF;
    justify-content: space-between;
  }
  .cb-top-stripe {
    height: 2.4mm;
    width: 100%;
    background: linear-gradient(90deg, var(--crimson-dark) 0%, var(--crimson) 48%, var(--ember) 80%, var(--gold) 100%);
    flex-shrink: 0;
  }
  .cb-center {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20mm 16mm;
  }
  .cb-logos {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14mm;
  }
  .cb-logo-card {
    width: 56mm;
    height: 56mm;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2mm;
  }
  .cb-logo-card img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }
  .cb-logo-divider {
    width: 0.9pt;
    height: 36mm;
    background: linear-gradient(180deg, rgba(214, 200, 182, 0) 0%, #CFC0AD 22%, #CFC0AD 78%, rgba(214, 200, 182, 0) 100%);
    flex-shrink: 0;
  }
  .cb-bottom-band {
    width: 100%;
    background: linear-gradient(90deg, var(--crimson-dark) 0%, var(--crimson) 55%, #991B1B 100%);
    color: #FFFFFF;
    padding: 4.5mm 14mm;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4mm;
    flex-shrink: 0;
  }
  .cb-band-main {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 8.6pt;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #FFFFFF;
  }
  .cb-band-copy {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.4pt;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.88);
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
  <div class="cf-top-stripe" aria-hidden="true"></div>
  <img class="cf-watermark" src="${assets.shotBerandaDataUri}" alt="" aria-hidden="true" />
  <svg class="cf-swirl" viewBox="0 0 300 300" aria-hidden="true">
    <circle cx="195" cy="95" r="122" fill="none" stroke="rgba(185,28,28,0.10)" stroke-width="34" />
    <circle cx="195" cy="95" r="70" fill="none" stroke="rgba(217,119,6,0.09)" stroke-width="18" />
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
      Penyusun: ${escapeHtml(MANUAL_BOOK_AUTHOR.name)} · NIM ${escapeHtml(MANUAL_BOOK_AUTHOR.nim)} · Edisi 2027
    </p>
  </div>

  <div class="cf-devices" aria-hidden="true">
    <div class="cf-floor-shadow"></div>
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

<!-- ==================== HALAMAN 2: IDENTITAS PENULIS (KHUSUS 1 HALAMAN SEBELUM DAFTAR ISI) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <div class="author-page-wrap">
    <div class="author-hero-logos">
      <div class="author-logo-box">
        <img src="${assets.logoDataUri}" alt="Logo Ayam Ceria Geprek Aja" />
      </div>
      <div style="width:0.8pt;height:18mm;background:#D6C7B4;" aria-hidden="true"></div>
      <div class="author-logo-box">
        <img src="${assets.ushLogoDataUri}" alt="Logo Universitas Sugeng Hartono" />
      </div>
    </div>

    <div class="author-kicker">DOKUMENTASI RESMI APLIKASI WEB KULINER</div>
    <h1 class="author-heading">IDENTITAS PENULIS</h1>
    <p class="author-subhead">Penyusun Manual Book Website Kuliner Geprek Aja · Edisi 2027</p>

    <div class="author-card">
      <div class="author-row">
        <div class="author-label">NAMA PENULIS</div>
        <div>
          <div class="author-value">${escapeHtml(MANUAL_BOOK_AUTHOR.name)}</div>
          <div class="author-value-sub">NIM ${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}</div>
        </div>
      </div>

      <div class="author-row">
        <div class="author-label">PERGURUAN TINGGI</div>
        <div>
          <div class="author-value">${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</div>
        </div>
      </div>

      <div class="author-row">
        <div class="author-label">PRODI &amp; FAKULTAS</div>
        <div>
          <div class="author-value">${escapeHtml(MANUAL_BOOK_AUTHOR.prodiFakultas)}</div>
        </div>
      </div>
    </div>

    <div class="author-foot-note">
      Website Proyek: ${escapeHtml(MANUAL_BOOK_AUTHOR.vercelUrl)}
    </div>
  </div>
  ${renderBookFooter('ii')}
</section>

<!-- ==================== HALAMAN 3: DAFTAR ISI ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <div class="toc-wrap">
    <div class="toc-head-center">
      <div class="toc-kicker">NAVIGASI DOKUMEN</div>
      <h1>DAFTAR ISI</h1>
      <p>Buku Panduan Website Kuliner Geprek Aja · 15 Halaman</p>
    </div>

    <div class="toc-group-label">
      <span>Bagian 1 · Identitas, Proposal Bisnis &amp; Galeri Menu</span>
      <span class="toc-group-count">HAL 01–06</span>
    </div>
    ${tocPart1
      .map(
        (c) => `
    <div class="toc-item-row">
      <span class="toc-item-num">${escapeHtml(c.number)}</span>
      <span class="toc-item-title">${escapeHtml(c.title)}</span>
      <span class="toc-item-dots" aria-hidden="true"></span>
      <span class="toc-item-pg">${String(c.page).padStart(2, '0')}</span>
    </div>`
      )
      .join('')}

    <div class="toc-group-label is-green">
      <span>Bagian 2 · Panduan Fitur &amp; Halaman Website (Disertai Panah Interaksi)</span>
      <span class="toc-group-count">HAL 07–13</span>
    </div>
    ${tocPart2
      .map(
        (c) => `
    <div class="toc-item-row">
      <span class="toc-item-num">${escapeHtml(c.number)}</span>
      <span class="toc-item-title">${escapeHtml(c.title)}</span>
      <span class="toc-item-dots" aria-hidden="true"></span>
      <span class="toc-item-pg">${String(c.page).padStart(2, '0')}</span>
    </div>`
      )
      .join('')}

    <div class="toc-group-label is-navy">
      <span>Bagian 3 · Tabel Referensi &amp; Cover Penutup</span>
      <span class="toc-group-count">HAL 14–15</span>
    </div>
    ${tocPart3
      .map(
        (c) => `
    <div class="toc-item-row">
      <span class="toc-item-num">${escapeHtml(c.number)}</span>
      <span class="toc-item-title">${escapeHtml(c.title)}</span>
      <span class="toc-item-dots" aria-hidden="true"></span>
      <span class="toc-item-pg">${String(c.page).padStart(2, '0')}</span>
    </div>`
      )
      .join('')}

    <div class="toc-bottom-note">
      <div>
        <strong>Panduan Visual</strong>
        Tanda panah merah bernomor merujuk langsung pada tombol dan area fitur di tangkapan layar.
      </div>
      <div>
        <strong>Cakupan Sistem</strong>
        5 halaman web responsif (desktop, tablet, ponsel) terhubung QRIS dan WhatsApp cabang.
      </div>
      <div>
        <strong>Edisi Dokumen</strong>
        Disusun oleh ${escapeHtml(MANUAL_BOOK_AUTHOR.name)} (${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}) · 2027.
      </div>
    </div>
  </div>
  ${renderBookFooter('iii')}
</section>

<!-- ==================== HALAMAN 4: PROPOSAL BISNIS — PROFIL USAHA, LATAR BELAKANG & ANALISIS PASAR ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:3mm;">
    <div>
      <h2 class="sec-title">Proposal Bisnis: <span class="red">Profil Usaha</span> &amp; Analisis Pasar</h2>
      <p class="sec-intro">
        Dokumen proposal pengembangan digital Website Kuliner <strong>Geprek Aja</strong> yang merangkum latar belakang permasalahan operasional, proposisi nilai bisnis, jangkauan layanan tiga cabang Wonogiri, serta pemetaan segmen pasar sasaran.
      </p>
    </div>

    <div class="clean-card" style="padding:3mm 3.8mm;">
      <h3 class="sub-head"><span class="tag-num">1</span> Latar Belakang &amp; Profil Bisnis (Executive Summary)</h3>
      <p style="font-size:8pt;color:#2E2620;line-height:1.48;margin-bottom:2mm;">
        <strong>Geprek Aja merupakan</strong> usaha kuliner modern spesialis <em>Ayam Geprek &amp; Sambal Ulek Cobek Segar</em> yang melayani konsumen di tiga lokasi strategis Kabupaten Wonogiri, yakni <strong>Wonogiri Kota (Pusat)</strong>, <strong>Selogiri</strong>, dan <strong>Baturetno</strong>. Dalam operasional harian sebelum digitalisasi, gerai menghadapi kepadatan antrean kasir pada jam makan siang, kekeliruan pencatatan kombinasi tingkat kepedasan Level 0–5, kurangnya transparansi estimasi anggaran pesanan rombongan Nasi Kotak untuk panitia acara, serta belum adanya alur pencatatan keluhan pelanggan yang seragam antar cabang.
      </p>
      <p style="font-size:8pt;color:#2E2620;line-height:1.48;margin-bottom:2.6mm;">
        Sebagai solusi terintegrasi, proposal proyek ini menghadirkan platform aplikasi web responsif yang menyatukan etalase <strong>${totalMenuCount} menu</strong> beserta rentang harga transparan, kustomisasi potongan ayam, pilihan <em>Nasi Putih</em> atau <em>Nasi Daun Jeruk Wangi</em>, pembayaran non-tunai <strong>QRIS Dinamis Nasional</strong>, kalkulator katering 10–500 kotak otomatis diskon bertingkat, reservasi meja keluarga ramah anak, serta pelaporan komplain terstruktur langsung menuju WhatsApp Customer Service resmi (<strong>0838-2184-6574</strong>).
      </p>
      <div class="prop-kpi-strip">
        <div class="prop-kpi-box">
          <div class="prop-kpi-val">3 Cabang</div>
          <div class="prop-kpi-lbl">Wonogiri Kota, Selogiri &amp; Baturetno</div>
        </div>
        <div class="prop-kpi-box">
          <div class="prop-kpi-val">${totalMenuCount} Menu</div>
          <div class="prop-kpi-lbl">4 Kategori + 3 Paket Nasi Kotak</div>
        </div>
        <div class="prop-kpi-box">
          <div class="prop-kpi-val">10–12 Mnt</div>
          <div class="prop-kpi-lbl">Estimasi Saji Takeaway Web</div>
        </div>
        <div class="prop-kpi-box">
          <div class="prop-kpi-val">1×24 Jam</div>
          <div class="prop-kpi-lbl">Garansi Respon CS 0838-2184-6574</div>
        </div>
      </div>
    </div>

    <div class="clean-card" style="padding:3mm 3.8mm;">
      <h3 class="sub-head"><span class="tag-num">2</span> Market (Target Pasar &amp; Segmentasi Bisnis)</h3>
      <p style="font-size:7.8pt;color:#362E28;line-height:1.42;margin-bottom:2.2mm;">
        Penentuan segmen pasar dirancang menyesuaikan karakter demografis Kabupaten Wonogiri agar konversi transaksi berjalan optimal baik untuk kunjungan makan di tempat (<em>dine-in</em>), pesan-ambil cepat (<em>takeaway</em>), maupun pesanan katering skala besar:
      </p>
      <div class="grid-2" style="gap:2.6mm;">
        <div class="clean-tint" style="padding:2.6mm 3.2mm;border-left:2.6pt solid #B91C1C;background:#FDF7F6;">
          <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#B91C1C;">SEGMEN 01 · PELAJAR &amp; MAHASISWA <span style="color:#7F1D1D;">(15–23 TH)</span></div>
          <p style="font-size:7.4pt;color:#2E2620;margin-top:0.8mm;line-height:1.38;">
            Menyasar siswa SMA/SMK dan mahasiswa di sekitar Alun-Alun Wonogiri maupun kampus. Ditawarkan <strong>Paket Pelajar Rp15.000</strong> (syarat KTM/Kartu Pelajar), Mie Goreng Geprek, sambal pedas Lv.3–5, akses Wi-Fi gratis, serta pembayaran praktis QRIS/E-Wallet tanpa uang kembalian.
          </p>
        </div>
        <div class="clean-tint" style="padding:2.6mm 3.2mm;border-left:2.6pt solid #166534;background:#F3FAF5;">
          <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#166534;">SEGMEN 02 · KELUARGA &amp; ANAK <span style="color:#14532D;">(5–12 &amp; 26–45 TH)</span></div>
          <p style="font-size:7.4pt;color:#2E2620;margin-top:0.8mm;line-height:1.38;">
            Keluarga muda membutuhkan sajian aman tanpa pedas (<strong>Level 0 Original</strong>), Ayam Karage tanpa tulang, Dimsum Kukus, dan Es Milo. Website menyediakan halaman <strong>Reservasi Meja</strong> khusus zona keluarga lengkap kursi balita (<em>high chair</em>) dan bebas uang muka di bawah 10 tamu.
          </p>
        </div>
        <div class="clean-tint" style="padding:2.6mm 3.2mm;border-left:2.6pt solid #EA580C;background:#FFF8F1;">
          <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#C2410C;">SEGMEN 03 · PEKERJA &amp; UMKM <span style="color:#9A3412;">(22–50 TH)</span></div>
          <p style="font-size:7.4pt;color:#2E2620;margin-top:0.8mm;line-height:1.38;">
            Karyawan perkantoran dan pelaku niaga yang memiliki waktu istirahat terbatas pukul 12:00–13:00 WIB. Melalui fitur pesan-ambil web serta opsi <strong>Nasi Daun Jeruk Wangi</strong>, pesanan siap diambil hangat dalam 10–12 menit tanpa menunggu antrean kasir konvensional.
          </p>
        </div>
        <div class="clean-tint" style="padding:2.6mm 3.2mm;border-left:2.6pt solid #1B2B4B;background:#F3F6FB;">
          <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#1B2B4B;">SEGMEN 04 · PANITIA &amp; INSTANSI <span style="color:#1E3A5F;">(20–55 TH)</span></div>
          <p style="font-size:7.4pt;color:#2E2620;margin-top:0.8mm;line-height:1.38;">
            Panitia pengajian, rapat dinas, arisan, dan studi wisata membutuhkan kejelasan harga sebelum pengajuan anggaran. Fitur <strong>Kalkulator Nasi Kotak</strong> langsung menghitung biaya 10–500 kotak lengkap diskon volume otomatis dan menerbitkan rincian pesan ke WhatsApp dapur cabang.
          </p>
        </div>
      </div>

      <div style="margin-top:2.4mm;padding-top:2mm;border-top:0.6pt dashed #DFD2C3;">
        <div class="font-mono" style="font-size:6.5pt;font-weight:700;color:#574D45;letter-spacing:0.06em;margin-bottom:1.4mm;">SEGMENTASI BERDASARKAN UMUR (RENTANG USIA PELANGGAN)</div>
        <div class="prop-kpi-strip" style="gap:2mm;">
          <div class="prop-kpi-box" style="padding:1.6mm 1.8mm;background:#F3FAF5;border-color:#CBE6D3;">
            <div class="prop-kpi-val" style="font-size:8.6pt;color:#166534;">5–12 Tahun</div>
            <div class="prop-kpi-lbl" style="font-size:6pt;">Anak-anak · Lv.0, Karage, Dimsum &amp; Es Milo</div>
          </div>
          <div class="prop-kpi-box" style="padding:1.6mm 1.8mm;background:#FDF7F6;border-color:#F0D3D0;">
            <div class="prop-kpi-val" style="font-size:8.6pt;color:#B91C1C;">13–23 Tahun</div>
            <div class="prop-kpi-lbl" style="font-size:6pt;">Remaja &amp; Mahasiswa · Paket Pelajar, Pedas Lv.3–5</div>
          </div>
          <div class="prop-kpi-box" style="padding:1.6mm 1.8mm;background:#FFF8F1;border-color:#F4D8BA;">
            <div class="prop-kpi-val" style="font-size:8.6pt;color:#C2410C;">24–40 Tahun</div>
            <div class="prop-kpi-lbl" style="font-size:6pt;">Dewasa Muda &amp; Pekerja · Takeaway, Nasi Daun Jeruk</div>
          </div>
          <div class="prop-kpi-box" style="padding:1.6mm 1.8mm;background:#F3F6FB;border-color:#D0DBE8;">
            <div class="prop-kpi-val" style="font-size:8.6pt;color:#1B2B4B;">41–55+ Tahun</div>
            <div class="prop-kpi-lbl" style="font-size:6pt;">Orang Tua &amp; Senior · Lv.0–2, Dine-In &amp; Nasi Box</div>
          </div>
        </div>
      </div>
    </div>

    <div class="clean-card" style="padding:2.8mm 3.6mm;background:#FFFDF9;">
      <h3 class="sub-head" style="margin-bottom:1.6mm;font-size:9.8pt;"><span class="tag-num">&#9733;</span> Keunggulan Kompetitif (Competitive Value Proposition)</h3>
      <div class="tips-grid" style="gap:2.6mm;">
        <div class="clean-tint" style="padding:2.2mm 2.6mm;">
          <div class="tip-label" style="color:#B91C1C;font-size:7.8pt;">Sambal Ulek Dadakan</div>
          <p class="tip-text" style="font-size:7.1pt;">Diulek segar di cobek batu per pesanan dengan pilihan Lv.0–Lv.5 agar kualitas rasa dan aroma konsisten di semua cabang.</p>
        </div>
        <div class="clean-tint" style="padding:2.2mm 2.6mm;">
          <div class="tip-label" style="color:#166534;font-size:7.8pt;">4 Metode Bayar &amp; Peta</div>
          <p class="tip-text" style="font-size:7.1pt;">QRIS Dinamis EMVCo, E-Wallet, VA Bank, hingga Tunai Kasir dalam 1 layar lengkap navigasi satelit 3 outlet Wonogiri.</p>
        </div>
        <div class="clean-tint" style="padding:2.2mm 2.6mm;">
          <div class="tip-label" style="color:#1B2B4B;font-size:7.8pt;">Kendali Mutu Pasca-Beli</div>
          <p class="tip-text" style="font-size:7.1pt;">Formulir komplain teks bertiket <code>CS-*</code> langsung ke CS WhatsApp menjaga kepercayaan serta mendorong <em>repeat order</em>.</p>
        </div>
      </div>
    </div>
  </main>
  ${renderBookFooter('4')}
</section>

<!-- ==================== HALAMAN 5: PROPOSAL STRATEGI PRICING, PAYMENT PLAN, SISTEM & GOAL PROJECT ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:2.6mm;">
    <div>
      <h2 class="sec-title">Proposal Bisnis: <span class="red">Pricing, Sistem</span> &amp; Goal Project</h2>
      <p class="sec-intro">
        Uraian rencana komersial mengenai strategi penetapan harga (<em>pricing model</em>), alur penyelesaian pembayaran, arsitektur sistem informasi aplikasi, serta indikator pencapaian tujuan proyek.
      </p>
    </div>

    <div class="clean-card" style="padding:2.6mm 3.4mm;">
      <h3 class="sub-head" style="margin-bottom:1mm;"><span class="tag-num">3</span> Harga (Pricing Structure &amp; Strategi Margin)</h3>
      <p style="font-size:7.6pt;color:#2E2620;line-height:1.4;margin-bottom:1.6mm;">
        Strategi harga disusun memakai pendekatan <em>Value-Based &amp; Tiered Bundling</em>: menawarkan harga masuk ekonomis untuk memacu volume kunjungan harian, lalu meningkatkan nilai transaksi rata-rata (<em>Average Order Value</em>) lewat paket kombinasi hemat Rp4.000–Rp5.000, opsi <em>upsell</em> sambal/nasi, dan diskon grosir katering.
      </p>
      <table class="book-tbl compact">
        <thead>
          <tr>
            <th style="width:24%;">Lapisan Harga (Tier)</th>
            <th style="width:26%;">Rentang Harga</th>
            <th style="width:50%;">Strategi Bisnis &amp; Peran Komersial</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="cat-text">Entry &amp; Penarik Trafik</td>
            <td class="price-cell">Rp5.000 – Rp15.000</td>
            <td>Minuman dasar (Le Minerale, Es Teh) &amp; Paket Pelajar (kartu KTM/Pelajar) guna menjaga arus pelanggan harian.</td>
          </tr>
          <tr>
            <td class="cat-text">Core Menu &amp; Add-ons</td>
            <td class="price-cell">Rp12.000 – Rp26.000</td>
            <td>Tulang punggung margin utama dari ${ayamItems.length} Ayam Geprek (Lv.0–4 gratis) &amp; ${olahanItems.length} Olahan tanpa tulang; Lv.5 tambah Rp2.000.</td>
          </tr>
          <tr>
            <td class="cat-text">Bundling &amp; Upsell Nasi</td>
            <td class="price-cell">Rp25.000 – Rp52.000</td>
            <td>Paket Duo &amp; Promo hemat mendorong pembelian porsi lengkap plus upgrade Nasi Daun Jeruk (+Rp3.000/pesanan).</td>
          </tr>
          <tr>
            <td class="cat-text">B2B Nasi Kotak Acara</td>
            <td class="price-cell">Rp20.000 – Rp28.000/box</td>
            <td>Diskon otomatis <strong>5%</strong> (≥50 kotak) dan <strong>10%</strong> (≥100 kotak) mengikat omzet pesanan besar instansi &amp; acara.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="clean-card" style="padding:2.6mm 3.4mm;">
      <h3 class="sub-head" style="margin-bottom:1mm;"><span class="tag-num">4</span> Plan Pembayaran (Payment Plan &amp; Rekonsiliasi)</h3>
      <table class="book-tbl compact">
        <thead>
          <tr>
            <th style="width:24%;">Metode Pembayaran</th>
            <th style="width:42%;">Mekanisme Teknis pada Aplikasi</th>
            <th style="width:34%;">Bukti &amp; Penyelesaian</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>QRIS Dinamis EMVCo</strong></td>
            <td>Menyusun string standar QR Indonesia sesuai nominal akhir + ongkir secara instan.</td>
            <td>Timer aktif 15 menit, tombol Unduh QRIS &amp; kirim konfirmasi WA.</td>
          </tr>
          <tr>
            <td><strong>E-Wallet Terpadu</strong></td>
            <td>Mendukung GoPay, OVO, DANA &amp; ShopeePay tujuan nomor merchant <span class="font-mono">083821846574</span>.</td>
            <td>Salin nomor 1 klik + teruskan bukti transfer via WhatsApp.</td>
          </tr>
          <tr>
            <td><strong>Virtual Account Bank</strong></td>
            <td>Pembuatan nomor rekening virtual otomatis untuk transfer BCA, BRI, Mandiri &amp; BNI.</td>
            <td>Verifikasi kode pembayaran otomatis tanpa antre konfirmasi manual.</td>
          </tr>
          <tr>
            <td><strong>Bayar Tunai di Kasir</strong></td>
            <td>Menerbitkan tiket voucher <span class="font-mono">GPA-YYMMDD-XXXX</span> berikut barcode Code-39.</td>
            <td>Pelanggan menunjukkan barcode saat membayar tunai di outlet.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="clean-card" style="padding:2.6mm 3.4mm;">
      <h3 class="sub-head" style="margin-bottom:1mm;"><span class="tag-num">5</span> Jenis Sistem (System Type &amp; Architecture)</h3>
      <p style="font-size:7.6pt;color:#2E2620;line-height:1.4;margin-bottom:1.8mm;">
        Sistem dibangun sebagai <strong>E-Commerce Food Ordering, Event Catering Estimator &amp; Customer Care Web Application</strong> dengan arsitektur <em>Single Page Application (SPA)</em> berbasis React 19, TypeScript, dan Tailwind CSS. Seluruh komputasi harga, CRC-16 QRIS, diskon Nasi Box, serta draf pesan WhatsApp dieksekusi deterministik di sisi klien agar cepat bahkan pada jaringan seluler standar, lalu dihosting di CDN Vercel beserta opsi paket HTML <em>offline</em>.
      </p>
      <svg viewBox="0 0 700 60" style="width:100%;height:auto;display:block;" role="img" aria-label="Diagram Arsitektur Sistem Website Geprek Aja">
        <rect x="2" y="3" width="206" height="54" rx="6" fill="#FAF6F0" stroke="#D4C3AE" stroke-width="1.2"/>
        <text x="14" y="18" font-family="JetBrains Mono" font-size="7.5" font-weight="700" fill="#B91C1C">LAPISAN ANTARMUKA (SPA)</text>
        <text x="14" y="34" font-family="Bricolage Grotesque" font-size="10.8" font-weight="800" fill="#1E1915">React 19 + Tailwind CSS</text>
        <text x="14" y="48" font-family="Plus Jakarta Sans" font-size="7.8" fill="#574D45">5 Rute Hash · 2 Video HD · Room Tour</text>

        <path d="M214 30 H242 M235 24 L243 30 L235 36" stroke="#B91C1C" stroke-width="2" fill="none" stroke-linecap="round"/>

        <rect x="248" y="3" width="206" height="54" rx="6" fill="#1E1915"/>
        <text x="260" y="18" font-family="JetBrains Mono" font-size="7.5" font-weight="700" fill="#FDBA74">MODUL LOGIKA BISNIS</text>
        <text x="260" y="34" font-family="Bricolage Grotesque" font-size="10.8" font-weight="800" fill="#FFFFFF">TypeScript Teruji Unit</text>
        <text x="260" y="48" font-family="JetBrains Mono" font-size="7.2" fill="#E5D9C8">order · qris · promo · reservasi · cs</text>

        <path d="M460 30 H488 M481 24 L489 30 L481 36" stroke="#166534" stroke-width="2" fill="none" stroke-linecap="round"/>

        <rect x="494" y="3" width="204" height="54" rx="6" fill="#ECFDF5" stroke="#86EFAC" stroke-width="1.2"/>
        <text x="506" y="18" font-family="JetBrains Mono" font-size="7.5" font-weight="700" fill="#166534">EKSEKUSI OPERASIONAL</text>
        <text x="506" y="34" font-family="Bricolage Grotesque" font-size="10.8" font-weight="800" fill="#1E1915">QRIS + WhatsApp Cabang</text>
        <text x="506" y="48" font-family="Plus Jakarta Sans" font-size="7.8" fill="#166534">Live Vercel &amp; Paket Offline HTML</text>
      </svg>
    </div>

    <div class="clean-card" style="padding:2.6mm 3.4mm;">
      <h3 class="sub-head" style="margin-bottom:1mm;"><span class="tag-num">6</span> Goal Project (Tujuan Project &amp; Indikator Keberhasilan)</h3>
      <table class="book-tbl compact">
        <thead>
          <tr>
            <th style="width:6%;">No</th>
            <th style="width:31%;">Tujuan Strategis Proyek</th>
            <th style="width:63%;">Target Terukur &amp; Dampak Operasional</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="font-mono"><strong>01</strong></td>
            <td><strong>Efisiensi Antrean Outlet</strong></td>
            <td>Memangkas waktu pencatatan kasir karena rincian ayam, level pedas, dan opsi nasi sudah terkunci dari HP pelanggan.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>02</strong></td>
            <td><strong>Standarisasi Katalog &amp; Harga</strong></td>
            <td>Menyajikan kejelasan rentang harga per kategori hingga spesifikasi detail ${totalMenuCount} produk agar keputusan beli berlangsung cepat.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>03</strong></td>
            <td><strong>Akselerasi Transaksi Cashless</strong></td>
            <td>Menyediakan QRIS Dinamis EMVCo, E-Wallet, dan Virtual Account sehingga rekonsiliasi omzet kasir menjadi lebih rapi.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>04</strong></td>
            <td><strong>Pertumbuhan Pesanan Rombongan</strong></td>
            <td>Kalkulator Nasi Kotak (10–500 kotak) dan booking meja online mempermudah panitia acara mengonfirmasi jadwal dapur H-1.</td>
          </tr>
          <tr>
            <td class="font-mono"><strong>05</strong></td>
            <td><strong>Kendali Mutu &amp; Kepuasan CS</strong></td>
            <td>Jalur komplain teks terstruktur bernomor tiket <span class="font-mono">CS-*</span> memastikan setiap keluhan ditindaklanjuti CS maks. 1×24 jam.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
  ${renderBookFooter('5')}
</section>

<!-- ==================== HALAMAN 6: GALERI VISUAL 30 MENU LENGKAP & PILIHAN NASI ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:2.6mm;">
    <div>
      <h2 class="sec-title">Galeri Visual <span class="red">${totalMenuCount} Menu Lengkap</span> &amp; Opsi Nasi</h2>
      <p class="sec-intro" style="font-size:7.8pt;line-height:1.34;">
        Seluruh foto produk asli pada katalog <code>#/menu</code>: <strong>${ayamItems.length} Ayam Geprek</strong>, <strong>${paketItems.length} Menu Paket</strong>, <strong>${olahanItems.length} Olahan &amp; Add-ons</strong>, <strong>${minumanItems.length} Minuman</strong>, serta <strong>2 pilihan nasi</strong>.
      </p>
    </div>

    <div class="menu-photo-grid">
      ${assets.menuGalleryPhotos
        .map(
          (item) => `
      <div class="mp-card">
        <div class="mp-img-wrap">
          <img src="${item.dataUri}" alt="${escapeHtml(item.name)}" />
        </div>
        <div class="mp-body">
          <span class="mp-name">${escapeHtml(item.name)}</span>
          <span class="mp-price">${escapeHtml(formatRpCompact(item.price))}</span>
        </div>
      </div>`
        )
        .join('')}

      <div class="mp-card is-rice">
        <div class="mp-img-wrap">
          <img src="${assets.nasiPutihDataUri}" alt="Nasi Putih Pulen" />
        </div>
        <div class="mp-body">
          <span class="mp-name">Nasi Putih Pulen</span>
          <span class="mp-price is-rice">Rp0</span>
        </div>
      </div>

      <div class="mp-card is-rice">
        <div class="mp-img-wrap">
          <img src="${assets.nasiDaunJerukDataUri}" alt="Nasi Daun Jeruk Wangi" />
        </div>
        <div class="mp-body">
          <span class="mp-name">Nasi Daun Jeruk Wangi</span>
          <span class="mp-price is-rice">+Rp3.000</span>
        </div>
      </div>
    </div>
  </main>
  ${renderBookFooter('6')}
</section>

<!-- ==================== HALAMAN 7: PANDUAN HOME / BERANDA & VIDEO IKLAN PROFIL ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:2.5mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Home / Beranda &amp; Video Profil</span> (#/beranda)</h2>
      <p class="sec-intro" style="font-size:8pt;line-height:1.36;">
        Halaman <code>#/beranda</code> menampilkan navigasi 5 menu, penguji pedas <strong>Lv.0–Lv.5</strong>, maskot Ayam Ceria, serta <strong>Video Iklan Profil 01:30 HD</strong> berisi produk &amp; harga, filosofi logo, visi-misi, dan layanan ramah.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotBerandaDataUri,
      'geprek-aja-wonogiri.vercel.app/#/beranda · Tampilan Halaman Home',
      'Tampilan Halaman Home / Beranda Website Geprek Aja',
      berandaCallouts,
      126
    )}

    ${renderLegend(berandaCallouts, 2, { heading: 'Keterangan Gambar — Beranda Atas:', compact: true })}

    ${renderAnnotatedShot(
      assets.shotBerandaVideoDataUri,
      'geprek-aja-wonogiri.vercel.app/#/beranda · Video Iklan Profil 01:30 HD 720p',
      'Pemutar Video Iklan Profil Geprek Aja 01:30 di Halaman Beranda',
      berandaVideoCallouts,
      126
    )}

    ${renderLegend(berandaVideoCallouts, 3, { heading: 'Keterangan Gambar — Video Profil:', compact: true })}
  </main>
  ${renderBookFooter('7')}
</section>

<!-- ==================== HALAMAN 8: PANDUAN HALAMAN SHOP / ALL MENU (#/MENU) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:3.4mm;">
    <div>
      <h2 class="sec-title">Panduan Halaman <span class="red">Shop &amp; All Menu ${totalMenuCount} Produk</span> (#/menu)</h2>
      <p class="sec-intro">
        Halaman Shop (<code>#/menu</code>) merupakan pusat pemesanan online tempat pelanggan menyaring kategori sajian, mengambil paket bundling promo hemat, hingga menyesuaikan potongan ayam, sambal Level 0–5, dan pilihan nasi.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotMenuDataUri,
      `geprek-aja-wonogiri.vercel.app/#/menu · Halaman Shop (${totalMenuCount} Produk)`,
      'Tampilan Halaman Shop / Menu Website Geprek Aja',
      shopCallouts,
      148
    )}

    ${renderLegend(shopCallouts, 3, { heading: 'Keterangan Gambar (Horizontal):' })}

    ${renderQuickTips(
      'Tips Belanja Cepat di Halaman All Menu',
      [
        { label: 'Filter Cepat Kategori', text: 'Gunakan tab Ayam Geprek, Paket, Olahan, atau Minuman untuk langsung menemukan sajian favorit.' },
        { label: 'Paket Promo Hemat', text: 'Tombol Ambil Promo otomatis memasukkan bundling hemat Rp4.000–Rp5.000 ke keranjang belanja.' },
        { label: 'Atur Level 0–5 & Nasi', text: 'Klik kartu menu untuk memilih potongan ayam, sambal Level 0–5, add-on ekstra, dan Nasi Daun Jeruk.' },
      ],
      'crimson'
    )}
  </main>
  ${renderBookFooter('8')}
</section>

<!-- ==================== HALAMAN 9: PANDUAN FORMULIR PESAN CEPAT KATALOG ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:3.4mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Formulir Pesan Cepat</span> (#/menu)</h2>
      <p class="sec-intro">
        Formulir <strong>Pesan Cepat Langsung dari Katalog</strong> terintegrasi di bagian bawah <code>#/menu</code> sehingga pelanggan bisa langsung memilih menu, mengatur porsi &amp; level sambal, lalu menambah ke keranjang atau kirim WA.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotQuickOrderDataUri,
      'geprek-aja-wonogiri.vercel.app/#/menu#pesan-cepat-katalog · Form Pesan Cepat',
      'Tampilan Formulir Pesan Cepat di Halaman Katalog',
      quickOrderCallouts,
      146
    )}

    ${renderLegend(quickOrderCallouts, 2)}

    ${renderQuickTips(
      'Kelebihan Fitur Pesan Cepat Katalog',
      [
        { label: 'Hitung Estimasi Otomatis', text: 'Subtotal langsung berubah saat jumlah porsi atau pilihan level pedas (Lv.5 +Rp2.000) diganti.' },
        { label: 'Terpisah dari Halaman CS', text: 'Dipindahkan ke Katalog agar halaman Contact Us murni fokus melayani komplain dan pertanyaan.' },
        { label: 'Dua Opsi Checkout', text: 'Simpan ke keranjang untuk bayar QRIS, atau langsung kirim pesan terformat ke WhatsApp cabang.' },
      ],
      'ember'
    )}
  </main>
  ${renderBookFooter('9')}
</section>

<!-- ==================== HALAMAN 10: PANDUAN PEMBAYARAN QRIS ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:3.4mm;">
    <div>
      <h2 class="sec-title">Panduan Keranjang &amp; <span class="red">Pembayaran QRIS</span> (#/menu)</h2>
      <p class="sec-intro">
        Setelah membuka keranjang, menekan <strong>Lanjut ke Pembayaran Digital</strong>, dan mengisi data penerima dengan validasi ketat, layar menampilkan kode <strong>Scan QRIS Standar Nasional</strong> lengkap dengan referensi, timer, dan tombol unduh QR.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotQrisDataUri,
      'geprek-aja-wonogiri.vercel.app/#/menu · Scan QRIS Standar Nasional',
      'Tampilan Modal Scan QRIS Standar Nasional dengan Kode QR Asli',
      qrisCallouts,
      144
    )}

    ${renderLegend(qrisCallouts, 2)}

    ${renderQuickTips(
      'Tips Keamanan & Konfirmasi Pembayaran QRIS',
      [
        { label: 'Periksa NMID & Batas Waktu', text: 'Pastikan nama merchant GEPREK AJA sesuai dan selesaikan pindai sebelum timer 15 menit berakhir.' },
        { label: 'Unduh dari Satu Perangkat', text: 'Jika membuka web dari HP, tekan Simpan QRIS lalu unggah gambar QR ke aplikasi e-wallet/bank.' },
        { label: 'Kirim Bukti ke WhatsApp', text: 'Tekan tombol hijau Kirim Bukti agar dapur cabang langsung memproses pesanan Anda tanpa antre.' },
      ],
      'leaf'
    )}
  </main>
  ${renderBookFooter('10')}
</section>

<!-- ==================== HALAMAN 11: PANDUAN GALERI, KEMASAN NASI BOX & ESTIMASI ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:2.6mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Galeri, Nasi Box &amp; Estimasi</span> (#/promo)</h2>
      <p class="sec-intro" style="font-size:8pt;line-height:1.36;">
        Halaman <code>#/promo</code> menyatukan galeri foto signature geprek, kemasan <strong>Box Kraft Cetak resmi</strong> untuk rombongan, serta kalkulator estimasi otomatis untuk <strong>10–500 kotak</strong> lengkap diskon 5% &amp; 10%.
      </p>
    </div>

    <div class="dual-shot-row">
      ${renderAnnotatedShot(
        assets.shotPromoVideoDataUri,
        '#/promo · Galeri Sajian Signature',
        'Galeri Foto Hidangan Signature di Halaman Promo',
        promoShowcaseCallouts,
        89
      )}
      ${renderAnnotatedShot(
        assets.shotNasiBoxGalleryDataUri,
        '#/promo · Kemasan Box & Combo',
        'Galeri Kemasan Nasi Box Kraft dan Paket Combo',
        nasiBoxGalleryCallouts,
        89
      )}
    </div>

    ${renderAnnotatedShot(
      assets.shotNasiBoxFormDataUri,
      'geprek-aja-wonogiri.vercel.app/#/promo · Kalkulator Simulasi Nasi Box (10–500 Box)',
      'Formulir Simulasi & Kirim Pesanan Nasi Box Lebar Penuh 100%',
      nasiBoxFormCallouts,
      126
    )}

    ${renderLegend(
      [...promoShowcaseCallouts, ...nasiBoxGalleryCallouts, ...nasiBoxFormCallouts],
      3,
      { heading: 'Keterangan Gambar — Galeri & Nasi Box:', compact: true }
    )}

    ${renderQuickTips(
      'Panduan Cepat Pesan Nasi Box Acara',
      [
        { label: 'Preview Foto Real-Time', text: 'Klik Box Hemat, Box Mozza, atau Box Komplit untuk membandingkan isi dan harga.' },
        { label: 'Diskon Volume Otomatis', text: 'Potongan 5% (≥50 kotak) dan 10% (≥100 kotak) langsung dihitung tanpa kode promo.' },
        { label: 'Jadwal Minimal H-1', text: 'Isi cabang dapur, nama pemesan, dan tanggal acara lalu kirim lewat WhatsApp.' },
      ],
      'leaf'
    )}
  </main>
  ${renderBookFooter('11')}
</section>

<!-- ==================== HALAMAN 12: PANDUAN ROOM TOUR & FORMULIR RESERVASI MEJA ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:2.5mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Room Tour &amp; Reservasi Meja</span> (#/reservasi)</h2>
      <p class="sec-intro" style="font-size:8pt;line-height:1.36;">
        Halaman <code>#/reservasi</code> menampilkan <strong>Video Room Tour Autoplay HD</strong> suasana outlet Wonogiri diikuti formulir booking <strong>1–60 orang</strong> bebas DP (&lt;10 tamu) yang menerbitkan kode <code>RSV-*</code>.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotReservasiRoomTourDataUri,
      'geprek-aja-wonogiri.vercel.app/#/reservasi · Video Room Tour Autoplay HD',
      'Video Room Tour Suasana Outlet sebelum Booking Meja',
      reservasiRoomTourCallouts,
      122
    )}

    ${renderLegend(reservasiRoomTourCallouts, 2, { heading: 'Keterangan Gambar — Room Tour:', compact: true })}

    ${renderAnnotatedShot(
      assets.shotReservasiFormDataUri,
      'geprek-aja-wonogiri.vercel.app/#/reservasi · Formulir Booking Meja Dine-In',
      'Formulir Reservasi Meja Lebar Penuh dengan Pilihan Zona Meja',
      reservasiFormCallouts,
      122
    )}

    ${renderLegend(reservasiFormCallouts, 2, { heading: 'Keterangan Gambar — Formulir Reservasi:', compact: true })}
  </main>
  ${renderBookFooter('12')}
</section>

<!-- ==================== HALAMAN 13: PANDUAN CONTACT US & KOMPLAIN MULTI-TOPIK ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:3.4mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Contact Us &amp; Komplain</span> (#/contact)</h2>
      <p class="sec-intro">
        Halaman <code>#/contact</code> menyediakan formulir pengaduan penuh 100% dengan <strong>4 tab topik opsional</strong> (Komplain Resto, Tanya Menu, Saran Layanan, Nasi Kotak) yang dapat dikirim sekaligus dalam satu pesan ber-tiket <code>CS-MMDD-XXXX</code> ke WhatsApp CS resmi.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotContactDataUri,
      'geprek-aja-wonogiri.vercel.app/#/contact · Formulir Komplain Multi-Topik CS',
      'Tampilan Halaman Contact Us dan Formulir Komplain Multi-Topik',
      contactCallouts,
      144
    )}

    ${renderLegend(contactCallouts, 2)}

    ${renderQuickTips(
      'Validasi Identitas & Alur Tindak Lanjut CS',
      [
        { label: 'Validasi Ketat & Error Merah', text: 'Nama hanya huruf & simbol (tanpa angka), No. HP wajib angka (0–9), serta format email aktif.' },
        { label: '4 Tab Opsional Gabungan', text: 'Pindah tab tidak menghapus data; seluruh tab yang diisi otomatis digabung dalam 1 pesan WA.' },
        { label: 'Garansi Respon 1×24 Jam', text: 'Tiket diteruskan ke WhatsApp 0838-2184-6574 untuk tindak lanjut, refund, atau evaluasi staf.' },
      ],
      'crimson'
    )}
  </main>
  ${renderBookFooter('13')}
</section>

<!-- ==================== HALAMAN 14: TABEL REFERENSI RESMI ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:3.6mm;">
    <div>
      <h2 class="sec-title">Tabel <span class="red">Referensi Resmi</span> Proyek</h2>
      <p class="sec-intro">
        Daftar tautan referensi resmi proyek Website Kuliner Geprek Aja yang dapat diakses untuk pengujian aplikasi web, peninjauan kode sumber, serta pengunduhan dokumen Manual Book.
      </p>
    </div>

    <div class="prop-kpi-strip">
      <div class="prop-kpi-box" style="border-top-color:#B91C1C;">
        <div class="prop-kpi-val">5 Rute</div>
        <div class="prop-kpi-lbl">Beranda, Menu, Promo, Reservasi &amp; CS</div>
      </div>
      <div class="prop-kpi-box" style="border-top-color:#EA580C;">
        <div class="prop-kpi-val" style="color:#C2410C;">${totalMenuCount} Menu</div>
        <div class="prop-kpi-lbl">4 Kategori + 3 Paket Nasi Box Acara</div>
      </div>
      <div class="prop-kpi-box" style="border-top-color:#166534;">
        <div class="prop-kpi-val" style="color:#166534;">3 Cabang</div>
        <div class="prop-kpi-lbl">Wonogiri Kota, Selogiri &amp; Baturetno</div>
      </div>
      <div class="prop-kpi-box" style="border-top-color:#1B2B4B;">
        <div class="prop-kpi-val" style="color:#1B2B4B;">Lv.0–5</div>
        <div class="prop-kpi-lbl">Tingkat Pedas Sambal Ulek Segar</div>
      </div>
    </div>

    <div class="clean-card" style="padding:3.4mm 4mm;">
      <h3 class="sub-head" style="margin-bottom:2.4mm;font-size:10.4pt;"><span class="tag-num">R</span> Tautan Referensi Resmi Proyek</h3>
      <div class="ref-card-list">
        <div class="ref-item-card">
          <div class="ref-badge-box is-drive">GD</div>
          <div>
            <div class="ref-item-head">
              <span class="ref-item-name">01. Google Drive Manual Book</span>
              <span class="ref-item-tag">Arsip Dokumen PDF</span>
            </div>
            <div class="ref-item-desc">Folder penyimpanan arsip dokumen PDF Manual Book beserta lampiran dokumentasi proyek Website Geprek Aja.</div>
            <a class="ref-item-url" href="${escapeHtml(MANUAL_BOOK_AUTHOR.googleDriveUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.googleDriveUrl)}</a>
          </div>
        </div>

        <div class="ref-item-card">
          <div class="ref-badge-box is-gh">GH</div>
          <div>
            <div class="ref-item-head">
              <span class="ref-item-name">02. GitHub Repository</span>
              <span class="ref-item-tag">Kode Sumber Proyek</span>
            </div>
            <div class="ref-item-desc">Repositori kode sumber lengkap Website Geprek Aja berbasis React 19, TypeScript, Tailwind CSS &amp; pengujian unit.</div>
            <a class="ref-item-url" href="${escapeHtml(MANUAL_BOOK_AUTHOR.githubUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.githubUrl)}</a>
          </div>
        </div>

        <div class="ref-item-card">
          <div class="ref-badge-box is-vercel">VC</div>
          <div>
            <div class="ref-item-head">
              <span class="ref-item-name">03. Vercel Live Website</span>
              <span class="ref-item-tag">Rilis Produksi Online</span>
            </div>
            <div class="ref-item-desc">Alamat rilis produksi aplikasi web Website Geprek Aja yang aktif dan siap diakses langsung dari desktop maupun ponsel.</div>
            <a class="ref-item-url" href="${escapeHtml(MANUAL_BOOK_AUTHOR.vercelUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.vercelUrl)}</a>
          </div>
        </div>

        <div class="ref-item-card">
          <div class="ref-badge-box is-bensu">GB</div>
          <div>
            <div class="ref-item-head">
              <span class="ref-item-name">04. Geprek Bensu (Referensi Kuliner)</span>
              <span class="ref-item-tag">Referensi Brand &amp; Web</span>
            </div>
            <div class="ref-item-desc">Website resmi jaringan kuliner ayam geprek nasional yang menjadi referensi konsep produk, kategori menu, serta strategi pemasaran digital Geprek Aja.</div>
            <a class="ref-item-url" href="${escapeHtml(MANUAL_BOOK_AUTHOR.geprekBensuUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.geprekBensuUrl)}</a>
          </div>
        </div>
      </div>
    </div>

    <div class="clean-tint" style="padding:2.8mm 3.8mm;">
      <h3 class="sub-head" style="margin-bottom:1.8mm;font-size:9.8pt;"><span class="tag-num">&#10003;</span> Ringkasan Spesifikasi Teknis &amp; Operasional</h3>
      <table class="book-tbl" style="font-size:7.7pt;">
        <tbody>
          <tr>
            <td style="width:31%;padding:1.7mm 2.2mm;"><strong>Jumlah Halaman Web</strong></td>
            <td style="padding:1.7mm 2.2mm;">5 Rute Utama (<code>#/beranda</code>, <code>#/menu</code>, <code>#/promo</code>, <code>#/reservasi</code>, <code>#/contact</code>)</td>
          </tr>
          <tr>
            <td style="padding:1.7mm 2.2mm;"><strong>Teknologi Aplikasi</strong></td>
            <td style="padding:1.7mm 2.2mm;">React 19 · TypeScript · Tailwind CSS · Vite · QRIS EMVCo Dinamis · Room Tour Outlet</td>
          </tr>
          <tr>
            <td style="padding:1.7mm 2.2mm;"><strong>Total Katalog Sajian</strong></td>
            <td style="padding:1.7mm 2.2mm;">${totalMenuCount} Menu Kuliner (${ayamItems.length} Ayam Geprek, ${paketItems.length} Paket Hemat, ${olahanItems.length} Olahan/Add-ons, ${minumanItems.length} Minuman) + Level Pedas Lv.0–Lv.5</td>
          </tr>
          <tr>
            <td style="padding:1.7mm 2.2mm;"><strong>Kanal Layanan Pelanggan</strong></td>
            <td style="padding:1.7mm 2.2mm;">WhatsApp Resmi <span class="font-mono">${escapeHtml(MANUAL_BOOK_AUTHOR.whatsappDisplay)}</span> · Instagram ${escapeHtml(MANUAL_BOOK_AUTHOR.instagram)} · TikTok ${escapeHtml(MANUAL_BOOK_AUTHOR.tiktok)}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div>
      <div class="branch-grid-3">
        <div class="branch-mini">
          <strong>Cabang Wonogiri Kota (Pusat)</strong>
          <span>Jl. Jend. Sudirman No. 88 (Depan Alun-Alun Giri Krida Bakti), Wonogiri · 10:00–22:00 WIB</span>
        </div>
        <div class="branch-mini">
          <strong>Cabang Selogiri Wonogiri</strong>
          <span>Area strategis Selogiri · Dine-in AC, Takeaway kilat &amp; pesan antar · 10:00–22:00 WIB</span>
        </div>
        <div class="branch-mini">
          <strong>Cabang Baturetno Wonogiri</strong>
          <span>Kawasan Baturetno · Kursi anak, musholla bersih &amp; parkir luas · 10:00–22:00 WIB</span>
        </div>
      </div>
    </div>
  </main>
  ${renderBookFooter('14')}
</section>

<!-- ==================== HALAMAN 15: COVER PENUTUP (HANYA LOGO GEPREK AJA & LOGO USH) ==================== -->
<section class="book-page cover-back">
  <div class="cb-top-stripe" aria-hidden="true"></div>

  <div class="cb-center">
    <div class="cb-logos">
      <div class="cb-logo-card">
        <img src="${assets.logoDataUri}" alt="Logo Ayam Ceria Geprek Aja" />
      </div>
      <div class="cb-logo-divider" aria-hidden="true"></div>
      <div class="cb-logo-card">
        <img src="${assets.ushLogoDataUri}" alt="Logo Universitas Sugeng Hartono" />
      </div>
    </div>
  </div>

  <footer class="cb-bottom-band">
    <div class="cb-band-main">BUKU PANDUAN WEBSITE GEPREK AJA</div>
    <div class="cb-band-copy">${escapeHtml(MANUAL_BOOK_AUTHOR.copyright)}</div>
  </footer>
</section>

</body>
</html>`;
}

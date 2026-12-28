import { MENU_ITEMS } from '../data/menuData';

export const MANUAL_BOOK_AUTHOR = {
  name: 'TRIO MARSUKIYANTO',
  nim: '062502035',
  university: 'UNIVERSITAS SUGENG HARTONO',
  prodiFakultas: 'DIGITAL BUSINESS FAKULTAS HUKUM BISNIS DAN TEKNOLOGI',
  edition: 'Edisi Buku Panduan 20 Halaman · 2027',
  copyright: 'Copyright Universitas Sugeng Hartono @ 2027',
  whatsappDisplay: '0838-2184-6574',
  vaNumber: '083821846574',
  instagram: '@geprek_aja.id',
  tiktok: '@geprek_aja',
  vercelUrl: 'https://geprek-aja.vercel.app/',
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
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Sistem',
    title: 'Cover Depan: Manual Book Website Geprek Aja',
    page: 1,
  },
  {
    number: '02',
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Sistem',
    title: 'Identitas Penulis & Program Studi',
    page: 2,
  },
  {
    number: '03',
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Sistem',
    title: 'Daftar Isi Buku Panduan',
    page: 3,
  },
  {
    number: '04',
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Sistem',
    title: 'Segmentasi Pelanggan (Umur & Pekerjaan)',
    page: 4,
  },
  {
    number: '05',
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Sistem',
    title: 'Kategori Menu & Rentang Harga (Bagian 1: Geprek & Ala Carte)',
    page: 5,
  },
  {
    number: '06',
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Sistem',
    title: 'Kategori Menu & Rentang Harga (Bagian 2: Paket, Minuman & Box)',
    page: 6,
  },
  {
    number: '07',
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Sistem',
    title: 'Plan Pembayaran & Jenis Sistem (Arsitektur SPA)',
    page: 7,
  },
  {
    number: '08',
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Sistem',
    title: 'Goal Project — Visi, Misi & Maskot Ayam Ceria',
    page: 8,
  },
  {
    number: '09',
    section: 'Bagian 2 · Panduan Interaktif Halaman Website (1 Tampilan / Halaman)',
    title: 'Beranda Atas & Penguji Level Pedas (#/beranda)',
    page: 9,
  },
  {
    number: '10',
    section: 'Bagian 2 · Panduan Interaktif Halaman Website (1 Tampilan / Halaman)',
    title: 'Video Iklan Profil 01:30 HD (#/beranda)',
    page: 10,
  },
  {
    number: '11',
    section: 'Bagian 2 · Panduan Interaktif Halaman Website (1 Tampilan / Halaman)',
    title: 'Halaman Menu & Filter Kategori (#/menu)',
    page: 11,
  },
  {
    number: '12',
    section: 'Bagian 2 · Panduan Interaktif Halaman Website (1 Tampilan / Halaman)',
    title: 'Formulir Paket Rombongan & Ala Carte Tanpa Nasi (#/menu)',
    page: 12,
  },
  {
    number: '13',
    section: 'Bagian 2 · Panduan Interaktif Halaman Website (1 Tampilan / Halaman)',
    title: 'Formulir Checkout dengan Email Aktif Wajib Valid (#/menu)',
    page: 13,
  },
  {
    number: '14',
    section: 'Bagian 2 · Panduan Interaktif Halaman Website (1 Tampilan / Halaman)',
    title: 'Pembayaran Scan QRIS Standar Nasional (#/menu)',
    page: 14,
  },
  {
    number: '15',
    section: 'Bagian 2 · Panduan Interaktif Halaman Website (1 Tampilan / Halaman)',
    title: 'Kemasan Box Kraft & Bundling Rombongan (#/promo)',
    page: 15,
  },
  {
    number: '16',
    section: 'Bagian 2 · Panduan Interaktif Halaman Website (1 Tampilan / Halaman)',
    title: 'Video Room Tour Suasana Outlet (#/reservasi)',
    page: 16,
  },
  {
    number: '17',
    section: 'Bagian 2 · Panduan Interaktif Halaman Website (1 Tampilan / Halaman)',
    title: 'Formulir Booking Meja Dine-In (#/reservasi)',
    page: 17,
  },
  {
    number: '18',
    section: 'Bagian 2 · Panduan Interaktif Halaman Website (1 Tampilan / Halaman)',
    title: 'Contact Us & Pengaduan Multi-Topik (#/contact)',
    page: 18,
  },
  {
    number: '19',
    section: 'Bagian 3 · Referensi Resmi & Cover Penutup',
    title: 'Tabel Referensi Resmi (Drive, GitHub & Vercel)',
    page: 19,
  },
  {
    number: '20',
    section: 'Bagian 3 · Referensi Resmi & Cover Penutup',
    title: 'Cover Penutup & Copyright Universitas Sugeng Hartono @ 2027',
    page: 20,
  },
];

export interface MenuGalleryPhoto {
  id: string;
  name: string;
  category: string;
  price: number;
  dataUri: string;
}

export interface CategoryThumbPhoto {
  label: string;
  price: string;
  dataUri: string;
}

export interface CategoryShowcasePhotos {
  geprek: CategoryThumbPhoto[];
  alaCarteCuts: CategoryThumbPhoto[];
  olahan: CategoryThumbPhoto[];
  paket: CategoryThumbPhoto[];
  minuman: CategoryThumbPhoto[];
  nasiBox: CategoryThumbPhoto[];
}

export interface ManualBookAssets {
  logoDataUri: string;
  ushLogoDataUri: string;
  mascotWavingDataUri?: string;
  shotBerandaDataUri: string;
  shotBerandaVideoDataUri: string;
  shotMenuDataUri: string;
  shotQuickOrderDataUri: string;
  shotCheckoutEmailDataUri?: string;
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
  categoryShowcasePhotos?: CategoryShowcasePhotos;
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
  widthMm = 172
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
            fill="rgba(220,38,38,0.05)" stroke="#FFFFFF" stroke-width="7" />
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
  <figure class="shot-frame" style="width:${widthMm}mm;margin:0 auto;">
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

/** Always stacks legend items vertically (menurun), never side-by-side. */
function renderVerticalLegend(
  callouts: CalloutMarker[],
  heading = 'Keterangan Gambar:'
): string {
  return `
  <div class="legend-block">
    <div class="legend-heading">${escapeHtml(heading)}</div>
    <div class="legend-list">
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

function renderCategoryBand(opts: {
  num: string;
  accent: string;
  tint: string;
  border: string;
  title: string;
  badgeText: string;
  priceRange: string;
  description: string;
  itemsLine: string;
  photos: CategoryThumbPhoto[];
  photoCols: 2 | 3 | 4;
}): string {
  return `
  <div class="cat-band" style="border-left-color:${opts.accent};background:${opts.tint};border-color:${opts.border};">
    <div class="cat-band-top">
      <div class="cat-band-head">
        <span class="cat-num" style="background:${opts.accent};">${escapeHtml(opts.num)}</span>
        <div>
          <h3 class="cat-title">${escapeHtml(opts.title)}</h3>
          <div class="cat-meta">${escapeHtml(opts.badgeText)}</div>
        </div>
      </div>
      <div class="cat-price" style="color:${opts.accent};border-color:${opts.border};">${escapeHtml(opts.priceRange)}</div>
    </div>
    <div class="cat-photos is-cols-${opts.photoCols}">
      ${opts.photos
        .map(
          (p) => `
      <div class="cat-photo-card">
        <div class="cat-photo-wrap">
          <img src="${p.dataUri}" alt="${escapeHtml(p.label)}" />
        </div>
        <div class="cat-photo-cap">
          <span class="cp-name">${escapeHtml(p.label)}</span>
          <span class="cp-price" style="color:${opts.accent};">${escapeHtml(p.price)}</span>
        </div>
      </div>`
        )
        .join('')}
    </div>
    <p class="cat-desc">${opts.description}</p>
    <div class="cat-items-line">${opts.itemsLine}</div>
  </div>`;
}

export function buildManualBookHtml(assets: ManualBookAssets): string {
  const ayamItems = MENU_ITEMS.filter((m) => m.category === 'ayam');
  const paketItems = MENU_ITEMS.filter((m) => m.category === 'paket');
  const olahanItems = MENU_ITEMS.filter((m) => m.category === 'olahan');
  const alaCarteCutItems = olahanItems.filter((m) => m.id.startsWith('alacarte-'));
  const snackOlahanItems = olahanItems.filter((m) => !m.id.startsWith('alacarte-'));
  const minumanItems = MENU_ITEMS.filter((m) => m.category === 'minuman');
  const totalMenuCount = MENU_ITEMS.length;

  const formatRange = (items: typeof MENU_ITEMS): string => {
    const prices = items.map((m) => m.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return min === max
      ? formatRpCompact(min)
      : `${formatRpCompact(min)} – ${formatRpCompact(max)}`;
  };

  const fallbackShowcase: CategoryShowcasePhotos = {
    geprek: [{ label: 'Menu Geprek', price: formatRange(ayamItems), dataUri: assets.catAyamDataUri }],
    alaCarteCuts: alaCarteCutItems.map((m) => ({
      label: m.name.replace(' (Ala Carte)', ''),
      price: formatRpCompact(m.price),
      dataUri: assets.catOlahanDataUri,
    })),
    olahan: [{ label: 'Olahan & Camilan', price: formatRange(snackOlahanItems), dataUri: assets.catOlahanDataUri }],
    paket: [{ label: 'Paket Rombongan', price: formatRange(paketItems), dataUri: assets.catPaketDataUri }],
    minuman: [{ label: 'Minuman Segar', price: formatRange(minumanItems), dataUri: assets.catMinumanDataUri }],
    nasiBox: [{ label: 'Nasi Box Acara', price: 'Rp20.000 – Rp28.000', dataUri: assets.catNasiBoxDataUri }],
  };
  const show = assets.categoryShowcasePhotos ?? fallbackShowcase;

  const tocPart1 = MANUAL_BOOK_CHAPTERS.slice(0, 8);
  const tocPart2 = MANUAL_BOOK_CHAPTERS.slice(8, 18);
  const tocPart3 = MANUAL_BOOK_CHAPTERS.slice(18);

  const host = MANUAL_BOOK_AUTHOR.vercelUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  // Exact DOM-measured callout coordinates (1440×900 viewport)
  const berandaCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 478, y: 15, w: 476, h: 42 },
      arrowFrom: { x: 716, y: 108 },
      arrowTo: { x: 716, y: 63 },
      title: 'Bilah Navigasi Utama',
      detail: 'Tautan cepat menuju Beranda, Menu, Galeri & Promo, Reservasi Meja, dan Contact Us.',
    },
    {
      num: 2,
      box: { x: 177, y: 520, w: 514, h: 42 },
      arrowFrom: { x: 106, y: 541 },
      arrowTo: { x: 169, y: 541 },
      title: 'Penguji Level Pedas (Lv.0–Lv.5)',
      detail: 'Pilih level untuk meninjau profil kepedasan sebelum masuk ke halaman pemesanan.',
    },
    {
      num: 3,
      box: { x: 162, y: 631, w: 230, h: 60 },
      arrowFrom: { x: 277, y: 760 },
      arrowTo: { x: 277, y: 699 },
      title: 'Tombol Pesan Menu Sekarang',
      detail: 'Membuka katalog interaktif; di sebelahnya tersedia pintasan WhatsApp resmi.',
    },
    {
      num: 4,
      box: { x: 755, y: 140, w: 502, h: 144 },
      arrowFrom: { x: 1338, y: 212 },
      arrowTo: { x: 1265, y: 212 },
      title: 'Kartu Sapaan Maskot Ayam Ceria',
      detail: 'Menampilkan sapaan interaktif beserta tombol Sapa Lagi di atas foto outlet Wonogiri.',
    },
  ];

  const berandaVideoCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 1005, y: 151, w: 209, h: 52 },
      arrowFrom: { x: 1316, y: 177 },
      arrowTo: { x: 1222, y: 177 },
      title: `Tombol Lihat Semua ${totalMenuCount} Menu`,
      detail: 'Tautan langsung dari bagian video profil menuju seluruh katalog makanan & minuman.',
    },
    {
      num: 2,
      box: { x: 227, y: 216, w: 986, h: 560 },
      arrowFrom: { x: 108, y: 496 },
      arrowTo: { x: 219, y: 496 },
      title: 'Layar Video Iklan Profil 01:30 HD',
      detail: 'Menayangkan menu unggulan, harga, identitas brand, serta layanan cabang dalam format 720p.',
    },
    {
      num: 3,
      box: { x: 840, y: 793, w: 349, h: 46 },
      arrowFrom: { x: 1314, y: 816 },
      arrowTo: { x: 1197, y: 816 },
      title: 'Kontrol Putar, Suara & Layar Penuh',
      detail: 'Mengatur jeda tayangan, mengaktifkan audio narasi, dan memperbesar video ke fullscreen.',
    },
  ];

  const shopCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 739, y: 145, w: 539, h: 54 },
      arrowFrom: { x: 632, y: 172 },
      arrowTo: { x: 731, y: 172 },
      title: 'Tab Filter Kategori Produk',
      detail: 'Menyaring daftar ke Semua Menu, Menu Geprek, Ala Carte, Paket Rombongan, atau Minuman.',
    },
    {
      num: 2,
      box: { x: 393, y: 521, w: 130, h: 44 },
      arrowFrom: { x: 320, y: 543 },
      arrowTo: { x: 385, y: 543 },
      title: 'Tombol Ambil Promo',
      detail: 'Menambahkan bundling hemat harian langsung ke keranjang dalam satu kali klik.',
    },
    {
      num: 3,
      box: { x: 187, y: 590, w: 1066, h: 296 },
      arrowFrom: { x: 104, y: 738 },
      arrowTo: { x: 179, y: 738 },
      title: 'Banner Bundling Ayam Utuh 1 Ekor',
      detail: 'Kartu unggulan paket sharing keluarga 4–5 orang lengkap pilihan level pedas dan minuman.',
    },
  ];

  const groupOrderCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 654, y: 180, w: 591, h: 74 },
      arrowFrom: { x: 1334, y: 217 },
      arrowTo: { x: 1253, y: 217 },
      title: 'Pilihan Preset Paket Nasi Box',
      detail: 'Klik Box Hemat, Box Mozza, atau Box Komplit untuk memperbarui foto dan tarif otomatis.',
    },
    {
      num: 2,
      box: { x: 195, y: 360, w: 345, h: 42 },
      arrowFrom: { x: 108, y: 381 },
      arrowTo: { x: 187, y: 381 },
      title: 'Pintasan Jumlah Kotak (10–500)',
      detail: 'Pilih 20/30/50/100 box atau ketik angka manual; potongan volume otomatis diterapkan.',
    },
    {
      num: 3,
      box: { x: 195, y: 616, w: 1050, h: 134 },
      arrowFrom: { x: 108, y: 683 },
      arrowTo: { x: 187, y: 683 },
      title: 'Tambahan Potongan Ayam Ala Carte',
      detail: 'Atur kuantitas Sayap, Paha Bawah, Paha Atas, atau Dada satuan melalui tombol − dan +.',
    },
    {
      num: 4,
      box: { x: 195, y: 762, w: 1050, h: 109 },
      arrowFrom: { x: 1334, y: 816 },
      arrowTo: { x: 1253, y: 816 },
      title: 'Estimasi Total & Tombol Pesan Rombongan',
      detail: 'Menjumlahkan biaya box dan tambahan ayam secara langsung lalu membuka pesan WhatsApp.',
    },
  ];

  const checkoutEmailCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 478, y: 324, w: 484, h: 180 },
      arrowFrom: { x: 386, y: 414 },
      arrowTo: { x: 470, y: 414 },
      title: 'Nama Pemesan & Nomor WhatsApp',
      detail: 'Kolom wajib dengan validasi huruf tanpa angka untuk nama dan 9–15 digit nomor aktif.',
    },
    {
      num: 2,
      box: { x: 478, y: 528, w: 484, h: 80 },
      arrowFrom: { x: 1060, y: 568 },
      arrowTo: { x: 970, y: 568 },
      title: 'Alamat Email Aktif Wajib Valid',
      detail: 'Sistem menolak format tidak valid agar rincian bukti pesanan terkirim ke email yang benar.',
    },
    {
      num: 3,
      box: { x: 478, y: 740, w: 484, h: 78 },
      arrowFrom: { x: 386, y: 779 },
      arrowTo: { x: 470, y: 779 },
      title: 'Pilihan Metode Pembayaran',
      detail: 'Tersedia QRIS Instan, E-Wallet Langsung, Virtual Account Bank, dan Bayar Tunai di Kasir.',
    },
  ];

  const qrisCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 894, y: 148, w: 54, h: 35 },
      arrowFrom: { x: 1046, y: 165 },
      arrowTo: { x: 956, y: 165 },
      title: 'Batas Waktu Transaksi 15 Menit',
      detail: 'Hitung mundur otomatis agar nominal pembayaran QRIS dinamis selalu sesuai pesanan.',
    },
    {
      num: 2,
      box: { x: 580, y: 210, w: 282, h: 446 },
      arrowFrom: { x: 474, y: 433 },
      arrowTo: { x: 572, y: 433 },
      title: 'Kartu QRIS Standar Nasional',
      detail: 'Berisi identitas GEPREK AJA, NMID resmi, kode QR unik, serta nomor referensi TRX-*.',
    },
    {
      num: 3,
      box: { x: 800, y: 690, w: 129, h: 40 },
      arrowFrom: { x: 1046, y: 710 },
      arrowTo: { x: 937, y: 710 },
      title: 'Tombol Kirim Bukti ke WhatsApp',
      detail: 'Mengirim ringkasan transaksi dan bukti pembayaran langsung ke admin cabang tujuan.',
    },
    {
      num: 4,
      box: { x: 800, y: 749, w: 129, h: 40 },
      arrowFrom: { x: 1046, y: 769 },
      arrowTo: { x: 937, y: 769 },
      title: 'Tombol Simpan QRIS',
      detail: 'Mengunduh gambar QR ke galeri ponsel sehingga bisa dipindai dari satu perangkat.',
    },
  ];

  const promoCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 195, y: 76, w: 780, h: 48 },
      arrowFrom: { x: 1076, y: 100 },
      arrowTo: { x: 983, y: 100 },
      title: 'Tajuk Kemasan & Bundling Acara',
      detail: 'Menjelaskan konsep penyajian acara untuk 4–20 orang tanpa mengulang katalog satuan.',
    },
    {
      num: 2,
      box: { x: 194, y: 214, w: 1052, h: 380 },
      arrowFrom: { x: 104, y: 404 },
      arrowTo: { x: 186, y: 404 },
      title: 'Tiga Kartu Foto Kemasan Resmi',
      detail: 'Box kraft cetak berlabel halal, isi nasi putih higienis, dan tampilan paket sharing acara.',
    },
    {
      num: 3,
      box: { x: 194, y: 686, w: 1052, h: 204 },
      arrowFrom: { x: 1336, y: 788 },
      arrowTo: { x: 1254, y: 788 },
      title: 'Area Pilihan Paket Bundling Siap Pesan',
      detail: 'Menampilkan paket rombongan 4–6 orang dengan tombol tambah keranjang atau pesan cepat.',
    },
  ];

  const reservasiRoomTourCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 1025, y: 169, w: 224, h: 52 },
      arrowFrom: { x: 1336, y: 195 },
      arrowTo: { x: 1257, y: 195 },
      title: 'Pintasan Booking Meja Sekarang',
      detail: 'Langsung menggulir halaman menuju formulir reservasi di bawah pemutar video.',
    },
    {
      num: 2,
      box: { x: 192, y: 247, w: 1056, h: 599 },
      arrowFrom: { x: 102, y: 546 },
      arrowTo: { x: 184, y: 546 },
      title: 'Video Room Tour Suasana Outlet',
      detail: 'Memperlihatkan interior ber-AC, area keluarga, dan keramahan staf sebelum memilih meja.',
    },
  ];

  const reservasiFormCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 195, y: 168, w: 1050, h: 76 },
      arrowFrom: { x: 104, y: 206 },
      arrowTo: { x: 187, y: 206 },
      title: 'Identitas, Tanggal & Jumlah Tamu',
      detail: 'Isian pemesan untuk kapasitas 1–60 orang lengkap tombol pintasan 2, 4, 8, dan 15 tamu.',
    },
    {
      num: 2,
      box: { x: 195, y: 276, w: 1050, h: 50 },
      arrowFrom: { x: 1336, y: 301 },
      arrowTo: { x: 1253, y: 301 },
      title: 'Slot Jam Kedatangan',
      detail: 'Pilihan waktu 11:00–20:30 WIB dengan toleransi keterlambatan meja 20 menit.',
    },
    {
      num: 3,
      box: { x: 195, y: 358, w: 1050, h: 93 },
      arrowFrom: { x: 104, y: 404 },
      arrowTo: { x: 187, y: 404 },
      title: 'Pilihan Area & Fasilitas Meja',
      detail: 'Kursi Anak Keluarga, Sofa Booth AC, Area Rombongan, atau Dekat Musholla.',
    },
    {
      num: 4,
      box: { x: 195, y: 569, w: 1050, h: 60 },
      arrowFrom: { x: 1336, y: 599 },
      arrowTo: { x: 1253, y: 599 },
      title: 'Konfirmasi Booking Meja',
      detail: 'Menerbitkan kode reservasi RSV-* bebas DP (<10 orang) dan draf konfirmasi WhatsApp.',
    },
  ];

  const contactCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 216, y: 141, w: 1008, h: 96 },
      arrowFrom: { x: 118, y: 189 },
      arrowTo: { x: 208, y: 189 },
      title: 'Identitas Pelanggan',
      detail: 'Nama wajib huruf tanpa angka, email opsional, dan nomor WhatsApp khusus digit 0–9.',
    },
    {
      num: 2,
      box: { x: 216, y: 243, w: 1008, h: 74 },
      arrowFrom: { x: 1324, y: 280 },
      arrowTo: { x: 1232, y: 280 },
      title: 'Pilih Cabang & Penilaian Bintang',
      detail: 'Menentukan lokasi cabang terkait dan skor pengalaman layanan dari bintang 1 hingga 5.',
    },
    {
      num: 3,
      box: { x: 195, y: 379, w: 1050, h: 75 },
      arrowFrom: { x: 104, y: 416 },
      arrowTo: { x: 187, y: 416 },
      title: 'Empat Tab Topik Layanan Opsional',
      detail: 'Berpindah antara Komplain Resto, Tanya Menu, Saran, dan Nasi Kotak tanpa menghapus isian.',
    },
    {
      num: 4,
      box: { x: 216, y: 492, w: 1008, h: 332 },
      arrowFrom: { x: 1324, y: 658 },
      arrowTo: { x: 1232, y: 658 },
      title: 'Daftar Produk yang Dikeluhkan',
      detail: 'Saring per kategori lalu centang satu atau lebih menu sebelum mengirim tiket CS-*.',
    },
  ];

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<title>Manual Book Website Geprek Aja — ${escapeHtml(MANUAL_BOOK_AUTHOR.name)} (${escapeHtml(MANUAL_BOOK_AUTHOR.nim)})</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
<style>
  @page {
    size: A4 portrait;
    margin: 0;
  }

  :root {
    --paper: #FFFFFF;
    --cream: #FAF7F2;
    --cream-2: #F4EDE2;
    --ink: #1E1915;
    --body: #362E28;
    --muted: #6C6055;
    --border: #E5D9C8;
    --crimson: #B91C1C;
    --crimson-deep: #8E1414;
    --ember: #EA580C;
    --amber: #D97706;
    --leaf: #166534;
    --navy: #1B2B4B;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  body {
    font-family: 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif;
    color: var(--body);
    background: #E5E7EB;
    font-size: 9pt;
    line-height: 1.48;
  }

  .book-page {
    position: relative;
    width: 210mm;
    height: 297mm;
    overflow: hidden;
    background: var(--paper);
    page-break-after: always;
    break-after: page;
    display: flex;
    flex-direction: column;
  }

  .book-page:last-of-type {
    page-break-after: auto;
    break-after: auto;
  }

  /* ======== TOP & BOTTOM BOOK CHROME ======== */
  .book-top-header {
    padding: 9mm 14mm 3mm;
    text-align: center;
    flex-shrink: 0;
  }
  .bth-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 11.2pt;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: var(--ink);
    text-transform: uppercase;
  }
  .bth-rule {
    margin-top: 2.8mm;
    height: 4.5pt;
    border-radius: 99px;
    background: linear-gradient(90deg, #B91C1C 0%, #EA580C 52%, #D97706 100%);
  }

  .corner-quarter {
    position: absolute;
    right: -13mm;
    bottom: 8.5mm;
    width: 24mm;
    height: 24mm;
    border-radius: 99px;
    background: #D97706;
    z-index: 2;
  }

  .book-bottom-bar {
    position: relative;
    z-index: 3;
    margin-top: auto;
    height: 14mm;
    padding: 0 14mm;
    background: linear-gradient(90deg, #8E1414 0%, #B91C1C 55%, #991B1B 100%);
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 8.5pt;
    font-weight: 700;
    flex-shrink: 0;
  }
  .bbb-side { opacity: 0.94; font-weight: 600; font-size: 8.2pt; letter-spacing: 0.02em; }
  .bbb-page {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 10.6pt;
    font-weight: 800;
    background: rgba(255, 255, 255, 0.14);
    border: 0.7pt solid rgba(255, 255, 255, 0.25);
    padding: 0.8mm 3.4mm;
    border-radius: 99px;
    letter-spacing: 0.04em;
  }

  .page-content {
    position: relative;
    z-index: 3;
    padding: 3.5mm 14mm 4mm;
    display: flex;
    flex-direction: column;
    gap: 3.6mm;
    flex: 1;
    min-height: 0;
  }

  /* ======== TYPOGRAPHY HELPERS ======== */
  .sec-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 15.5pt;
    font-weight: 800;
    line-height: 1.12;
    color: var(--ink);
    text-transform: uppercase;
    letter-spacing: -0.01em;
  }
  .sec-title .red { color: var(--crimson); }
  .sec-intro {
    font-size: 8.4pt;
    line-height: 1.46;
    color: #463C34;
    margin-top: 1.2mm;
  }
  .sub-head {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 10.6pt;
    font-weight: 800;
    color: var(--crimson);
    margin-bottom: 1.8mm;
    display: flex;
    align-items: center;
    gap: 2mm;
  }
  .sub-head .tag-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 5.2mm;
    height: 5.2mm;
    border-radius: 1.2mm;
    background: var(--ink);
    color: #FFFFFF;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.4pt;
    font-weight: 700;
    flex-shrink: 0;
  }
  .clean-card {
    background: #FFFFFF;
    border: 0.75pt solid var(--border);
    border-radius: 2.4mm;
    padding: 3.4mm 4mm;
  }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; }
  .font-mono { font-family: 'JetBrains Mono', monospace; }
  code {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.5pt;
    background: #F4ECE1;
    color: #8E1414;
    padding: 0.25mm 1.1mm;
    border-radius: 0.9mm;
  }

  /* ======== COVER DEPAN (HAL 1) ======== */
  .cover-front { background: #FFFFFF; }
  .cf-top-stripe {
    height: 5.5pt;
    background: linear-gradient(90deg, #B91C1C 0%, #EA580C 52%, #D97706 100%);
    flex-shrink: 0;
  }
  .cf-bg-blur {
    position: absolute;
    inset: 5.5pt 0 0 0;
    width: 100%;
    height: calc(100% - 5.5pt);
    object-fit: cover;
    opacity: 0.08;
    filter: blur(5px) saturate(0.75);
    pointer-events: none;
    z-index: 0;
  }
  .cf-arc {
    position: absolute;
    right: -46mm;
    top: -34mm;
    width: 148mm;
    height: 148mm;
    border-radius: 999px;
    border: 18mm solid #B91C1C;
    opacity: 0.1;
    pointer-events: none;
    z-index: 1;
  }
  .cf-arc-inner {
    position: absolute;
    right: -12mm;
    top: 4mm;
    width: 96mm;
    height: 96mm;
    border-radius: 999px;
    border: 7mm solid #D97706;
    opacity: 0.14;
    pointer-events: none;
    z-index: 1;
  }
  .cf-head-row {
    position: relative;
    z-index: 3;
    padding: 12mm 14mm 0;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }
  .cf-manual-word {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 20pt;
    font-weight: 800;
    line-height: 0.96;
    color: var(--ink);
    letter-spacing: -0.02em;
  }
  .cf-manual-bar {
    margin-top: 2.2mm;
    width: 17mm;
    height: 3.4pt;
    border-radius: 99px;
    background: var(--crimson);
  }
  .cf-ush-badge {
    width: 28mm;
    height: 28mm;
    background: #FFFFFF;
    border: 0.9pt solid #E3D7C5;
    border-radius: 4.5mm;
    padding: 2mm;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 6px 16px rgba(30, 25, 21, 0.08);
  }
  .cf-ush-badge img { width: 100%; height: 100%; object-fit: contain; }
  .cf-hero-body {
    position: relative;
    z-index: 3;
    padding: 9mm 14mm 0;
  }
  .cf-brand-row {
    display: flex;
    align-items: center;
    gap: 4mm;
    margin-bottom: 5.5mm;
  }
  .cf-geprek-badge {
    width: 20mm;
    height: 20mm;
    border-radius: 4.2mm;
    background: #FFFFFF;
    border: 0.9pt solid #E6D8C8;
    padding: 1.5mm;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 6px 16px rgba(185, 28, 28, 0.1);
  }
  .cf-geprek-badge img { width: 100%; height: 100%; object-fit: contain; }
  .cf-brand-label {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 11.4pt;
    font-weight: 800;
    color: var(--ink);
  }
  .cf-brand-sub {
    font-size: 8.6pt;
    font-weight: 700;
    color: var(--ember);
    margin-top: 0.6mm;
  }
  .cf-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 31pt;
    font-weight: 800;
    line-height: 1.02;
    letter-spacing: -0.028em;
    color: var(--ink);
  }
  .cf-title .red { color: var(--crimson); }
  .cf-subtitle {
    margin-top: 4.2mm;
    font-size: 10.6pt;
    font-weight: 500;
    color: #362E28;
    line-height: 1.46;
  }
  .cf-subtitle strong { color: var(--navy); font-weight: 800; }
  .cf-author-line {
    margin-top: 3mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.2pt;
    font-weight: 700;
    color: var(--muted);
  }
  .cf-devices-stage {
    position: relative;
    z-index: 3;
    margin-top: auto;
    height: 118mm;
    padding: 0 6mm;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .dev-macbook {
    position: relative;
    width: 120mm;
    margin-top: -10mm;
    z-index: 2;
  }
  .mac-lid {
    background: #1B1B1D;
    border-radius: 3.8mm 3.8mm 1.2mm 1.2mm;
    padding: 3.4mm 2.8mm 2.8mm;
    box-shadow: 0 18px 34px rgba(24, 18, 12, 0.24);
  }
  .mac-notch {
    position: absolute;
    top: 1.1mm;
    left: 50%;
    transform: translateX(-50%);
    width: 14mm;
    height: 1.8mm;
    border-radius: 0 0 1.4mm 1.4mm;
    background: #0F0F10;
    z-index: 4;
  }
  .mac-screen {
    width: 100%;
    aspect-ratio: 16 / 10;
    background: #FFFFFF;
    border-radius: 1.3mm;
    overflow: hidden;
  }
  .mac-screen img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
  .mac-base {
    margin: 0 -6mm;
    height: 3.6mm;
    border-radius: 0 0 4.5mm 4.5mm;
    background: linear-gradient(180deg, #E2E5EA 0%, #BCC2CA 100%);
    box-shadow: 0 10px 18px rgba(24, 18, 12, 0.16);
    position: relative;
  }
  .mac-base::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 0;
    transform: translateX(-50%);
    width: 24mm;
    height: 1.2mm;
    border-radius: 0 0 1.5mm 1.5mm;
    background: #9CA3AF;
  }
  .dev-tablet {
    position: absolute;
    left: 7mm;
    bottom: 24mm;
    width: 47mm;
    background: #1B1B1D;
    border-radius: 3.8mm;
    padding: 2.3mm 2mm;
    box-shadow: 0 14px 28px rgba(24, 18, 12, 0.28);
    z-index: 3;
  }
  .tab-screen {
    width: 100%;
    aspect-ratio: 820 / 1180;
    background: #FFFFFF;
    border-radius: 1.7mm;
    overflow: hidden;
  }
  .tab-screen img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
  .dev-mobile {
    position: absolute;
    right: 7.5mm;
    bottom: 24mm;
    width: 35mm;
    background: #171719;
    border-radius: 5mm;
    padding: 2mm 1.7mm;
    box-shadow: 0 16px 30px rgba(24, 18, 12, 0.3);
    z-index: 4;
  }
  .mob-island {
    position: absolute;
    top: 3mm;
    left: 50%;
    transform: translateX(-50%);
    width: 10mm;
    height: 1.8mm;
    border-radius: 99px;
    background: #121214;
    z-index: 5;
  }
  .mob-screen {
    width: 100%;
    aspect-ratio: 390 / 844;
    background: #FFFFFF;
    border-radius: 3.2mm;
    overflow: hidden;
  }
  .mob-screen img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }

  /* ======== IDENTITAS PENULIS (HAL 2) ======== */
  .author-page-wrap {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 10mm 16mm 14mm;
  }
  .author-hero-logos {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8mm;
    margin-bottom: 9mm;
  }
  .author-logo-box {
    width: 28mm;
    height: 28mm;
    background: #FFFFFF;
    border: 0.9pt solid #E3D7C5;
    border-radius: 4.5mm;
    padding: 2.6mm;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8px 20px rgba(30, 25, 21, 0.08);
  }
  .author-logo-box img { width: 100%; height: 100%; object-fit: contain; }
  .author-kicker {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.2pt;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: var(--crimson);
    text-transform: uppercase;
    margin-bottom: 2.2mm;
  }
  .author-heading {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 25pt;
    font-weight: 800;
    color: var(--ink);
    letter-spacing: -0.02em;
    margin-bottom: 2.2mm;
    text-align: center;
  }
  .author-subhead {
    font-size: 9.5pt;
    color: var(--muted);
    margin-bottom: 9mm;
    text-align: center;
  }
  .author-card {
    width: 100%;
    max-width: 158mm;
    background: #FFFFFF;
    border: 1pt solid #DFD1BE;
    border-top: 3.4pt solid var(--crimson);
    border-radius: 3.2mm;
    overflow: hidden;
    box-shadow: 0 10px 26px rgba(30, 25, 21, 0.07);
  }
  .author-row {
    display: grid;
    grid-template-columns: 52mm 1fr;
    gap: 4mm;
    align-items: center;
    padding: 5.5mm 7mm;
    border-bottom: 0.7pt solid #EDE2D4;
  }
  .author-row:nth-child(even) { background: #FCF9F4; }
  .author-row:last-child { border-bottom: none; }
  .author-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.2pt;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: var(--crimson);
    text-transform: uppercase;
  }
  .author-value {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 13pt;
    font-weight: 800;
    line-height: 1.24;
    color: var(--ink);
  }
  .author-value-sub {
    margin-top: 1.2mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 9.2pt;
    font-weight: 700;
    color: var(--navy);
  }
  .author-foot-note {
    margin-top: 7.5mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.4pt;
    font-weight: 700;
    color: var(--navy);
    background: #F4F7FC;
    border: 0.7pt solid #CFDCEB;
    border-radius: 99px;
    padding: 1.6mm 4.6mm;
  }

  /* ======== DAFTAR ISI (HAL 3) ======== */
  .toc-wrap {
    flex: 1;
    padding: 4mm 14mm 6mm;
    display: flex;
    flex-direction: column;
  }
  .toc-head-center {
    text-align: center;
    padding-bottom: 3.4mm;
    border-bottom: 1.1pt solid #E3D6C4;
    margin-bottom: 3.2mm;
  }
  .toc-kicker {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.6pt;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: var(--crimson);
    text-transform: uppercase;
  }
  .toc-head-center h1 {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 22pt;
    font-weight: 800;
    color: var(--ink);
    margin-top: 0.8mm;
  }
  .toc-head-center p {
    font-size: 8.2pt;
    color: var(--muted);
    margin-top: 0.6mm;
  }
  .toc-group-label {
    margin: 2.8mm 0 1.4mm;
    padding: 1.3mm 2.8mm;
    border-left: 3pt solid var(--crimson);
    background: #FAF5EE;
    border-radius: 0 1.4mm 1.4mm 0;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 8.6pt;
    font-weight: 800;
    color: var(--ink);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .toc-group-label.is-green { border-left-color: var(--leaf); background: #F2FAF4; }
  .toc-group-label.is-navy { border-left-color: var(--navy); background: #F3F6FA; }
  .toc-group-count {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7pt;
    font-weight: 700;
    color: var(--muted);
  }
  .toc-item-row {
    display: flex;
    align-items: baseline;
    gap: 2.4mm;
    padding: 1.35mm 1.2mm;
    border-bottom: 0.5pt solid #F1EAE0;
  }
  .toc-item-num {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.4pt;
    font-weight: 800;
    color: var(--crimson);
    min-width: 5.8mm;
  }
  .toc-item-title {
    font-size: 8.15pt;
    font-weight: 600;
    color: var(--ink);
    white-space: nowrap;
  }
  .toc-item-dots {
    flex: 1;
    border-bottom: 0.9pt dotted #C7B9A8;
    margin: 0 1.4mm;
    transform: translateY(-0.8mm);
  }
  .toc-item-pg {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8pt;
    font-weight: 800;
    color: var(--ink);
    min-width: 5.8mm;
    text-align: right;
  }

  /* ======== SEGMENTASI CARDS (HAL 4) ======== */
  .seg-age-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 3.4mm;
  }
  .seg-age-card {
    border: 0.8pt solid #E3D6C6;
    border-top: 3pt solid var(--crimson);
    border-radius: 2.6mm;
    padding: 4mm 4.4mm;
    background: #FFFFFF;
  }
  .seg-age-val {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 13.8pt;
    font-weight: 800;
    line-height: 1.1;
  }
  .seg-age-lbl {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.6pt;
    font-weight: 700;
    margin-top: 0.8mm;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .seg-age-card p {
    margin-top: 2mm;
    font-size: 8.2pt;
    line-height: 1.48;
    color: #362E28;
  }
  .seg-job-card {
    border: 0.8pt solid #E3D6C6;
    border-left: 3.4pt solid var(--crimson);
    border-radius: 2.4mm;
    padding: 3.8mm 4.4mm;
    background: #FFFFFF;
  }
  .seg-job-kicker {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.6pt;
    font-weight: 800;
    letter-spacing: 0.05em;
  }
  .seg-job-card p {
    margin-top: 1.6mm;
    font-size: 8.15pt;
    line-height: 1.48;
    color: #2E2620;
  }

  /* ======== KATEGORI MENU & RENTANG HARGA BERGAMBAR (HAL 5 & 6) ======== */
  .cat-band {
    border: 0.8pt solid #E4D7C6;
    border-left: 3.6pt solid var(--crimson);
    border-radius: 2.8mm;
    padding: 3.4mm 4mm;
    background: #FFFFFF;
  }
  .cat-band-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 3mm;
    margin-bottom: 2.4mm;
  }
  .cat-band-head {
    display: flex;
    align-items: center;
    gap: 2.6mm;
  }
  .cat-num {
    width: 6.4mm;
    height: 6.4mm;
    border-radius: 1.5mm;
    color: #FFFFFF;
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.2pt;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .cat-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 11.4pt;
    font-weight: 800;
    color: var(--ink);
    line-height: 1.15;
  }
  .cat-meta {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.9pt;
    font-weight: 700;
    color: var(--muted);
    margin-top: 0.4mm;
  }
  .cat-price {
    background: #FFFFFF;
    border: 0.9pt solid #E4D7C6;
    border-radius: 99px;
    padding: 1.1mm 3.2mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.4pt;
    font-weight: 800;
    white-space: nowrap;
  }
  .cat-photos {
    display: grid;
    gap: 2.4mm;
    margin-bottom: 2.4mm;
  }
  .cat-photos.is-cols-2 { grid-template-columns: repeat(2, 1fr); }
  .cat-photos.is-cols-3 { grid-template-columns: repeat(3, 1fr); }
  .cat-photos.is-cols-4 { grid-template-columns: repeat(4, 1fr); }
  .cat-photo-card {
    background: #FFFFFF;
    border: 0.7pt solid #E5D9C8;
    border-radius: 2mm;
    overflow: hidden;
  }
  .cat-photo-wrap {
    width: 100%;
    height: 31mm;
    background: #F4EDE2;
    overflow: hidden;
  }
  .cat-photos.is-cols-4 .cat-photo-wrap { height: 27mm; }
  .cat-photos.is-cols-2 .cat-photo-wrap { height: 32mm; }
  .cat-photo-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .cat-photo-cap {
    padding: 1.2mm 2mm;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5mm;
  }
  .cp-name {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 7.5pt;
    font-weight: 800;
    color: var(--ink);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .cp-price {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7pt;
    font-weight: 800;
    white-space: nowrap;
  }
  .cat-desc {
    font-size: 7.85pt;
    line-height: 1.42;
    color: #362E28;
  }
  .cat-items-line {
    margin-top: 1.4mm;
    font-size: 7.25pt;
    line-height: 1.38;
    color: #5C4E42;
    background: rgba(255, 255, 255, 0.78);
    border: 0.6pt solid #E8DCCB;
    border-radius: 1.5mm;
    padding: 1.3mm 2.2mm;
  }
  .cat-items-line strong { color: var(--ink); }

  .extra-strip-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2.6mm;
  }
  .extra-mini {
    background: #FFFFFF;
    border: 0.75pt solid #E4D7C6;
    border-top: 2.4pt solid var(--ink);
    border-radius: 2mm;
    padding: 2.4mm 2.8mm;
  }
  .extra-mini-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 8.6pt;
    font-weight: 800;
    color: var(--ink);
    margin-bottom: 0.8mm;
  }
  .extra-mini p {
    font-size: 7.2pt;
    line-height: 1.38;
    color: #463C34;
  }
  .is-page6-tight { gap: 2.3mm !important; }
  .is-page6-tight .cat-band { padding: 2.3mm 3.4mm; }
  .is-page6-tight .cat-band-top { margin-bottom: 1.7mm; }
  .is-page6-tight .cat-photos { margin-bottom: 1.7mm; gap: 2mm; }
  .is-page6-tight .cat-photo-wrap { height: 24.5mm; }
  .is-page6-tight .cat-photos.is-cols-2 .cat-photo-wrap { height: 26mm; }
  .is-page6-tight .cat-desc { font-size: 7.45pt; line-height: 1.34; }
  .is-page6-tight .cat-items-line { margin-top: 1mm; font-size: 7pt; padding: 1mm 2mm; }
  .is-page6-tight .extra-mini { padding: 2mm 2.4mm; }

  /* ======== TABLES ======== */
  table.book-tbl {
    width: 100%;
    border-collapse: collapse;
    font-size: 8.1pt;
  }
  table.book-tbl thead th {
    background: var(--ink);
    color: #FFFFFF;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 8.1pt;
    font-weight: 700;
    text-align: left;
    padding: 2.4mm 2.8mm;
  }
  table.book-tbl tbody td {
    padding: 2.6mm 2.8mm;
    border-bottom: 0.6pt solid #EAE0D2;
    vertical-align: top;
    line-height: 1.42;
  }
  table.book-tbl tbody tr:nth-child(even) td { background: #FCF9F4; }

  /* ======== GOAL PROJECT & MASCOT (HAL 8) ======== */
  .goal-hero {
    display: grid;
    grid-template-columns: 56mm 1fr;
    gap: 5mm;
    align-items: center;
  }
  .goal-mascot-frame {
    background: #FFF9EF;
    border: 1pt solid #EBD5B8;
    border-radius: 3.4mm;
    padding: 4.5mm 3.6mm;
    text-align: center;
    box-shadow: 0 8px 20px rgba(185, 28, 28, 0.08);
  }
  .goal-mascot-frame img {
    width: 42mm;
    height: 42mm;
    object-fit: contain;
    margin: 0 auto;
    display: block;
  }
  .goal-mascot-title {
    margin-top: 2.5mm;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 11pt;
    font-weight: 800;
    color: var(--crimson);
  }
  .goal-mascot-sub {
    margin-top: 1mm;
    font-size: 7.4pt;
    line-height: 1.38;
    color: var(--muted);
  }
  .vm-card {
    background: #FFFFFF;
    border: 0.85pt solid #E6D8C8;
    border-left: 3.6pt solid var(--crimson);
    border-radius: 2.4mm;
    padding: 4mm 4.6mm;
  }
  .vm-card.is-misi { border-left-color: var(--leaf); }
  .vm-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8pt;
    font-weight: 800;
    color: var(--crimson);
    letter-spacing: 0.07em;
    text-transform: uppercase;
    margin-bottom: 1.8mm;
  }
  .vm-card.is-misi .vm-label { color: var(--leaf); }
  .vm-list {
    padding-left: 4.2mm;
    display: flex;
    flex-direction: column;
    gap: 2.2mm;
    font-size: 8.3pt;
    line-height: 1.46;
    color: #2E2620;
  }
  .color-meaning-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3mm;
  }
  .color-chip-card {
    border: 0.75pt solid #E4D7C6;
    border-radius: 2.2mm;
    padding: 3.2mm 3.6mm;
    background: #FFFFFF;
  }
  .color-swatch {
    width: 100%;
    height: 4.2mm;
    border-radius: 99px;
    margin-bottom: 2mm;
  }
  .color-chip-card strong {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 9.2pt;
    color: var(--ink);
    display: block;
    margin-bottom: 0.8mm;
  }
  .color-chip-card p {
    font-size: 7.5pt;
    line-height: 1.4;
    color: #4A4038;
  }

  /* ======== ANNOTATED WEBSITE SCREENSHOT (1 PER PAGE) ======== */
  .shot-frame {
    background: #FFFFFF;
    border: 0.9pt solid #D4C4AF;
    border-radius: 2.8mm;
    overflow: hidden;
    box-shadow: 0 6px 18px rgba(30, 25, 21, 0.09);
  }
  .sf-chrome {
    background: #F4EDE2;
    border-bottom: 0.7pt solid #E2D5C2;
    padding: 1.6mm 3mm;
    display: flex;
    align-items: center;
    gap: 2.4mm;
  }
  .sf-dots { display: flex; gap: 1.2mm; }
  .sf-dots span { width: 2mm; height: 2mm; border-radius: 99px; display: inline-block; }
  .sf-dots .r { background: #EF4444; }
  .sf-dots .y { background: #F59E0B; }
  .sf-dots .g { background: #22C55E; }
  .sf-url {
    flex: 1;
    background: #FFFFFF;
    border: 0.6pt solid #E2D5C2;
    border-radius: 1.2mm;
    padding: 0.45mm 2.4mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.2pt;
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
    object-fit: cover;
    object-position: top;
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
    font-size: 9pt;
    padding: 8mm;
  }

  /* ======== KETERANGAN GAMBAR — SELALU MENURUN (1 KOLOM) ======== */
  .legend-block {
    background: #FDFBF8;
    border: 0.8pt solid #E6D8C8;
    border-radius: 2.4mm;
    padding: 3.4mm 4.2mm;
  }
  .legend-heading {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 8.6pt;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #4A3E34;
    margin-bottom: 2.6mm;
    display: flex;
    align-items: center;
    gap: 2mm;
  }
  .legend-heading::before {
    content: '';
    display: inline-block;
    width: 5.5mm;
    height: 1.8pt;
    background: var(--crimson);
    border-radius: 99px;
  }
  .legend-list {
    display: flex;
    flex-direction: column;
    gap: 2.4mm;
  }
  .legend-item {
    display: flex;
    align-items: flex-start;
    gap: 3mm;
    background: #FFFFFF;
    border: 0.7pt solid #E3D6C6;
    border-radius: 1.9mm;
    padding: 2.4mm 3.2mm;
  }
  .legend-badge {
    width: 6mm;
    height: 6mm;
    border-radius: 99px;
    background: #DC2626;
    color: #FFFFFF;
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.2pt;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 0.2mm;
  }
  .legend-text {
    display: flex;
    flex-direction: column;
    gap: 0.6mm;
  }
  .legend-text strong {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 9.2pt;
    font-weight: 800;
    color: var(--ink);
    line-height: 1.2;
  }
  .legend-text span {
    font-size: 8.15pt;
    line-height: 1.42;
    color: #3E352E;
  }

  /* ======== REFERENSI RESMI (HAL 19) ======== */
  .ref-card-list { display: flex; flex-direction: column; gap: 3.4mm; }
  .ref-item-card {
    display: grid;
    grid-template-columns: 14mm 1fr;
    gap: 4mm;
    align-items: center;
    background: #FFFFFF;
    border: 0.85pt solid #E3D6C6;
    border-radius: 2.6mm;
    padding: 4mm 4.5mm;
  }
  .ref-badge-box {
    width: 14mm;
    height: 14mm;
    border-radius: 2.8mm;
    color: #FFFFFF;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 11.5pt;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .ref-badge-box.is-drive { background: linear-gradient(135deg, #166534, #15803D); }
  .ref-badge-box.is-gh { background: linear-gradient(135deg, #18181B, #3F3F46); }
  .ref-badge-box.is-vercel { background: linear-gradient(135deg, #B91C1C, #DC2626); }
  .ref-item-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2mm;
    margin-bottom: 1mm;
  }
  .ref-item-name {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 10.6pt;
    font-weight: 800;
    color: var(--ink);
  }
  .ref-item-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.6pt;
    font-weight: 700;
    color: #5C4E42;
    background: #F4EDE2;
    border: 0.5pt solid #DFD0BD;
    padding: 0.5mm 2mm;
    border-radius: 99px;
    text-transform: uppercase;
  }
  .ref-item-desc { font-size: 8pt; color: #4A4038; line-height: 1.4; margin-bottom: 1.2mm; }
  .ref-item-url {
    display: inline-block;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.5pt;
    font-weight: 700;
    color: var(--navy);
    background: #F2F6FB;
    border: 0.6pt solid #CFDCEB;
    border-radius: 1.2mm;
    padding: 0.9mm 2.4mm;
    text-decoration: none;
    word-break: break-all;
  }
  .branch-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; }
  .branch-mini {
    background: #FFFFFF;
    border: 0.75pt solid #E3D6C6;
    border-top: 2.5pt solid var(--leaf);
    border-radius: 2.2mm;
    padding: 3.2mm 3.6mm;
  }
  .branch-mini strong {
    display: block;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 8.8pt;
    color: var(--ink);
    margin-bottom: 1mm;
  }
  .branch-mini span {
    display: block;
    font-size: 7.5pt;
    line-height: 1.4;
    color: #4A4038;
  }

  /* ======== COVER PENUTUP (HAL 20) ======== */
  .cover-back { background: #FFFFFF; }
  .cb-top-stripe {
    height: 6pt;
    background: linear-gradient(90deg, #B91C1C 0%, #EA580C 52%, #D97706 100%);
    flex-shrink: 0;
  }
  .cb-center {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16mm;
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
    background: #FFFFFF;
    border-radius: 8mm;
    padding: 5mm;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .cb-logo-card img { width: 100%; height: 100%; object-fit: contain; }
  .cb-logo-divider { width: 1pt; height: 42mm; background: linear-gradient(180deg, transparent, #D6C7B4, transparent); }
  .cb-bottom-band {
    height: 15mm;
    padding: 0 14mm;
    background: linear-gradient(90deg, #8E1414 0%, #B91C1C 55%, #991B1B 100%);
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
  }
  .cb-band-main {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 9.8pt;
    font-weight: 800;
    letter-spacing: 0.06em;
  }
  .cb-band-copy { font-size: 8.6pt; font-weight: 600; opacity: 0.94; }

  @media screen {
    body { padding: 16px 0; }
    .book-page { margin: 0 auto 20px; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.14); }
  }
</style>
</head>
<body>

<!-- ==================== HALAMAN 1: COVER DEPAN ==================== -->
<section class="book-page cover-front">
  <div class="cf-top-stripe" aria-hidden="true"></div>
  <img class="cf-bg-blur" src="${assets.shotBerandaDataUri}" alt="" aria-hidden="true" />
  <div class="cf-arc" aria-hidden="true"></div>
  <div class="cf-arc-inner" aria-hidden="true"></div>

  <div class="cf-head-row">
    <div>
      <div class="cf-manual-word">MANUAL<br />BOOK</div>
      <div class="cf-manual-bar"></div>
    </div>
    <div class="cf-ush-badge">
      <img src="${assets.ushLogoDataUri}" alt="Logo Universitas Sugeng Hartono" />
    </div>
  </div>

  <div class="cf-hero-body">
    <div class="cf-brand-row">
      <div class="cf-geprek-badge">
        <img src="${assets.logoDataUri}" alt="Logo Geprek Aja" />
      </div>
      <div>
        <div class="cf-brand-label">Ayam Geprek &amp; Sambal Ulek Segar</div>
        <div class="cf-brand-sub">Kuliner Wonogiri · 3 Cabang Resmi</div>
      </div>
    </div>

    <h1 class="cf-title">
      WEBSITE<br />
      KULINER<br />
      <span class="red">GEPREK AJA</span>
    </h1>
    <p class="cf-subtitle">
      Buku Panduan Pengguna &amp; Dokumentasi Sistem Aplikasi Web<br />
      <strong>${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</strong>
    </p>
    <p class="cf-author-line">
      Penyusun: ${escapeHtml(MANUAL_BOOK_AUTHOR.name)} · NIM ${escapeHtml(MANUAL_BOOK_AUTHOR.nim)} · Edisi 2027
    </p>
  </div>

  <div class="cf-devices-stage">
    <div class="dev-tablet">
      <div class="tab-screen">
        <img src="${assets.coverTabletDataUri}" alt="Tampilan Tablet Website Geprek Aja" />
      </div>
    </div>

    <div class="dev-macbook">
      <div class="mac-lid">
        <div class="mac-notch" aria-hidden="true"></div>
        <div class="mac-screen">
          <img src="${assets.shotBerandaDataUri}" alt="Tampilan Desktop Website Geprek Aja" />
        </div>
      </div>
      <div class="mac-base" aria-hidden="true"></div>
    </div>

    <div class="dev-mobile">
      <div class="mob-island" aria-hidden="true"></div>
      <div class="mob-screen">
        <img src="${assets.coverMobileDataUri}" alt="Tampilan Mobile Website Geprek Aja" />
      </div>
    </div>
  </div>
</section>

<!-- ==================== HALAMAN 2: IDENTITAS PENULIS ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <div class="author-page-wrap">
    <div class="author-hero-logos">
      <div class="author-logo-box">
        <img src="${assets.logoDataUri}" alt="Logo Geprek Aja" />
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
      Website Live: ${escapeHtml(MANUAL_BOOK_AUTHOR.vercelUrl)}
    </div>
  </div>
  ${renderBookFooter('ii')}
</section>

<!-- ==================== HALAMAN 3: DAFTAR ISI (20 HALAMAN) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <div class="toc-wrap">
    <div class="toc-head-center">
      <div class="toc-kicker">NAVIGASI DOKUMEN</div>
      <h1>DAFTAR ISI</h1>
      <p>Buku Panduan Website Kuliner Geprek Aja · 20 Halaman</p>
    </div>

    <div class="toc-group-label">
      <span>Bagian 1 · Identitas, Segmentasi, Kategori Harga &amp; Sistem</span>
      <span class="toc-group-count">HAL 01–08</span>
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
      <span>Bagian 2 · Panduan Interaktif Website (1 Tampilan / Halaman)</span>
      <span class="toc-group-count">HAL 09–18</span>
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
      <span>Bagian 3 · Referensi Resmi &amp; Cover Penutup</span>
      <span class="toc-group-count">HAL 19–20</span>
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
  </div>
  ${renderBookFooter('iii')}
</section>

<!-- ==================== HALAMAN 4: SEGMENTASI (UMUR & PEKERJAAN SAJA) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:5mm;">
    <div>
      <h2 class="sec-title">Segmentasi <span class="red">Umur &amp; Pekerjaan</span></h2>
      <p class="sec-intro">
        Sasaran pelanggan Geprek Aja dipetakan khusus berdasarkan dua parameter utama, yaitu kelompok <strong>umur</strong> dan <strong>pekerjaan (job)</strong>, agar ragam rasa pedas, kemasan, dan layanan web tepat sasaran.
      </p>
    </div>

    <div class="clean-card" style="padding:4.6mm 5mm;">
      <h3 class="sub-head" style="margin-bottom:3.4mm;"><span class="tag-num">1</span> Segmentasi Berdasarkan Umur</h3>
      <div class="seg-age-grid">
        <div class="seg-age-card" style="border-top-color:#166534;background:#F6FCF8;">
          <div class="seg-age-val" style="color:#166534;">5–12 Tahun</div>
          <div class="seg-age-lbl" style="color:#14532D;">Anak-anak</div>
          <p>Menyukai menu tidak pedas dan tekstur empuk tanpa tulang seperti Ayam Karage, Dimsum Ayam, Kentang Goreng, dan Es Milo dengan pendamping sambal original tanpa cabai.</p>
        </div>

        <div class="seg-age-card" style="border-top-color:#B91C1C;background:#FEF8F7;">
          <div class="seg-age-val" style="color:#B91C1C;">13–23 Tahun</div>
          <div class="seg-age-lbl" style="color:#7F1D1D;">Remaja &amp; Dewasa Awal</div>
          <p>Aktif memesan secara digital menggunakan QRIS. Gemar varian keju leleh, mie geprek, serta tantangan sambal tingkat sedang hingga ekstra pedas dengan harga terjangkau.</p>
        </div>

        <div class="seg-age-card" style="border-top-color:#EA580C;background:#FFF9F3;">
          <div class="seg-age-val" style="color:#C2410C;">24–40 Tahun</div>
          <div class="seg-age-lbl" style="color:#9A3412;">Usia Produktif</div>
          <p>Mengutamakan kecepatan pesan-ambil, variasi sambal khas Nusantara (lombok ijo dan matah), pilihan lauk satuan tanpa nasi, serta kemudahan reservasi makan bersama.</p>
        </div>

        <div class="seg-age-card" style="border-top-color:#1B2B4B;background:#F5F8FC;">
          <div class="seg-age-val" style="color:#1B2B4B;">41–55+ Tahun</div>
          <div class="seg-age-lbl" style="color:#1E3A5F;">Dewasa &amp; Senior</div>
          <p>Cenderung memilih sambal tingkat ringan, paket makan bersama keluarga, ruang indoor ber-AC yang tenang, serta layanan kotak makan praktis untuk acara.</p>
        </div>
      </div>
    </div>

    <div class="clean-card" style="padding:4.6mm 5mm;">
      <h3 class="sub-head" style="margin-bottom:3.4mm;"><span class="tag-num">2</span> Segmentasi Berdasarkan Pekerjaan (Job)</h3>
      <div class="grid-2" style="gap:3.4mm;">
        <div class="seg-job-card" style="border-left-color:#B91C1C;background:#FEF8F7;">
          <div class="seg-job-kicker" style="color:#B91C1C;">01 · PELAJAR &amp; MAHASISWA</div>
          <p>Siswa dan mahasiswa dengan anggaran makan harian hemat yang membutuhkan porsi kenyang, akses Wi-Fi gratis, serta kemudahan bayar non-tunai di outlet.</p>
        </div>

        <div class="seg-job-card" style="border-left-color:#EA580C;background:#FFF9F3;">
          <div class="seg-job-kicker" style="color:#C2410C;">02 · KARYAWAN SWASTA &amp; ASN</div>
          <p>Pegawai kantor dan aparatur sipil dengan waktu istirahat siang terbatas (12:00–13:00 WIB) yang mengandalkan pemesanan daring agar pesanan siap hangat saat diambil.</p>
        </div>

        <div class="seg-job-card" style="border-left-color:#166534;background:#F6FCF8;">
          <div class="seg-job-kicker" style="color:#166534;">03 · PELAKU UMKM &amp; WIRASWASTA</div>
          <p>Pemilik usaha lokal dan pekerja lapangan yang membutuhkan opsi lauk ayam tambahan praktis serta layanan makan bersama tim kecil tanpa menunggu lama.</p>
        </div>

        <div class="seg-job-card" style="border-left-color:#1B2B4B;background:#F5F8FC;">
          <div class="seg-job-kicker" style="color:#1B2B4B;">04 · IBU RUMAH TANGGA &amp; PANITIA ACARA</div>
          <p>Pengatur konsumsi keluarga harian maupun kebutuhan rapat dinas, pengajian, arisan, dan event organizer dalam jumlah puluhan hingga ratusan kotak.</p>
        </div>
      </div>
    </div>
  </main>
  ${renderBookFooter('4')}
</section>

<!-- ==================== HALAMAN 5: KATEGORI MENU & RENTANG HARGA (1/2) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:3.6mm;">
    <div>
      <h2 class="sec-title">Kategori Menu &amp; <span class="red">Rentang Harga</span> (1/2)</h2>
      <p class="sec-intro">
        Pengelompokan visual <strong>Menu Geprek</strong> dan <strong>Ala Carte</strong> berikut menggantikan daftar foto massal agar pembaca langsung mengenali tampilan sajian dan kisaran harganya.
      </p>
    </div>

    ${renderCategoryBand({
      num: '1',
      accent: '#B91C1C',
      tint: '#FEF9F8',
      border: '#F0D7D4',
      title: 'Menu Geprek Signature',
      badgeText: `${ayamItems.length} Varian · Lengkap Nasi Putih Pulen`,
      priceRange: formatRange(ayamItems),
      description:
        'Ayam krispi geprek hangat dengan pilihan potongan Dada, Paha Atas, Paha Bawah, atau Sayap yang diulek segar di cobek bersama aneka sambal khas.',
      itemsLine:
        '<strong>Daftar Varian:</strong> Mozza, Lombok Ijo, Pedas Nagih, Sambal Matah, Saus Keju, Sambal Korek, dan Bakar Madu.',
      photos: show.geprek,
      photoCols: 3,
    })}

    ${renderCategoryBand({
      num: '2',
      accent: '#C2410C',
      tint: '#FFF9F2',
      border: '#F4DAC0',
      title: 'Ala Carte — Potongan Ayam (Tanpa Nasi)',
      badgeText: `${alaCarteCutItems.length} Potongan Satuan · Tanpa Nasi`,
      priceRange: formatRange(alaCarteCutItems),
      description:
        'Solusi fleksibel untuk menambah lauk ayam krispi satuan tanpa nasi, tersedia pilihan Original, Sambal Pisah, atau Geprek Campur.',
      itemsLine:
        '<strong>Rincian Harga:</strong> Sayap (Rp10.000) · Paha Bawah (Rp13.000) · Paha Atas (Rp15.000) · Dada (Rp16.000).',
      photos: show.alaCarteCuts,
      photoCols: 4,
    })}

    ${renderCategoryBand({
      num: '3',
      accent: '#9A3412',
      tint: '#FCF8F4',
      border: '#E9D9C8',
      title: 'Ala Carte — Olahan & Camilan',
      badgeText: `${snackOlahanItems.length} Varian · Lauk Tambahan & Sharing`,
      priceRange: formatRange(snackOlahanItems),
      description:
        'Menu pendamping ramah anak maupun teman santai sore mulai dari potongan tanpa tulang, mi geprek, hingga platter berbagi.',
      itemsLine:
        '<strong>Daftar Varian:</strong> Ayam Karage, Chicken Katsu Geprek, Dimsum Ayam, Keju Bites, Kulit &amp; Tahu Krispi, Telur Dadar Geprek, Mie Goreng Geprek, Kentang Goreng, dan Mix Platter.',
      photos: show.olahan,
      photoCols: 3,
    })}
  </main>
  ${renderBookFooter('5')}
</section>

<!-- ==================== HALAMAN 6: KATEGORI MENU & RENTANG HARGA (2/2) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content is-page6-tight">
    <div>
      <h2 class="sec-title">Kategori Menu &amp; <span class="red">Rentang Harga</span> (2/2)</h2>
      <p class="sec-intro">
        Lanjutan katalog visual untuk kategori <strong>Paket Rombongan</strong>, <strong>Minuman Segar</strong>, <strong>Katering Nasi Box</strong>, beserta tarif add-ons dan level sambal.
      </p>
    </div>

    ${renderCategoryBand({
      num: '4',
      accent: '#1B2B4B',
      tint: '#F5F8FC',
      border: '#D2DEEC',
      title: 'Paket Rombongan & Menu Paket',
      badgeText: `${paketItems.length} Paket · Individu hingga 4–5 Orang`,
      priceRange: formatRange(paketItems),
      description:
        'Kombinasi hemat ayam geprek, nasi hangat, lalapan, dan minuman untuk makan sendiri, berdua, hingga sajian ayam utuh satu ekor.',
      itemsLine:
        '<strong>Daftar Paket:</strong> Pelajar (Rp15.000), Hemat Pribadi (Rp25.000), Dower (Rp29.000), Spesial Komplit (Rp32.000), Duo Berdua (Rp52.000), dan Bundling Ayam Utuh (Rp115.000).',
      photos: show.paket,
      photoCols: 3,
    })}

    ${renderCategoryBand({
      num: '5',
      accent: '#166534',
      tint: '#F4FBF6',
      border: '#CBE6D3',
      title: 'Minuman Segar',
      badgeText: `${minumanItems.length} Varian · Pendamping Pedas`,
      priceRange: formatRange(minumanItems),
      description:
        'Pilihan pelepas dahaga dingin mulai dari air mineral botol, teh racikan klasik, jeruk peras segar, hingga kopi susu signature Mbok Sri.',
      itemsLine:
        '<strong>Daftar Minuman:</strong> Le Minerale (Rp5.000), Es Teh Manis (Rp6.000), Lemon Tea &amp; Es Jeruk (Rp8.000), Es Milo &amp; Teh Tarik (Rp10.000), Es Seger Mbok Sri (Rp12.000), dan Es Kopi Susu (Rp13.000).',
      photos: show.minuman,
      photoCols: 3,
    })}

    ${renderCategoryBand({
      num: '6',
      accent: '#B91C1C',
      tint: '#FEF8F6',
      border: '#F0D5CE',
      title: 'Katering Nasi Box Acara (10–500 Kotak)',
      badgeText: '3 Pilihan Box · Diskon Volume Otomatis',
      priceRange: 'Rp20.000 – Rp28.000/box',
      description:
        'Dikemas rapi menggunakan box kraft cetak berlogo resmi lengkap alat makan kayu higienis dan cup sambal terpisah.',
      itemsLine:
        '<strong>Tarif &amp; Diskon:</strong> Box Hemat (Rp20.000), Box Mozza (Rp25.000), Box Komplit (Rp28.000) · Diskon <strong>5% (≥50 box)</strong> &amp; <strong>10% (≥100 box)</strong>.',
      photos: show.nasiBox,
      photoCols: 2,
    })}

    <div class="extra-strip-3">
      <div class="extra-mini" style="border-top-color:#C2410C;">
        <div class="extra-mini-title">Ekstra Add-ons Topping (6)</div>
        <p><strong>Rp6.000 – Rp22.000</strong> · Keju Mozza, Kulit &amp; Tahu, Dimsum, Karage, Kentang, dan Mix Platter.</p>
      </div>
      <div class="extra-mini" style="border-top-color:#166534;">
        <div class="extra-mini-title">Nasi Pendamping</div>
        <p>Nasi Putih Pulen Hangat <strong>Rp0 (Gratis)</strong> pada menu geprek &amp; paket; potongan Ala Carte tanpa nasi.</p>
      </div>
      <div class="extra-mini" style="border-top-color:#B91C1C;">
        <div class="extra-mini-title">Tarif Level Sambal</div>
        <p>Lv.0 hingga Lv.4 <strong>Rp0 (Gratis)</strong> · Lv.5 Pedas Dower <strong>+Rp2.000</strong> porsi sambal melimpah.</p>
      </div>
    </div>
  </main>
  ${renderBookFooter('6')}
</section>

<!-- ==================== HALAMAN 7: PLAN PEMBAYARAN & JENIS SISTEM ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.8mm;">
    <div>
      <h2 class="sec-title">Plan Pembayaran &amp; <span class="red">Jenis Sistem</span></h2>
      <p class="sec-intro">
        Penjelasan mekanisme transaksi non-tunai/tunai yang tersedia pada tahap checkout serta jenis arsitektur aplikasi web yang dibangun untuk mendukung operasional 3 cabang Wonogiri.
      </p>
    </div>

    <div class="clean-card" style="padding:4.2mm 4.6mm;">
      <h3 class="sub-head" style="margin-bottom:2.2mm;"><span class="tag-num">1</span> Plan Pembayaran (Payment Plan)</h3>
      <p style="font-size:8.2pt;color:#463C34;line-height:1.45;margin-bottom:2.8mm;">
        Setiap checkout mensyaratkan <strong>Nama Lengkap</strong>, <strong>Nomor WhatsApp aktif</strong>, dan <strong>Alamat Email aktif valid</strong> sebelum kode pembayaran diterbitkan agar bukti transaksi terekam akurat.
      </p>
      <table class="book-tbl">
        <thead>
          <tr>
            <th style="width:25%;">Metode Pembayaran</th>
            <th style="width:42%;">Mekanisme pada Aplikasi</th>
            <th style="width:33%;">Bukti &amp; Tindak Lanjut</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>QRIS Dinamis EMVCo</strong></td>
            <td>Menyusun string QR standar nasional lengkap checksum CRC-16 sesuai total keranjang.</td>
            <td>Timer 15 menit, simpan gambar QR, dan kirim konfirmasi WhatsApp.</td>
          </tr>
          <tr>
            <td><strong>E-Wallet Terpadu</strong></td>
            <td>Mendukung GoPay, OVO, DANA, dan ShopeePay menuju nomor merchant <span class="font-mono">083821846574</span>.</td>
            <td>Salin nomor sekali klik lalu lampirkan bukti transfer via WhatsApp.</td>
          </tr>
          <tr>
            <td><strong>Virtual Account Bank</strong></td>
            <td>Menghasilkan nomor rekening virtual otomatis untuk transfer BCA, BRI, Mandiri, dan BNI.</td>
            <td>Kode bayar terpisah sehingga pencatatan kasir lebih tertib.</td>
          </tr>
          <tr>
            <td><strong>Bayar Tunai di Kasir</strong></td>
            <td>Menerbitkan voucher <span class="font-mono">GPA-YYMMDD-XXXX</span> berikut barcode Code-39.</td>
            <td>Tunjukkan tiket barcode saat melunasi pesanan langsung di outlet.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="clean-card" style="padding:4.4mm 4.8mm;">
      <h3 class="sub-head" style="margin-bottom:2.2mm;"><span class="tag-num">2</span> Jenis Sistem &amp; Arsitektur Teknis</h3>
      <p style="font-size:8.3pt;color:#2E2620;line-height:1.52;margin-bottom:3.6mm;">
        Aplikasi Geprek Aja berjenis <strong>Website Pemesanan Kuliner, Kalkulator Paket Rombongan, Reservasi Meja &amp; Layanan Pelanggan Multi-Cabang</strong> berbasis arsitektur <em>Single Page Application (SPA)</em> menggunakan <strong>React 19, TypeScript, Tailwind CSS, dan Vite</strong>. Seluruh proses perhitungan, validasi input, pembentukan kode <strong>QRIS EMVCo</strong>, tiket reservasi <code>RSV-*</code>, hingga laporan pengaduan <code>CS-*</code> dijalankan secara deterministik di sisi browser (<em>client-side pure logic</em>) dengan penyimpanan sementara <code>localStorage</code> serta integrasi pesan langsung ke WhatsApp resmi cabang.
      </p>

      <svg viewBox="0 0 700 94" style="width:100%;height:auto;display:block;" role="img" aria-label="Diagram Arsitektur SPA Website Geprek Aja">
        <rect x="2" y="4" width="212" height="86" rx="8" fill="#FAF6F0" stroke="#D4C3AE" stroke-width="1.3"/>
        <text x="16" y="23" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#B91C1C">LAPISAN ANTARMUKA (SPA)</text>
        <text x="16" y="43" font-family="Bricolage Grotesque" font-size="12" font-weight="800" fill="#1E1915">React 19 + Tailwind CSS</text>
        <text x="16" y="61" font-family="Plus Jakarta Sans" font-size="8.3" fill="#574D45">5 Rute Hash · Responsif Semua Layar</text>
        <text x="16" y="76" font-family="JetBrains Mono" font-size="7.4" fill="#7A6E63">2 Video HD · Room Tour · Peta Outlet</text>

        <path d="M218 47 H240 M234 40 L241 47 L234 54" stroke="#B91C1C" stroke-width="2.2" fill="none" stroke-linecap="round"/>

        <rect x="244" y="4" width="212" height="86" rx="8" fill="#1E1915"/>
        <text x="258" y="23" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#FDBA74">MODUL LOGIKA MURNI (TS)</text>
        <text x="258" y="43" font-family="Bricolage Grotesque" font-size="12" font-weight="800" fill="#FFFFFF">Validasi &amp; Hitung Otomatis</text>
        <text x="258" y="61" font-family="JetBrains Mono" font-size="7.8" fill="#E5D9C8">order · qris · promo · reservasi · cs</text>
        <text x="258" y="76" font-family="Plus Jakarta Sans" font-size="7.8" fill="#FDE68A">Teruji Unit Otomatis · localStorage</text>

        <path d="M460 47 H482 M476 40 L483 47 L476 54" stroke="#166534" stroke-width="2.2" fill="none" stroke-linecap="round"/>

        <rect x="486" y="4" width="212" height="86" rx="8" fill="#ECFDF5" stroke="#86EFAC" stroke-width="1.3"/>
        <text x="500" y="23" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#166534">OUTPUT &amp; DISTRIBUSI</text>
        <text x="500" y="43" font-family="Bricolage Grotesque" font-size="12" font-weight="800" fill="#1E1915">QRIS, Voucher &amp; WhatsApp</text>
        <text x="500" y="61" font-family="Plus Jakarta Sans" font-size="8.3" fill="#166534">Hosting CDN Vercel · Bundel Offline</text>
        <text x="500" y="76" font-family="JetBrains Mono" font-size="7.4" fill="#14532D">CS Resmi: 0838-2184-6574</text>
      </svg>
    </div>
  </main>
  ${renderBookFooter('7')}
</section>

<!-- ==================== HALAMAN 8: GOAL PROJECT — VISI, MISI & MASKOT ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:5mm;">
    <div>
      <h2 class="sec-title">Goal Project — <span class="red">Visi, Misi &amp; Maskot</span></h2>
      <p class="sec-intro">
        Arah pengembangan Website Kuliner Geprek Aja dirumuskan dari visi merek lokal Wonogiri, misi layanan pelanggan, serta filosofi karakter <strong>Maskot Ayam Ceria</strong> yang menjadi wajah ramah usaha.
      </p>
    </div>

    <div class="goal-hero">
      <div class="goal-mascot-frame">
        <img src="${assets.mascotWavingDataUri ?? assets.logoDataUri}" alt="Maskot Ayam Ceria Geprek Aja Melambai" />
        <div class="goal-mascot-title">Maskot Ayam Ceria</div>
        <div class="goal-mascot-sub">
          Pose melambai dan mengacungkan jempol mencerminkan sambutan hangat, rasa percaya diri atas mutu sajian, serta kedekatan dengan semua generasi.
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:3.6mm;">
        <div class="vm-card">
          <div class="vm-label">Visi Geprek Aja</div>
          <p style="font-size:8.65pt;line-height:1.5;color:#2E2620;">
            Menjadi destinasi kuliner ayam geprek kebanggaan <strong>Kabupaten Wonogiri</strong> yang menghadirkan tekstur renyah konsisten, sambal ulek segar sesuai selera, ruang makan ramah keluarga, serta kemudahan pemesanan digital yang cepat dan menyenangkan bagi setiap pelanggan.
          </p>
        </div>

        <div class="vm-card is-misi">
          <div class="vm-label">Misi &amp; Sasaran Utama Proyek</div>
          <ul class="vm-list">
            <li><strong>Transparansi Produk &amp; Harga:</strong> Menampilkan ragam menu higienis dengan foto asli, kisaran harga terbuka, serta kebebasan memilih tingkat kepedasan.</li>
            <li><strong>Efisiensi Pemesanan Digital:</strong> Memangkas waktu antre melalui alur keranjang cepat, estimasi rombongan otomatis, dan pembayaran QRIS instan.</li>
            <li><strong>Pengalaman Ramah Semua Usia:</strong> Menggabungkan fasilitas outlet keluarga dengan karakter maskot yang akrab bagi anak-anak, remaja, hingga orang tua.</li>
            <li><strong>Komunikasi Cabang Responsif:</strong> Menghubungkan pesanan, reservasi meja, dan masukan pelanggan langsung ke admin cabang Wonogiri Kota, Selogiri, dan Baturetno.</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="clean-card" style="padding:4.2mm 4.8mm;">
      <h3 class="sub-head" style="margin-bottom:3mm;"><span class="tag-num">M</span> Filosofi Warna Identitas &amp; Peran Maskot</h3>
      <div class="color-meaning-grid">
        <div class="color-chip-card">
          <div class="color-swatch" style="background:linear-gradient(90deg,#991B1B,#DC2626);"></div>
          <strong>Merah Cabai</strong>
          <p>Melambangkan keberanian rasa pedas nagih, energi dapur hangat, serta semangat pelayanan cepat kepada pelanggan.</p>
        </div>
        <div class="color-chip-card">
          <div class="color-swatch" style="background:linear-gradient(90deg,#D97706,#F59E0B);"></div>
          <strong>Kuning Keemasan</strong>
          <p>Menggambarkan kerenyahan tepung ayam krispi yang baru diangkat dari penggorengan dan kehangatan suasana makan bersama.</p>
        </div>
        <div class="color-chip-card">
          <div class="color-swatch" style="background:linear-gradient(90deg,#166534,#22C55E);"></div>
          <strong>Hijau Segar</strong>
          <p>Mewakili bahan alami segar seperti cabai, daun jeruk, dan lalapan bersih sekaligus komitmen kebersihan serta kehalalan dapur.</p>
        </div>
      </div>
    </div>
  </main>
  ${renderBookFooter('8')}
</section>

<!-- ==================== HALAMAN 9: BERANDA ATAS (#/BERANDA) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.2mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Beranda Atas</span> (#/beranda)</h2>
      <p class="sec-intro">
        Tampilan pembuka situs yang memuat navigasi utama, penguji level kepedasan interaktif, tombol pemesanan cepat, serta kartu sapaan maskot.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotBerandaDataUri,
      `${host}/#/beranda`,
      'Tampilan Halaman Beranda Atas Website Geprek Aja',
      berandaCallouts,
      174
    )}

    ${renderVerticalLegend(berandaCallouts, 'Keterangan Gambar — Beranda Atas:')}
  </main>
  ${renderBookFooter('9')}
</section>

<!-- ==================== HALAMAN 10: BERANDA VIDEO PROFIL (#/BERANDA) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.2mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Video Iklan Profil</span> (#/beranda)</h2>
      <p class="sec-intro">
        Bagian pengenalan visual berdurasi 01:30 di halaman Beranda yang menayangkan menu unggulan lengkap dengan tombol pintasan menuju katalog.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotBerandaVideoDataUri,
      `${host}/#/beranda · Video Iklan Profil 01:30 HD`,
      'Pemutar Video Iklan Profil Geprek Aja di Halaman Beranda',
      berandaVideoCallouts,
      174
    )}

    ${renderVerticalLegend(berandaVideoCallouts, 'Keterangan Gambar — Video Profil:')}
  </main>
  ${renderBookFooter('10')}
</section>

<!-- ==================== HALAMAN 11: HALAMAN MENU & FILTER (#/MENU) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.2mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Halaman Menu</span> (#/menu)</h2>
      <p class="sec-intro">
        Antarmuka katalog utama yang dilengkapi filter kategori terbaru, kartu bundling hemat harian, dan banner paket ayam utuh.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotMenuDataUri,
      `${host}/#/menu`,
      'Tampilan Halaman Menu dengan Filter Kategori Terbaru',
      shopCallouts,
      174
    )}

    ${renderVerticalLegend(shopCallouts, 'Keterangan Gambar — Halaman Menu:')}
  </main>
  ${renderBookFooter('11')}
</section>

<!-- ==================== HALAMAN 12: FORMULIR PAKET ROMBONGAN (#/MENU) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.2mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Paket Rombongan</span> (#/menu)</h2>
      <p class="sec-intro">
        Kalkulator estimasi pesanan box acara di halaman Menu yang kini terintegrasi langsung dengan penambahan potongan ayam Ala Carte tanpa nasi.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotQuickOrderDataUri,
      `${host}/#/menu#pesan-rombongan-katalog`,
      'Formulir Paket Rombongan dan Tambahan Ala Carte Tanpa Nasi',
      groupOrderCallouts,
      174
    )}

    ${renderVerticalLegend(groupOrderCallouts, 'Keterangan Gambar — Formulir Paket Rombongan:')}
  </main>
  ${renderBookFooter('12')}
</section>

<!-- ==================== HALAMAN 13: CHECKOUT EMAIL VALID (#/MENU) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.2mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Checkout Email Valid</span> (#/menu)</h2>
      <p class="sec-intro">
        Formulir konfirmasi pesanan sebelum pembayaran yang mewajibkan pengisian identitas lengkap termasuk alamat email aktif yang valid.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotCheckoutEmailDataUri ?? assets.shotQrisDataUri,
      `${host}/#/menu · Konfirmasi Pesanan & Metode Bayar`,
      'Formulir Checkout dengan Validasi Email Aktif Wajib Diisi',
      checkoutEmailCallouts,
      174
    )}

    ${renderVerticalLegend(checkoutEmailCallouts, 'Keterangan Gambar — Formulir Checkout:')}
  </main>
  ${renderBookFooter('13')}
</section>

<!-- ==================== HALAMAN 14: SCAN QRIS (#/MENU) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.2mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Scan QRIS</span> (#/menu)</h2>
      <p class="sec-intro">
        Layar pembayaran digital yang menampilkan kode QR dinamis resmi beserta timer transaksi, tombol simpan gambar, dan konfirmasi ke cabang.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotQrisDataUri,
      `${host}/#/menu · Scan QRIS Standar Nasional`,
      'Tampilan Modal Scan QRIS Standar Nasional Geprek Aja',
      qrisCallouts,
      174
    )}

    ${renderVerticalLegend(qrisCallouts, 'Keterangan Gambar — Pembayaran QRIS:')}
  </main>
  ${renderBookFooter('14')}
</section>

<!-- ==================== HALAMAN 15: KEMASAN & BUNDLING (#/PROMO) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.2mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Galeri &amp; Promo</span> (#/promo)</h2>
      <p class="sec-intro">
        Halaman khusus untuk meninjau mutu kemasan box kraft resmi, penyajian higienis, dan paket bundling rombongan siap pesan.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotPromoVideoDataUri,
      `${host}/#/promo`,
      'Tampilan Galeri Kemasan Box Kraft dan Bundling Acara',
      promoCallouts,
      174
    )}

    ${renderVerticalLegend(promoCallouts, 'Keterangan Gambar — Galeri & Promo:')}
  </main>
  ${renderBookFooter('15')}
</section>

<!-- ==================== HALAMAN 16: ROOM TOUR OUTLET (#/RESERVASI) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.2mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Room Tour Outlet</span> (#/reservasi)</h2>
      <p class="sec-intro">
        Tayangan tur ruangan di bagian atas halaman Reservasi Meja agar calon pengunjung dapat melihat kenyamanan interior sebelum memesan tempat.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotReservasiRoomTourDataUri,
      `${host}/#/reservasi · Room Tour Outlet`,
      'Video Room Tour Suasana Outlet Geprek Aja',
      reservasiRoomTourCallouts,
      174
    )}

    ${renderVerticalLegend(reservasiRoomTourCallouts, 'Keterangan Gambar — Room Tour:')}
  </main>
  ${renderBookFooter('16')}
</section>

<!-- ==================== HALAMAN 17: FORMULIR RESERVASI MEJA (#/RESERVASI) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.2mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Formulir Reservasi</span> (#/reservasi)</h2>
      <p class="sec-intro">
        Formulir pemesanan meja dine-in dengan pilihan cabang, tanggal, slot jam kedatangan, dan fasilitas area keluarga atau rombongan.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotReservasiFormDataUri,
      `${host}/#/reservasi · Formulir Booking Meja`,
      'Formulir Reservasi Meja Dine-In Website Geprek Aja',
      reservasiFormCallouts,
      174
    )}

    ${renderVerticalLegend(reservasiFormCallouts, 'Keterangan Gambar — Formulir Reservasi:')}
  </main>
  ${renderBookFooter('17')}
</section>

<!-- ==================== HALAMAN 18: CONTACT US (#/CONTACT) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.2mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Contact Us</span> (#/contact)</h2>
      <p class="sec-intro">
        Layanan pengaduan, pertanyaan menu, saran fasilitas, dan permintaan katering dalam satu formulir multi-topik yang langsung terhubung ke tim CS.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotContactDataUri,
      `${host}/#/contact`,
      'Tampilan Formulir Contact Us dan Pengaduan Multi-Topik',
      contactCallouts,
      174
    )}

    ${renderVerticalLegend(contactCallouts, 'Keterangan Gambar — Contact Us:')}
  </main>
  ${renderBookFooter('18')}
</section>

<!-- ==================== HALAMAN 19: TABEL REFERENSI RESMI ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.8mm;">
    <div>
      <h2 class="sec-title">Tabel <span class="red">Referensi Resmi</span> Proyek</h2>
      <p class="sec-intro">
        Tautan resmi untuk mengakses dokumen Manual Book, kode sumber proyek, serta rilis produksi terbaru Website Kuliner Geprek Aja.
      </p>
    </div>

    <div class="clean-card" style="padding:4.6mm 5mm;">
      <h3 class="sub-head" style="margin-bottom:3mm;"><span class="tag-num">R</span> Tautan Resmi Proyek</h3>
      <div class="ref-card-list">
        <div class="ref-item-card">
          <div class="ref-badge-box is-drive">GD</div>
          <div>
            <div class="ref-item-head">
              <span class="ref-item-name">01. Google Drive Manual Book</span>
              <span class="ref-item-tag">Arsip Dokumen PDF</span>
            </div>
            <div class="ref-item-desc">Folder penyimpanan dokumen PDF Manual Book beserta lampiran dokumentasi proyek.</div>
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
            <div class="ref-item-desc">Repositori sumber aplikasi berbasis React 19, TypeScript, Tailwind CSS, dan pengujian unit.</div>
            <a class="ref-item-url" href="${escapeHtml(MANUAL_BOOK_AUTHOR.githubUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.githubUrl)}</a>
          </div>
        </div>

        <div class="ref-item-card">
          <div class="ref-badge-box is-vercel">VC</div>
          <div>
            <div class="ref-item-head">
              <span class="ref-item-name">03. Vercel Live Website (Terbaru)</span>
              <span class="ref-item-tag">Rilis Produksi Online</span>
            </div>
            <div class="ref-item-desc">Alamat publikasi terbaru Website Kuliner Geprek Aja yang aktif di desktop, tablet, dan ponsel.</div>
            <a class="ref-item-url" href="${escapeHtml(MANUAL_BOOK_AUTHOR.vercelUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.vercelUrl)}</a>
          </div>
        </div>
      </div>
    </div>

    <div class="clean-card" style="padding:4.2mm 4.8mm;">
      <h3 class="sub-head" style="margin-bottom:2.8mm;"><span class="tag-num">C</span> Kanal &amp; Lokasi 3 Cabang Resmi Wonogiri</h3>
      <div class="branch-grid-3" style="margin-bottom:3mm;">
        <div class="branch-mini">
          <strong>Wonogiri Kota (Pusat)</strong>
          <span>Jl. Jend. Sudirman No. 88 (Depan Alun-Alun Giri Krida Bakti) · 10:00–22:00 WIB</span>
        </div>
        <div class="branch-mini">
          <strong>Cabang Selogiri</strong>
          <span>Area strategis Selogiri · Dine-in AC, Takeaway &amp; pesan antar · 10:00–22:00 WIB</span>
        </div>
        <div class="branch-mini">
          <strong>Cabang Baturetno</strong>
          <span>Kawasan Baturetno · Kursi balita, musholla &amp; parkir luas · 10:00–22:00 WIB</span>
        </div>
      </div>
      <div style="font-size:8.1pt;color:#463C34;background:#FAF6F0;border:0.7pt solid #E5D9C8;border-radius:1.8mm;padding:2.2mm 3mm;text-align:center;">
        WhatsApp Resmi: <strong class="font-mono">${escapeHtml(MANUAL_BOOK_AUTHOR.whatsappDisplay)}</strong> &nbsp;·&nbsp; Instagram: <strong>${escapeHtml(MANUAL_BOOK_AUTHOR.instagram)}</strong> &nbsp;·&nbsp; TikTok: <strong>${escapeHtml(MANUAL_BOOK_AUTHOR.tiktok)}</strong>
      </div>
    </div>
  </main>
  ${renderBookFooter('19')}
</section>

<!-- ==================== HALAMAN 20: COVER PENUTUP ==================== -->
<section class="book-page cover-back">
  <div class="cb-top-stripe" aria-hidden="true"></div>

  <div class="cb-center">
    <div class="cb-logos">
      <div class="cb-logo-card">
        <img src="${assets.logoDataUri}" alt="Logo Geprek Aja" />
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

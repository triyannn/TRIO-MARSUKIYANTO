import { MENU_ITEMS } from '../data/menuData';

export const MANUAL_BOOK_AUTHOR = {
  name: 'TRIO MARSUKIYANTO',
  coAuthor: "Fauzia Dhiyaa' Farros, S.Kom., M.Kom.",
  authorsFull: "Trio Marsukiyanto, Fauzia Dhiyaa' Farros, S.Kom., M.Kom.",
  nim: '062502035',
  university: 'UNIVERSITAS SUGENG HARTONO',
  prodiFakultas: 'DIGITAL BUSINESS FAKULTAS HUKUM BISNIS DAN TEKNOLOGI',
  edition: 'Edisi Buku Panduan 20 Halaman · 2027',
  copyright: "Copyright © 2027 · Trio Marsukiyanto, Fauzia Dhiyaa' Farros, S.Kom., M.Kom.",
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
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Pembayaran',
    title: 'Cover Depan: Manual Book Website Geprek Aja',
    page: 1,
  },
  {
    number: '02',
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Pembayaran',
    title: 'Identitas Penulis & Program Studi',
    page: 2,
  },
  {
    number: '03',
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Pembayaran',
    title: 'Daftar Isi Buku Panduan',
    page: 3,
  },
  {
    number: '04',
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Pembayaran',
    title: 'Tabel Segmentasi Umur, Pekerjaan & Menu Rekomendasi',
    page: 4,
  },
  {
    number: '05',
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Pembayaran',
    title: 'Kategori Menu & Rentang Harga (Bagian 1: Geprek & Ala Carte)',
    page: 5,
  },
  {
    number: '06',
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Pembayaran',
    title: 'Kategori Menu & Rentang Harga (Bagian 2: Paket, Minuman & Box)',
    page: 6,
  },
  {
    number: '07',
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Pembayaran',
    title: 'Plan Pembayaran & Alur Transaksi Checkout',
    page: 7,
  },
  {
    number: '08',
    section: 'Bagian 1 · Identitas, Segmentasi, Kategori Harga & Pembayaran',
    title: 'Goal Project — Visi, Misi & Maskot Ayam Ceria',
    page: 8,
  },
  {
    number: '09',
    section: 'Bagian 2 · Panduan Interaktif Website (1 Tampilan / Halaman)',
    title: 'Header & Navigasi Utama Website',
    page: 9,
  },
  {
    number: '10',
    section: 'Bagian 2 · Panduan Interaktif Website (1 Tampilan / Halaman)',
    title: 'Beranda, Maskot Berdiri & Penguji Level Pedas (#/beranda)',
    page: 10,
  },
  {
    number: '11',
    section: 'Bagian 2 · Panduan Interaktif Website (1 Tampilan / Halaman)',
    title: 'Halaman Menu, Filter Kategori & Meter Pedas (#/menu)',
    page: 11,
  },
  {
    number: '12',
    section: 'Bagian 2 · Panduan Interaktif Website (1 Tampilan / Halaman)',
    title: 'Formulir Paket Rombongan & Ala Carte Tanpa Nasi (#/menu)',
    page: 12,
  },
  {
    number: '13',
    section: 'Bagian 2 · Panduan Interaktif Website (1 Tampilan / Halaman)',
    title: 'Formulir Checkout dengan Email Aktif Wajib Valid (#/menu)',
    page: 13,
  },
  {
    number: '14',
    section: 'Bagian 2 · Panduan Interaktif Website (1 Tampilan / Halaman)',
    title: 'Pembayaran Scan QRIS Standar Nasional (#/menu)',
    page: 14,
  },
  {
    number: '15',
    section: 'Bagian 2 · Panduan Interaktif Website (1 Tampilan / Halaman)',
    title: 'Galeri Sajian & Paket Acara (#/promo)',
    page: 15,
  },
  {
    number: '16',
    section: 'Bagian 2 · Panduan Interaktif Website (1 Tampilan / Halaman)',
    title: 'Formulir Reservasi Meja Dine-In (#/reservasi)',
    page: 16,
  },
  {
    number: '17',
    section: 'Bagian 2 · Panduan Interaktif Website (1 Tampilan / Halaman)',
    title: 'Contact Us, Customer Service Resmi & FAQ (#/contact)',
    page: 17,
  },
  {
    number: '18',
    section: 'Bagian 2 · Panduan Interaktif Website (1 Tampilan / Halaman)',
    title: 'Footer, Logo Halal Indonesia & Copyright 2027',
    page: 18,
  },
  {
    number: '19',
    section: 'Bagian 3 · Referensi Resmi & Cover Penutup',
    title: 'Tabel Referensi Resmi (GitHub, Drive & Vercel)',
    page: 19,
  },
  {
    number: '20',
    section: 'Bagian 3 · Referensi Resmi & Cover Penutup',
    title: 'Cover Penutup & Copyright 2027',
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
  standingMascotDataUri?: string;
  shotHeaderDataUri?: string;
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
  shotFooterDataUri?: string;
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
  extraBoxes?: Array<{ x: number; y: number; w: number; h: number }>;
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
    <div class="bth-title">MANUAL BOOK WEBSITE GEPREK AJA</div>
    <div class="bth-rule" aria-hidden="true"></div>
  </header>`;
}

function renderBookFooter(pageLabel: string): string {
  return `
  <div class="corner-quarter" aria-hidden="true"></div>
  <footer class="book-bottom-bar">
    <span class="bbb-brand">MANUAL BOOK WEBSITE GEPREK AJA</span>
    <span class="bbb-page">${escapeHtml(pageLabel)}</span>
    <span class="bbb-copy">${escapeHtml(MANUAL_BOOK_AUTHOR.copyright)}</span>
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
      ${[c.box, ...(c.extraBoxes ?? [])]
        .map(
          (b) => `
      <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="10"
            fill="rgba(220,38,38,0.05)" stroke="#FFFFFF" stroke-width="7" />
      <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="10"
            fill="none" stroke="#DC2626" stroke-width="4" />`
        )
        .join('')}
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

/**
 * Renders a wide UI strip (Header or Footer) uncropped inside a padded cream canvas
 * so red callout badges & arrows float cleanly above/below without obscuring pixels.
 */
function renderAnnotatedBanner(
  dataUri: string,
  urlLabel: string,
  altText: string,
  imgW: number,
  imgH: number,
  padTop: number,
  padBottom: number,
  callouts: CalloutMarker[],
  widthMm = 176
): string {
  const totalH = padTop + imgH + padBottom;
  const imgTag = dataUri
    ? `<image href="${dataUri}" x="0" y="${padTop}" width="${imgW}" height="${imgH}" preserveAspectRatio="xMidYMid meet" />`
    : `<rect x="0" y="${padTop}" width="${imgW}" height="${imgH}" fill="#EFE8DD" />`;

  return `
  <figure class="shot-frame" style="width:${widthMm}mm;margin:0 auto;">
    <div class="sf-chrome">
      <div class="sf-dots">
        <span class="r"></span><span class="y"></span><span class="g"></span>
      </div>
      <div class="sf-url">${escapeHtml(urlLabel)}</div>
    </div>
    <div class="shot-banner-wrap">
      <svg viewBox="0 0 ${imgW} ${totalH}" style="width:100%;height:auto;display:block;" role="img" aria-label="${escapeHtml(altText)}">
        <defs>
          <marker id="red-arrow-tip" markerWidth="10" markerHeight="10" refX="7.5" refY="5" orient="auto">
            <path d="M1,1.5 L8.5,5 L1,8.5 Z" fill="#DC2626" stroke="#FFFFFF" stroke-width="0.9" />
          </marker>
          <filter id="banner-shadow" x="-2%" y="-10%" width="104%" height="125%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#1E1915" flood-opacity="0.10" />
          </filter>
        </defs>
        <rect x="0" y="0" width="${imgW}" height="${totalH}" fill="#FBF7F0" />
        <rect x="0" y="${padTop}" width="${imgW}" height="${imgH}" fill="#FFFFFF" filter="url(#banner-shadow)" />
        ${imgTag}
        <line x1="0" y1="${padTop}" x2="${imgW}" y2="${padTop}" stroke="#E5D9C8" stroke-width="1.5" />
        <line x1="0" y1="${padTop + imgH}" x2="${imgW}" y2="${padTop + imgH}" stroke="#E5D9C8" stroke-width="1.5" />
        ${callouts
          .map(
            (c) => `
        <rect x="${c.box.x}" y="${c.box.y + padTop}" width="${c.box.w}" height="${c.box.h}" rx="8"
              fill="rgba(220,38,38,0.06)" stroke="#FFFFFF" stroke-width="6" />
        <rect x="${c.box.x}" y="${c.box.y + padTop}" width="${c.box.w}" height="${c.box.h}" rx="8"
              fill="none" stroke="#DC2626" stroke-width="3.6" />
        <line x1="${c.arrowFrom.x}" y1="${c.arrowFrom.y}" x2="${c.arrowTo.x}" y2="${c.arrowTo.y + padTop}"
              stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" />
        <line x1="${c.arrowFrom.x}" y1="${c.arrowFrom.y}" x2="${c.arrowTo.x}" y2="${c.arrowTo.y + padTop}"
              stroke="#DC2626" stroke-width="4" stroke-linecap="round" marker-end="url(#red-arrow-tip)" />
        <circle cx="${c.arrowFrom.x}" cy="${c.arrowFrom.y}" r="22" fill="#DC2626" stroke="#FFFFFF" stroke-width="4" />
        <text x="${c.arrowFrom.x}" y="${c.arrowFrom.y + 8}" text-anchor="middle"
              font-family="JetBrains Mono, monospace" font-size="22" font-weight="800" fill="#FFFFFF">${c.num}</text>`
          )
          .join('')}
      </svg>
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

  // Exact DOM-measured callout coordinates
  // Header (00-header.png: 1440×85; padTop=118, padBottom=118 -> totalH=321)
  const headerCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 162, y: 12, w: 159, h: 48 },
      arrowFrom: { x: 241, y: 54 },
      arrowTo: { x: 241, y: 5 },
      title: 'Logo Maskot & Wordmark Geprek Aja',
      detail: 'Tautan cepat menuju halaman Beranda dari halaman mana pun saat diklik.',
    },
    {
      num: 2,
      box: { x: 478, y: 14, w: 476, h: 44 },
      arrowFrom: { x: 716, y: 266 },
      arrowTo: { x: 716, y: 64 },
      title: 'Lima Menu Navigasi Utama',
      detail: 'Akses langsung ke halaman Beranda, Menu, Galeri & Promo, Reservasi Meja, dan Contact Us.',
    },
    {
      num: 3,
      box: { x: 481, y: 16, w: 65, h: 40 },
      arrowFrom: { x: 513, y: 54 },
      arrowTo: { x: 513, y: 9 },
      title: 'Indikator Halaman Aktif',
      detail: 'Garis bawah berwarna menandai halaman yang sedang dibuka (hijau pada Beranda, merah pada Menu).',
    },
    {
      num: 4,
      box: { x: 1110, y: 12, w: 169, h: 48 },
      arrowFrom: { x: 1194, y: 54 },
      arrowTo: { x: 1194, y: 5 },
      title: 'Tombol Keranjang & Penghitung Item',
      detail: 'Menampilkan jumlah item tersimpan secara langsung dan membuka laci keranjang pesanan.',
    },
  ];

  // Beranda (01-beranda.png: 1440×900)
  const berandaCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 164, y: 482, w: 540, h: 134 },
      arrowFrom: { x: 96, y: 549 },
      arrowTo: { x: 156, y: 549 },
      title: 'Penguji Level Pedas (Lv.0–Lv.5)',
      detail: 'Pilih level untuk meninjau profil kepedasan sebelum masuk ke halaman pemesanan.',
    },
    {
      num: 2,
      box: { x: 164, y: 632, w: 226, h: 58 },
      arrowFrom: { x: 277, y: 760 },
      arrowTo: { x: 277, y: 698 },
      title: 'Tombol Pesan Menu Sekarang',
      detail: 'Membuka katalog interaktif; di sebelahnya tersedia pintasan WhatsApp resmi 0838-2184-6574.',
    },
    {
      num: 3,
      box: { x: 774, y: 130, w: 170, h: 214 },
      arrowFrom: { x: 692, y: 237 },
      arrowTo: { x: 766, y: 237 },
      title: 'Maskot Ayam Berdiri Beranimasi',
      detail: 'Karakter transparan yang melambai dengan aksen cabai & percikan renyah; klik untuk sapaan baru.',
    },
    {
      num: 4,
      box: { x: 757, y: 373, w: 498, h: 284 },
      arrowFrom: { x: 1340, y: 515 },
      arrowTo: { x: 1263, y: 515 },
      title: 'Kartu Foto Outlet & Jam Operasional',
      detail: 'Menampilkan suasana depan resto Geprek Aja Wonogiri beserta jam buka 10:00–22:00 WIB.',
    },
  ];

  // Menu (03-menu.png: 1440×900 — tanpa banner Promo Hemat)
  const shopCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 740, y: 146, w: 536, h: 52 },
      arrowFrom: { x: 652, y: 172 },
      arrowTo: { x: 732, y: 172 },
      title: 'Tab Filter Kategori Produk',
      detail: 'Menyaring daftar ke Semua Menu, Menu Geprek, Ala Carte, Paket Rombongan, atau Minuman.',
    },
    {
      num: 2,
      box: { x: 162, y: 219, w: 1116, h: 98 },
      arrowFrom: { x: 96, y: 268 },
      arrowTo: { x: 154, y: 268 },
      title: 'Panduan Level Pedas & Indikator Api',
      detail: 'Klik Lv.0–Lv.5 untuk menyalakan meter ikon api interaktif sesuai tingkat kepedasan pilihan.',
    },
    {
      num: 3,
      box: { x: 164, y: 339, w: 360, h: 526 },
      arrowFrom: { x: 96, y: 602 },
      arrowTo: { x: 156, y: 602 },
      title: 'Kartu Produk & Tombol Pilih Level',
      detail: 'Menampilkan foto asli, harga transparan, deskripsi singkat, serta akses cepat ke modal pesanan.',
    },
  ];

  // Paket Rombongan (04-group-order.png: 1440×900 — kartu penuh terpusat presisi)
  const groupOrderCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 660, y: 218, w: 545, h: 67 },
      arrowFrom: { x: 1322, y: 251 },
      arrowTo: { x: 1213, y: 251 },
      title: 'Pilihan Preset Paket Nasi Box',
      detail: 'Klik Box Hemat, Box Mozza, atau Box Komplit untuk memperbarui foto dan tarif otomatis.',
    },
    {
      num: 2,
      box: { x: 235, y: 363, w: 317, h: 105 },
      arrowFrom: { x: 118, y: 415 },
      arrowTo: { x: 227, y: 415 },
      title: 'Pintasan Jumlah Kotak (10–500)',
      detail: 'Pilih 20/30/50/100 box atau ketik angka manual; potongan volume otomatis diterapkan.',
    },
    {
      num: 3,
      box: { x: 561, y: 363, w: 643, h: 105 },
      extraBoxes: [{ x: 235, y: 476, w: 969, h: 69 }],
      arrowFrom: { x: 1322, y: 415 },
      arrowTo: { x: 1212, y: 415 },
      title: 'Pilihan Paket, Minuman & Data Acara',
      detail: 'Tentukan minuman pendamping per box, cabang dapur penyiapan, nama pemesan, dan jadwal acara.',
    },
    {
      num: 4,
      box: { x: 236, y: 559, w: 967, h: 183 },
      arrowFrom: { x: 118, y: 650 },
      arrowTo: { x: 228, y: 650 },
      title: 'Tambahan Potongan Ayam Ala Carte',
      detail: 'Tambahkan satuan Sayap, Paha Bawah, Paha Atas, atau Dada tanpa nasi langsung untuk rombongan.',
    },
  ];

  // Checkout Email Valid (05-checkout-email.png: 1440×900)
  const checkoutEmailCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 478, y: 318, w: 484, h: 190 },
      arrowFrom: { x: 386, y: 413 },
      arrowTo: { x: 470, y: 413 },
      title: 'Nama Pemesan & Nomor WhatsApp',
      detail: 'Kolom wajib dengan validasi huruf tanpa angka untuk nama dan 9–15 digit nomor aktif.',
    },
    {
      num: 2,
      box: { x: 478, y: 528, w: 484, h: 86 },
      arrowFrom: { x: 1060, y: 571 },
      arrowTo: { x: 970, y: 571 },
      title: 'Alamat Email Aktif Wajib Valid',
      detail: 'Sistem menolak format tidak valid agar rincian bukti pesanan terkirim ke email yang benar.',
    },
    {
      num: 3,
      box: { x: 478, y: 710, w: 484, h: 128 },
      arrowFrom: { x: 386, y: 774 },
      arrowTo: { x: 470, y: 774 },
      title: 'Pilihan Metode Pembayaran',
      detail: 'Tersedia QRIS Instan, E-Wallet Langsung, Virtual Account Bank, dan Bayar Tunai di Kasir.',
    },
  ];

  // QRIS (06-qris.png: 1440×900)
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
      box: { x: 576, y: 210, w: 288, h: 446 },
      arrowFrom: { x: 474, y: 433 },
      arrowTo: { x: 568, y: 433 },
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

  // Galeri & Promo (07-promo.png: 1440×900 — tanpa video & tanpa running text)
  const promoCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 162, y: 112, w: 570, h: 126 },
      arrowFrom: { x: 90, y: 175 },
      arrowTo: { x: 154, y: 175 },
      title: 'Tajuk Utama Galeri & Promo',
      detail: 'Menjelaskan racikan segar harian untuk makan di tempat maupun paket rombongan Wonogiri.',
    },
    {
      num: 2,
      box: { x: 1072, y: 244, w: 204, h: 52 },
      arrowFrom: { x: 1352, y: 270 },
      arrowTo: { x: 1284, y: 270 },
      title: 'Tombol Jelajahi Semua Menu',
      detail: 'Pintasan satu klik menuju katalog lengkap untuk langsung memilih varian dan level pedas.',
    },
    {
      num: 3,
      box: { x: 164, y: 320, w: 1112, h: 528 },
      arrowFrom: { x: 90, y: 584 },
      arrowTo: { x: 156, y: 584 },
      title: 'Tiga Kartu Foto Sajian Unggulan',
      detail: 'Tampilan bersih tanpa teks berjalan maupun pemutar video: Sambal Korek, Mozza & Lombok Ijo, dan Dine-In.',
    },
  ];

  // Reservasi Form (09-reservasi-form.png: 1440×900 — termasuk 4 langkah & form lengkap)
  const reservasiFormCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 162, y: 18, w: 1116, h: 122 },
      arrowFrom: { x: 90, y: 79 },
      arrowTo: { x: 154, y: 79 },
      title: 'Ringkasan 4 Langkah Reservasi',
      detail: 'Panduan singkat: Pilih Cabang, Atur Jam & Area, Dapatkan Kode Booking, lalu Meja Siap Menyambut.',
    },
    {
      num: 2,
      box: { x: 192, y: 280, w: 1056, h: 162 },
      arrowFrom: { x: 90, y: 361 },
      arrowTo: { x: 184, y: 361 },
      title: 'Cabang, Identitas, Tanggal & Tamu',
      detail: 'Pilihan 3 cabang Wonogiri, nama, nomor WhatsApp, tanggal, serta pintasan jumlah 2/4/8/15 tamu.',
    },
    {
      num: 3,
      box: { x: 192, y: 454, w: 1056, h: 170 },
      arrowFrom: { x: 1352, y: 539 },
      arrowTo: { x: 1256, y: 539 },
      title: 'Slot Jam & Pilihan Area Meja',
      detail: 'Slot 11:00–20:30 WIB beserta opsi Kursi Anak, Sofa Booth AC, Area Rombongan, atau Dekat Musholla.',
    },
    {
      num: 4,
      box: { x: 192, y: 764, w: 1056, h: 60 },
      arrowFrom: { x: 1352, y: 794 },
      arrowTo: { x: 1256, y: 794 },
      title: 'Konfirmasi Booking Meja',
      detail: 'Menerbitkan kode reservasi RSV-* bebas DP (<10 orang) dan draf konfirmasi WhatsApp.',
    },
  ];

  // Contact Us (10-contact.png: 1440×900 — termasuk banner maskot CS & FAQ)
  const contactCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 192, y: 259, w: 1056, h: 60 },
      arrowFrom: { x: 96, y: 289 },
      arrowTo: { x: 184, y: 289 },
      title: 'Tombol Kirim Laporan ke WhatsApp CS',
      detail: 'Menggabungkan seluruh tab layanan opsional menjadi satu pesan resmi berformat rapi.',
    },
    {
      num: 2,
      box: { x: 162, y: 392, w: 1116, h: 188 },
      arrowFrom: { x: 1352, y: 486 },
      arrowTo: { x: 1286, y: 486 },
      title: 'Kartu Customer Service Resmi & Maskot',
      detail: 'Menampilkan maskot CS ber-headset, tombol Chat WhatsApp, nomor 0838-2184-6574, dan jam respons.',
    },
    {
      num: 3,
      box: { x: 162, y: 620, w: 1116, h: 266 },
      arrowFrom: { x: 96, y: 753 },
      arrowTo: { x: 154, y: 753 },
      title: 'Bagian Pertanyaan Umum (FAQ)',
      detail: 'Daftar jawaban cepat seputar pengisian tab layanan, menu aman anak, nasi kotak, dan tindak lanjut.',
    },
  ];

  // Footer (11-footer.png: 1440×188; padTop=118, padBottom=118 -> totalH=424)
  const footerCallouts: CalloutMarker[] = [
    {
      num: 1,
      box: { x: 160, y: 23, w: 266, h: 46 },
      arrowFrom: { x: 293, y: 54 },
      arrowTo: { x: 293, y: 16 },
      title: 'Identitas Brand & Lokasi Kabupaten Wonogiri',
      detail: 'Menampilkan logo resmi Geprek Aja beserta penegasan wilayah layanan di Kabupaten Wonogiri.',
    },
    {
      num: 2,
      box: { x: 870, y: 26, w: 410, h: 40 },
      arrowFrom: { x: 1075, y: 54 },
      arrowTo: { x: 1075, y: 19 },
      title: 'Tautan Navigasi Footer',
      detail: 'Pintasan cepat untuk berpindah antar 5 halaman utama setelah menggulir hingga bagian bawah situs.',
    },
    {
      num: 3,
      box: { x: 160, y: 92, w: 192, h: 70 },
      arrowFrom: { x: 256, y: 370 },
      arrowTo: { x: 256, y: 169 },
      title: 'Logo Resmi Halal Indonesia (BPJPH)',
      detail: 'Menampilkan simbol Halal Indonesia berwarna ungu resmi sebagai komitmen bahan dan olahan higienis.',
    },
    {
      num: 4,
      box: { x: 352, y: 102, w: 304, h: 52 },
      arrowFrom: { x: 504, y: 370 },
      arrowTo: { x: 504, y: 161 },
      title: 'Copyright 2027 & Nama Penulis',
      detail: "Mencantumkan hak cipta tahun 2027 serta nama penyusun: Trio Marsukiyanto, Fauzia Dhiyaa' Farros, S.Kom., M.Kom.",
    },
    {
      num: 5,
      box: { x: 848, y: 106, w: 432, h: 44 },
      arrowFrom: { x: 1064, y: 370 },
      arrowTo: { x: 1064, y: 157 },
      title: 'Kanal WhatsApp, Instagram & TikTok Resmi',
      detail: 'Tautan aktif ke WhatsApp 0838-2184-6574, Instagram @geprek_aja.id, dan TikTok @geprek_aja.',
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
    padding: 0 11mm;
    background: linear-gradient(90deg, #2B0B0B 0%, #6B1414 52%, #2B0B0B 100%);
    border-top: 0.9pt solid rgba(251, 191, 36, 0.55);
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 3mm;
    flex-shrink: 0;
  }
  .bbb-brand {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 7pt;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #FDE68A;
    white-space: nowrap;
  }
  .bbb-copy {
    font-size: 6.7pt;
    font-weight: 600;
    color: #FFFFFF;
    opacity: 0.96;
    white-space: nowrap;
    letter-spacing: 0.01em;
  }
  .bbb-page {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 8.8pt;
    font-weight: 800;
    background: rgba(255, 255, 255, 0.14);
    border: 0.7pt solid rgba(253, 230, 138, 0.45);
    color: #FFFFFF;
    padding: 0.6mm 2.8mm;
    border-radius: 99px;
    letter-spacing: 0.04em;
    white-space: nowrap;
    flex-shrink: 0;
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

  /* ======== COVER DEPAN (HAL 1) — EDITORIAL LUXURY ======== */
  .cover-front {
    background:
      radial-gradient(circle at 88% 12%, rgba(217, 119, 6, 0.16) 0%, rgba(217, 119, 6, 0) 42%),
      radial-gradient(circle at 12% 38%, rgba(185, 28, 28, 0.08) 0%, rgba(185, 28, 28, 0) 48%),
      linear-gradient(162deg, #FFFDF9 0%, #FBF3E4 52%, #F3E4CB 100%);
  }
  .cf-top-stripe {
    height: 7pt;
    background: linear-gradient(90deg, #7F1D1D 0%, #B91C1C 38%, #EA580C 72%, #D97706 100%);
    flex-shrink: 0;
  }
  .cf-gold-frame {
    position: absolute;
    inset: 8mm 8mm 8mm 8mm;
    border: 0.9pt solid rgba(180, 128, 38, 0.42);
    border-radius: 3.5mm;
    pointer-events: none;
    z-index: 2;
  }
  .cf-gold-frame-inner {
    position: absolute;
    inset: 9.8mm 9.8mm 9.8mm 9.8mm;
    border: 0.4pt solid rgba(185, 28, 28, 0.22);
    border-radius: 2.6mm;
    pointer-events: none;
    z-index: 2;
  }
  .cf-bg-blur {
    position: absolute;
    inset: 7pt 0 0 0;
    width: 100%;
    height: calc(100% - 7pt);
    object-fit: cover;
    opacity: 0.055;
    filter: blur(8px) saturate(0.7);
    pointer-events: none;
    z-index: 0;
  }
  .cf-arc {
    position: absolute;
    right: -42mm;
    top: -32mm;
    width: 138mm;
    height: 138mm;
    border-radius: 999px;
    border: 15mm solid #991B1B;
    opacity: 0.09;
    pointer-events: none;
    z-index: 1;
  }
  .cf-arc-inner {
    position: absolute;
    right: -12mm;
    top: 4mm;
    width: 88mm;
    height: 88mm;
    border-radius: 999px;
    border: 5.5mm solid #D97706;
    opacity: 0.16;
    pointer-events: none;
    z-index: 1;
  }
  .cf-corner-ribbon {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 14mm;
    background: linear-gradient(90deg, #2B0B0B 0%, #6B1414 52%, #2B0B0B 100%);
    border-top: 0.9pt solid rgba(251, 191, 36, 0.55);
    z-index: 4;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 11mm;
    gap: 4mm;
  }
  .cf-corner-ribbon .rb-brand {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 8pt;
    font-weight: 800;
    letter-spacing: 0.07em;
    color: #FDE68A;
    white-space: nowrap;
  }
  .cf-corner-ribbon .rb-copy {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 7.4pt;
    font-weight: 600;
    color: #FFFFFF;
    opacity: 0.96;
    white-space: nowrap;
  }
  .cf-head-row {
    position: relative;
    z-index: 3;
    padding: 15mm 16mm 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .cf-edition-eyebrow {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.6pt;
    font-weight: 800;
    letter-spacing: 0.18em;
    color: #9A3412;
    text-transform: uppercase;
  }
  .cf-manual-word {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 15.5pt;
    font-weight: 800;
    line-height: 1.04;
    color: var(--ink);
    letter-spacing: 0.02em;
    margin-top: 1.2mm;
  }
  .cf-manual-bar {
    margin-top: 2mm;
    width: 24mm;
    height: 2.6pt;
    border-radius: 99px;
    background: linear-gradient(90deg, #B91C1C 0%, #D97706 100%);
  }
  .cf-dual-logos {
    display: flex;
    align-items: center;
    gap: 2.6mm;
    background: rgba(255, 255, 255, 0.92);
    border: 0.85pt solid rgba(180, 128, 38, 0.35);
    border-radius: 4mm;
    padding: 2mm 3mm;
    box-shadow: 0 8px 20px rgba(30, 25, 21, 0.08);
  }
  .cf-dual-logos img {
    width: 14.5mm;
    height: 14.5mm;
    object-fit: contain;
  }
  .cf-dual-sep {
    width: 0.7pt;
    height: 11mm;
    background: #DFCDAE;
  }
  .cf-hero-grid {
    position: relative;
    z-index: 3;
    padding: 8mm 16mm 0;
    display: grid;
    grid-template-columns: 1.22fr 0.78fr;
    gap: 4mm;
    align-items: center;
  }
  .cf-brand-kicker {
    display: inline-flex;
    align-items: center;
    gap: 2.2mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.4pt;
    font-weight: 800;
    color: #166534;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 3.4mm;
  }
  .cf-brand-dot {
    width: 2.2mm;
    height: 2.2mm;
    border-radius: 99px;
    background: #166534;
    display: inline-block;
  }
  .cf-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 29pt;
    font-weight: 800;
    line-height: 0.98;
    letter-spacing: -0.025em;
    color: var(--ink);
  }
  .cf-title-serif {
    display: block;
    font-family: 'Instrument Serif', Georgia, serif;
    font-style: italic;
    font-weight: 400;
    font-size: 46pt;
    line-height: 0.92;
    color: var(--crimson);
    margin-top: 1.4mm;
    letter-spacing: -0.01em;
  }
  .cf-subtitle {
    margin-top: 4.5mm;
    font-size: 9.8pt;
    font-weight: 500;
    color: #3E332B;
    line-height: 1.46;
  }
  .cf-subtitle strong { color: var(--navy); font-weight: 800; }
  .cf-author-card {
    margin-top: 5mm;
    padding: 3.2mm 4mm;
    background: rgba(255, 255, 255, 0.86);
    border: 0.75pt solid rgba(180, 128, 38, 0.35);
    border-left: 3pt solid var(--crimson);
    border-radius: 2mm;
    box-shadow: 0 6px 18px rgba(30, 25, 21, 0.05);
  }
  .cf-author-lbl {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.4pt;
    font-weight: 800;
    letter-spacing: 0.14em;
    color: #9A3412;
    text-transform: uppercase;
  }
  .cf-author-names {
    margin-top: 0.9mm;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 9.1pt;
    font-weight: 800;
    color: var(--ink);
    line-height: 1.3;
  }
  .cf-author-meta {
    margin-top: 0.8mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7pt;
    font-weight: 700;
    color: var(--navy);
  }
  .cf-mascot-stage {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 76mm;
  }
  .cf-mascot-aura {
    position: absolute;
    width: 62mm;
    height: 62mm;
    border-radius: 999px;
    background: radial-gradient(circle, rgba(253, 224, 71, 0.36) 0%, rgba(234, 88, 12, 0.12) 48%, rgba(255, 255, 255, 0) 72%);
  }
  .cf-mascot-ring {
    position: absolute;
    width: 58mm;
    height: 58mm;
    border-radius: 999px;
    border: 0.9pt dashed rgba(185, 28, 28, 0.28);
  }
  .cf-mascot-img {
    position: relative;
    z-index: 2;
    height: 72mm;
    width: auto;
    object-fit: contain;
    filter: drop-shadow(0 12px 16px rgba(120, 40, 12, 0.18));
  }
  .cf-devices-stage {
    position: relative;
    z-index: 3;
    flex: 1;
    width: 100%;
    margin: 0 auto 16mm;
    padding: 0 12mm;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .cf-devices-group {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    margin: 0 auto;
    transform: translateY(-6mm);
  }
  .dev-macbook {
    position: relative;
    width: 116mm;
    flex-shrink: 0;
    z-index: 2;
  }
  .mac-lid {
    position: relative;
    background: #1B1B1D;
    border-radius: 3.6mm 3.6mm 1.1mm 1.1mm;
    padding: 3.6mm 2.5mm 2.5mm;
    box-shadow: 0 20px 38px rgba(24, 18, 12, 0.24);
  }
  .mac-notch {
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 13mm;
    height: 2.2mm;
    border-radius: 0 0 1.3mm 1.3mm;
    background: #0F0F10;
    z-index: 4;
  }
  .mac-screen {
    width: 100%;
    aspect-ratio: 1440 / 900;
    background: #FFFFFF;
    border-radius: 1.2mm;
    overflow: hidden;
  }
  .mac-screen img { width: 100%; height: 100%; object-fit: contain; object-position: top center; display: block; background: #FFFFFF; }
  .mac-base {
    margin: 0 -5.5mm;
    height: 3.5mm;
    border-radius: 0 0 4.2mm 4.2mm;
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
    position: relative;
    width: 47mm;
    flex-shrink: 0;
    margin-right: -13mm;
    margin-bottom: 1.2mm;
    background: #1B1B1D;
    border-radius: 3.6mm;
    padding: 2.2mm 1.9mm;
    box-shadow: 0 16px 30px rgba(24, 18, 12, 0.28);
    z-index: 3;
  }
  .tab-screen {
    width: 100%;
    aspect-ratio: 820 / 1180;
    background: #FFFFFF;
    border-radius: 1.6mm;
    overflow: hidden;
  }
  .tab-screen img { width: 100%; height: 100%; object-fit: contain; object-position: top center; display: block; background: #FFFFFF; }
  .dev-mobile {
    position: relative;
    width: 34mm;
    flex-shrink: 0;
    margin-left: -13mm;
    margin-bottom: 1.2mm;
    background: #171719;
    border-radius: 4.8mm;
    padding: 2mm 1.6mm;
    box-shadow: 0 18px 32px rgba(24, 18, 12, 0.30);
    z-index: 4;
  }
  .mob-island {
    position: absolute;
    top: 0.7mm;
    left: 50%;
    transform: translateX(-50%);
    width: 8.5mm;
    height: 1.1mm;
    border-radius: 99px;
    background: #0F0F10;
    z-index: 5;
  }
  .mob-screen {
    width: 100%;
    aspect-ratio: 390 / 844;
    background: #FFFFFF;
    border-radius: 3mm;
    overflow: hidden;
  }
  .mob-screen img { width: 100%; height: 100%; object-fit: contain; object-position: top center; display: block; background: #FFFFFF; }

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

  /* ======== SEGMENTASI TABEL (HAL 4) & ALUR BAYAR (HAL 7) ======== */
  .seg-tbl {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    border: 0.75pt solid #DFD0BE;
    border-radius: 2.2mm;
    overflow: hidden;
    font-size: 8.05pt;
    line-height: 1.42;
  }
  .seg-tbl thead th {
    background: #1E1915;
    color: #FFFFFF;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 8.2pt;
    font-weight: 800;
    text-align: left;
    padding: 2.8mm 3.4mm;
    letter-spacing: 0.02em;
  }
  .seg-tbl.is-green thead th {
    background: #14532D;
  }
  .seg-tbl tbody td {
    padding: 3.1mm 3.4mm;
    border-bottom: 0.6pt solid #EAE0D2;
    vertical-align: top;
    color: #2E2620;
  }
  .seg-tbl tbody tr:nth-child(even) td {
    background: #FCF9F4;
  }
  .seg-tbl tbody tr:last-child td {
    border-bottom: none;
  }
  .seg-key {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 800;
    font-size: 8.7pt;
    color: var(--ink);
    display: block;
    margin-bottom: 0.4mm;
  }
  .seg-sub {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.9pt;
    font-weight: 700;
    color: var(--crimson);
  }
  .seg-tbl.is-green .seg-sub {
    color: #166534;
  }
  .seg-rec {
    font-weight: 700;
    color: #7F1D1D;
  }
  .pay-flow-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 3.2mm;
  }
  .pay-step-card {
    background: #FCF9F4;
    border: 0.75pt solid #E3D6C6;
    border-left: 3pt solid var(--crimson);
    border-radius: 2.2mm;
    padding: 3.2mm 3.8mm;
  }
  .pay-step-card.is-green { border-left-color: var(--leaf); background: #F5FBF7; }
  .pay-step-card.is-amber { border-left-color: var(--amber); background: #FFFBF2; }
  .pay-step-card.is-navy { border-left-color: var(--navy); background: #F4F7FC; }
  .pay-step-num {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7pt;
    font-weight: 800;
    color: var(--crimson);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .pay-step-card.is-green .pay-step-num { color: var(--leaf); }
  .pay-step-card.is-amber .pay-step-num { color: #B45309; }
  .pay-step-card.is-navy .pay-step-num { color: var(--navy); }
  .pay-step-card h4 {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 9.4pt;
    font-weight: 800;
    color: var(--ink);
    margin: 0.8mm 0 1mm;
  }
  .pay-step-card p {
    font-size: 7.9pt;
    line-height: 1.44;
    color: #3E352E;
  }
  .shot-banner-wrap {
    width: 100%;
    background: #FBF7F0;
    overflow: hidden;
  }

  /* ======== COVER PENUTUP (HAL 20) — EDITORIAL CRIMSON ======== */
  .cover-back {
    background:
      radial-gradient(circle at 18% 18%, rgba(217, 119, 6, 0.24) 0%, rgba(217, 119, 6, 0) 44%),
      radial-gradient(circle at 82% 82%, rgba(185, 28, 28, 0.35) 0%, rgba(185, 28, 28, 0) 48%),
      linear-gradient(155deg, #2A0B0B 0%, #6D1414 52%, #1F120E 100%);
    color: #FFFFFF;
  }
  .cb-top-stripe {
    height: 7pt;
    background: linear-gradient(90deg, #D97706 0%, #FBBF24 50%, #D97706 100%);
    flex-shrink: 0;
  }
  .cb-gold-frame {
    position: absolute;
    inset: 9mm 9mm 22mm 9mm;
    border: 0.9pt solid rgba(251, 191, 36, 0.42);
    border-radius: 3.5mm;
    pointer-events: none;
    z-index: 1;
  }
  .cb-center {
    position: relative;
    z-index: 2;
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8mm;
    padding: 18mm;
    text-align: center;
  }
  .cb-plaque {
    background: #FFFFFF;
    border: 1.5pt solid #FBBF24;
    border-radius: 6mm;
    padding: 7mm 10mm;
    box-shadow: 0 18px 42px rgba(0, 0, 0, 0.38);
  }
  .cb-logos {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10mm;
  }
  .cb-logo-card {
    width: 44mm;
    height: 44mm;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .cb-logo-card img { width: 100%; height: 100%; object-fit: contain; }
  .cb-logo-divider { width: 1pt; height: 34mm; background: linear-gradient(180deg, transparent, #D6C7B4, transparent); }
  .cb-tagline {
    font-family: 'Instrument Serif', Georgia, serif;
    font-style: italic;
    font-size: 22pt;
    color: #FDE68A;
    line-height: 1.2;
  }
  .cb-subnote {
    max-width: 126mm;
    font-size: 9pt;
    line-height: 1.6;
    color: rgba(255, 250, 240, 0.88);
  }
  .cb-authors-box {
    margin-top: 2mm;
    padding: 3.4mm 6mm;
    border-top: 0.7pt solid rgba(251, 191, 36, 0.38);
    border-bottom: 0.7pt solid rgba(251, 191, 36, 0.38);
  }
  .cb-authors-kicker {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.8pt;
    font-weight: 700;
    letter-spacing: 0.16em;
    color: #FBBF24;
    text-transform: uppercase;
  }
  .cb-authors-names {
    margin-top: 1.2mm;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 11pt;
    font-weight: 800;
    color: #FFFFFF;
  }
  .cb-url-text {
    margin-top: 1.2mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 8pt;
    color: #FDE68A;
  }
  .cb-bottom-band {
    position: relative;
    z-index: 2;
    height: 14mm;
    padding: 0 11mm;
    background: linear-gradient(90deg, #2B0B0B 0%, #6B1414 52%, #2B0B0B 100%);
    border-top: 0.9pt solid rgba(251, 191, 36, 0.55);
    color: #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4mm;
    flex-shrink: 0;
  }
  .cb-band-main {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 8pt;
    font-weight: 800;
    letter-spacing: 0.07em;
    color: #FDE68A;
    white-space: nowrap;
  }
  .cb-band-copy { font-size: 7.4pt; font-weight: 600; color: #FFFFFF; opacity: 0.96; white-space: nowrap; }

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
  <div class="cf-gold-frame" aria-hidden="true"></div>
  <div class="cf-gold-frame-inner" aria-hidden="true"></div>
  <img class="cf-bg-blur" src="${assets.shotBerandaDataUri}" alt="" aria-hidden="true" />
  <div class="cf-arc" aria-hidden="true"></div>
  <div class="cf-arc-inner" aria-hidden="true"></div>

  <div class="cf-head-row">
    <div>
      <div class="cf-edition-eyebrow">Edisi Resmi · 2027</div>
      <div class="cf-manual-word">MANUAL<br />BOOK</div>
      <div class="cf-manual-bar"></div>
    </div>
    <div class="cf-dual-logos">
      <img src="${assets.logoDataUri}" alt="Logo Geprek Aja" />
      <div class="cf-dual-sep" aria-hidden="true"></div>
      <img src="${assets.ushLogoDataUri}" alt="Logo Universitas Sugeng Hartono" />
    </div>
  </div>

  <div class="cf-hero-grid">
    <div>
      <div class="cf-brand-kicker">
        <span class="cf-brand-dot" aria-hidden="true"></span>
        <span>Kuliner Wonogiri · 3 Cabang Resmi</span>
      </div>
      <h1 class="cf-title">
        WEBSITE<br />KULINER
        <span class="cf-title-serif">Geprek Aja</span>
      </h1>
      <p class="cf-subtitle">
        Buku Panduan Pengguna &amp; Dokumentasi Antarmuka Web<br />
        <strong>${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</strong>
      </p>
      <div class="cf-author-card">
        <div class="cf-author-lbl">Penulis &amp; Penyusun</div>
        <div class="cf-author-names">${escapeHtml(MANUAL_BOOK_AUTHOR.authorsFull)}</div>
        <div class="cf-author-meta">NIM ${escapeHtml(MANUAL_BOOK_AUTHOR.nim)} · Digital Business · 20 Halaman</div>
      </div>
    </div>

    <div class="cf-mascot-stage">
      <div class="cf-mascot-aura" aria-hidden="true"></div>
      <div class="cf-mascot-ring" aria-hidden="true"></div>
      <img class="cf-mascot-img" src="${assets.standingMascotDataUri ?? assets.logoDataUri}" alt="Maskot Ayam Ceria Geprek Aja" />
    </div>
  </div>

  <div class="cf-devices-stage">
    <div class="cf-devices-group">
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
  </div>

  <div class="cf-corner-ribbon">
    <span class="rb-brand">MANUAL BOOK WEBSITE GEPREK AJA</span>
    <span class="rb-copy">${escapeHtml(MANUAL_BOOK_AUTHOR.copyright)}</span>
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
        <div class="author-label">PENULIS UTAMA</div>
        <div>
          <div class="author-value">${escapeHtml(MANUAL_BOOK_AUTHOR.name)}</div>
          <div class="author-value-sub">NIM ${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}</div>
        </div>
      </div>

      <div class="author-row">
        <div class="author-label">PENULIS &amp; PEMBIMBING</div>
        <div>
          <div class="author-value">${escapeHtml(MANUAL_BOOK_AUTHOR.coAuthor)}</div>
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
      Website Live: ${escapeHtml(MANUAL_BOOK_AUTHOR.vercelUrl)} · Copyright © 2027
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
      <span>Bagian 1 · Identitas, Segmentasi, Kategori Harga &amp; Pembayaran</span>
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

<!-- ==================== HALAMAN 4: TABEL SEGMENTASI UMUR & PEKERJAAN ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:5.2mm;">
    <div>
      <h2 class="sec-title">Segmentasi <span class="red">Umur &amp; Pekerjaan</span></h2>
      <p class="sec-intro">
        Sasaran pelanggan Geprek Aja dirangkum dalam dua tabel terstruktur berdasarkan kelompok <strong>umur</strong> dan <strong>pekerjaan (job)</strong> lengkap dengan <strong>menu rekomendasi</strong> yang paling sesuai.
      </p>
    </div>

    <div class="clean-card" style="padding:4.2mm 4.6mm;">
      <h3 class="sub-head" style="margin-bottom:3mm;"><span class="tag-num">1</span> Tabel Segmentasi Berdasarkan Umur</h3>
      <table class="seg-tbl">
        <thead>
          <tr>
            <th style="width:22%;">Kelompok Umur</th>
            <th style="width:45%;">Karakteristik &amp; Preferensi</th>
            <th style="width:33%;">Menu Rekomendasi</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="seg-key">5–12 Tahun</span><span class="seg-sub">Anak-anak</span></td>
            <td>Menyukai sajian gurih tidak pedas, tekstur empuk tanpa tulang, serta minuman cokelat manis.</td>
            <td><span class="seg-rec">Ayam Karage Krispi, Dimsum Ayam, Kentang Goreng, Es Milo Cokelat</span> (Lv.0 tanpa cabai).</td>
          </tr>
          <tr>
            <td><span class="seg-key">13–23 Tahun</span><span class="seg-sub">Remaja &amp; Dewasa Awal</span></td>
            <td>Aktif memesan secara digital lewat QRIS, menyukai topping keju leleh serta tantangan sambal pedas.</td>
            <td><span class="seg-rec">Ayam Geprek Mozza, Mie Goreng Geprek, Geprek Saus Keju, Paket Pelajar</span> (Lv.2–Lv.5).</td>
          </tr>
          <tr>
            <td><span class="seg-key">24–40 Tahun</span><span class="seg-sub">Usia Produktif</span></td>
            <td>Mengutamakan kepraktisan pesan-ambil, sambal khas Nusantara, dan lauk ayam satuan tanpa nasi.</td>
            <td><span class="seg-rec">Geprek Lombok Ijo, Sambal Matah, Paha Atas / Dada Ala Carte, Es Kopi Susu Mbok Sri</span>.</td>
          </tr>
          <tr>
            <td><span class="seg-key">41–55+ Tahun</span><span class="seg-sub">Dewasa &amp; Senior</span></td>
            <td>Cenderung memilih sambal ringan, paket makan bersama keluarga, serta ruang makan indoor ber-AC.</td>
            <td><span class="seg-rec">Bundling Ayam Utuh 1 Ekor, Ayam Geprek Bakar Madu, Paket Duo Berdua, Es Teh Manis</span>.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="clean-card" style="padding:4.2mm 4.6mm;">
      <h3 class="sub-head" style="margin-bottom:3mm;color:#166534;"><span class="tag-num" style="background:#166534;">2</span> Tabel Segmentasi Berdasarkan Pekerjaan (Job)</h3>
      <table class="seg-tbl is-green">
        <thead>
          <tr>
            <th style="width:24%;">Pekerjaan / Peran</th>
            <th style="width:43%;">Kebutuhan Utama</th>
            <th style="width:33%;">Menu Rekomendasi</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="seg-key">Pelajar &amp; Mahasiswa</span><span class="seg-sub">Anggaran Hemat</span></td>
            <td>Harga ramah kantong, porsi mengenyangkan, akses Wi-Fi gratis, dan pembayaran non-tunai cepat.</td>
            <td><span class="seg-rec">Paket Pelajar &amp; Mahasiswa (Rp15.000), Sayap Ala Carte, Telur Dadar Geprek, Es Teh Manis</span>.</td>
          </tr>
          <tr>
            <td><span class="seg-key">Karyawan Swasta &amp; ASN</span><span class="seg-sub">Istirahat Terbatas</span></td>
            <td>Pemesanan daring sebelum jam makan siang agar hidangan siap hangat saat diambil atau dine-in.</td>
            <td><span class="seg-rec">Paket Hemat Pribadi, Paket Spesial Komplit, Geprek Sambal Korek, Lemon Tea Segar</span>.</td>
          </tr>
          <tr>
            <td><span class="seg-key">Pelaku UMKM &amp; Wiraswasta</span><span class="seg-sub">Fleksibel &amp; Cepat</span></td>
            <td>Opsi lauk ayam satuan praktis tanpa nasi dan sajian berbagi untuk rapat tim kecil tanpa antre.</td>
            <td><span class="seg-rec">Paha Bawah / Paha Atas / Dada Ala Carte, Mix Platter Sharing, Es Seger Mbok Sri</span>.</td>
          </tr>
          <tr>
            <td><span class="seg-key">Ibu Rumah Tangga &amp; Panitia Acara</span><span class="seg-sub">Keluarga &amp; Rombongan</span></td>
            <td>Pemesanan konsumsi keluarga harian, pengajian, arisan, rapat dinas, hingga ratusan kotak makan.</td>
            <td><span class="seg-rec">Bundling Ayam Utuh 1 Ekor, Box Geprek Hemat / Mozza / Komplit (10–500 kotak)</span>.</td>
          </tr>
        </tbody>
      </table>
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

<!-- ==================== HALAMAN 7: PLAN PEMBAYARAN & ALUR CHECKOUT ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:5mm;">
    <div>
      <h2 class="sec-title">Plan Pembayaran &amp; <span class="red">Alur Transaksi</span></h2>
      <p class="sec-intro">
        Penjelasan lengkap mengenai empat metode pembayaran yang tersedia pada Website Kuliner Geprek Aja beserta tahapan validasi email aktif hingga konfirmasi ke cabang Wonogiri.
      </p>
    </div>

    <div class="clean-card" style="padding:4.6mm 5mm;">
      <h3 class="sub-head" style="margin-bottom:2.4mm;"><span class="tag-num">1</span> Plan Pembayaran (Payment Plan)</h3>
      <p style="font-size:8.3pt;color:#463C34;line-height:1.48;margin-bottom:3.2mm;">
        Setiap transaksi mensyaratkan pengisian <strong>Nama Lengkap</strong>, <strong>Nomor WhatsApp aktif</strong>, dan <strong>Alamat Email aktif valid</strong> sebelum kode bayar diterbitkan agar bukti pesanan terkirim akurat.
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
            <td>Menyusun kode QR standar nasional lengkap nominal otomatis sesuai total keranjang.</td>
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

    <div class="clean-card" style="padding:3.8mm 4.6mm 3.4mm;">
      <h3 class="sub-head" style="margin-bottom:2.2mm;"><span class="tag-num">2</span> Flowchart Alur Validasi Checkout &amp; Penyelesaian Pesanan</h3>
      <svg viewBox="0 0 700 470" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;" role="img" aria-label="Flowchart vertikal alur validasi checkout dari mulai sampai selesai">
        <defs>
          <marker id="fcArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
          </marker>
          <marker id="fcArrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#B91C1C" />
          </marker>
          <marker id="fcArrGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#166534" />
          </marker>
        </defs>

        <!-- MULAI -->
        <rect x="175" y="8" width="260" height="36" rx="18" fill="#B91C1C" />
        <text x="305" y="30" text-anchor="middle" fill="#FFFFFF" font-family="Bricolage Grotesque, sans-serif" font-size="13" font-weight="800" letter-spacing="0.4">MULAI · BUKA KERANJANG</text>

        <line x1="305" y1="44" x2="305" y2="66" stroke="#475569" stroke-width="2" marker-end="url(#fcArr)" />

        <!-- LANGKAH 01 -->
        <rect x="85" y="68" width="440" height="52" rx="8" fill="#FFF7F5" stroke="#B91C1C" stroke-width="1.6" />
        <rect x="85" y="68" width="7" height="52" rx="3" fill="#B91C1C" />
        <text x="106" y="88" fill="#B91C1C" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">LANGKAH 01 · PERIKSA ISI KERANJANG</text>
        <text x="106" y="106" fill="#3B312A" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5">Pilih Ambil Sendiri, Makan di Sini, atau Antar Kurir; atur porsi &amp; minuman.</text>

        <line x1="305" y1="120" x2="305" y2="142" stroke="#475569" stroke-width="2" marker-end="url(#fcArr)" />

        <!-- LANGKAH 02 -->
        <rect x="85" y="144" width="440" height="52" rx="8" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6" />
        <rect x="85" y="144" width="7" height="52" rx="3" fill="#D97706" />
        <text x="106" y="164" fill="#B45309" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">LANGKAH 02 · ISI IDENTITAS &amp; EMAIL AKTIF</text>
        <text x="106" y="182" fill="#3B312A" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5">Nama (huruf tanpa angka), No. WhatsApp (9–15 digit), &amp; Email aktif valid.</text>

        <line x1="305" y1="196" x2="305" y2="218" stroke="#475569" stroke-width="2" marker-end="url(#fcArr)" />

        <!-- KEPUTUSAN (DIAMOND) -->
        <polygon points="305,220 432,256 305,292 178,256" fill="#FEF3C7" stroke="#D97706" stroke-width="2" />
        <text x="305" y="253" text-anchor="middle" fill="#92400E" font-family="Bricolage Grotesque, sans-serif" font-size="12" font-weight="800">Data, WA &amp; Email</text>
        <text x="305" y="268" text-anchor="middle" fill="#92400E" font-family="Bricolage Grotesque, sans-serif" font-size="12" font-weight="800">Sudah Valid?</text>

        <!-- BRANCH TIDAK (KANAN -> LOOP BALIK KE LANGKAH 02) -->
        <line x1="432" y1="256" x2="546" y2="256" stroke="#B91C1C" stroke-width="2" marker-end="url(#fcArrRed)" />
        <rect x="466" y="236" width="44" height="17" rx="4" fill="#FEE2E2" stroke="#FCA5A5" stroke-width="1" />
        <text x="488" y="248" text-anchor="middle" fill="#B91C1C" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">TIDAK</text>

        <rect x="548" y="231" width="136" height="50" rx="8" fill="#FEF2F2" stroke="#B91C1C" stroke-width="1.6" />
        <text x="616" y="252" text-anchor="middle" fill="#991B1B" font-family="Bricolage Grotesque, sans-serif" font-size="10.8" font-weight="800">Perbaiki Input</text>
        <text x="616" y="267" text-anchor="middle" fill="#7F1D1D" font-family="Plus Jakarta Sans, sans-serif" font-size="9.2">Tampil peringatan merah</text>

        <path d="M 616 231 L 616 170 L 528 170" fill="none" stroke="#B91C1C" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#fcArrRed)" />

        <!-- BRANCH YA (BAWAH) -->
        <line x1="305" y1="292" x2="305" y2="318" stroke="#166534" stroke-width="2.2" marker-end="url(#fcArrGreen)" />
        <rect x="315" y="295" width="32" height="16" rx="4" fill="#DCFCE7" stroke="#86EFAC" stroke-width="1" />
        <text x="331" y="306.5" text-anchor="middle" fill="#166534" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">YA</text>

        <!-- LANGKAH 03 -->
        <rect x="85" y="320" width="440" height="48" rx="8" fill="#F8FAFC" stroke="#1E3A5F" stroke-width="1.6" />
        <rect x="85" y="320" width="7" height="48" rx="3" fill="#1E3A5F" />
        <text x="106" y="339" fill="#1E3A5F" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">LANGKAH 03 · PILIH METODE BAYAR &amp; CABANG</text>
        <text x="106" y="356" fill="#3B312A" font-family="Plus Jakarta Sans, sans-serif" font-size="10.4">Wonogiri Kota / Selogiri / Baturetno · QRIS, E-Wallet, VA, atau Tunai Kasir.</text>

        <line x1="305" y1="368" x2="305" y2="388" stroke="#475569" stroke-width="2" marker-end="url(#fcArr)" />

        <!-- LANGKAH 04 -->
        <rect x="85" y="390" width="440" height="48" rx="8" fill="#F0FDF4" stroke="#166534" stroke-width="1.6" />
        <rect x="85" y="390" width="7" height="48" rx="3" fill="#166534" />
        <text x="106" y="409" fill="#166534" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">LANGKAH 04 · TERBIT KODE, QRIS &amp; KIRIM WA</text>
        <text x="106" y="426" fill="#3B312A" font-family="Plus Jakarta Sans, sans-serif" font-size="10.4">Kode TRX/GPA terbit, simpan gambar QR, &amp; kirim bukti ke admin cabang.</text>

        <line x1="305" y1="438" x2="305" y2="443" stroke="#166534" stroke-width="2" />
        <rect x="190" y="441" width="230" height="26" rx="13" fill="#166534" />
        <text x="305" y="458" text-anchor="middle" fill="#FFFFFF" font-family="Bricolage Grotesque, sans-serif" font-size="11.2" font-weight="800" letter-spacing="0.4">SELESAI · PESANAN DIPROSES DAPUR</text>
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

<!-- ==================== HALAMAN 9: PANDUAN HEADER & NAVIGASI ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:5mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Header &amp; Navigasi Utama</span></h2>
      <p class="sec-intro">
        Bilah header melekat (<em>sticky header</em>) yang tampil konsisten di bagian paling atas seluruh halaman agar pengunjung selalu dapat berpindah rute dan memeriksa keranjang pesanan dengan cepat.
      </p>
    </div>

    ${renderAnnotatedBanner(
      assets.shotHeaderDataUri ?? '',
      `${host} · Bilah Header Atas (1440×85 px)`,
      'Tampilan Bilah Header dan Navigasi Utama Website Geprek Aja',
      1440,
      85,
      118,
      118,
      headerCallouts,
      178
    )}

    ${renderVerticalLegend(headerCallouts, 'Keterangan Gambar — Bagian Header Satu per Satu:')}
  </main>
  ${renderBookFooter('9')}
</section>

<!-- ==================== HALAMAN 10: BERANDA & MASKOT BERDIRI (#/BERANDA) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.2mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Beranda &amp; Maskot Berdiri</span> (#/beranda)</h2>
      <p class="sec-intro">
        Tampilan pembuka situs yang memuat penguji level kepedasan interaktif, tombol pemesanan cepat, maskot ayam berdiri beranimasi, serta foto suasana outlet Wonogiri.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotBerandaDataUri,
      `${host}/#/beranda`,
      'Tampilan Halaman Beranda Atas dengan Maskot Berdiri Website Geprek Aja',
      berandaCallouts,
      174
    )}

    ${renderVerticalLegend(berandaCallouts, 'Keterangan Gambar — Halaman Beranda:')}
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
        Antarmuka katalog utama yang bersih tanpa banner promosi berlebih, dilengkapi filter kategori terbaru, indikator level pedas interaktif, dan kartu produk berharga transparan.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotMenuDataUri,
      `${host}/#/menu`,
      'Tampilan Halaman Menu dengan Filter Kategori dan Indikator Level Pedas',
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
        Kalkulator estimasi pesanan box acara di halaman Menu yang terintegrasi langsung dengan penambahan potongan ayam Ala Carte tanpa nasi.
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

<!-- ==================== HALAMAN 15: GALERI & PROMO (#/PROMO) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.2mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Galeri &amp; Promo</span> (#/promo)</h2>
      <p class="sec-intro">
        Halaman galeri sajian yang kini tampil lebih bersih tanpa teks berjalan maupun pemutar video, menonjolkan tiga kartu foto hidangan unggulan dan tombol menuju katalog.
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotPromoVideoDataUri,
      `${host}/#/promo`,
      'Tampilan Galeri Sajian dan Promo Bersih Tanpa Teks Berjalan',
      promoCallouts,
      174
    )}

    ${renderVerticalLegend(promoCallouts, 'Keterangan Gambar — Galeri & Promo:')}
  </main>
  ${renderBookFooter('15')}
</section>

<!-- ==================== HALAMAN 16: FORMULIR RESERVASI MEJA (#/RESERVASI) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.2mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Formulir Reservasi</span> (#/reservasi)</h2>
      <p class="sec-intro">
        Tampilan ringkasan 4 langkah dan formulir pemesanan meja dine-in dengan pilihan cabang, tanggal, slot jam kedatangan, dan fasilitas area keluarga atau rombongan.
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
  ${renderBookFooter('16')}
</section>

<!-- ==================== HALAMAN 17: CONTACT US & CS RESMI (#/CONTACT) ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.2mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Contact Us &amp; CS Resmi</span> (#/contact)</h2>
      <p class="sec-intro">
        Layanan pengiriman laporan ke WhatsApp CS, kartu informasi Customer Service resmi dengan maskot ber-headset, serta daftar pertanyaan umum (FAQ).
      </p>
    </div>

    ${renderAnnotatedShot(
      assets.shotContactDataUri,
      `${host}/#/contact`,
      'Tampilan Customer Service Resmi, Maskot CS dan FAQ Website Geprek Aja',
      contactCallouts,
      174
    )}

    ${renderVerticalLegend(contactCallouts, 'Keterangan Gambar — Contact Us & CS Resmi:')}
  </main>
  ${renderBookFooter('17')}
</section>

<!-- ==================== HALAMAN 18: PANDUAN FOOTER, HALAL & COPYRIGHT ==================== -->
<section class="book-page">
  ${renderBookHeader()}
  <main class="page-content" style="gap:4.6mm;">
    <div>
      <h2 class="sec-title">Panduan <span class="red">Footer, Logo Halal &amp; Copyright</span></h2>
      <p class="sec-intro">
        Bilah footer di bagian paling bawah setiap halaman menampilkan identitas cabang, navigasi ulang, logo resmi Halal Indonesia (BPJPH), keterangan hak cipta tahun 2027 beserta nama penulis, serta tautan kontak resmi.
      </p>
    </div>

    ${renderAnnotatedBanner(
      assets.shotFooterDataUri ?? '',
      `${host} · Bilah Footer Bawah (1440×188 px)`,
      'Tampilan Footer Website Geprek Aja dengan Logo Halal Indonesia dan Copyright 2027',
      1440,
      188,
      118,
      118,
      footerCallouts,
      178
    )}

    ${renderVerticalLegend(footerCallouts, 'Keterangan Gambar — Bagian Footer Satu per Satu:')}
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
          <div class="ref-badge-box is-gh">GH</div>
          <div>
            <div class="ref-item-head">
              <span class="ref-item-name">01. GitHub Repository (Public)</span>
              <span class="ref-item-tag">Kode Sumber Proyek</span>
            </div>
            <div class="ref-item-desc">Folder repositori publik berisi kode sumber React 19, TypeScript, Tailwind CSS, folder public/, dan pengujian unit.</div>
            <a class="ref-item-url" href="${escapeHtml(MANUAL_BOOK_AUTHOR.githubUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.githubUrl)}</a>
          </div>
        </div>

        <div class="ref-item-card">
          <div class="ref-badge-box is-drive">GD</div>
          <div>
            <div class="ref-item-head">
              <span class="ref-item-name">02. Google Drive Manual Book</span>
              <span class="ref-item-tag">Arsip Dokumen PDF</span>
            </div>
            <div class="ref-item-desc">Folder penyimpanan dokumen PDF Manual Book beserta lampiran dokumentasi proyek.</div>
            <a class="ref-item-url" href="${escapeHtml(MANUAL_BOOK_AUTHOR.googleDriveUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.googleDriveUrl)}</a>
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
  <div class="cb-gold-frame" aria-hidden="true"></div>

  <div class="cb-center">
    <div class="cb-plaque">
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

    <div class="cb-tagline">Renyah di Luar · Pedas Sesuai Levelmu</div>
    <p class="cb-subnote">
      Terima kasih telah membaca buku panduan resmi Website Kuliner Geprek Aja Wonogiri.<br />
      Seluruh tampilan antarmuka, katalog menu, dan panduan pemesanan didokumentasikan untuk kemudahan pelanggan serta pengelola 3 cabang resmi.
    </p>

    <div class="cb-authors-box">
      <div class="cb-authors-kicker">Penulis &amp; Hak Cipta 2027</div>
      <div class="cb-authors-names">${escapeHtml(MANUAL_BOOK_AUTHOR.authorsFull)}</div>
      <div class="cb-url-text">${escapeHtml(MANUAL_BOOK_AUTHOR.vercelUrl)} · ${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</div>
    </div>
  </div>

  <footer class="cb-bottom-band">
    <div class="cb-band-main">MANUAL BOOK WEBSITE GEPREK AJA</div>
    <div class="cb-band-copy">${escapeHtml(MANUAL_BOOK_AUTHOR.copyright)}</div>
  </footer>
</section>

</body>
</html>`;
}

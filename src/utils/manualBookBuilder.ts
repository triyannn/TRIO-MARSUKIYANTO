import { MENU_ITEMS, OUTLETS, SPICE_LEVELS } from '../data/menuData';

export const MANUAL_BOOK_AUTHOR = {
  name: 'TRIO MARSIUKIYANTO',
  nim: '062502035',
  university: 'UNIVERSITAS SUGENG HARTONO',
  edition: 'Edisi Lengkap 15 Halaman · 2026',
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
  title: string;
  subtitle: string;
  page: number;
}

export const MANUAL_BOOK_CHAPTERS: ManualBookChapter[] = [
  {
    number: '01',
    title: 'Cover Depan: Logo Geprek Aja, Logo USH & Manual Book',
    subtitle: 'Halaman sampul resmi bergaya editorial dengan dua logo & tipografi judul',
    page: 1,
  },
  {
    number: '02',
    title: 'Kata Pengantar, Tautan Proyek & Daftar Isi',
    subtitle: 'Prakata, tautan Vercel · Google Drive · GitHub & indeks 15 halaman',
    page: 2,
  },
  {
    number: '03',
    title: 'Deskripsi Web & Tujuan Proyek (Project Goals)',
    subtitle: 'Gambaran aplikasi web & 5 sasaran utama digitalisasi outlet',
    page: 3,
  },
  {
    number: '04',
    title: 'Pasar & Target Market (Market Analysis)',
    subtitle: '4 segmen audiens Wonogiri, daya beli & solusi fitur web',
    page: 4,
  },
  {
    number: '05',
    title: 'Jenis Sistem & Arsitektur Teknologi (System Type)',
    subtitle: 'React SPA · Static Vercel · Mode Offline & cetak biru modul',
    page: 5,
  },
  {
    number: '06',
    title: 'Daftar Harga Resmi & Bundling (Price List)',
    subtitle: 'Tarif 27 menu per kategori, upgrade nasi, bundling & diskon acara',
    page: 6,
  },
  {
    number: '07',
    title: 'Produk & Layanan Terpadu (Products & Services)',
    subtitle: 'Ragam sajian kuliner & 6 layanan operasional cabang Wonogiri',
    page: 7,
  },
  {
    number: '08',
    title: 'Halaman Beranda & Video HD Utama (#/beranda)',
    subtitle: 'Hero Level 0–5 interaktif, sapaan maskot & pemutar video pertama',
    page: 8,
  },
  {
    number: '09',
    title: 'Halaman Katalog Menu & Kustomisasi (#/menu)',
    subtitle: 'Filter 4 kategori, alur pesan varian & skala pedas Level 0–5',
    page: 9,
  },
  {
    number: '10',
    title: 'Keranjang & Metode Pembayaran (Payment Method)',
    subtitle: 'Modal QRIS Nasional EMVCo, E-Wallet, Virtual Account & Bayar Kasir',
    page: 10,
  },
  {
    number: '11',
    title: 'Galeri Video HD Kedua, Promo & Nasi Box (#/promo)',
    subtitle: 'Video olahan katsu-karage-dimsum, bundling & kalkulator 10–500 kotak',
    page: 11,
  },
  {
    number: '12',
    title: 'Halaman Reservasi Meja & Ruang Keluarga (#/reservasi)',
    subtitle: 'Booking 1–60 tamu, 4 zona duduk & fasilitas ramah anak',
    page: 12,
  },
  {
    number: '13',
    title: 'Halaman Lokasi Peta Satelit 3 Cabang (#/lokasi)',
    subtitle: 'Peta interaktif Wonogiri Kota, Selogiri, Baturetno & fasilitas',
    page: 13,
  },
  {
    number: '14',
    title: 'Contact Us, Komplain Ala Shopee & Upload Foto (#/contact)',
    subtitle: 'Pilih banyak produk, centang masalah layanan & unggah foto pelanggan',
    page: 14,
  },
  {
    number: '15',
    title: 'Cover Penutup, Arsip Tautan & Copyright USH @ 2026',
    subtitle: 'Salam penutup, tautan rilis & pengesahan Universitas Sugeng Hartono',
    page: 15,
  },
];

export interface ManualBookAssets {
  logoDataUri: string;
  ushLogoDataUri: string;
  prefaceMascotDataUri: string;
  goalMozzaDataUri: string;
  marketPelajarDataUri: string;
  sysKitchenDataUri: string;
  pricePaketHematDataUri: string;
  prodKatsuDataUri: string;
  prodEsSegerDataUri: string;
  shotBerandaHeroDataUri: string;
  shotBerandaVideoDataUri: string;
  shotMenuDataUri: string;
  menuBakarMaduDataUri: string;
  shotCheckoutQrisDataUri: string;
  ricePutihDataUri: string;
  riceDaunJerukDataUri: string;
  shotPromoVideoDataUri: string;
  shotNasiBoxDataUri: string;
  boxWadahDataUri: string;
  shotReservasiDataUri: string;
  facKidsAreaDataUri: string;
  facIndoorAcDataUri: string;
  shotLokasiDataUri: string;
  facMushollaDataUri: string;
  shotContactDataUri: string;
  closingMieGeprekDataUri: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderRunningHeader(
  chapterLabel: string,
  pageNum: number,
  totalPages: number
): string {
  const padded = String(pageNum).padStart(2, '0');
  const totalPadded = String(totalPages).padStart(2, '0');
  return `
  <header class="running-header">
    <div class="rh-left">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#C81E1E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
      </svg>
      <span>GEPREK AJA · MANUAL BOOK PROYEK</span>
    </div>
    <div class="rh-center">${escapeHtml(chapterLabel)}</div>
    <div class="rh-right">HAL ${padded} / ${totalPadded}</div>
  </header>`;
}

function renderRunningFooter(noteText: string): string {
  return `
  <footer class="running-footer">
    <div class="rf-left">${escapeHtml(noteText)}</div>
    <div class="rf-right">${escapeHtml(MANUAL_BOOK_AUTHOR.copyright)}</div>
  </footer>`;
}

function renderBrowserShot(
  dataUri: string,
  urlText: string,
  figNumber: string,
  caption: string,
  widthMm?: number
): string {
  const imgTag = dataUri
    ? `<img src="${dataUri}" alt="${escapeHtml(caption)}" />`
    : `<div class="shot-placeholder">${escapeHtml(caption)}</div>`;
  const frameStyle = widthMm
    ? ` style="width:${widthMm}mm;margin:0 auto;"`
    : '';

  return `
  <figure class="browser-frame"${frameStyle}>
    <div class="bf-chrome">
      <div class="bf-dots">
        <span class="d-red"></span><span class="d-amber"></span><span class="d-green"></span>
      </div>
      <div class="bf-url">${escapeHtml(urlText)}</div>
    </div>
    <div class="bf-screen">
      ${imgTag}
    </div>
    <figcaption class="bf-caption">
      <span class="fig-badge">${escapeHtml(figNumber)}</span>
      <span>${escapeHtml(caption)}</span>
    </figcaption>
  </figure>`;
}

function renderEditorialPhoto(
  dataUri: string,
  alt: string,
  caption: string,
  variant: 'four-three' | 'square' = 'four-three',
  maxWidthMm?: number
): string {
  const wrapClass = variant === 'square' ? 'ep-img-wrap is-square' : 'ep-img-wrap';
  const styleAttr = maxWidthMm ? ` style="width:${maxWidthMm}mm;margin:0 auto;"` : '';
  return `
  <figure class="editorial-photo"${styleAttr}>
    <div class="${wrapClass}">
      <img src="${dataUri}" alt="${escapeHtml(alt)}" />
    </div>
    <figcaption class="ep-caption">${escapeHtml(caption)}</figcaption>
  </figure>`;
}

export function buildManualBookHtml(assets: ManualBookAssets): string {
  const totalPages = 15;
  const ayamItems = MENU_ITEMS.filter((m) => m.category === 'ayam');
  const paketItems = MENU_ITEMS.filter((m) => m.category === 'paket');
  const olahanItems = MENU_ITEMS.filter((m) => m.category === 'olahan');
  const minumanItems = MENU_ITEMS.filter((m) => m.category === 'minuman');

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Manual Book Website Geprek Aja (15 Halaman) — ${escapeHtml(MANUAL_BOOK_AUTHOR.name)} (${escapeHtml(MANUAL_BOOK_AUTHOR.nim)})</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=JetBrains+Mono:wght@500;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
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
    --paper: #FAF7F2;
    --paper-soft: #F4EDE2;
    --card: #FFFFFF;
    --ink: #1E1915;
    --muted: #5B5149;
    --border: #E2D5C2;
    --crimson: #C81E1E;
    --crimson-deep: #991B1B;
    --ember: #EA580C;
    --leaf: #166534;
    --gold: #D97706;
    --ush: #1B2B4B;
  }
  html, body {
    margin: 0;
    padding: 0;
    background: #E9E2D8;
    color: var(--ink);
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 9pt;
    line-height: 1.46;
  }
  .book-page {
    width: 210mm;
    height: 297mm;
    background:
      radial-gradient(circle at 92% 8%, rgba(217, 119, 6, 0.05) 0%, transparent 36%),
      radial-gradient(circle at 12% 94%, rgba(200, 30, 30, 0.04) 0%, transparent 38%),
      var(--paper);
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

  .book-page::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 6.5mm;
    background: linear-gradient(90deg, #991B1B 0%, #C81E1E 45%, #EA580C 82%, rgba(30,25,21,0.12) 100%);
    z-index: 2;
  }

  .page-frame {
    position: absolute;
    top: 8.5mm;
    right: 9mm;
    bottom: 8.5mm;
    left: 12mm;
    border: 0.8pt solid #DFD0BC;
    border-radius: 3mm;
    pointer-events: none;
    z-index: 1;
  }
  .page-frame::after {
    content: '';
    position: absolute;
    inset: 1.3mm;
    border: 0.45pt dashed rgba(217, 119, 6, 0.35);
    border-radius: 2mm;
  }

  .running-header {
    position: relative;
    z-index: 3;
    margin: 10.6mm 14mm 0 17mm;
    padding-bottom: 1.8mm;
    border-bottom: 1pt solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 6.8pt;
    color: var(--muted);
    letter-spacing: 0.03em;
    white-space: nowrap;
  }
  .rh-left {
    display: flex;
    align-items: center;
    gap: 5px;
    font-weight: 700;
    color: var(--crimson);
  }
  .rh-center {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-size: 7.7pt;
    color: var(--ink);
  }
  .rh-right {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.8pt;
    font-weight: 700;
    color: var(--ink);
    background: var(--card);
    border: 0.6pt solid var(--border);
    padding: 0.8px 7px;
    border-radius: 1.4mm;
  }

  .running-footer {
    position: relative;
    z-index: 3;
    margin: 0 14mm 10.2mm 17mm;
    padding-top: 1.8mm;
    border-top: 1pt solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 6.8pt;
    color: var(--muted);
  }
  .rf-left { font-weight: 500; }
  .rf-right {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.7pt;
    font-weight: 700;
    color: var(--ush);
  }

  .page-body {
    position: relative;
    z-index: 3;
    flex: 1;
    padding: 3.4mm 14mm 2.8mm 17mm;
    display: flex;
    flex-direction: column;
    gap: 3mm;
  }

  .font-display { font-family: 'Bricolage Grotesque', sans-serif; }
  .font-editorial { font-family: 'Playfair Display', Georgia, serif; font-style: italic; }
  .font-mono { font-family: 'JetBrains Mono', monospace; font-variant-numeric: tabular-nums; }

  .chapter-head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 10px;
    border-bottom: 1.4pt solid var(--ink);
    padding-bottom: 2mm;
  }
  .chapter-kicker {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--leaf);
    margin: 0 0 0.7mm;
  }
  .chapter-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 16pt;
    font-weight: 800;
    line-height: 1.12;
    margin: 0;
    color: var(--ink);
  }
  .chapter-title .accent {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    color: var(--crimson);
    font-weight: 700;
  }
  .chapter-numeral {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-weight: 700;
    font-size: 22pt;
    line-height: 0.88;
    color: rgba(200, 30, 30, 0.24);
    flex-shrink: 0;
  }

  .drop-cap::first-letter {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-weight: 700;
    font-size: 23pt;
    line-height: 0.85;
    float: left;
    padding: 2pt 6pt 0 0;
    color: var(--crimson);
  }

  p { margin: 0; }
  a.clean-link {
    color: #1D4ED8;
    text-decoration: underline;
    word-break: break-all;
  }

  .card {
    background: var(--card);
    border: 0.8pt solid var(--border);
    border-radius: 2.6mm;
    padding: 3mm 3.8mm;
  }
  .card-warm {
    background: var(--paper-soft);
    border: 0.8pt solid var(--border);
    border-radius: 2.6mm;
    padding: 3mm 3.8mm;
  }

  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.6mm; }
  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2.3mm; }

  .browser-frame {
    background: #FFFFFF;
    border: 0.9pt solid #D9C9B3;
    border-radius: 3mm;
    overflow: hidden;
    margin: 0;
    box-shadow: 0 3px 10px rgba(30, 25, 21, 0.055);
  }
  .bf-chrome {
    background: #F4EDE2;
    border-bottom: 0.75pt solid #E2D5C2;
    padding: 1.5mm 3mm;
    display: flex;
    align-items: center;
    gap: 2.5mm;
  }
  .bf-dots { display: flex; gap: 1.2mm; }
  .bf-dots span { width: 1.9mm; height: 1.9mm; border-radius: 99px; display: inline-block; }
  .bf-dots .d-red { background: #EF4444; }
  .bf-dots .d-amber { background: #F59E0B; }
  .bf-dots .d-green { background: #22C55E; }
  .bf-url {
    flex: 1;
    background: #FFFFFF;
    border: 0.6pt solid #E2D5C2;
    border-radius: 1.2mm;
    padding: 0.4mm 2.3mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.9pt;
    color: #5B5149;
  }
  .bf-screen {
    background: #FAF7F2;
    width: 100%;
    aspect-ratio: 16 / 10;
    height: auto;
    overflow: hidden;
  }
  .bf-screen img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center;
    display: block;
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
  .bf-caption {
    background: #FCF9F4;
    border-top: 0.7pt solid #E8DCCB;
    padding: 1.5mm 3mm;
    display: flex;
    align-items: center;
    gap: 2mm;
    font-size: 7.5pt;
    color: var(--ink);
  }
  .fig-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.5pt;
    font-weight: 700;
    background: var(--crimson);
    color: #fff;
    padding: 0.4mm 1.8mm;
    border-radius: 1.1mm;
    flex-shrink: 0;
  }

  .step-item {
    display: flex;
    align-items: flex-start;
    gap: 2.2mm;
  }
  .step-num {
    width: 5.4mm;
    height: 5.4mm;
    border-radius: 99px;
    background: var(--crimson);
    color: #FFFFFF;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.2pt;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 0.3mm;
  }
  .step-num.green { background: var(--leaf); }
  .step-num.ember { background: var(--ember); }
  .step-num.ush { background: var(--ush); }

  table.book-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 7.4pt;
    background: var(--card);
    border: 0.75pt solid var(--border);
  }
  table.book-table thead th {
    background: var(--ink);
    color: #FFFFFF;
    text-align: left;
    padding: 1.6mm 2.3mm;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 7.3pt;
    font-weight: 700;
  }
  table.book-table tbody td {
    padding: 1.35mm 2.3mm;
    border-bottom: 0.6pt solid #EDE4D7;
    vertical-align: top;
    line-height: 1.32;
  }
  table.book-table tbody tr:nth-child(even) { background: #FDFBF7; }

  .editorial-note {
    background: #FFF9EF;
    border: 0.8pt solid #F5D59B;
    border-left: 3pt solid var(--ember);
    border-radius: 2mm;
    padding: 2.2mm 3.2mm;
    display: flex;
    gap: 2.5mm;
    align-items: flex-start;
    font-size: 7.7pt;
  }
  .editorial-note.green {
    background: #F2FBF5;
    border-color: #B7E4C7;
    border-left-color: var(--leaf);
  }
  .editorial-note.ush {
    background: #F4F7FC;
    border-color: #CBD5E1;
    border-left-color: var(--ush);
  }
  .en-icon {
    width: 6.4mm;
    height: 6.4mm;
    border-radius: 1.6mm;
    background: rgba(234, 88, 12, 0.14);
    color: var(--ember);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .editorial-note.green .en-icon { background: rgba(22, 101, 52, 0.14); color: var(--leaf); }
  .editorial-note.ush .en-icon { background: rgba(27, 43, 75, 0.12); color: var(--ush); }
  .en-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 700;
    font-size: 8.2pt;
    color: var(--ink);
    display: block;
    margin-bottom: 0.3mm;
  }

  .ornament-rule {
    display: flex;
    align-items: center;
    gap: 3mm;
    margin: 0.3mm 0;
    color: var(--gold);
    font-size: 8pt;
  }
  .ornament-rule::before, .ornament-rule::after {
    content: '';
    flex: 1;
    height: 0.6pt;
    background: linear-gradient(90deg, transparent, #D7C6B0, transparent);
  }

  /* Cover Page — Clean Dual Logos + MANUAL BOOK GEPREK AJA Typography */
  .cover-page {
    background:
      radial-gradient(circle at 82% 18%, rgba(27, 43, 75, 0.085) 0%, transparent 42%),
      radial-gradient(circle at 18% 82%, rgba(200, 30, 30, 0.085) 0%, transparent 42%),
      radial-gradient(circle at 50% 50%, rgba(217, 119, 6, 0.05) 0%, transparent 56%),
      #FAF7F2;
  }
  .cover-inner {
    position: relative;
    z-index: 3;
    flex: 1;
    margin: 9.5mm 10.5mm 9.5mm 13.5mm;
    border: 1.5pt solid var(--ink);
    border-radius: 4.2mm;
    padding: 9mm 10mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: rgba(255, 253, 249, 0.68);
  }
  .cover-inner::before {
    content: '';
    position: absolute;
    inset: 2.2mm;
    border: 0.65pt solid rgba(217, 119, 6, 0.45);
    border-radius: 2.8mm;
    pointer-events: none;
  }
  .cover-corner {
    position: absolute;
    width: 7.5mm;
    height: 7.5mm;
    border-color: var(--crimson);
    border-style: solid;
    pointer-events: none;
  }
  .cc-tl { top: 3.8mm; left: 3.8mm; border-width: 1.7pt 0 0 1.7pt; }
  .cc-tr { top: 3.8mm; right: 3.8mm; border-width: 1.7pt 1.7pt 0 0; }
  .cc-bl { bottom: 3.8mm; left: 3.8mm; border-width: 0 0 1.7pt 1.7pt; }
  .cc-br { bottom: 3.8mm; right: 3.8mm; border-width: 0 1.7pt 1.7pt 0; }

  .cover-hero-stack {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 10mm;
    padding: 8mm 4mm;
  }
  .cover-crest-pair {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 11mm;
  }
  .cover-crest-box {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3mm;
  }
  .cover-crest-frame {
    width: 46mm;
    height: 46mm;
    border-radius: 7mm;
    background: #FFFFFF;
    border: 1.1pt solid #DECDB6;
    box-shadow: 0 10px 26px rgba(30, 25, 21, 0.08);
    padding: 4.5mm;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .cover-crest-frame img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }
  .cover-crest-divider {
    width: 0.9pt;
    height: 36mm;
    background: linear-gradient(180deg, transparent, #D7C2A6 25%, #C81E1E 50%, #D7C2A6 75%, transparent);
  }
  .cover-crest-caption {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 9pt;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--ink);
  }
  .cover-title-block {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3.5mm;
  }
  .cover-ornament-bar {
    display: flex;
    align-items: center;
    gap: 4mm;
    width: 112mm;
    color: var(--gold);
    font-size: 10pt;
  }
  .cover-ornament-bar::before,
  .cover-ornament-bar::after {
    content: '';
    flex: 1;
    height: 1pt;
    background: linear-gradient(90deg, transparent, #C81E1E, transparent);
  }
  .cover-h1-manual {
    font-family: 'Playfair Display', Georgia, serif;
    font-style: italic;
    font-weight: 700;
    font-size: 31pt;
    line-height: 1.05;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ush);
    margin: 0;
  }
  .cover-h1-brand {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 800;
    font-size: 46pt;
    line-height: 0.98;
    letter-spacing: -0.02em;
    text-transform: uppercase;
    color: var(--ink);
    margin: 0;
  }
  .cover-h1-brand .red {
    color: var(--crimson);
  }

  /* Closing Page Header & Author Plaque */
  .cover-dual-logos {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4mm;
    border-bottom: 1pt solid var(--border);
    padding-bottom: 3.5mm;
  }
  .logo-badge {
    display: flex;
    align-items: center;
    gap: 2.8mm;
  }
  .logo-badge img {
    width: 15mm;
    height: 15mm;
    object-fit: contain;
    background: #FFFFFF;
    border: 0.8pt solid var(--border);
    border-radius: 3mm;
    padding: 1mm;
  }
  .cover-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.8pt;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ember);
    margin: 5mm 0 2mm;
  }
  .author-plaque {
    background: var(--ink);
    color: #FAF7F2;
    border-radius: 3mm;
    padding: 4mm 5.2mm;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 5mm;
    border: 1pt solid var(--gold);
  }
  .ap-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.7pt;
    letter-spacing: 0.11em;
    text-transform: uppercase;
    color: #FDBA74;
    margin-bottom: 0.6mm;
  }
  .ap-name {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 13.5pt;
    font-weight: 800;
    color: #FFFFFF;
    margin: 0;
    letter-spacing: 0.02em;
  }
  .ap-meta { font-size: 8pt; color: #E5D9C8; margin-top: 0.4mm; }
  .ap-right {
    text-align: right;
    border-left: 0.8pt solid rgba(255,255,255,0.22);
    padding-left: 5mm;
  }
  .ap-nim {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11pt;
    font-weight: 700;
    color: #FDE68A;
  }
  .ap-uni {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-size: 8.6pt;
    color: #FED7AA;
    margin-top: 0.4mm;
  }

  /* Compact 15-item TOC */
  .toc-list {
    display: flex;
    flex-direction: column;
    gap: 1.1mm;
  }
  .toc-row {
    display: flex;
    align-items: center;
    gap: 2.3mm;
    padding: 1.05mm 2.3mm;
    background: var(--card);
    border: 0.65pt solid var(--border);
    border-radius: 1.8mm;
  }
  .toc-num {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.6pt;
    font-weight: 700;
    color: #FFFFFF;
    background: var(--crimson);
    padding: 0.6mm 1.8mm;
    border-radius: 1.2mm;
    min-width: 11mm;
    text-align: center;
    flex-shrink: 0;
  }
  .toc-num.intro { background: var(--ush); }
  .toc-main { flex: 1; min-width: 0; }
  .toc-title-line { display: flex; align-items: baseline; gap: 1.5mm; }
  .toc-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 700;
    font-size: 7.8pt;
    color: var(--ink);
  }
  .toc-dots { flex: 1; border-bottom: 0.8pt dotted #B8A996; margin: 0 1mm; }
  .toc-page {
    font-family: 'JetBrains Mono', monospace;
    font-weight: 700;
    font-size: 7.2pt;
    color: var(--crimson);
  }
  .toc-sub { font-size: 6.5pt; color: var(--muted); }

  .editorial-photo {
    margin: 0;
    background: #FFFFFF;
    border: 0.85pt solid #D9C9B3;
    border-radius: 2.6mm;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(30, 25, 21, 0.045);
  }
  .ep-img-wrap {
    width: 100%;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    background: #FAF7F2;
  }
  .ep-img-wrap.is-square {
    aspect-ratio: 1 / 1;
    background: #FFFDF8;
  }
  .ep-img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    display: block;
  }
  .ep-img-wrap.is-square img {
    object-fit: contain;
    padding: 1.5mm;
  }
  .ep-caption {
    background: #FCF9F4;
    border-top: 0.65pt solid #E8DCCB;
    padding: 1.4mm 2.5mm;
    font-size: 7.2pt;
    font-weight: 600;
    color: var(--ink);
    line-height: 1.3;
    text-align: center;
  }

  .svg-diagram-box {
    background: #FFFFFF;
    border: 0.85pt solid var(--border);
    border-radius: 2.6mm;
    padding: 2mm 3mm;
  }

  ul.clean-list {
    margin: 0;
    padding-left: 4mm;
    display: flex;
    flex-direction: column;
    gap: 1mm;
  }
  ul.clean-list li { font-size: 7.8pt; color: var(--muted); }
  ul.clean-list li strong { color: var(--ink); }

  .link-card {
    background: #FFFFFF;
    border: 0.8pt solid #D9C9B3;
    border-left: 3pt solid var(--crimson);
    border-radius: 2mm;
    padding: 2mm 3mm;
  }
  .link-card.drive { border-left-color: var(--leaf); }
  .link-card.github { border-left-color: var(--ush); }

  @media print {
    html, body { background: #FAF7F2; }
    .book-page { margin: 0; box-shadow: none; }
  }
</style>
</head>
<body>

<!-- ==================== HALAMAN 1: COVER DEPAN (KHUSUS LOGO RESTO, LOGO KAMPUS & TEKS ESTETIK) ==================== -->
<section class="book-page cover-page">
  <div class="cover-inner">
    <span class="cover-corner cc-tl"></span>
    <span class="cover-corner cc-tr"></span>
    <span class="cover-corner cc-bl"></span>
    <span class="cover-corner cc-br"></span>

    <div class="cover-hero-stack">
      <div class="cover-crest-pair">
        <div class="cover-crest-box">
          <div class="cover-crest-frame">
            <img src="${assets.logoDataUri}" alt="Logo Ayam Ceria Geprek Aja" />
          </div>
          <span class="cover-crest-caption">Geprek <span style="color:#C81E1E;">Aja</span></span>
        </div>

        <div class="cover-crest-divider" aria-hidden="true"></div>

        <div class="cover-crest-box">
          <div class="cover-crest-frame">
            <img src="${assets.ushLogoDataUri}" alt="Logo Universitas Sugeng Hartono" />
          </div>
          <span class="cover-crest-caption" style="color:#1B2B4B;">Universitas Sugeng Hartono</span>
        </div>
      </div>

      <div class="cover-ornament-bar" aria-hidden="true">❖</div>

      <div class="cover-title-block">
        <h1 class="cover-h1-manual">MANUAL BOOK</h1>
        <h2 class="cover-h1-brand">GEPREK <span class="red">AJA</span></h2>
      </div>

      <div class="cover-ornament-bar" aria-hidden="true">✦</div>
    </div>
  </div>
</section>

<!-- ==================== HALAMAN 2: KATA PENGANTAR, TAUTAN RESMI & DAFTAR ISI ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Kata Pengantar, Tautan Proyek & Daftar Isi', 2, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Bagian Awal · Prakata, Tautan Rilis &amp; Navigasi</p>
        <h2 class="chapter-title">Kata <span class="accent">Pengantar</span> &amp; Daftar Isi</h2>
      </div>
      <span class="chapter-numeral">02</span>
    </div>

    <div style="display:grid;grid-template-columns:1.45fr 0.55fr;gap:3mm;align-items:stretch;">
      <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <p class="drop-cap" style="font-size:8.3pt;color:#2E2620;">
          Puji syukur atas tersusunnya <strong>Manual Book Website Geprek Aja</strong> edisi 15 halaman sebagai dokumentasi sistem sekaligus panduan penggunaan yang rapi, bersih, dan terstruktur. Setiap halaman mengulas satu pokok bahasan penting tanpa penumpukan gambar maupun teks yang berulang.
        </p>
        <div style="margin-top:2mm;display:flex;flex-direction:column;gap:1.3mm;">
          <div class="link-card">
            <div class="font-mono" style="font-size:6.5pt;font-weight:700;color:#C81E1E;">WEBSITE LIVE (VERCEL DEPLOYMENT)</div>
            <div style="font-size:7.6pt;"><a class="clean-link" href="${escapeHtml(MANUAL_BOOK_AUTHOR.vercelUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.vercelUrl)}</a></div>
          </div>
          <div class="link-card drive">
            <div class="font-mono" style="font-size:6.5pt;font-weight:700;color:#166534;">ARSIP GOOGLE DRIVE MANUAL BOOK</div>
            <div style="font-size:7pt;"><a class="clean-link" href="${escapeHtml(MANUAL_BOOK_AUTHOR.googleDriveUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.googleDriveUrl)}</a></div>
          </div>
          <div class="link-card github">
            <div class="font-mono" style="font-size:6.5pt;font-weight:700;color:#1B2B4B;">REPOSITORI KODE SUMBER (GITHUB)</div>
            <div style="font-size:7.5pt;"><a class="clean-link" href="${escapeHtml(MANUAL_BOOK_AUTHOR.githubUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.githubUrl)}</a></div>
          </div>
        </div>
      </div>

      <div class="card-warm" style="padding:2.2mm;display:flex;flex-direction:column;justify-content:space-between;align-items:center;">
        ${renderEditorialPhoto(
          assets.prefaceMascotDataUri,
          'Maskot Ayam Ceria Geprek Aja',
          'Maskot Ayam Ceria',
          'square',
          38
        )}
        <div style="margin-top:1.5mm;font-size:7pt;color:#5B5149;line-height:1.35;text-align:center;">
          <strong>Penyusun:</strong><br />
          ${escapeHtml(MANUAL_BOOK_AUTHOR.name)}<br />
          <span class="font-mono" style="color:#C81E1E;font-weight:700;">NIM ${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}</span>
        </div>
      </div>
    </div>

    <div>
      <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#EA580C;margin-bottom:1.2mm;">INDEKS LENGKAP 15 HALAMAN MANUAL BOOK</div>
      <div class="toc-list">
        ${MANUAL_BOOK_CHAPTERS.map(
          (ch, idx) => `
        <div class="toc-row">
          <span class="toc-num ${idx < 7 || idx === 14 ? 'intro' : ''}">HAL ${ch.number}</span>
          <div class="toc-main">
            <div class="toc-title-line">
              <span class="toc-title">${escapeHtml(ch.title)}</span>
              <span class="toc-dots"></span>
              <span class="toc-page">${String(ch.page).padStart(2, '0')}</span>
            </div>
            <div class="toc-sub">${escapeHtml(ch.subtitle)}</div>
          </div>
        </div>`
        ).join('')}
      </div>
    </div>
  </main>
  ${renderRunningFooter('Halaman 02 · Prakata, Tautan Resmi & Daftar Isi')}
</section>

<!-- ==================== HALAMAN 3: DESKRIPSI WEB & TUJUAN PROYEK ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 01 · Deskripsi Web & Tujuan Proyek', 3, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Profil Proyek · Web Description &amp; Project Goals</p>
        <h2 class="chapter-title">Deskripsi Web &amp; <span class="accent">Tujuan Proyek</span></h2>
      </div>
      <span class="chapter-numeral">03</span>
    </div>

    <div class="card">
      <h3 class="font-display" style="margin:0 0 1.6mm;font-size:10.5pt;color:#C81E1E;">1. Deskripsi Website Geprek Aja</h3>
      <p style="font-size:8.6pt;color:#2E2620;line-height:1.54;">
        <strong>Website Geprek Aja</strong> adalah aplikasi web pemesanan kuliner dan pusat layanan digital resmi bagi usaha kuliner <em>Ayam Geprek &amp; Sambal Ulek Segar</em> di Kabupaten Wonogiri, Jawa Tengah. Situs ini dibangun untuk menyatukan pengalaman melihat katalog <strong>27 menu pilihan</strong>, memilih level kepedasan <strong>Level 0 hingga Level 5</strong>, melakukan checkout dengan opsi nasi (Nasi Putih / Nasi Daun Jeruk), membayar secara instan via <strong>QRIS Standar Nasional</strong>, hingga memesan <strong>Nasi Kotak rombongan</strong> dan <strong>Reservasi Meja</strong> keluarga dalam satu antarmuka cepat yang ramah di perangkat seluler maupun desktop.
      </p>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:3.2mm;align-items:center;">
      ${renderEditorialPhoto(
        assets.goalMozzaDataUri,
        'Sajian Ayam Geprek Mozza dengan Lelehan Keju Torch',
        'Produk Ikonik: Ayam Geprek Mozza Torch · Sambal Ulek Lv.0–5',
        'four-three'
      )}

      <div class="card-warm" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <h3 class="font-display" style="margin:0 0 1.8mm;font-size:10pt;color:#1B2B4B;">Cakupan Ekosistem Digital</h3>
          <table class="book-table">
            <tbody>
              <tr><td><strong>Nama Sistem</strong></td><td>Website Pemesanan Geprek Aja</td></tr>
              <tr><td><strong>Wilayah Layanan</strong></td><td>3 Cabang Kab. Wonogiri</td></tr>
              <tr><td><strong>Rute Halaman</strong></td><td>Beranda, Menu, Promo, Reservasi, Lokasi, Contact</td></tr>
              <tr><td><strong>Jam Operasional</strong></td><td>Setiap Hari · 10:00 – 22:00 WIB</td></tr>
              <tr><td><strong>Akses Online</strong></td><td class="font-mono" style="font-size:6.8pt;">trio-marsukiyanto.vercel.app</td></tr>
            </tbody>
          </table>
        </div>
        <div style="font-size:7.6pt;color:#5B5149;margin-top:2mm;padding-top:1.5mm;border-top:0.6pt dashed #D6C7B2;">
          Setiap pesanan tervalidasi diteruskan ke kasir via kode <span class="font-mono" style="color:#1E1915;font-weight:700;">GPA / RSV / CS</span> dan WhatsApp cabang.
        </div>
      </div>
    </div>

    <div class="card">
      <h3 class="font-display" style="margin:0 0 2mm;font-size:10.5pt;color:#166534;">2. Tujuan Proyek (Project Goals)</h3>
      <div style="display:flex;flex-direction:column;gap:2.2mm;">
        <div class="step-item">
          <span class="step-num">01</span>
          <div style="font-size:8.2pt;"><strong>Memangkas Antrean Pemesanan di Outlet:</strong> Pelanggan dapat memesan menu dari rumah atau meja sebelum datang sehingga kasir langsung memproses antrean dapur tanpa penumpukan.</div>
        </div>
        <div class="step-item">
          <span class="step-num ember">02</span>
          <div style="font-size:8.2pt;"><strong>Memberikan Transparansi Menu, Foto &amp; Level Kepedasan:</strong> Menghilangkan kebingungan pelanggan mengenai porsi, harga pasti, serta tingkat kepedasan mulai Level 0 (aman anak) hingga Level 5.</div>
        </div>
        <div class="step-item">
          <span class="step-num green">03</span>
          <div style="font-size:8.2pt;"><strong>Modernisasi Transaksi Non-Tunai Berbasis QRIS EMVCo:</strong> Menghasilkan kode QR dinamis sesuai nominal tagihan beserta validasi Virtual Account, E-Wallet, dan barcode kasir.</div>
        </div>
        <div class="step-item">
          <span class="step-num ush">04</span>
          <div style="font-size:8.2pt;"><strong>Meningkatkan Omzet Pesanan Rombongan &amp; Acara Instansi:</strong> Menyediakan kalkulator estimasi otomatis 10–500 kotak lengkap potongan 5% dan 10% serta reservasi meja hingga 60 tamu.</div>
        </div>
        <div class="step-item">
          <span class="step-num">05</span>
          <div style="font-size:8.2pt;"><strong>Menjamin Kualitas Pelayanan via Fitur Komplain Ala Marketplace:</strong> Pelanggan bisa memilih produk bermasalah, mencentang keluhan layanan, dan melampirkan foto bukti sendiri untuk solusi 1×24 jam.</div>
        </div>
      </div>
    </div>

    <div class="editorial-note ush">
      <div class="en-icon">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
      </div>
      <div>
        <span class="en-title">Nilai Tambah Akademik &amp; UMKM Lokal</span>
        Dirancang sebagai implementasi nyata transformasi digital UMKM kuliner Wonogiri di bawah bimbingan sivitas akademika <strong>Universitas Sugeng Hartono</strong>.
      </div>
    </div>
  </main>
  ${renderRunningFooter('Halaman 03 · Deskripsi Website & Tujuan Proyek')}
</section>

<!-- ==================== HALAMAN 4: PASAR & TARGET MARKET ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 02 · Pasar & Target Market', 4, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Analisis Pasar · Target Market &amp; Customer Persona</p>
        <h2 class="chapter-title">Pasar &amp; <span class="accent">Target Market</span></h2>
      </div>
      <span class="chapter-numeral">04</span>
    </div>

    <div style="display:grid;grid-template-columns:1.12fr 0.88fr;gap:3.2mm;align-items:center;">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:10.4pt;color:#C81E1E;">Karakteristik Pasar Kuliner Wonogiri</h3>
        <p style="font-size:8.6pt;color:#2E2620;line-height:1.55;">
          Pasar makanan cepat saji lokal di Kabupaten Wonogiri (Wonogiri Kota, Selogiri, dan Baturetno) memiliki permintaan tinggi terhadap hidangan ayam goreng krispi bersambal segar dengan rentang harga terjangkau (<strong>Rp 15.000 – Rp 26.000</strong>), cepat disajikan, halal, dan memiliki ruang makan nyaman untuk keluarga maupun komunitas muda.
        </p>
        <div style="margin-top:2.8mm;padding:2.2mm 3mm;background:#FAF7F2;border:0.7pt solid #E2D5C2;border-radius:2mm;font-size:8pt;color:#5B5149;">
          <strong style="color:#166534;">Posisi Harga Kompetitif:</strong> Mulai <span class="font-mono" style="color:#1E1915;font-weight:700;">Rp 5.000</span> (Minuman) &amp; <span class="font-mono" style="color:#C81E1E;font-weight:700;">Rp 15.000</span> (Paket Pelajar/KTM) hingga paket makan komplit dan nasi box acara.
        </div>
      </div>

      ${renderEditorialPhoto(
        assets.marketPelajarDataUri,
        'Paket Pelajar dan Mahasiswa Harga Terjangkau Rp 15.000',
        'Segmen Utama: Paket Pelajar & Mahasiswa · Rp 15.000',
        'four-three'
      )}
    </div>

    <div class="grid-2" style="gap:3.2mm;">
      <div class="card-warm" style="padding:3.4mm 4mm;">
        <div class="font-mono" style="font-size:7pt;font-weight:700;color:#C81E1E;">SEGMEN 01 · USIA 13–24 TAHUN</div>
        <h3 class="font-display" style="margin:0.9mm 0 1.6mm;font-size:10.2pt;">Pelajar SMP/SMA &amp; Mahasiswa</h3>
        <ul class="clean-list">
          <li><strong>Perilaku Belanja:</strong> Sensitif harga, menyukai level pedas menantang (Lv.3–5), aktif memakai QRIS/E-Wallet dan Wi-Fi gerai.</li>
          <li><strong>Solusi Website:</strong> Promo khusus <em>Paket Pelajar/KTM Rp 15.000</em>, <em>Paket Duo Berdua</em>, serta menu Mie Goreng Geprek &amp; Ayam Karage.</li>
        </ul>
      </div>

      <div class="card-warm" style="padding:3.4mm 4mm;">
        <div class="font-mono" style="font-size:7pt;font-weight:700;color:#166534;">SEGMEN 02 · KELUARGA MUDA</div>
        <h3 class="font-display" style="margin:0.9mm 0 1.6mm;font-size:10.2pt;">Keluarga &amp; Anak-Anak</h3>
        <ul class="clean-list">
          <li><strong>Perilaku Belanja:</strong> Mencari menu tidak pedas untuk anak, tempat duduk lega ber-AC, kursi balita, serta fasilitas musholla &amp; parkir.</li>
          <li><strong>Solusi Website:</strong> Filter <em>Level 0 Original</em>, <em>Paket Ramah Anak + Milo</em>, foto bukti High Chair &amp; halaman <em>Reservasi Meja Keluarga</em>.</li>
        </ul>
      </div>

      <div class="card-warm" style="padding:3.4mm 4mm;">
        <div class="font-mono" style="font-size:7pt;font-weight:700;color:#EA580C;">SEGMEN 03 · USIA 22–45 TAHUN</div>
        <h3 class="font-display" style="margin:0.9mm 0 1.6mm;font-size:10.2pt;">Pekerja Kantoran &amp; UMKM</h3>
        <ul class="clean-list">
          <li><strong>Perilaku Belanja:</strong> Butuh makan siang cepat (10–12 menit), opsi pesan ambil tanpa antre atau kurir lokal, dan pembayaran non-tunai.</li>
          <li><strong>Solusi Website:</strong> Pemesanan cepat via HP, pilihan <em>Paket Bundling Hemat</em>, rute satelit Google Maps, dan integrasi ShopeeFood / GrabFood.</li>
        </ul>
      </div>

      <div class="card-warm" style="padding:3.4mm 4mm;">
        <div class="font-mono" style="font-size:7pt;font-weight:700;color:#1B2B4B;">SEGMEN 04 · KOMUNITAS &amp; INSTANSI</div>
        <h3 class="font-display" style="margin:0.9mm 0 1.6mm;font-size:10.2pt;">Panitia Acara, Sekolah &amp; Pengajian</h3>
        <ul class="clean-list">
          <li><strong>Perilaku Belanja:</strong> Memesan partai besar (15–500 kotak) dan membutuhkan rincian anggaran serta kepastian jadwal pengantaran dapur.</li>
          <li><strong>Solusi Website:</strong> <em>Kalkulator Nasi Kotak</em> otomatis diskon 5% (50+ box) &amp; 10% (100+ box) langsung tersambung WhatsApp cabang.</li>
        </ul>
      </div>
    </div>

    <div class="editorial-note green">
      <div class="en-icon">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
      </div>
      <div>
        <span class="en-title">Strategi Penetrasi 3 Wilayah Wonogiri</span>
        Penempatan cabang strategis di <strong>Wonogiri Kota (Pusat)</strong>, <strong>Selogiri</strong>, dan <strong>Baturetno</strong> memastikan keempat segmen target pasar terlayani cepat baik melalui makan di tempat, pesan ambil tanpa antre, maupun pengantaran kurir &amp; pesanan acara rombongan.
      </div>
    </div>
  </main>
  ${renderRunningFooter('Halaman 04 · Analisis Pasar & Target Market Wonogiri')}
</section>

<!-- ==================== HALAMAN 5: JENIS SISTEM & ARSITEKTUR ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 03 · Jenis Sistem & Arsitektur Teknologi', 5, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Rekayasa Perangkat Lunak · System Type &amp; Architecture</p>
        <h2 class="chapter-title">Jenis Sistem &amp; <span class="accent">Arsitektur</span></h2>
      </div>
      <span class="chapter-numeral">05</span>
    </div>

    <div class="card">
      <h3 class="font-display" style="margin:0 0 1.5mm;font-size:10.3pt;color:#1B2B4B;">Klasifikasi Jenis Sistem (System Type)</h3>
      <p style="font-size:8.4pt;color:#2E2620;line-height:1.52;">
        Sistem ini merupakan <strong>Aplikasi Web Pemesanan Kuliner &amp; Layanan Pelanggan (E-Commerce Food Ordering Portal)</strong> bertipe <strong>Client-Side Single-Page Application (SPA)</strong> berbasis React + TypeScript dengan arsitektur komputasi ringan di browser (<em>Zero-Backend Runtime Dependency</em>), dilengkapi generator paket <strong>Multi-Page Offline HTML (6 folder)</strong> untuk ketahanan operasional kasir apabila jaringan internet terputus.
      </p>
    </div>

    <div class="svg-diagram-box">
      <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#EA580C;margin-bottom:1.4mm;">DIAGRAM BLOK ARSITEKTUR SISTEM GEPREK AJA</div>
      <svg viewBox="0 0 700 66" style="width:100%;height:auto;display:block;" role="img" aria-label="Diagram Blok Arsitektur Sistem Geprek Aja">
        <rect x="2" y="4" width="204" height="58" rx="7" fill="#FAF7F2" stroke="#D9C9B3" stroke-width="1.2"/>
        <text x="16" y="21" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#C81E1E">LAPISAN PRESENTASI (UI)</text>
        <text x="16" y="37" font-family="Bricolage Grotesque" font-size="11" font-weight="800" fill="#1E1915">React 19 + Tailwind CSS</text>
        <text x="16" y="52" font-family="Plus Jakarta Sans" font-size="8.2" fill="#5B5149">Hash Router: 6 Halaman Web + Responsif</text>

        <path d="M212 33 H240 M234 28 L241 33 L234 38" stroke="#C81E1E" stroke-width="1.8" fill="none" stroke-linecap="round"/>

        <rect x="246" y="4" width="210" height="58" rx="7" fill="#1E1915"/>
        <text x="260" y="21" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#FDBA74">MODUL LOGIKA &amp; VALIDASI</text>
        <text x="260" y="37" font-family="Bricolage Grotesque" font-size="11" font-weight="800" fill="#FFFFFF">6 Mesin TypeScript Teruji</text>
        <text x="260" y="52" font-family="JetBrains Mono" font-size="7.6" fill="#E5D9C8">order · qris · feedback · promo · reservasi</text>

        <path d="M462 33 H490 M484 28 L491 33 L484 38" stroke="#166534" stroke-width="1.8" fill="none" stroke-linecap="round"/>

        <rect x="496" y="4" width="202" height="58" rx="7" fill="#ECFDF5" stroke="#86EFAC" stroke-width="1.2"/>
        <text x="510" y="21" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#166534">EKOSISTEM &amp; OUTPUT</text>
        <text x="510" y="37" font-family="Bricolage Grotesque" font-size="11" font-weight="800" fill="#1E1915">QRIS · WA · Maps · Vercel</text>
        <text x="510" y="52" font-family="Plus Jakarta Sans" font-size="8.2" fill="#1E1915">EMVCo · Code-39 · Tiket CS + Bukti Foto</text>
      </svg>
    </div>

    <div style="display:grid;grid-template-columns:1.2fr 0.8fr;gap:3mm;align-items:stretch;">
      <div>
        <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.8pt;color:#1E1915;">Spesifikasi Teknis &amp; Modul</h3>
        <table class="book-table">
          <thead>
            <tr><th>Komponen</th><th>Teknologi &amp; Fungsi Utama</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Frontend Core</strong></td><td>React 19, TypeScript 5.8, Vite Bundler &amp; Tailwind CSS v4.</td></tr>
            <tr><td><strong>Hosting &amp; Rilis</strong></td><td>Vercel Edge CDN (<span class="font-mono" style="font-size:6.8pt;">trio-marsukiyanto.vercel.app</span>) &amp; GitHub.</td></tr>
            <tr><td><strong>Mesin Pembayaran</strong></td><td>Generator Payload QRIS EMVCo Dinamis + CRC-16/CCITT-FALSE &amp; Barcode Code-39.</td></tr>
            <tr><td><strong>Peta &amp; Multimedia</strong></td><td>Google Maps Satellite Embed 3 cabang + Dual Video Player HD 1280×720 MP4.</td></tr>
            <tr><td><strong>Modul Komplain CS</strong></td><td>Multi-select produk dikomplain, 4 kelompok servis &amp; FileReader unggah foto.</td></tr>
            <tr><td><strong>Jaminan Kualitas</strong></td><td>Pengujian otomatis <span class="font-mono">node:test</span> (17+ skenario) &amp; audit peramban Chromium.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="card-warm" style="padding:2.3mm;display:flex;flex-direction:column;justify-content:space-between;gap:1.8mm;">
        ${renderEditorialPhoto(
          assets.sysKitchenDataUri,
          'Standar Dapur Terbuka Bersih Geprek Aja',
          'Integrasi Antrean Sistem ke Dapur Outlet',
          'four-three'
        )}
        <div style="font-size:7.3pt;color:#5B5149;line-height:1.4;">
          <strong>Tanpa Ketergantungan Server Rumit:</strong> Seluruh perhitungan harga, diskon nasi box, QRIS dinamis, dan validasi komplain berjalan instan &lt;10ms di sisi klien.
        </div>
      </div>
    </div>

    <div class="editorial-note green">
      <div class="en-icon">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      </div>
      <div>
        <span class="en-title">Ketahanan Mode Offline Kasir (offline-html)</span>
        Selain web live di Vercel, kode sistem menyertakan 6 folder HTML mandiri (<span class="font-mono">offline-html/*/index.html</span>) agar seluruh katalog, kalkulator, QRIS, dan form komplain tetap dapat dibuka lokal tanpa kuota internet.
      </div>
    </div>
  </main>
  ${renderRunningFooter('Halaman 05 · Jenis Sistem & Spesifikasi Teknologi')}
</section>

<!-- ==================== HALAMAN 6: HARGA RESMI (PRICE LIST) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 04 · Daftar Harga Resmi (Price List)', 6, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Struktur Tarif · Menu Price &amp; Promotional Bundles</p>
        <h2 class="chapter-title">Daftar <span class="accent">Harga</span> Resmi &amp; Promo</h2>
      </div>
      <span class="chapter-numeral">06</span>
    </div>

    <div class="grid-2" style="gap:2.8mm;">
      <div>
        <h3 class="font-display" style="margin:0 0 1.2mm;font-size:9.4pt;color:#C81E1E;">Ayam Geprek Signature (${ayamItems.length} Menu)</h3>
        <table class="book-table" style="font-size:7pt;">
          <thead><tr><th>Nama Hidangan</th><th>Harga</th></tr></thead>
          <tbody>
            ${ayamItems
              .map(
                (m) =>
                  `<tr><td><strong>${escapeHtml(m.name)}</strong></td><td class="font-mono" style="white-space:nowrap;">Rp ${m.price.toLocaleString('id-ID')}</td></tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>

      <div>
        <h3 class="font-display" style="margin:0 0 1.2mm;font-size:9.4pt;color:#166534;">Menu Paket Lengkap (${paketItems.length} Menu)</h3>
        <table class="book-table" style="font-size:7pt;margin-bottom:2.2mm;">
          <thead><tr><th>Nama Paket</th><th>Harga</th></tr></thead>
          <tbody>
            ${paketItems
              .map(
                (m) =>
                  `<tr><td><strong>${escapeHtml(m.name)}</strong></td><td class="font-mono" style="white-space:nowrap;">Rp ${m.price.toLocaleString('id-ID')}</td></tr>`
              )
              .join('')}
          </tbody>
        </table>

        <div class="card-warm" style="padding:2.3mm 2.8mm;font-size:7.1pt;color:#5B5149;line-height:1.38;">
          <strong style="color:#166534;">Tambahan Kustomisasi Resmi:</strong><br />
          Level 0–4: <strong>Gratis</strong> · Level 5: <span class="font-mono">+Rp 2.000</span><br />
          Nasi Daun Jeruk Wangi: <span class="font-mono">+Rp 3.000</span><br />
          Antar Kurir Lokal: <span class="font-mono">+Rp 8.000</span>
        </div>
      </div>
    </div>

    <div class="grid-2" style="gap:2.8mm;">
      <div>
        <h3 class="font-display" style="margin:0 0 1.2mm;font-size:9.4pt;color:#EA580C;">Olahan Ayam &amp; Add-ons (${olahanItems.length} Menu)</h3>
        <table class="book-table" style="font-size:7pt;">
          <thead><tr><th>Nama Menu</th><th>Harga</th></tr></thead>
          <tbody>
            ${olahanItems
              .map(
                (m) =>
                  `<tr><td><strong>${escapeHtml(m.name)}</strong></td><td class="font-mono" style="white-space:nowrap;">Rp ${m.price.toLocaleString('id-ID')}</td></tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>

      <div>
        <h3 class="font-display" style="margin:0 0 1.2mm;font-size:9.4pt;color:#1B2B4B;">Minuman Segar (${minumanItems.length} Menu)</h3>
        <table class="book-table" style="font-size:7pt;">
          <thead><tr><th>Nama Minuman</th><th>Harga</th></tr></thead>
          <tbody>
            ${minumanItems
              .map(
                (m) =>
                  `<tr><td><strong>${escapeHtml(m.name)}</strong></td><td class="font-mono" style="white-space:nowrap;">Rp ${m.price.toLocaleString('id-ID')}</td></tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1.25fr 0.75fr;gap:2.8mm;align-items:center;">
      <div class="card-warm" style="padding:2.8mm 3.4mm;">
        <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.3pt;color:#1E1915;">Paket Bundling Promo Harian &amp; Diskon Rombongan</h3>
        <div class="grid-2" style="gap:2.4mm;font-size:7.3pt;line-height:1.46;">
          <div>
            <strong style="color:#166534;">Bundling Promo Harian:</strong><br />
            Pedas Nagih + Lemon Tea: <span class="font-mono">Rp 26.000</span><br />
            Mozza Torch + Es Jeruk: <span class="font-mono">Rp 30.000</span><br />
            Ramah Anak + Es Milo: <span class="font-mono">Rp 36.000</span>
          </div>
          <div>
            <strong style="color:#EA580C;">Nasi Kotak Acara (10–500 Box):</strong><br />
            Box Hemat / Mozza / Komplit: <span class="font-mono">Rp 20k–28k</span><br />
            50–99 Box: <strong>Diskon 5%</strong><br />
            100–500 Box: <strong>Diskon 10%</strong>
          </div>
        </div>
      </div>

      ${renderEditorialPhoto(
        assets.pricePaketHematDataUri,
        'Paket Hemat Ayam Geprek dan Es Teh Manis',
        'Paket Hemat Best Value · Rp 25.000',
        'four-three',
        56
      )}
    </div>
  </main>
  ${renderRunningFooter('Halaman 06 · Daftar Harga Resmi 27 Menu, Bundling & Nasi Box')}
</section>

<!-- ==================== HALAMAN 7: PRODUK & LAYANAN ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 05 · Produk & Layanan Terpadu', 7, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Portofolio Bisnis · Products &amp; Services</p>
        <h2 class="chapter-title">Produk &amp; <span class="accent">Layanan</span> Terpadu</h2>
      </div>
      <span class="chapter-numeral">07</span>
    </div>

    <div class="grid-2" style="gap:3.2mm;align-items:center;">
      ${renderEditorialPhoto(
        assets.prodKatsuDataUri,
        'Chicken Katsu Geprek Panko Keemasan',
        'Lini Produk Olahan Modern · Chicken Katsu Geprek',
        'four-three',
        78
      )}
      ${renderEditorialPhoto(
        assets.prodEsSegerDataUri,
        'Es Seger Mbok Sri Penetral Pedas',
        'Minuman Racikan Khas · Es Seger Mbok Sri',
        'four-three',
        78
      )}
    </div>

    <div class="card">
      <h3 class="font-display" style="margin:0 0 1.8mm;font-size:10.2pt;color:#C81E1E;">A. Produk Kuliner (${MENU_ITEMS.length} Varian Menu)</h3>
      <div class="grid-2" style="gap:2.5mm;">
        <ul class="clean-list">
          <li><strong>Ayam Geprek Signature:</strong> Ayam goreng tepung berbumbu rempah Nusantara dengan 7 pilihan sambal segar (Mozza Torch, Lombok Ijo, Pedas Nagih, Matah, Saus Keju, Korek, Bakar Madu).</li>
          <li><strong>Paket Makan Praktis &amp; Pelajar:</strong> Pilihan paket 1–2 orang hemat, termasuk promo khusus <em>Paket Pelajar/KTM</em> dan <em>Paket Dower</em> ekstra sambal.</li>
        </ul>
        <ul class="clean-list">
          <li><strong>Olahan Tanpa Tulang &amp; Camilan:</strong> Chicken Katsu Panko, Ayam Karage Fillet, Dimsum Ayam Kukus, Ayam Keju Bites, Kulit-Tahu Geprek, Telur Dadar &amp; Mie Geprek.</li>
          <li><strong>Minuman &amp; Pilihan Nasi:</strong> 8 varian minuman dingin penyegar pedas plus opsi nasi putih pulen hangat atau nasi daun jeruk purut aromatik.</li>
        </ul>
      </div>
    </div>

    <div class="card-warm">
      <h3 class="font-display" style="margin:0 0 1.8mm;font-size:10.2pt;color:#166534;">B. 6 Layanan Operasional &amp; Digital Geprek Aja</h3>
      <div class="grid-2" style="gap:2.4mm;">
        <div class="step-item">
          <span class="step-num">1</span>
          <div style="font-size:7.9pt;"><strong>Dine-In Keluarga &amp; Area Anak:</strong> Ruang indoor ber-AC sejuk, Wi-Fi gratis, kursi makan balita (high chair kayu), serta musholla bersih.</div>
        </div>
        <div class="step-item">
          <span class="step-num green">2</span>
          <div style="font-size:7.9pt;"><strong>Pesan Online &amp; Ambil Cepat (Takeaway):</strong> Pesan lewat website, bayar QRIS, lalu tunjukkan kode <span class="font-mono">GPA</span> di kasir tanpa mengantre.</div>
        </div>
        <div class="step-item">
          <span class="step-num ember">3</span>
          <div style="font-size:7.9pt;"><strong>Antar Kurir Lokal &amp; Mitra Platform:</strong> Pengantaran flat Rp 8.000 area sekitar outlet serta terhubung resmi ke ShopeeFood &amp; GrabFood.</div>
        </div>
        <div class="step-item">
          <span class="step-num ush">4</span>
          <div style="font-size:7.9pt;"><strong>Layanan Nasi Kotak Rombongan:</strong> Kemasan kraft food-grade siap kirim 10–500 kotak/hari untuk pengajian, rapat, dan acara sekolah.</div>
        </div>
        <div class="step-item">
          <span class="step-num">5</span>
          <div style="font-size:7.9pt;"><strong>Reservasi Meja Gratis Tanpa DP (&lt;10 Org):</strong> Pemesanan kursi acara hingga 60 tamu dengan pilihan 4 zona duduk outlet.</div>
        </div>
        <div class="step-item">
          <span class="step-num green">6</span>
          <div style="font-size:7.9pt;"><strong>Customer Service &amp; Garansi Komplain 1×24 Jam:</strong> Formulir komplain produk/kasir dengan upload foto bukti pelanggan ala marketplace.</div>
        </div>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Halaman 07 · Produk Kuliner & Layanan Operasional')}
</section>

<!-- ==================== HALAMAN 8: HALAMAN BERANDA (#/beranda) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 06 · Halaman Beranda & Video HD 1 (#/beranda)', 8, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Panduan Halaman Web 01 · #/beranda</p>
        <h2 class="chapter-title">Halaman <span class="accent">Beranda</span> &amp; Video HD Utama</h2>
      </div>
      <span class="chapter-numeral">08</span>
    </div>

    ${renderBrowserShot(
      assets.shotBerandaHeroDataUri,
      'trio-marsukiyanto.vercel.app/#/beranda · Seksi Hero Utama',
      'GAMBAR 8.1',
      'Halaman pembuka Beranda memuat penguji Level 0–5 interaktif, Maskot Ayam Ceria menyapa, dan foto tampak depan outlet Wonogiri.',
      138
    )}

    <div class="grid-2" style="align-items:stretch;">
      ${renderBrowserShot(
        assets.shotBerandaVideoDataUri,
        'trio-marsukiyanto.vercel.app/#/beranda · Pemutar Video HD Baru',
        'GAMBAR 8.2',
        'Video HD 1280×720 pertama menampilkan Ayam Geprek Mozza, Sambal Matah, Lombok Ijo & Bakar Madu lengkap kontrol Putar/Suara.'
      )}

      <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <h3 class="font-display" style="margin:0 0 2mm;font-size:9.8pt;color:#C81E1E;">Alur Penggunaan Halaman Beranda</h3>
          <div style="display:flex;flex-direction:column;gap:2mm;">
            <div class="step-item">
              <span class="step-num">1</span>
              <div style="font-size:7.8pt;"><strong>Uji Level Pedas (Lv.0–5):</strong> Klik tab Lv.0 s/d Lv.5 di kotak Hero untuk melihat deskripsi kepedasan sambal sebelum memesan.</div>
            </div>
            <div class="step-item">
              <span class="step-num ember">2</span>
              <div style="font-size:7.8pt;"><strong>Sapa Maskot &amp; Cerita Outlet:</strong> Tombol “Sapa Lagi” di kanan Hero menampilkan pesan sapaan ramah serta 4 langkah pesan QRIS.</div>
            </div>
            <div class="step-item">
              <span class="step-num green">3</span>
              <div style="font-size:7.8pt;"><strong>Video HD &amp; Tombol Pesan Cepat:</strong> Di bawah video tersedia 3 kartu menu sorotan agar pengunjung bisa langsung buka kustomisasi.</div>
            </div>
            <div class="step-item">
              <span class="step-num ush">4</span>
              <div style="font-size:7.8pt;"><strong>Fasilitas Keluarga &amp; Plugin Lokasi:</strong> Mengulas area ramah anak, testimoni 3 cabang, dan peta singkat Wonogiri.</div>
            </div>
          </div>
        </div>
        <div style="margin-top:2mm;padding-top:1.5mm;border-top:0.6pt dashed #E2D5C2;font-size:7.3pt;color:#5B5149;">
          Dok mengambang di pojok kanan bawah dapat diklik untuk membuka promo harian atau kalkulator Nasi Kotak.
        </div>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Halaman 08 · Panduan Pengguna Halaman Beranda')}
</section>

<!-- ==================== HALAMAN 9: HALAMAN MENU (#/menu) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 07 · Halaman Katalog Menu (#/menu)', 9, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Panduan Halaman Web 02 · #/menu</p>
        <h2 class="chapter-title">Katalog <span class="accent">${MENU_ITEMS.length} Menu</span> &amp; Level Pedas</h2>
      </div>
      <span class="chapter-numeral">09</span>
    </div>

    ${renderBrowserShot(
      assets.shotMenuDataUri,
      'trio-marsukiyanto.vercel.app/#/menu',
      'GAMBAR 9.1',
      'Tampilan etalase Menu dengan foto hidangan nyata, badge unggulan, harga transparan, serta tombol Pilih Level & Pesan.',
      132
    )}

    <div class="svg-diagram-box">
      <svg viewBox="0 0 700 40" style="width:100%;height:auto;display:block;" role="img" aria-label="Diagram Alur Pemesanan Menu">
        <rect x="2" y="3" width="154" height="34" rx="6" fill="#FFF7ED" stroke="#F59E0B" stroke-width="1.2"/>
        <text x="15" y="17" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#EA580C">TAHAP 01</text>
        <text x="15" y="29" font-family="Bricolage Grotesque" font-size="10.2" font-weight="800" fill="#1E1915">Filter 4 Kategori</text>
        <path d="M162 20 H178 M173 15 L179 20 L173 25" stroke="#C81E1E" stroke-width="1.7" fill="none" stroke-linecap="round"/>

        <rect x="184" y="3" width="154" height="34" rx="6" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.2"/>
        <text x="197" y="17" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#C81E1E">TAHAP 02</text>
        <text x="197" y="29" font-family="Bricolage Grotesque" font-size="10.2" font-weight="800" fill="#1E1915">Pilih Level 0–5</text>
        <path d="M344 20 H360 M355 15 L361 20 L355 25" stroke="#C81E1E" stroke-width="1.7" fill="none" stroke-linecap="round"/>

        <rect x="366" y="3" width="154" height="34" rx="6" fill="#F0FDF4" stroke="#22C55E" stroke-width="1.2"/>
        <text x="379" y="17" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#166534">TAHAP 03</text>
        <text x="379" y="29" font-family="Bricolage Grotesque" font-size="10.2" font-weight="800" fill="#1E1915">Potongan &amp; Add-on</text>
        <path d="M526 20 H542 M537 15 L543 20 L537 25" stroke="#C81E1E" stroke-width="1.7" fill="none" stroke-linecap="round"/>

        <rect x="548" y="3" width="150" height="34" rx="6" fill="#1E1915"/>
        <text x="561" y="17" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#FDBA74">TAHAP 04</text>
        <text x="561" y="29" font-family="Bricolage Grotesque" font-size="10.2" font-weight="800" fill="#FFFFFF">Masuk Keranjang</text>
      </svg>
    </div>

    <div style="display:grid;grid-template-columns:0.85fr 1.15fr;gap:3mm;align-items:center;">
      <div class="card" style="padding:2.4mm;display:flex;flex-direction:column;gap:1.8mm;">
        ${renderEditorialPhoto(
          assets.menuBakarMaduDataUri,
          'Geprek Bakar Madu',
          'Geprek Bakar Madu · Rp 26.000',
          'four-three',
          58
        )}
        <p style="font-size:7.4pt;color:#5B5149;line-height:1.4;">
          Pelanggan dapat menyesuaikan bagian ayam (Dada, Paha Atas, Paha Bawah) &amp; ekstra topping di modal kustomisasi.
        </p>
      </div>

      <div>
        <h3 class="font-display" style="margin:0 0 1.2mm;font-size:9.5pt;color:#1E1915;">Skala Level Pedas (0–5)</h3>
        <table class="book-table" style="font-size:7.1pt;">
          <thead>
            <tr><th>Kode</th><th>Tingkat</th><th>Karakteristik Sambal</th><th>Biaya</th></tr>
          </thead>
          <tbody>
            ${SPICE_LEVELS.map(
              (s) => `
            <tr>
              <td class="font-mono" style="font-weight:700;color:${s.level >= 4 ? '#C81E1E' : s.level >= 2 ? '#EA580C' : '#166534'};">Lv.${s.level}</td>
              <td><strong>${escapeHtml(s.name)}</strong></td>
              <td>${escapeHtml(s.description)}</td>
              <td class="font-mono">${s.priceDelta > 0 ? `+Rp ${s.priceDelta.toLocaleString('id-ID')}` : 'Gratis'}</td>
            </tr>`
            ).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Halaman 09 · Panduan Halaman Katalog Menu & Kustomisasi')}
</section>

<!-- ==================== HALAMAN 10: METODE PEMBAYARAN (PAYMENT METHOD) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 08 · Keranjang & Metode Pembayaran (Payment Method)', 10, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Transaksi Digital · Cart, Rice Options &amp; Payment Method</p>
        <h2 class="chapter-title">Keranjang &amp; <span class="accent">Metode Pembayaran</span></h2>
      </div>
      <span class="chapter-numeral">10</span>
    </div>

    ${renderBrowserShot(
      assets.shotCheckoutQrisDataUri,
      'trio-marsukiyanto.vercel.app/#/menu · Modal Pembayaran QRIS Dinamis',
      'GAMBAR 10.1',
      'Kode QRIS Standar Nasional GEPREK AJA (NMID ID1026565859703) nominal otomatis, hitung mundur 15 menit & tombol Simpan QRIS.',
      132
    )}

    <div class="svg-diagram-box">
      <svg viewBox="0 0 700 40" style="width:100%;height:auto;display:block;" role="img" aria-label="Diagram Alur Verifikasi Kasir">
        <rect x="2" y="3" width="212" height="34" rx="6" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.1"/>
        <text x="16" y="17" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#166534">1. VALIDASI PEMBAYARAN</text>
        <text x="16" y="29" font-family="Plus Jakarta Sans" font-size="9" font-weight="700" fill="#1E1915">Scan QRIS / Transfer VA / Tunai Kasir</text>
        <path d="M220 20 H238 M233 15 L239 20 L233 25" stroke="#1E1915" stroke-width="1.7" fill="none"/>

        <rect x="244" y="3" width="212" height="34" rx="6" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.1"/>
        <text x="258" y="17" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#EA580C">2. KODE VOUCHER KASIR</text>
        <text x="258" y="29" font-family="Plus Jakarta Sans" font-size="9" font-weight="700" fill="#1E1915">Terbit Kode GPA-YYMMDD-XXXX</text>
        <path d="M462 20 H480 M475 15 L481 20 L475 25" stroke="#1E1915" stroke-width="1.7" fill="none"/>

        <rect x="486" y="3" width="212" height="34" rx="6" fill="#1E1915"/>
        <text x="500" y="17" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#FDBA74">3. SERAH TERIMA</text>
        <text x="500" y="29" font-family="Plus Jakarta Sans" font-size="9" font-weight="700" fill="#FFFFFF">Sajikan Hangat (10–12 Menit)</text>
      </svg>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.6mm;font-size:9.5pt;color:#166534;">Opsi Nasi &amp; Pengambilan</h3>
        <div class="grid-2" style="gap:2.2mm;margin-bottom:1.8mm;">
          ${renderEditorialPhoto(
            assets.ricePutihDataUri,
            'Nasi Putih Pulen Hangat',
            'Nasi Putih · Gratis',
            'four-three'
          )}
          ${renderEditorialPhoto(
            assets.riceDaunJerukDataUri,
            'Nasi Daun Jeruk Wangi',
            'Daun Jeruk · +Rp 3.000',
            'four-three'
          )}
        </div>
        <p style="font-size:7.4pt;color:#5B5149;">
          Layanan: <strong>Ambil Sendiri</strong> (Gratis), <strong>Makan di Sini</strong> (Gratis), serta <strong>Antar Kurir</strong> (+Rp 8.000).
        </p>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.6mm;font-size:9.5pt;color:#C81E1E;">4 Metode Pembayaran (Payment Method)</h3>
        <table class="book-table">
          <thead>
            <tr><th>Metode</th><th>Detail Saluran Resmi</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>QRIS Nasional</strong></td><td>QR dinamis EMVCo (<span class="font-mono">ID1026565859703</span>) seluruh bank/e-wallet.</td></tr>
            <tr><td><strong>E-Wallet</strong></td><td>GoPay / OVO / DANA / ShopeePay tujuan <span class="font-mono">0838-2184-6574</span>.</td></tr>
            <tr><td><strong>Virtual Account</strong></td><td>Transfer BCA, Mandiri, BRI &amp; BNI (<span class="font-mono" style="color:#C81E1E;font-weight:700;">083821846574</span>).</td></tr>
            <tr><td><strong>Tunai di Kasir</strong></td><td>Terbitkan voucher barcode Code-39 <span class="font-mono">GPA-...</span> untuk bayar tunai.</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Halaman 10 · Keranjang, Opsi Nasi & Metode Pembayaran QRIS')}
</section>

<!-- ==================== HALAMAN 11: GALERI VIDEO 2, PROMO & NASI KOTAK (#/promo) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 09 · Galeri Video HD 2, Promo & Nasi Kotak (#/promo)', 11, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Panduan Halaman Web 03 · #/promo</p>
        <h2 class="chapter-title">Galeri <span class="accent">Video HD 2</span>, Promo &amp; Nasi Box</h2>
      </div>
      <span class="chapter-numeral">11</span>
    </div>

    <div class="grid-2" style="gap:2.8mm;">
      ${renderBrowserShot(
        assets.shotPromoVideoDataUri,
        'trio-marsukiyanto.vercel.app/#/promo · Video HD 2',
        'GAMBAR 11.1',
        'Video HD kedua menampilkan Ayam Keju Bites, Kulit-Tahu, Telur Dadar, Karage, Katsu & Dimsum Kukus.'
      )}

      ${renderBrowserShot(
        assets.shotNasiBoxDataUri,
        'trio-marsukiyanto.vercel.app/#/promo · Nasi Box',
        'GAMBAR 11.2',
        'Kalkulator Nasi Kotak rombongan (10–500 box) dengan diskon otomatis 5% & 10% serta kiriman WhatsApp cabang.'
      )}
    </div>

    <div style="display:grid;grid-template-columns:1.15fr 0.85fr;gap:3mm;align-items:center;">
      <div>
        <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.6pt;color:#166534;">Skema Paket Promo &amp; Nasi Kotak Acara</h3>
        <table class="book-table" style="margin-bottom:2.2mm;">
          <thead>
            <tr><th>Paket / Layanan</th><th>Harga</th><th>Keuntungan &amp; Diskon</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Bundling Pedas Nagih</strong></td><td class="font-mono">Rp 26.000</td><td>Hemat Rp 4.000 (+ Lemon Tea)</td></tr>
            <tr><td><strong>Bundling Mozza Torch</strong></td><td class="font-mono">Rp 30.000</td><td>Hemat Rp 4.000 (+ Es Jeruk Peras)</td></tr>
            <tr><td><strong>Bundling Ramah Anak</strong></td><td class="font-mono">Rp 36.000</td><td>Hemat Rp 5.000 (Karage + Dimsum + Milo)</td></tr>
            <tr><td><strong>Box Geprek Hemat</strong></td><td class="font-mono">Rp 20.000</td><td>Min. 10 box · 50+ diskon <strong>5%</strong></td></tr>
            <tr><td><strong>Box Mozza / Komplit</strong></td><td class="font-mono">Rp 25k–28k</td><td>100–500 box otomatis diskon <strong>10%</strong></td></tr>
          </tbody>
        </table>

        <div class="card" style="padding:2.3mm 3mm;">
          <h4 class="font-display" style="margin:0 0 1mm;font-size:9pt;color:#C81E1E;">Cara Pesan Rombongan via Kalkulator</h4>
          <p style="font-size:7.6pt;color:#5B5149;line-height:1.45;">
            Pilih jumlah kotak (<em>20/30/50/100/500</em>), tambahkan opsi minuman per box, tentukan cabang Wonogiri &amp; jam acara, lalu klik tombol WhatsApp untuk mengirim estimasi bersih otomatis.
          </p>
        </div>
      </div>

      <div class="card-warm" style="padding:2.3mm;display:flex;flex-direction:column;gap:1.8mm;">
        ${renderEditorialPhoto(
          assets.boxWadahDataUri,
          'Kemasan Box Kraft Food-Grade Geprek Aja',
          'Kemasan Kraft Food-Grade & Cup Sambal Terpisah',
          'four-three',
          68
        )}
        <div style="font-size:7.4pt;color:#5B5149;line-height:1.4;">
          <strong>Kapasitas Harian:</strong> Dapur pusat &amp; cabang sanggup menyiapkan hingga <strong>500 kotak/hari</strong> untuk pengajian, rapat instansi, dan acara sekolah.
        </div>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Halaman 11 · Panduan Galeri Video HD 2, Bundling & Nasi Box')}
</section>

<!-- ==================== HALAMAN 12: RESERVASI MEJA (#/reservasi) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 10 · Halaman Reservasi Meja (#/reservasi)', 12, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Panduan Halaman Web 04 · #/reservasi</p>
        <h2 class="chapter-title">Halaman <span class="accent">Reservasi Meja</span> &amp; Fasilitas</h2>
      </div>
      <span class="chapter-numeral">12</span>
    </div>

    ${renderBrowserShot(
      assets.shotReservasiDataUri,
      'trio-marsukiyanto.vercel.app/#/reservasi',
      'GAMBAR 12.1',
      'Formulir Reservasi Meja lengkap pemilihan cabang, tanggal kunjungan, jam 11:00–20:30 WIB, jumlah tamu 1–60 orang & zona duduk.',
      126
    )}

    <div class="grid-4" style="gap:2.2mm;">
      <div class="card" style="padding:2mm 2.3mm;text-align:center;">
        <div class="font-mono" style="font-size:6.5pt;color:#C81E1E;font-weight:700;">ZONA 01</div>
        <div class="font-display" style="font-size:8.3pt;font-weight:800;margin-top:0.4mm;">Keluarga + Anak</div>
        <div style="font-size:6.8pt;color:#5B5149;margin-top:0.3mm;">Kursi balita kayu</div>
      </div>
      <div class="card" style="padding:2mm 2.3mm;text-align:center;">
        <div class="font-mono" style="font-size:6.5pt;color:#166534;font-weight:700;">ZONA 02</div>
        <div class="font-display" style="font-size:8.3pt;font-weight:800;margin-top:0.4mm;">Sofa Booth AC</div>
        <div style="font-size:6.8pt;color:#5B5149;margin-top:0.3mm;">Sejuk &amp; Wi-Fi gratis</div>
      </div>
      <div class="card" style="padding:2mm 2.3mm;text-align:center;">
        <div class="font-mono" style="font-size:6.5pt;color:#EA580C;font-weight:700;">ZONA 03</div>
        <div class="font-display" style="font-size:8.3pt;font-weight:800;margin-top:0.4mm;">Meja Rombongan</div>
        <div style="font-size:6.8pt;color:#5B5149;margin-top:0.3mm;">Hingga 60 tamu</div>
      </div>
      <div class="card" style="padding:2mm 2.3mm;text-align:center;">
        <div class="font-mono" style="font-size:6.5pt;color:#1B2B4B;font-weight:700;">ZONA 04</div>
        <div class="font-display" style="font-size:8.3pt;font-weight:800;margin-top:0.4mm;">Dekat Musholla</div>
        <div style="font-size:6.8pt;color:#5B5149;margin-top:0.3mm;">Akses mudah lansia</div>
      </div>
    </div>

    <div class="grid-2" style="gap:3mm;align-items:center;">
      ${renderEditorialPhoto(
        assets.facKidsAreaDataUri,
        'Area Makan Anak dan High Chair Kayu',
        'Area Makan Anak & High Chair Kayu Aman',
        'four-three',
        60
      )}
      ${renderEditorialPhoto(
        assets.facIndoorAcDataUri,
        'Ruang Indoor Ber-AC Nyaman',
        'Ruang Indoor AC, Sofa Booth & Stopkontak',
        'four-three',
        60
      )}
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.3pt;color:#166534;">Langkah Mengisi Formulir Booking</h3>
        <div style="display:flex;flex-direction:column;gap:1.4mm;">
          <div class="step-item">
            <span class="step-num green">1</span>
            <div style="font-size:7.7pt;">Pilih cabang Wonogiri, tanggal kunjungan (min. hari ini), jam 11:00–20:30 WIB &amp; jumlah tamu.</div>
          </div>
          <div class="step-item">
            <span class="step-num">2</span>
            <div style="font-size:7.7pt;">Tuliskan catatan kursi balita atau permintaan gabung meja agar disiapkan staf sebelum datang.</div>
          </div>
        </div>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.3pt;color:#C81E1E;">Aturan Tempat &amp; Kode Booking</h3>
        <ul class="clean-list">
          <li><strong>Gratis Tanpa DP (&lt;10 Orang):</strong> Toleransi keterlambatan 20 menit untuk reservasi keluarga.</li>
          <li><strong>Kode Unik RSV:</strong> Sistem menerbitkan kode <span class="font-mono">RSV-MMDD-XXXX</span> dan tombol konfirmasi WhatsApp cabang.</li>
        </ul>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Halaman 12 · Panduan Halaman Reservasi Meja')}
</section>

<!-- ==================== HALAMAN 13: LOKASI CABANG (#/lokasi) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 11 · Halaman Lokasi 3 Cabang Wonogiri (#/lokasi)', 13, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Panduan Halaman Web 05 · #/lokasi</p>
        <h2 class="chapter-title">Halaman <span class="accent">Lokasi</span> 3 Cabang Wonogiri</h2>
      </div>
      <span class="chapter-numeral">13</span>
    </div>

    ${renderBrowserShot(
      assets.shotLokasiDataUri,
      'trio-marsukiyanto.vercel.app/#/lokasi',
      'GAMBAR 13.1',
      'Peta satelit Google Maps interaktif menampilkan citra udara Wonogiri, pin cabang, kontrol mode peta & tombol penunjuk arah.',
      128
    )}

    <div>
      <h3 class="font-display" style="margin:0 0 1.2mm;font-size:9.5pt;color:#1E1915;">Direktori Resmi 3 Outlet Kabupaten Wonogiri</h3>
      <table class="book-table" style="font-size:6.9pt;">
        <thead>
          <tr><th>Cabang</th><th>Alamat &amp; Patokan</th><th>Jam Buka</th><th>Fasilitas &amp; Pengantaran</th></tr>
        </thead>
        <tbody>
          ${OUTLETS.map(
            (o) => `
          <tr>
            <td><strong>${escapeHtml(o.name)}</strong><br /><span style="font-size:6.4pt;color:#5B5149;">${escapeHtml(o.district)}</span></td>
            <td>${escapeHtml(o.address)}<br /><span style="font-size:6.4pt;color:#166534;">Patokan: ${escapeHtml(o.landmarks.join(' · '))}</span></td>
            <td class="font-mono" style="white-space:nowrap;">${escapeHtml(o.hours)}</td>
            <td>${escapeHtml(o.amenities.join(', '))}<br /><span style="font-size:6.4pt;color:#EA580C;">Google Maps · ShopeeFood · GrabFood</span></td>
          </tr>`
          ).join('')}
        </tbody>
      </table>
    </div>

    <div style="display:grid;grid-template-columns:0.75fr 1.25fr;gap:3mm;align-items:center;">
      ${renderEditorialPhoto(
        assets.facMushollaDataUri,
        'Musholla Bersih dan Area Wudhu Outlet',
        'Musholla Bersih & Area Wudhu Terpisah',
        'four-three',
        56
      )}

      <div class="editorial-note green" style="align-items:center;">
        <div class="en-icon">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
        </div>
        <div style="font-size:7.8pt;line-height:1.45;">
          <span class="en-title">Mode Peta Satelit &amp; Kunci Cabang Tujuan</span>
          Pengunjung dapat berganti antara tampilan <em>Satelit + Label</em>, <em>Satelit Murni</em>, <em>Peta Jalan</em>, <em>Medan</em>, atau <em>Lihat Semua Cabang</em>. Klik <strong>“Pesan di Outlet Ini”</strong> agar pesanan keranjang otomatis diarahkan ke cabang Wonogiri terdekat.
        </div>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Halaman 13 · Panduan Halaman Lokasi & Peta Satelit')}
</section>

<!-- ==================== HALAMAN 14: CONTACT US & KOMPLAIN ALA SHOPEE (#/contact) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 12 · Contact Us & Komplain Ala Shopee (#/contact)', 14, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Panduan Halaman Web 06 · #/contact (Fitur Terbaru)</p>
        <h2 class="chapter-title">Contact Us &amp; <span class="accent">Komplain Foto</span> Pelanggan</h2>
      </div>
      <span class="chapter-numeral">14</span>
    </div>

    ${renderBrowserShot(
      assets.shotContactDataUri,
      'trio-marsukiyanto.vercel.app/#/contact',
      'GAMBAR 14.1',
      'Halaman Contact Us terbaru bergaya aplikasi marketplace (Shopee): pilih banyak produk dikomplain, centang keluhan & unggah foto bukti pelanggan.',
      138
    )}

    <div class="svg-diagram-box">
      <svg viewBox="0 0 700 38" style="width:100%;height:auto;display:block;" role="img" aria-label="Alur Pengajuan Komplain Produk dan Pelayanan Pelanggan">
        <rect x="2" y="3" width="160" height="32" rx="6" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.1"/>
        <text x="14" y="16" font-family="JetBrains Mono" font-size="7.6" font-weight="700" fill="#C81E1E">1. KLIK PRODUK</text>
        <text x="14" y="28" font-family="Plus Jakarta Sans" font-size="8.8" font-weight="600" fill="#1E1915">Pilih 1+ Menu Bermasalah</text>
        <path d="M167 19 H182 M177 14 L183 19 L177 24" stroke="#C81E1E" stroke-width="1.6" fill="none"/>

        <rect x="187" y="3" width="164" height="32" rx="6" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.1"/>
        <text x="199" y="16" font-family="JetBrains Mono" font-size="7.6" font-weight="700" fill="#EA580C">2. CENTANG &amp; UPLOAD FOTO</text>
        <text x="199" y="28" font-family="Plus Jakarta Sans" font-size="8.8" font-weight="600" fill="#1E1915">Bukti Foto Pelanggan (Maks. 5)</text>
        <path d="M356 19 H371 M366 14 L372 19 L366 24" stroke="#C81E1E" stroke-width="1.6" fill="none"/>

        <rect x="376" y="3" width="152" height="32" rx="6" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.1"/>
        <text x="388" y="16" font-family="JetBrains Mono" font-size="7.6" font-weight="700" fill="#166534">3. PILIH SOLUSI</text>
        <text x="388" y="28" font-family="Plus Jakarta Sans" font-size="8.8" font-weight="600" fill="#1E1915">Tukar Baru / Refund / Evaluasi</text>
        <path d="M533 19 H548 M543 14 L549 19 L543 24" stroke="#C81E1E" stroke-width="1.6" fill="none"/>

        <rect x="553" y="3" width="145" height="32" rx="6" fill="#1E1915"/>
        <text x="565" y="16" font-family="JetBrains Mono" font-size="7.6" font-weight="700" fill="#FDBA74">4. TIKET CS 1×24 JAM</text>
        <text x="565" y="28" font-family="Plus Jakarta Sans" font-size="8.8" font-weight="600" fill="#FFFFFF">Kode CS-MMDD-XXXX + WA</text>
      </svg>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.3pt;color:#C81E1E;">Fitur Komplain Baru Bergaya Shopee</h3>
        <ul class="clean-list">
          <li><strong>Klik Multi-Produk:</strong> Pelanggan dapat memfilter kategori menu lalu mengklik satu atau beberapa produk bermasalah sekaligus.</li>
          <li><strong>Centang 4 Area Masalah:</strong> Produk &amp; Minuman, Pelayanan Kasir/Staf, Ketepatan Pesanan &amp; Kemasan, serta Kebersihan/QRIS.</li>
          <li><strong>Upload Foto Bukti Sendiri:</strong> Kotak <em>Tambah Foto</em> menerima hingga 5 file JPG/PNG/WEBP dari galeri pelanggan beserta pratinjau langsung.</li>
        </ul>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.3pt;color:#1E1915;">Opsi Solusi, Kontak &amp; Privasi</h3>
        <table class="book-table" style="margin-bottom:1.6mm;">
          <tbody>
            <tr><td><strong>Opsi Solusi</strong></td><td>Ganti Produk Baru, Pengembalian Dana (Refund), atau Evaluasi Staf.</td></tr>
            <tr><td><strong>WhatsApp CS</strong></td><td class="font-mono">0838-2184-6574 (09:00–22:00 WIB)</td></tr>
            <tr><td><strong>Media Sosial</strong></td><td><strong style="color:#C81E1E;">@geprek_aja.id</strong> (IG) · <strong>@geprek_aja</strong> (TikTok)</td></tr>
          </tbody>
        </table>
        <p style="font-size:7.3pt;color:#5B5149;line-height:1.38;">
          Foto bukti yang diunggah tampil langsung pada ringkasan tiket <span class="font-mono">CS-MMDD-XXXX</span> untuk diteruskan via WhatsApp CS resmi.
        </p>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Halaman 14 · Panduan Halaman Contact Us & Fitur Komplain Foto')}
</section>

<!-- ==================== HALAMAN 15: COVER PENUTUP & COPYRIGHT USH @ 2026 ==================== -->
<section class="book-page cover-page">
  <div class="cover-inner">
    <span class="cover-corner cc-tl"></span>
    <span class="cover-corner cc-tr"></span>
    <span class="cover-corner cc-bl"></span>
    <span class="cover-corner cc-br"></span>

    <div>
      <div class="cover-dual-logos">
        <div class="logo-badge">
          <img src="${assets.logoDataUri}" alt="Logo Ayam Ceria Geprek Aja" />
          <div>
            <div class="font-display" style="font-size:12pt;font-weight:800;color:#1E1915;">GEPREK <span style="color:#C81E1E;">AJA</span></div>
            <div style="font-size:7.4pt;color:#5B5149;">Kuliner Wonogiri · Jawa Tengah</div>
          </div>
        </div>
        <div class="logo-badge" style="flex-direction:row-reverse;text-align:right;">
          <img src="${assets.ushLogoDataUri}" alt="Logo Universitas Sugeng Hartono" />
          <div>
            <div class="font-display" style="font-size:10.5pt;font-weight:800;color:#1B2B4B;">UNIVERSITAS SUGENG HARTONO</div>
            <div class="font-mono" style="font-size:6.8pt;color:#D97706;font-weight:700;">HALAMAN PENUTUP · 15 / 15</div>
          </div>
        </div>
      </div>

      <div style="margin-top:4.5mm;">
        <div class="cover-tag" style="margin:0 0 1.4mm;">COVER PENUTUP · SALAM TERIMA KASIH &amp; PENGESAHAN</div>
        <h2 class="chapter-title" style="font-size:21pt;">
          Salam <span class="accent">Penutup</span> &amp; Arsip Proyek
        </h2>
      </div>

      <div class="card" style="margin-top:3.5mm;padding:4mm 4.8mm;">
        <p class="drop-cap" style="font-size:8.8pt;color:#2E2620;line-height:1.54;">
          Demikian dokumen <strong>Manual Book Website Geprek Aja</strong> edisi 15 halaman ini disusun sebagai dokumentasi resmi proyek mulai dari latar belakang deskripsi web, analisis target pasar, struktur harga, jenis sistem, metode pembayaran digital QRIS, hingga panduan operasional setiap halaman website termasuk fitur komplain pelanggan bergaya aplikasi marketplace.
        </p>
        <p style="font-size:8.4pt;color:#5B5149;margin-top:2mm;line-height:1.5;">
          Penulis mengucapkan terima kasih sebesar-besarnya kepada pengelola Geprek Aja Kabupaten Wonogiri serta sivitas akademika <strong>${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</strong> atas dukungan dan arahannya hingga sistem website serta buku panduan ini dapat diselesaikan dengan baik.
        </p>
        <div class="ornament-rule" style="margin:2.6mm 0 2mm;">❖ ✦ ❖</div>
        <div style="text-align:center;">
          <p class="font-editorial" style="font-size:11pt;color:#C81E1E;">
            “Hangat sajiannya, ramah pelayanannya, tepercaya sistem digitalnya.”
          </p>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1.25fr 0.75fr;gap:3mm;margin-top:3.5mm;align-items:center;">
        <div class="card-warm" style="padding:3mm 3.8mm;height:100%;display:flex;flex-direction:column;justify-content:center;">
          <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.8pt;color:#1B2B4B;">Tautan Resmi Akses Proyek &amp; Dokumentasi</h3>
          <table class="book-table" style="font-size:7.2pt;">
            <tbody>
              <tr>
                <td style="width:32mm;"><strong>Live Web (Vercel)</strong></td>
                <td><a class="clean-link" href="${escapeHtml(MANUAL_BOOK_AUTHOR.vercelUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.vercelUrl)}</a></td>
              </tr>
              <tr>
                <td><strong>Google Drive Manual Book</strong></td>
                <td><a class="clean-link" href="${escapeHtml(MANUAL_BOOK_AUTHOR.googleDriveUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.googleDriveUrl)}</a></td>
              </tr>
              <tr>
                <td><strong>Repositori GitHub</strong></td>
                <td><a class="clean-link" href="${escapeHtml(MANUAL_BOOK_AUTHOR.githubUrl)}">${escapeHtml(MANUAL_BOOK_AUTHOR.githubUrl)}</a></td>
              </tr>
            </tbody>
          </table>
        </div>

        ${renderEditorialPhoto(
          assets.closingMieGeprekDataUri,
          'Sajian Hangat Mie Goreng Geprek Geprek Aja',
          'Geprek Aja Wonogiri · 10:00 – 22:00 WIB',
          'four-three',
          62
        )}
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:2.5mm;">
      <div class="author-plaque">
        <div>
          <div class="ap-label">Kolofon &amp; Penyusun Resmi</div>
          <p class="ap-name">${escapeHtml(MANUAL_BOOK_AUTHOR.name)}</p>
          <div class="ap-meta">Program Studi Sistem Informasi / Informatika · Wonogiri</div>
        </div>
        <div class="ap-right">
          <div class="ap-label" style="margin-bottom:0.4mm;">NIM Mahasiswa</div>
          <div class="ap-nim">${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}</div>
          <div class="ap-uni">${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</div>
        </div>
      </div>

      <div style="background:#1B2B4B;color:#FFFFFF;border-radius:2.2mm;padding:2.4mm 4mm;text-align:center;font-family:'JetBrains Mono',monospace;font-size:8pt;font-weight:700;letter-spacing:0.06em;">
        © ${escapeHtml(MANUAL_BOOK_AUTHOR.copyright)} · ALL RIGHTS RESERVED
      </div>
    </div>
  </div>
</section>

</body>
</html>`;
}

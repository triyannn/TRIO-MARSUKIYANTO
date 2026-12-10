import { MENU_ITEMS, OUTLETS, SPICE_LEVELS } from '../data/menuData';

export const MANUAL_BOOK_AUTHOR = {
  name: 'TRIO MARSIUKIYANTO',
  nim: '062502035',
  university: 'UNIVERSITAS SUGENG HARTONO',
  edition: 'Edisi Lengkap 2026 · Kabupaten Wonogiri',
  whatsappDisplay: '0838-2184-6574',
  vaNumber: '083821846574',
  instagram: '@geprek_aja.id',
  tiktok: '@geprek_aja',
} as const;

export interface ManualBookChapter {
  number: string;
  title: string;
  subtitle: string;
  page: number;
}

export const MANUAL_BOOK_CHAPTERS: ManualBookChapter[] = [
  {
    number: '00',
    title: 'Kata Pengantar & Sistem Estetika Buku',
    subtitle: 'Identitas penyusun akademik, palet warna, dan hirarki tipografi',
    page: 2,
  },
  {
    number: '00b',
    title: 'Daftar Isi & Arsitektur Website',
    subtitle: 'Peta navigasi 6 halaman utama, keranjang, dan plugin pintasan',
    page: 3,
  },
  {
    number: '01',
    title: 'Halaman Beranda & Interaksi Awal',
    subtitle: 'Hero maskot, pratinjau Level 0–5, fasilitas keluarga, dan cabang',
    page: 4,
  },
  {
    number: '02',
    title: 'Katalog Menu, Paket & Kustomisasi',
    subtitle: '27 varian ayam geprek, paket spesial/pelajar, olahan, dan minuman',
    page: 5,
  },
  {
    number: '03',
    title: 'Keranjang, Pilihan Nasi & Pembayaran Digital',
    subtitle: 'Nasi Putih vs Daun Jeruk, QRIS resmi, E-Wallet, dan VA 083821846574',
    page: 6,
  },
  {
    number: '04',
    title: 'Galeri Dapur, Promo & Nasi Kotak Rombongan',
    subtitle: 'Etalase kemasan food-grade dan kalkulator diskon acara 5%–10%',
    page: 7,
  },
  {
    number: '05',
    title: 'Reservasi Meja & Peta Lokasi Cabang',
    subtitle: 'Booking meja keluarga Wonogiri Kota, Selogiri, dan Baturetno',
    page: 8,
  },
  {
    number: '06',
    title: 'Contact Us, Customer Service & Sosial Media',
    subtitle: 'Formulir kritik/saran, kode tiket CS, FAQ, Instagram & TikTok',
    page: 9,
  },
  {
    number: '07',
    title: 'Panduan Akses Offline & Troubleshooting',
    subtitle: 'Struktur folder HTML mandiri, solusi kendala, dan kolofon buku',
    page: 10,
  },
];

export interface ManualBookAssets {
  logoDataUri: string;
  outletPhotoDataUri: string;
  packWadahDataUri: string;
  packMenuDataUri: string;
  shotBerandaDataUri: string;
  shotMenuDataUri: string;
  shotCheckoutQrisDataUri: string;
  shotPromoNasiBoxDataUri: string;
  shotReservasiDataUri: string;
  shotLokasiDataUri: string;
  shotContactDataUri: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderRunningHeader(chapterLabel: string): string {
  return `
  <header class="running-header">
    <div class="rh-left">
      <span class="rh-dot"></span>
      <span>MANUAL BOOK WEBSITE GEPREK AJA</span>
    </div>
    <div class="rh-center">${escapeHtml(chapterLabel)}</div>
    <div class="rh-right">${escapeHtml(MANUAL_BOOK_AUTHOR.name)} · ${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}</div>
  </header>`;
}

function renderRunningFooter(pageNum: number, totalPages: number): string {
  const padded = String(pageNum).padStart(2, '0');
  const totalPadded = String(totalPages).padStart(2, '0');
  return `
  <footer class="running-footer">
    <div class="rf-left">${escapeHtml(MANUAL_BOOK_AUTHOR.university)} · Dokumentasi Resmi Sistem Kuliner</div>
    <div class="rf-page">Halaman <strong>${padded}</strong> / ${totalPadded}</div>
  </footer>`;
}

function renderBrowserShot(
  dataUri: string,
  urlText: string,
  figNumber: string,
  caption: string,
  heightMm = 74
): string {
  const imgTag = dataUri
    ? `<img src="${dataUri}" alt="${escapeHtml(caption)}" />`
    : `<div class="shot-placeholder">${escapeHtml(caption)}</div>`;

  return `
  <figure class="browser-frame">
    <div class="bf-chrome">
      <div class="bf-dots">
        <span class="d-red"></span><span class="d-amber"></span><span class="d-green"></span>
      </div>
      <div class="bf-url">${escapeHtml(urlText)}</div>
    </div>
    <div class="bf-screen" style="height:${heightMm}mm;">
      ${imgTag}
    </div>
    <figcaption class="bf-caption">
      <span class="fig-badge">${escapeHtml(figNumber)}</span>
      <span>${escapeHtml(caption)}</span>
    </figcaption>
  </figure>`;
}

export function buildManualBookHtml(assets: ManualBookAssets): string {
  const totalPages = 10;
  const ayamCount = MENU_ITEMS.filter((m) => m.category === 'ayam').length;
  const paketCount = MENU_ITEMS.filter((m) => m.category === 'paket').length;
  const olahanCount = MENU_ITEMS.filter((m) => m.category === 'olahan').length;
  const minumanCount = MENU_ITEMS.filter((m) => m.category === 'minuman').length;

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Manual Book Website Geprek Aja — ${escapeHtml(MANUAL_BOOK_AUTHOR.name)} (${escapeHtml(MANUAL_BOOK_AUTHOR.nim)})</title>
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
    --paper-soft: #F5EFE6;
    --card: #FFFFFF;
    --ink: #1E1915;
    --muted: #5B5149;
    --border: #E5D9C8;
    --crimson: #C81E1E;
    --crimson-deep: #991B1B;
    --ember: #EA580C;
    --leaf: #166534;
    --gold: #D97706;
  }
  html, body {
    margin: 0;
    padding: 0;
    background: #E9E2D8;
    color: var(--ink);
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 9.5pt;
    line-height: 1.55;
  }
  .book-page {
    width: 210mm;
    height: 297mm;
    background: var(--paper);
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

  /* Decorative left binding spine */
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

  /* Subtle warm grid watermark inside page margin */
  .page-frame {
    position: absolute;
    top: 8.5mm;
    right: 9mm;
    bottom: 8.5mm;
    left: 12mm;
    border: 0.75pt solid #E5D9C8;
    border-radius: 3mm;
    pointer-events: none;
    z-index: 1;
  }
  .page-frame::after {
    content: '';
    position: absolute;
    inset: 1.4mm;
    border: 0.4pt dashed rgba(217, 119, 6, 0.35);
    border-radius: 2mm;
  }

  /* Running Header & Footer */
  .running-header {
    position: relative;
    z-index: 3;
    margin: 11mm 14mm 0 17mm;
    padding-bottom: 2.3mm;
    border-bottom: 1pt solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 6.7pt;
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
    white-space: nowrap;
  }
  .rh-dot {
    width: 5px;
    height: 5px;
    border-radius: 99px;
    background: var(--ember);
    display: inline-block;
    flex-shrink: 0;
  }
  .rh-center {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-size: 7.7pt;
    color: var(--ink);
    white-space: nowrap;
  }
  .rh-right {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.6pt;
    font-weight: 700;
    color: var(--ink);
    white-space: nowrap;
  }

  .running-footer {
    position: relative;
    z-index: 3;
    margin: 0 14mm 10.5mm 17mm;
    padding-top: 2.5mm;
    border-top: 1pt solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 7.4pt;
    color: var(--muted);
  }
  .rf-left {
    font-weight: 600;
  }
  .rf-page {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.5pt;
    background: var(--card);
    border: 0.75pt solid var(--border);
    padding: 1.5px 8px;
    border-radius: 99px;
    color: var(--ink);
  }
  .rf-page strong {
    color: var(--crimson);
  }

  .page-body {
    position: relative;
    z-index: 3;
    flex: 1;
    padding: 4.5mm 14mm 3.5mm 17mm;
    display: flex;
    flex-direction: column;
    gap: 3.8mm;
  }

  /* Typography */
  .font-display {
    font-family: 'Bricolage Grotesque', sans-serif;
  }
  .font-editorial {
    font-family: 'Playfair Display', Georgia, serif;
    font-style: italic;
  }
  .font-mono {
    font-family: 'JetBrains Mono', monospace;
  }

  /* Chapter Heading Block */
  .chapter-head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 10px;
    border-bottom: 1.5pt solid var(--ink);
    padding-bottom: 3mm;
  }
  .chapter-kicker {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.6pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--leaf);
    margin: 0 0 1.5mm;
  }
  .chapter-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 18pt;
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
    font-size: 26pt;
    line-height: 0.9;
    color: rgba(200, 30, 30, 0.22);
    flex-shrink: 0;
  }

  /* Drop cap paragraph */
  .drop-cap::first-letter {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-weight: 700;
    font-size: 27pt;
    line-height: 0.85;
    float: left;
    padding: 2pt 6pt 0 0;
    color: var(--crimson);
  }

  p {
    margin: 0;
  }

  /* Cards & Boxes */
  .card {
    background: var(--card);
    border: 0.85pt solid var(--border);
    border-radius: 3mm;
    padding: 3.5mm 4mm;
  }
  .card-warm {
    background: var(--paper-soft);
    border: 0.85pt solid var(--border);
    border-radius: 3mm;
    padding: 3.5mm 4mm;
  }
  .callout {
    background: #FFF7ED;
    border: 0.85pt solid #FDBA74;
    border-left: 3pt solid var(--ember);
    border-radius: 2.5mm;
    padding: 2.8mm 3.6mm;
    font-size: 8.6pt;
  }
  .callout-green {
    background: #ECFDF5;
    border: 0.85pt solid #A7F3D0;
    border-left: 3pt solid var(--leaf);
    border-radius: 2.5mm;
    padding: 2.8mm 3.6mm;
    font-size: 8.6pt;
  }
  .callout-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 800;
    font-size: 9pt;
    color: var(--ink);
    margin-bottom: 1mm;
    display: block;
  }

  /* Grids */
  .grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3.5mm;
  }
  .grid-3 {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 3mm;
  }
  .grid-4 {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2.6mm;
  }

  /* Tables */
  table.book-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 8.3pt;
    background: var(--card);
    border: 0.85pt solid var(--border);
    border-radius: 2.5mm;
    overflow: hidden;
  }
  table.book-table th {
    background: var(--ink);
    color: #fff;
    text-align: left;
    padding: 2.1mm 2.8mm;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 700;
    font-size: 8.2pt;
    letter-spacing: 0.02em;
  }
  table.book-table td {
    padding: 1.85mm 2.8mm;
    border-top: 0.6pt solid var(--paper-soft);
    vertical-align: top;
  }
  table.book-table tr:nth-child(even) td {
    background: #FCFBF8;
  }

  /* Browser Screenshot Mockup */
  .browser-frame {
    margin: 0;
    background: var(--card);
    border: 0.9pt solid #D6C7B2;
    border-radius: 3mm;
    overflow: hidden;
    box-shadow: 0 3px 10px rgba(30, 25, 21, 0.06);
  }
  .bf-chrome {
    background: var(--paper-soft);
    border-bottom: 0.75pt solid var(--border);
    padding: 1.6mm 3mm;
    display: flex;
    align-items: center;
    gap: 3mm;
  }
  .bf-dots {
    display: flex;
    gap: 3.5px;
  }
  .bf-dots span {
    width: 6px;
    height: 6px;
    border-radius: 99px;
    display: inline-block;
  }
  .d-red { background: #EF4444; }
  .d-amber { background: #F59E0B; }
  .d-green { background: #10B981; }
  .bf-url {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.9pt;
    background: var(--card);
    border: 0.5pt solid var(--border);
    border-radius: 99px;
    padding: 0.6mm 3mm;
    color: var(--muted);
    flex: 1;
  }
  .bf-screen {
    width: 100%;
    background: #F4EFE6;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .bf-screen img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    display: block;
  }
  .bf-caption {
    padding: 1.8mm 3mm;
    border-top: 0.6pt solid var(--border);
    background: #FFFEFC;
    font-size: 7.8pt;
    color: var(--muted);
    display: flex;
    align-items: center;
    gap: 2mm;
  }
  .fig-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7pt;
    font-weight: 700;
    color: #fff;
    background: var(--crimson);
    padding: 0.5mm 2mm;
    border-radius: 1.2mm;
    white-space: nowrap;
  }

  /* Step Badges */
  .step-item {
    display: flex;
    gap: 2.6mm;
    align-items: flex-start;
  }
  .step-num {
    width: 19px;
    height: 19px;
    border-radius: 99px;
    background: var(--crimson);
    color: #fff;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.5pt;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 1px;
  }
  .step-num.green { background: var(--leaf); }
  .step-num.ember { background: var(--ember); }

  /* Cover Page Specific */
  .cover-page {
    background:
      radial-gradient(circle at 86% 14%, rgba(234, 88, 12, 0.11) 0%, transparent 42%),
      radial-gradient(circle at 18% 84%, rgba(200, 30, 30, 0.08) 0%, transparent 45%),
      #FAF7F2;
  }
  .cover-inner {
    position: relative;
    z-index: 3;
    flex: 1;
    margin: 12mm 13mm 12mm 17mm;
    border: 1.4pt solid var(--ink);
    border-radius: 3mm;
    padding: 10mm 11mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: rgba(255, 255, 255, 0.55);
  }
  .cover-inner::before {
    content: '';
    position: absolute;
    inset: 2.2mm;
    border: 0.7pt solid var(--gold);
    border-radius: 1.8mm;
    pointer-events: none;
  }
  .cover-corner {
    position: absolute;
    width: 9mm;
    height: 9mm;
    border-color: var(--crimson);
    border-style: solid;
    pointer-events: none;
  }
  .cc-tl { top: 4mm; left: 4mm; border-width: 2pt 0 0 2pt; }
  .cc-tr { top: 4mm; right: 4mm; border-width: 2pt 2pt 0 0; }
  .cc-bl { bottom: 4mm; left: 4mm; border-width: 0 0 2pt 2pt; }
  .cc-br { bottom: 4mm; right: 4mm; border-width: 0 2pt 2pt 0; }

  .cover-top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1pt solid var(--border);
    padding-bottom: 4mm;
  }
  .cover-brand {
    display: flex;
    align-items: center;
    gap: 3.5mm;
  }
  .cover-brand img {
    width: 14mm;
    height: 14mm;
    object-fit: contain;
    background: #FFF7ED;
    border: 1pt solid var(--border);
    border-radius: 3mm;
    padding: 1.2mm;
  }
  .cover-edition {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.8pt;
    font-weight: 700;
    color: var(--leaf);
    background: #ECFDF5;
    border: 0.75pt solid #A7F3D0;
    padding: 1.5mm 3.5mm;
    border-radius: 99px;
  }
  .cover-title-block {
    margin-top: 5mm;
  }
  .cover-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.5pt;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: var(--ember);
    text-transform: uppercase;
    margin-bottom: 2.5mm;
  }
  .cover-h1 {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 33pt;
    font-weight: 800;
    line-height: 1.04;
    letter-spacing: -0.02em;
    margin: 0;
    color: var(--ink);
  }
  .cover-h1 span.italic-serif {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    color: var(--crimson);
    font-weight: 700;
  }
  .cover-subtitle {
    margin-top: 3.5mm;
    font-size: 10.6pt;
    color: var(--muted);
    line-height: 1.5;
    max-width: 145mm;
  }
  .cover-visual {
    margin: 5mm 0;
    display: grid;
    grid-template-columns: 1.25fr 0.75fr;
    gap: 4mm;
    align-items: stretch;
  }
  .cover-hero-photo {
    border-radius: 3mm;
    overflow: hidden;
    border: 1pt solid var(--border);
    height: 70mm;
    position: relative;
  }
  .cover-hero-photo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .cover-hero-caption {
    position: absolute;
    left: 2.5mm;
    bottom: 2.5mm;
    background: rgba(30, 25, 21, 0.88);
    color: #fff;
    padding: 1.4mm 3mm;
    border-radius: 1.8mm;
    font-size: 7.5pt;
    font-weight: 600;
  }
  .cover-highlights {
    background: var(--paper-soft);
    border: 0.9pt solid var(--border);
    border-radius: 3mm;
    padding: 3.5mm 4mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .cover-hl-row {
    border-bottom: 0.6pt dashed #D6C7B2;
    padding-bottom: 2mm;
  }
  .cover-hl-row:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
  .cover-hl-num {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 13.5pt;
    font-weight: 800;
    color: var(--crimson);
    line-height: 1.1;
  }
  .cover-hl-lbl {
    font-size: 7.8pt;
    color: var(--muted);
    font-weight: 600;
  }

  .author-plaque {
    background: var(--ink);
    color: #FAF7F2;
    border-radius: 3mm;
    padding: 5mm 6mm;
    border: 1pt solid #3B322B;
    display: grid;
    grid-template-columns: 1.3fr 0.7fr;
    gap: 4mm;
    align-items: center;
  }
  .ap-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.2pt;
    letter-spacing: 0.12em;
    color: #FDBA74;
    text-transform: uppercase;
    margin-bottom: 1mm;
  }
  .ap-name {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 16pt;
    font-weight: 800;
    letter-spacing: 0.02em;
    color: #FFFFFF;
    margin: 0;
  }
  .ap-meta {
    margin-top: 1.2mm;
    font-size: 9.2pt;
    color: #FDE68A;
    font-weight: 600;
  }
  .ap-right {
    border-left: 0.8pt solid rgba(255, 255, 255, 0.2);
    padding-left: 4mm;
    text-align: right;
  }
  .ap-nim {
    font-family: 'JetBrains Mono', monospace;
    font-size: 13pt;
    font-weight: 700;
    color: #FFFFFF;
  }
  .ap-uni {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-size: 9pt;
    color: #FED7AA;
    margin-top: 0.8mm;
  }

  /* TOC Dotted Leaders */
  .toc-list {
    display: flex;
    flex-direction: column;
    gap: 2.6mm;
  }
  .toc-row {
    display: flex;
    align-items: baseline;
    gap: 2.5mm;
    padding: 2mm 2.8mm;
    background: var(--card);
    border: 0.75pt solid var(--border);
    border-radius: 2.2mm;
  }
  .toc-num {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.2pt;
    font-weight: 700;
    color: #fff;
    background: var(--crimson);
    padding: 0.8mm 2.2mm;
    border-radius: 1.5mm;
    min-width: 9.5mm;
    text-align: center;
  }
  .toc-num.intro { background: var(--leaf); }
  .toc-main {
    flex: 1;
    min-width: 0;
  }
  .toc-title-line {
    display: flex;
    align-items: baseline;
    gap: 2mm;
  }
  .toc-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 700;
    font-size: 9.6pt;
    color: var(--ink);
  }
  .toc-dots {
    flex: 1;
    border-bottom: 1pt dotted #B8A996;
    margin: 0 1.5mm;
  }
  .toc-page {
    font-family: 'JetBrains Mono', monospace;
    font-weight: 700;
    font-size: 9pt;
    color: var(--crimson);
  }
  .toc-sub {
    font-size: 7.9pt;
    color: var(--muted);
    margin-top: 0.4mm;
  }

  /* Swatch cards */
  .swatch-box {
    border: 0.75pt solid var(--border);
    border-radius: 2.2mm;
    overflow: hidden;
    background: var(--card);
  }
  .swatch-color {
    height: 11mm;
    border-bottom: 0.6pt solid var(--border);
  }
  .swatch-meta {
    padding: 1.5mm 2mm;
    font-size: 7.3pt;
  }
  .swatch-name {
    font-weight: 700;
    color: var(--ink);
    display: block;
  }
  .swatch-hex {
    font-family: 'JetBrains Mono', monospace;
    color: var(--muted);
    font-size: 6.9pt;
  }

  .pill-tag {
    display: inline-block;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.2pt;
    font-weight: 700;
    padding: 0.7mm 2.2mm;
    border-radius: 1.5mm;
    background: var(--paper-soft);
    border: 0.6pt solid var(--border);
    color: var(--ink);
  }

  ul.clean-list {
    margin: 0;
    padding-left: 4.5mm;
    display: flex;
    flex-direction: column;
    gap: 1.2mm;
  }
  ul.clean-list li {
    font-size: 8.6pt;
    color: var(--muted);
  }
  ul.clean-list li strong {
    color: var(--ink);
  }

  @media print {
    html, body {
      background: #FAF7F2;
    }
    .book-page {
      margin: 0;
      box-shadow: none;
    }
  }
</style>
</head>
<body>

<!-- ==================== HALAMAN 1: SAMPUL BUKU ==================== -->
<section class="book-page cover-page">
  <div class="cover-inner">
    <span class="cover-corner cc-tl"></span>
    <span class="cover-corner cc-tr"></span>
    <span class="cover-corner cc-bl"></span>
    <span class="cover-corner cc-br"></span>

    <div>
      <div class="cover-top-bar">
        <div class="cover-brand">
          <img src="${assets.logoDataUri}" alt="Logo Ayam Ceria Geprek Aja" />
          <div>
            <div class="font-display" style="font-size:13pt;font-weight:800;color:#1E1915;line-height:1.1;">
              GEPREK <span style="color:#C81E1E;">AJA</span>
            </div>
            <div style="font-size:8pt;color:#5B5149;font-weight:600;">
              Kuliner Ayam Geprek &amp; Sambal Ulek Segar · Wonogiri
            </div>
          </div>
        </div>
        <span class="cover-edition">EDISI LENGKAP 2026</span>
      </div>

      <div class="cover-title-block">
        <div class="cover-tag">DOKUMENTASI RESMI &amp; MANUAL PENGGUNA</div>
        <h1 class="cover-h1">
          Manual Book<br />
          <span class="italic-serif">Website</span> Geprek Aja
        </h1>
        <p class="cover-subtitle">
          Buku panduan lengkap sistem pemesanan kuliner digital, kustomisasi level pedas 0–5, pembayaran QRIS &amp; Virtual Account, reservasi meja keluarga, layanan nasi kotak rombongan, hingga mode akses halaman offline.
        </p>
      </div>

      <div class="cover-visual">
        <div class="cover-hero-photo">
          <img src="${assets.outletPhotoDataUri}" alt="Outlet Restoran Geprek Aja Wonogiri" />
          <div class="cover-hero-caption">
            Outlet Resmi Geprek Aja · Kabupaten Wonogiri
          </div>
        </div>
        <div class="cover-highlights">
          <div class="cover-hl-row">
            <div class="cover-hl-num">6 Halaman</div>
            <div class="cover-hl-lbl">Beranda, Menu, Galeri &amp; Promo, Reservasi, Lokasi, Contact Us</div>
          </div>
          <div class="cover-hl-row">
            <div class="cover-hl-num">${MENU_ITEMS.length} Menu</div>
            <div class="cover-hl-lbl">Geprek, Paket Hemat &amp; Pelajar, Olahan, dan Minuman</div>
          </div>
          <div class="cover-hl-row">
            <div class="cover-hl-num">QRIS &amp; VA</div>
            <div class="cover-hl-lbl">Pembayaran digital terintegrasi nomor resmi 083821846574</div>
          </div>
        </div>
      </div>

      <div class="grid-3" style="margin-top:4mm;">
        <div class="card" style="padding:3mm 3.4mm;">
          <div class="font-mono" style="font-size:7pt;font-weight:700;color:#C81E1E;">BAGIAN I · HAL 02–05</div>
          <div class="font-display" style="font-size:9.3pt;font-weight:800;margin:0.8mm 0;">Navigasi &amp; Katalog Menu</div>
          <p style="font-size:7.8pt;color:#5B5149;">Pratinjau Level 0–5, katalog lengkap 27 hidangan, serta kustomisasi paket pelajar &amp; add-on.</p>
        </div>
        <div class="card" style="padding:3mm 3.4mm;">
          <div class="font-mono" style="font-size:7pt;font-weight:700;color:#EA580C;">BAGIAN II · HAL 06–07</div>
          <div class="font-display" style="font-size:9.3pt;font-weight:800;margin:0.8mm 0;">Checkout &amp; Nasi Kotak</div>
          <p style="font-size:7.8pt;color:#5B5149;">Pilihan Nasi Putih / Daun Jeruk, QRIS, VA 083821846574, kemasan box &amp; diskon rombongan.</p>
        </div>
        <div class="card" style="padding:3mm 3.4mm;">
          <div class="font-mono" style="font-size:7pt;font-weight:700;color:#166534;">BAGIAN III · HAL 08–10</div>
          <div class="font-display" style="font-size:9.3pt;font-weight:800;margin:0.8mm 0;">Reservasi, CS &amp; Offline</div>
          <p style="font-size:7.8pt;color:#5B5149;">Booking meja cabang Wonogiri, layanan Contact Us &amp; medsos, hingga panduan akses offline HTML.</p>
        </div>
      </div>
    </div>

    <div class="space-y-bottom">
      <div class="callout-green" style="margin-bottom:4mm;">
        <span class="callout-title">Cakupan Buku Panduan (10 Halaman Terstruktur)</span>
        Panduan langkah demi langkah untuk pelanggan, kasir outlet, dan pengelola cabang dalam mengoperasikan seluruh fitur website Geprek Aja baik secara online maupun offline.
      </div>

      <div class="author-plaque">
        <div>
          <div class="ap-label">Disusun &amp; Dirancang Oleh</div>
          <p class="ap-name">${escapeHtml(MANUAL_BOOK_AUTHOR.name)}</p>
          <div class="ap-meta">Pengembang &amp; Penulis Dokumentasi Sistem Website</div>
        </div>
        <div class="ap-right">
          <div class="ap-label" style="margin-bottom:0.5mm;">NIM Mahasiswa</div>
          <div class="ap-nim">${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}</div>
          <div class="ap-uni">${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ==================== HALAMAN 2: KATA PENGANTAR & IDENTITAS ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Kata Pengantar & Identitas Estetika')}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Bagian Awal · Prakata &amp; Standar Visual</p>
        <h2 class="chapter-title">Kata <span class="accent">Pengantar</span> &amp; Sistem Desain</h2>
      </div>
      <span class="chapter-numeral">i</span>
    </div>

    <div class="card">
      <p class="drop-cap" style="font-size:9.3pt;color:#2E2620;">
        Puji syukur ke hadirat Tuhan Yang Maha Esa atas tersusunnya dokumen <strong>Manual Book Website Geprek Aja Wonogiri</strong>. Buku panduan ini disusun secara sistematis sebagai dokumentasi resmi pengguna dan pengelola terhadap sistem pemesanan makanan digital berbasis web yang dirancang untuk mempermudah layanan pelanggan di tiga cabang Kabupaten Wonogiri (Wonogiri Kota, Selogiri, dan Baturetno).
      </p>
      <p style="font-size:9pt;color:#5B5149;margin-top:2.2mm;">
        Melalui buku ini, pembaca akan dipandu memahami struktur navigasi utama, teknik kustomisasi menu dan level kepedasan tanpa angka cabai berlebih (Level 0–5), alur pembayaran QRIS dan Virtual Account bernomor resmi <strong>083821846574</strong>, reservasi meja keluarga, pemesanan nasi kotak rombongan beserta etalase kemasan, hingga penggunaan versi halaman HTML mandiri secara luring (offline).
      </p>
      <div style="margin-top:3mm;padding-top:2.5mm;border-top:0.6pt dashed #D6C7B2;display:flex;justify-content:space-between;align-items:center;font-size:8.4pt;">
        <span class="font-editorial" style="font-size:9.5pt;color:#C81E1E;">“Kuliner hangat yang rapi di meja, cepat dan jelas di layar.”</span>
        <span style="font-weight:700;color:#1E1915;">Wonogiri, 2026 — ${escapeHtml(MANUAL_BOOK_AUTHOR.name)}</span>
      </div>
    </div>

    <div class="grid-2">
      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 2mm;font-size:10.5pt;color:#1E1915;">Identitas Penyusun &amp; Proyek</h3>
        <table class="book-table">
          <tbody>
            <tr><td><strong>Nama Penyusun</strong></td><td class="font-mono">${escapeHtml(MANUAL_BOOK_AUTHOR.name)}</td></tr>
            <tr><td><strong>Nomor Induk (NIM)</strong></td><td class="font-mono" style="color:#C81E1E;font-weight:700;">${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}</td></tr>
            <tr><td><strong>Perguruan Tinggi</strong></td><td><strong>${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</strong></td></tr>
            <tr><td><strong>Objek Website</strong></td><td>Geprek Aja Wonogiri (6 Halaman)</td></tr>
            <tr><td><strong>Kontak &amp; VA Resmi</strong></td><td class="font-mono">083821846574 (WA / QRIS / VA)</td></tr>
            <tr><td><strong>Sosial Media</strong></td><td>IG @geprek_aja.id · TikTok @geprek_aja</td></tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <h3 class="font-display" style="margin:0 0 2mm;font-size:10.5pt;color:#1E1915;">Pasangan Tipografi Estetik</h3>
        <div style="display:flex;flex-direction:column;gap:2mm;">
          <div style="padding:1.8mm 2.5mm;background:#FAF7F2;border:0.6pt solid #E5D9C8;border-radius:1.8mm;">
            <span class="pill-tag">Display · Heading Utama</span>
            <div class="font-display" style="font-size:12pt;font-weight:800;margin-top:0.6mm;">Bricolage Grotesque</div>
          </div>
          <div style="padding:1.8mm 2.5mm;background:#FAF7F2;border:0.6pt solid #E5D9C8;border-radius:1.8mm;">
            <span class="pill-tag">Editorial · Aksen &amp; Kutipan</span>
            <div class="font-editorial" style="font-size:12pt;color:#C81E1E;margin-top:0.6mm;">Playfair Display Italic</div>
          </div>
          <div style="padding:1.8mm 2.5mm;background:#FAF7F2;border:0.6pt solid #E5D9C8;border-radius:1.8mm;">
            <span class="pill-tag">Body &amp; Angka · Plus Jakarta &amp; JetBrains Mono</span>
            <div style="font-size:8.3pt;color:#5B5149;margin-top:0.6mm;">Teks bacaan jernih berpadu <span class="font-mono" style="color:#1E1915;">Rp 26.000 · 083821846574</span></div>
          </div>
        </div>
      </div>
    </div>

    <div>
      <h3 class="font-display" style="margin:0 0 2mm;font-size:10.2pt;color:#1E1915;">Palet Warna Resmi Website &amp; Buku Panduan</h3>
      <div class="grid-4">
        <div class="swatch-box">
          <div class="swatch-color" style="background:#FAF7F2;"></div>
          <div class="swatch-meta"><span class="swatch-name">Krem Kertas</span><span class="swatch-hex">#FAF7F2 · Latar Buku</span></div>
        </div>
        <div class="swatch-box">
          <div class="swatch-color" style="background:#C81E1E;"></div>
          <div class="swatch-meta"><span class="swatch-name">Merah Sambal</span><span class="swatch-hex">#C81E1E · Aksi Utama</span></div>
        </div>
        <div class="swatch-box">
          <div class="swatch-color" style="background:#EA580C;"></div>
          <div class="swatch-meta"><span class="swatch-name">Oranye Bara</span><span class="swatch-hex">#EA580C · Aksen Pedas</span></div>
        </div>
        <div class="swatch-box">
          <div class="swatch-color" style="background:#166534;"></div>
          <div class="swatch-meta"><span class="swatch-name">Hijau Kemangi</span><span class="swatch-hex">#166534 · Lunas &amp; Halal</span></div>
        </div>
      </div>
    </div>
  </main>
  ${renderRunningFooter(2, totalPages)}
</section>

<!-- ==================== HALAMAN 3: DAFTAR ISI & ARSITEKTUR ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Daftar Isi & Peta Arsitektur Website')}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Navigasi Buku · Struktur Pembahasan</p>
        <h2 class="chapter-title">Daftar <span class="accent">Isi</span> &amp; Arsitektur Halaman</h2>
      </div>
      <span class="chapter-numeral">ii</span>
    </div>

    <div class="toc-list">
      ${MANUAL_BOOK_CHAPTERS.map(
        (ch, idx) => `
      <div class="toc-row">
        <span class="toc-num ${idx < 2 ? 'intro' : ''}">${idx < 2 ? (idx === 0 ? 'PRA' : 'TOC') : `BAB ${ch.number}`}</span>
        <div class="toc-main">
          <div class="toc-title-line">
            <span class="toc-title">${escapeHtml(ch.title)}</span>
            <span class="toc-dots"></span>
            <span class="toc-page">Hal. ${String(ch.page).padStart(2, '0')}</span>
          </div>
          <div class="toc-sub">${escapeHtml(ch.subtitle)}</div>
        </div>
      </div>`
      ).join('')}
    </div>

    <div class="card-warm">
      <h3 class="font-display" style="margin:0 0 2.5mm;font-size:10.5pt;color:#1E1915;">Peta 6 Halaman Utama &amp; Elemen Global Website Geprek Aja</h3>
      <div class="grid-3">
        <div class="card" style="padding:2.6mm 3mm;">
          <div class="font-mono" style="font-size:7.2pt;font-weight:700;color:#C81E1E;">01 · #/beranda</div>
          <div class="font-display" style="font-weight:800;font-size:9.3pt;">Beranda</div>
          <p style="font-size:7.8pt;color:#5B5149;">Maskot interaktif, outlet hero, cek level pedas, profil, fasilitas &amp; ulasan.</p>
        </div>
        <div class="card" style="padding:2.6mm 3mm;">
          <div class="font-mono" style="font-size:7.2pt;font-weight:700;color:#C81E1E;">02 · #/menu</div>
          <div class="font-display" style="font-weight:800;font-size:9.3pt;">Menu (${MENU_ITEMS.length} Item)</div>
          <p style="font-size:7.8pt;color:#5B5149;">Filter 4 kategori, promo hemat hari ini, pilihan nasi checkout &amp; kustomisasi.</p>
        </div>
        <div class="card" style="padding:2.6mm 3mm;">
          <div class="font-mono" style="font-size:7.2pt;font-weight:700;color:#EA580C;">03 · #/promo</div>
          <div class="font-display" style="font-weight:800;font-size:9.3pt;">Galeri &amp; Promo</div>
          <p style="font-size:7.8pt;color:#5B5149;">Galeri dapur, bundling hemat, etalase kemasan &amp; kalkulator nasi kotak.</p>
        </div>
        <div class="card" style="padding:2.6mm 3mm;">
          <div class="font-mono" style="font-size:7.2pt;font-weight:700;color:#166534;">04 · #/reservasi</div>
          <div class="font-display" style="font-weight:800;font-size:9.3pt;">Reservasi Meja</div>
          <p style="font-size:7.8pt;color:#5B5149;">Pemesanan meja keluarga/rombongan, pilihan area, dan kode RSV otomatis.</p>
        </div>
        <div class="card" style="padding:2.6mm 3mm;">
          <div class="font-mono" style="font-size:7.2pt;font-weight:700;color:#166534;">05 · #/lokasi</div>
          <div class="font-display" style="font-weight:800;font-size:9.3pt;">Lokasi (${OUTLETS.length} Cabang)</div>
          <p style="font-size:7.8pt;color:#5B5149;">Peta skematis Wonogiri, alamat lengkap, Google Maps, ShopeeFood &amp; GrabFood.</p>
        </div>
        <div class="card" style="padding:2.6mm 3mm;">
          <div class="font-mono" style="font-size:7.2pt;font-weight:700;color:#C81E1E;">06 · #/contact</div>
          <div class="font-display" style="font-weight:800;font-size:9.3pt;">Contact Us &amp; CS</div>
          <p style="font-size:7.8pt;color:#5B5149;">Form kritik/saran, tiket CS, FAQ interaktif, WhatsApp, IG &amp; TikTok.</p>
        </div>
      </div>
    </div>
  </main>
  ${renderRunningFooter(3, totalPages)}
</section>

<!-- ==================== HALAMAN 4: BAB 1 BERANDA ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 1 · Panduan Halaman Beranda')}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Bab 01 · Halaman Utama (#/beranda)</p>
        <h2 class="chapter-title">Eksplorasi <span class="accent">Beranda</span> &amp; Fitur Cepat</h2>
      </div>
      <span class="chapter-numeral">01</span>
    </div>

    <p class="drop-cap" style="font-size:9.1pt;color:#2E2620;">
      Halaman Beranda dirancang sebagai pintu masuk interaktif yang langsung memperkenalkan karakter Geprek Aja di Kabupaten Wonogiri. Di bagian atas (<em>Header</em>) terdapat navigasi enam halaman utama serta tombol <strong>Keranjang</strong> yang terus menghitung jumlah item secara langsung di mana pun pelanggan berada.
    </p>

    ${renderBrowserShot(
      assets.shotBerandaDataUri,
      'geprek-aja.wonogiri/#/beranda',
      'GAMBAR 1.1',
      'Tampilan Halaman Beranda dengan pratinjau Level Pedas 0–5, Maskot Ayam Ceria, dan foto Outlet Resto Geprek Aja.',
      82
    )}

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 2mm;font-size:10pt;color:#C81E1E;">Komponen Utama Halaman Beranda</h3>
        <div style="display:flex;flex-direction:column;gap:2mm;">
          <div class="step-item">
            <span class="step-num">1</span>
            <div style="font-size:8.4pt;"><strong>Pratinjau Level Pedas (Lv.0 – Lv.5):</strong> Pelanggan dapat mengeklik tab Lv.0 hingga Lv.5 untuk melihat intensitas pedas sebelum memesan.</div>
          </div>
          <div class="step-item">
            <span class="step-num ember">2</span>
            <div style="font-size:8.4pt;"><strong>Maskot Ayam Ceria &amp; Outlet Resto:</strong> Maskot interaktif di kanan hero dapat diklik (<em>“Sapa Lagi”</em>) dengan foto suasana outlet asli di sebelahnya.</div>
          </div>
          <div class="step-item">
            <span class="step-num green">3</span>
            <div style="font-size:8.4pt;"><strong>Alur 4 Langkah &amp; Menu Favorit:</strong> Menampilkan 3 menu favorit (Ayam Geprek Mozza, Lombok Ijo, Paket Duo) dan tombol menuju seluruh 27 menu.</div>
          </div>
        </div>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 2mm;font-size:10pt;color:#166534;">Fasilitas Keluarga &amp; Plugin Pintasan</h3>
        <ul class="clean-list">
          <li><strong>Area Makan Anak &amp; Keluarga:</strong> Tersedia kursi makan balita (high chair) kayu aman serta pilihan rasa Level 0 tidak pedas untuk anak.</li>
          <li><strong>Ruang Indoor AC, Wi-Fi &amp; Parkir:</strong> Sofa booth lega untuk rombongan dan area parkir motor maupun mobil di depan outlet.</li>
          <li><strong>Musholla Bersih &amp; Dapur Higienis:</strong> Lengkap dengan sajadah, mukena, tempat wudhu terpisah, serta standar dapur terbuka higienis.</li>
          <li><strong>Floating Promo Dock (Kanan Bawah):</strong> Plugin maskot mengambang yang dapat dikecilkan atau diklik untuk lompat cepat ke Promo Spesial dan Nasi Box Rombongan.</li>
        </ul>
      </div>
    </div>
  </main>
  ${renderRunningFooter(4, totalPages)}
</section>

<!-- ==================== HALAMAN 5: BAB 2 KATALOG MENU & KUSTOMISASI ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 2 · Katalog Menu & Level Kepedasan')}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Bab 02 · Halaman Menu (#/menu)</p>
        <h2 class="chapter-title">Katalog <span class="accent">${MENU_ITEMS.length} Menu</span> &amp; Kustomisasi</h2>
      </div>
      <span class="chapter-numeral">02</span>
    </div>

    ${renderBrowserShot(
      assets.shotMenuDataUri,
      'geprek-aja.wonogiri/#/menu',
      'GAMBAR 2.1',
      'Halaman Menu menampilkan filter kategori, Panduan Level 0–5, Promo Hemat Hari Ini, serta kartu hidangan.',
      72
    )}

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 2mm;font-size:10pt;color:#1E1915;">4 Kategori &amp; Menu Unggulan</h3>
        <ul class="clean-list">
          <li><strong>Ayam Geprek (${ayamCount} varian):</strong> Geprek Mozza Torch, Lombok Ijo, Pedas Nagih, Sambal Matah, Saus Keju, Sambal Korek, dan Bakar Madu.</li>
          <li><strong>Paket Duo &amp; Hemat (${paketCount} paket):</strong> Paket Duo, Paket Hemat, <em>Paket Spesial</em>, <em>Paket Dower</em>, serta <em>Paket Pelajar &amp; Mahasiswa</em> (sayap + nasi Rp 15.000 dengan menunjukkan Kartu Pelajar/KTM).</li>
          <li><strong>Olahan &amp; Add-ons (${olahanCount} item):</strong> Ayam Karage Krispi, Chicken Katsu Geprek, Dimsum Ayam Kukus, Ayam Keju Bites, Kulit &amp; Tahu, <em>Telur Dadar Geprek</em>, dan <em>Mie Goreng Geprek</em>.</li>
          <li><strong>Minuman (${minumanCount} item):</strong> Es Teh Manis, Le Minerale 600ml, Lemon Tea, Es Jeruk, Es Milo, Es Teh Tarik, <em>Es Kopi Gula Aren</em>, dan <em>Es Seger Mbok Sri</em>.</li>
        </ul>
      </div>

      <div>
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:10pt;color:#1E1915;">Panduan Level Kepedasan Resmi (0–5)</h3>
        <table class="book-table">
          <thead>
            <tr><th>Level</th><th>Sebutan</th><th>Karakter Rasa</th><th>Biaya</th></tr>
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

    <div class="callout">
      <span class="callout-title">Cara Menggunakan Modal Kustomisasi (“Pilih Level &amp; Pesan”)</span>
      Klik tombol pada kartu menu untuk membuka jendela kustomisasi. Di dalamnya pelanggan memilih: (1) <strong>Level Pedas 0–5</strong> (untuk menu geprek/olahan pedas), (2) <strong>Potongan Ayam / Suhu Minuman</strong> (misal Dada, Paha Atas, Paha Bawah atau Es Normal/Sedikit Es), (3) <strong>Add-on Tambahan</strong> (Keju Mozza, Karage Mini, Dimsum, Sambal Cup), dan (4) <strong>Jumlah &amp; Catatan Dapur</strong> sebelum menekan <em>Masukkan Keranjang</em>.
    </div>
  </main>
  ${renderRunningFooter(5, totalPages)}
</section>

<!-- ==================== HALAMAN 6: BAB 3 KERANJANG, NASI & PEMBAYARAN ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 3 · Keranjang & Pembayaran Digital')}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Bab 03 · Alur Checkout &amp; Transaksi</p>
        <h2 class="chapter-title">Keranjang, <span class="accent">Pilihan Nasi</span> &amp; Pembayaran</h2>
      </div>
      <span class="chapter-numeral">03</span>
    </div>

    <div class="grid-2" style="align-items:start;">
      <div style="display:flex;flex-direction:column;gap:3mm;">
        <div class="card">
          <h3 class="font-display" style="margin:0 0 2mm;font-size:10pt;color:#C81E1E;">Alur Checkout di Keranjang Drawer</h3>
          <div style="display:flex;flex-direction:column;gap:2mm;">
            <div class="step-item">
              <span class="step-num">1</span>
              <div style="font-size:8.4pt;"><strong>Metode Pengambilan:</strong> Pilih <em>Ambil Sendiri</em>, <em>Makan di Sini</em>, atau <em>Antar Kurir</em> (+Rp 8.000 ongkir flat area Wonogiri).</div>
            </div>
            <div class="step-item">
              <span class="step-num green">2</span>
              <div style="font-size:8.4pt;"><strong>Pilihan Nasi Pendamping:</strong> Tersedia di Halaman Menu maupun saat Checkout: <strong>Nasi Putih Pulen Hangat (Gratis)</strong> atau upgrade ke <strong>Nasi Daun Jeruk Wangi (+Rp 3.000)</strong> dengan taburan bawang goreng dan tumis daun jeruk purut.</div>
            </div>
            <div class="step-item">
              <span class="step-num ember">3</span>
              <div style="font-size:8.4pt;"><strong>Data Pemesan &amp; Outlet Dapur:</strong> Isi Nama Pemesan, Nomor WhatsApp aktif, pilih salah satu dari 3 cabang Wonogiri, lalu klik <em>Lanjut ke Pembayaran Digital</em>.</div>
            </div>
          </div>
        </div>

        <div class="card-warm">
          <h3 class="font-display" style="margin:0 0 1.8mm;font-size:10pt;color:#1E1915;">4 Metode Pembayaran Resmi</h3>
          <table class="book-table">
            <thead>
              <tr><th>Metode</th><th>Keterangan &amp; Nomor Tujuan</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>QRIS Asli</strong></td><td>Scan QR Merchant ID <span class="font-mono">ID1026565859703</span> / <span class="font-mono">083821846574</span> (semua bank &amp; e-wallet).</td></tr>
              <tr><td><strong>E-Wallet</strong></td><td>GoPay / OVO / DANA / ShopeePay tujuan <span class="font-mono">0838-2184-6574</span> a.n. GEPREK AJA.</td></tr>
              <tr><td><strong>Virtual Account</strong></td><td>BCA, Mandiri, BRI BRIVA, BNI VA — seluruh bank tetap memakai nomor <span class="font-mono" style="color:#C81E1E;font-weight:700;">083821846574</span>.</td></tr>
              <tr><td><strong>Tunai Kasir</strong></td><td>Menerbitkan Kode Pesanan Barcode untuk dibayar langsung di kasir cabang.</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      ${renderBrowserShot(
        assets.shotCheckoutQrisDataUri,
        'geprek-aja.wonogiri/#/menu · Checkout Pembayaran',
        'GAMBAR 3.1',
        'Modal Pembayaran Digital QRIS resmi Geprek Aja dengan tampilan kode QR terverifikasi.',
        92
      )}
    </div>

    <div class="callout-green">
      <span class="callout-title">Bukti Pesanan Digital &amp; Kode Barcode (GPA-YYMMDD-XXXX)</span>
      Setelah menekan <em>“Konfirmasi Pembayaran &amp; Buat Kode Pesanan”</em>, sistem langsung menerbitkan struk bukti pesanan berisi <strong>Barcode Code-39</strong>, rincian item beserta pilihan nasi, status <strong>LUNAS / BAYAR DI KASIR</strong>, tombol cetak struk, serta tombol kirim ringkasan ke WhatsApp dapur cabang <span class="font-mono">0838-2184-6574</span>.
    </div>
  </main>
  ${renderRunningFooter(6, totalPages)}
</section>

<!-- ==================== HALAMAN 7: BAB 4 GALERI, PROMO & NASI KOTAK ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 4 · Galeri, Promo & Nasi Kotak')}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Bab 04 · Halaman Galeri &amp; Promo (#/promo)</p>
        <h2 class="chapter-title">Promo Hemat &amp; <span class="accent">Nasi Kotak</span> Rombongan</h2>
      </div>
      <span class="chapter-numeral">04</span>
    </div>

    ${renderBrowserShot(
      assets.shotPromoNasiBoxDataUri,
      'geprek-aja.wonogiri/#/promo#nasibox-heading',
      'GAMBAR 4.1',
      'Bagian Pesan Nasi Kotak Rombongan lengkap dengan foto kemasan wadah bungkus, sajian kotak, dan kalkulator harga.',
      76
    )}

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 2mm;font-size:10pt;color:#EA580C;">Etalase Kemasan &amp; Wadah Bungkus Estetik</h3>
        <div class="grid-2" style="gap:2.5mm;margin-bottom:2mm;">
          <div style="border:0.6pt solid #E5D9C8;border-radius:2mm;overflow:hidden;background:#FAF7F2;">
            <img src="${assets.packWadahDataUri}" alt="Wadah Box Kraft Geprek Aja" style="width:100%;height:26mm;object-fit:cover;display:block;" />
            <div style="padding:1.4mm 2mm;font-size:7.4pt;font-weight:700;color:#1E1915;">Box Kraft, Paper Bowl &amp; Cup Sambal</div>
          </div>
          <div style="border:0.6pt solid #E5D9C8;border-radius:2mm;overflow:hidden;background:#FAF7F2;">
            <img src="${assets.packMenuDataUri}" alt="Isi Menu Box Geprek Aja" style="width:100%;height:26mm;object-fit:cover;display:block;" />
            <div style="padding:1.4mm 2mm;font-size:7.4pt;font-weight:700;color:#1E1915;">Menu Ayam Geprek &amp; Nasi Bungkus</div>
          </div>
        </div>
        <p style="font-size:8.2pt;color:#5B5149;">
          Menampilkan visual asli kemasan food-grade berlogo <strong>GEPREK AJA</strong> agar panitia acara pengajian, rapat kantor, maupun sekolah yakin pada kerapian serta higienitas sajian.
        </p>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 2mm;font-size:10pt;color:#166534;">Kalkulator Estimasi &amp; Diskon Rombongan</h3>
        <table class="book-table" style="margin-bottom:2.2mm;">
          <thead>
            <tr><th>Paket Nasi Box</th><th>Harga / Box</th><th>Skema Diskon Otomatis</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Box Geprek Hemat</strong></td><td class="font-mono">Rp 20.000</td><td>Min. order 10 box (0%)</td></tr>
            <tr><td><strong>Box Mozza / Matah</strong></td><td class="font-mono">Rp 25.000</td><td><strong>50–99 box: Diskon 5%</strong></td></tr>
            <tr><td><strong>Box Komplit + Minum</strong></td><td class="font-mono">Rp 28.000</td><td><strong>100–500 box: Diskon 10%</strong></td></tr>
          </tbody>
        </table>
        <p style="font-size:8.1pt;color:#5B5149;">
          Pilih paket, jumlah kotak (preset cepat 20/30/50/100 box), tambahan minuman (Le Minerale, Lemon Tea, Es Jeruk), dan cabang dapur penyiapan. Klik <strong>Kirim Pesanan Nasi Box via WhatsApp</strong> untuk meneruskan rincian estimasi langsung ke tim admin.
        </p>
      </div>
    </div>
  </main>
  ${renderRunningFooter(7, totalPages)}
</section>

<!-- ==================== HALAMAN 8: BAB 5 RESERVASI MEJA & LOKASI ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 5 · Reservasi Meja & Lokasi Cabang')}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Bab 05 · Halaman #/reservasi &amp; #/lokasi</p>
        <h2 class="chapter-title">Reservasi <span class="accent">Meja</span> &amp; Peta Cabang</h2>
      </div>
      <span class="chapter-numeral">05</span>
    </div>

    <div class="grid-2">
      ${renderBrowserShot(
        assets.shotReservasiDataUri,
        'geprek-aja.wonogiri/#/reservasi',
        'GAMBAR 5.1',
        'Halaman Reservasi Meja untuk booking kursi keluarga, ramah anak, dan sofa rombongan.',
        56
      )}
      ${renderBrowserShot(
        assets.shotLokasiDataUri,
        'geprek-aja.wonogiri/#/lokasi',
        'GAMBAR 5.2',
        'Peta interaktif Kabupaten Wonogiri dengan detail 3 outlet resmi.',
        56
      )}
    </div>

    <div class="card">
      <h3 class="font-display" style="margin:0 0 2mm;font-size:10pt;color:#166534;">Panduan Booking Meja di Halaman Reservasi</h3>
      <div class="grid-3">
        <div class="step-item">
          <span class="step-num green">1</span>
          <div style="font-size:8.2pt;"><strong>Pilih Cabang &amp; Jadwal:</strong> Tentukan cabang, tanggal kunjungan, slot jam kedatangan, dan jumlah tamu (1–40 orang).</div>
        </div>
        <div class="step-item">
          <span class="step-num">2</span>
          <div style="font-size:8.2pt;"><strong>Preferensi Area Meja:</strong> Pilih <em>Indoor AC</em>, <em>Area Ramah Anak + Kursi Balita</em>, atau <em>Sofa Keluarga / Rombongan</em>.</div>
        </div>
        <div class="step-item">
          <span class="step-num ember">3</span>
          <div style="font-size:8.2pt;"><strong>Kode RSV &amp; Riwayat Lokal:</strong> Sistem membuat kode <span class="font-mono">RSV-YYMMDD-XXXX</span> yang tersimpan otomatis dan siap dikirim via WhatsApp.</div>
        </div>
      </div>
    </div>

    <div>
      <h3 class="font-display" style="margin:0 0 1.8mm;font-size:10pt;color:#1E1915;">Direktori 3 Cabang Resmi Geprek Aja Kabupaten Wonogiri</h3>
      <table class="book-table">
        <thead>
          <tr><th>Nama Cabang</th><th>Alamat &amp; Patokan</th><th>Jam Buka</th><th>Fasilitas &amp; Tautan</th></tr>
        </thead>
        <tbody>
          ${OUTLETS.map(
            (o) => `
          <tr>
            <td><strong>${escapeHtml(o.name)}</strong><br /><span style="font-size:7.4pt;color:#5B5149;">${escapeHtml(o.district)}</span></td>
            <td>${escapeHtml(o.address)}<br /><span style="font-size:7.4pt;color:#166534;">${escapeHtml(o.landmarks.join(' · '))}</span></td>
            <td class="font-mono">${escapeHtml(o.hours)}</td>
            <td>${escapeHtml(o.amenities.join(', '))}<br /><span style="font-size:7.3pt;color:#EA580C;">Google Maps · ShopeeFood · GrabFood</span></td>
          </tr>`
          ).join('')}
        </tbody>
      </table>
    </div>
  </main>
  ${renderRunningFooter(8, totalPages)}
</section>

<!-- ==================== HALAMAN 9: BAB 6 CONTACT US & SOSIAL MEDIA ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 6 · Contact Us, CS & Sosial Media')}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Bab 06 · Layanan Pelanggan (#/contact)</p>
        <h2 class="chapter-title">Contact Us, <span class="accent">Customer Service</span> &amp; Medsos</h2>
      </div>
      <span class="chapter-numeral">06</span>
    </div>

    ${renderBrowserShot(
      assets.shotContactDataUri,
      'geprek-aja.wonogiri/#/contact',
      'GAMBAR 6.1',
      'Halaman Contact Us menampilkan formulir kritik/saran, saluran WhatsApp CS, tautan Instagram & TikTok, dan FAQ.',
      78
    )}

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 2mm;font-size:10pt;color:#C81E1E;">Alur Penyampaian Pertanyaan, Kritik &amp; Saran</h3>
        <div style="display:flex;flex-direction:column;gap:2mm;">
          <div class="step-item">
            <span class="step-num">1</span>
            <div style="font-size:8.3pt;"><strong>Pilih Topik Layanan:</strong> <em>Tanya Menu &amp; Pesanan</em>, <em>Kritik &amp; Keluhan</em>, <em>Saran &amp; Masukan</em>, atau <em>Pesan Nasi Kotak / Acara</em>.</div>
          </div>
          <div class="step-item">
            <span class="step-num ember">2</span>
            <div style="font-size:8.3pt;"><strong>Isi Identitas &amp; Rating (1–5 Bintang):</strong> Masukkan nama lengkap, nomor WhatsApp, cabang terkait, penilaian pengalaman, dan pesan detail.</div>
          </div>
          <div class="step-item">
            <span class="step-num green">3</span>
            <div style="font-size:8.3pt;"><strong>Kode Tiket CS Otomatis:</strong> Setelah dikirim, muncul tiket <span class="font-mono">CS-YYMMDD-XXXX</span> beserta tombol teruskan cepat ke WhatsApp CS <span class="font-mono">0838-2184-6574</span>.</div>
          </div>
        </div>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 2mm;font-size:10pt;color:#1E1915;">Saluran Resmi &amp; Sosial Media Geprek Aja</h3>
        <table class="book-table" style="margin-bottom:2.2mm;">
          <tbody>
            <tr><td><strong>WhatsApp CS Resmi</strong></td><td class="font-mono" style="color:#166534;font-weight:700;">0838-2184-6574 (09:00–22:00 WIB)</td></tr>
            <tr><td><strong>Instagram Resmi</strong></td><td style="color:#C81E1E;font-weight:700;">@geprek_aja.id</td></tr>
            <tr><td><strong>TikTok Resmi</strong></td><td style="font-weight:700;">@geprek_aja</td></tr>
            <tr><td><strong>Panel FAQ Interaktif</strong></td><td>Menjawab otomatis menu ramah anak, syarat nasi kotak, musholla, &amp; parkir.</td></tr>
          </tbody>
        </table>
        <div style="font-size:8pt;color:#5B5149;">
          Seluruh tautan Instagram dan TikTok juga dapat diakses konsisten dari bagian <strong>Footer</strong> di setiap halaman website maupun dari panel <em>Hubungi Customer Service</em> di halaman Contact Us.
        </div>
      </div>
    </div>
  </main>
  ${renderRunningFooter(9, totalPages)}
</section>

<!-- ==================== HALAMAN 10: BAB 7 AKSES OFFLINE, TROUBLESHOOTING & KOLOFON ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 7 · Akses Offline & Kolofon')}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Bab 07 · Panduan Luring &amp; Pemecahan Masalah</p>
        <h2 class="chapter-title">Mode <span class="accent">Offline HTML</span> &amp; Troubleshooting</h2>
      </div>
      <span class="chapter-numeral">07</span>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 2mm;font-size:10pt;color:#166534;">Struktur Folder Halaman Offline Mandiri</h3>
        <p style="font-size:8.2pt;color:#5B5149;margin-bottom:2mm;">
          Setiap halaman di folder <span class="font-mono">offline-html/</span> telah dikemas mandiri lengkap dengan gambar tertanam sehingga dapat dibuka langsung di browser tanpa koneksi internet.
        </p>
        <table class="book-table">
          <thead>
            <tr><th>Lokasi File</th><th>Fungsi Halaman</th></tr>
          </thead>
          <tbody>
            <tr><td class="font-mono">offline-html/beranda/index.html</td><td>Halaman Beranda &amp; Profil</td></tr>
            <tr><td class="font-mono">offline-html/menu/index.html</td><td>Katalog 27 Menu + Checkout</td></tr>
            <tr><td class="font-mono">offline-html/promo/index.html</td><td>Galeri, Promo &amp; Nasi Box</td></tr>
            <tr><td class="font-mono">offline-html/reservasi/index.html</td><td>Formulir Reservasi Meja</td></tr>
            <tr><td class="font-mono">offline-html/lokasi/index.html</td><td>Peta 3 Cabang Wonogiri</td></tr>
            <tr><td class="font-mono">offline-html/contact/index.html</td><td>Contact Us, CS &amp; Medsos</td></tr>
          </tbody>
        </table>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 2mm;font-size:10pt;color:#C81E1E;">Panduan Pemecahan Masalah (FAQ Teknis)</h3>
        <ul class="clean-list">
          <li><strong>Keranjang masih kosong saat checkout:</strong> Pastikan sudah menekan <em>“Pilih Level &amp; Pesan”</em> lalu <em>“Masukkan Keranjang”</em> pada minimal 1 menu.</li>
          <li><strong>Nomor VA terlihat sama antar bank:</strong> Memang benar — seluruh bank (BCA, Mandiri, BRI, BNI) disatukan ke nomor resmi <span class="font-mono">083821846574</span> a.n. GEPREK AJA sesuai standar pembayaran outlet.</li>
          <li><strong>Diskon Nasi Box tidak muncul:</strong> Diskon 5% otomatis aktif mulai 50 kotak dan 10% mulai 100 kotak.</li>
          <li><strong>Halaman offline tidak memuat gambar:</strong> Pastikan membuka file <span class="font-mono">index.html</span> asli hasil generate di folder <span class="font-mono">offline-html/</span> (bukan memindahkan aset secara terpisah).</li>
          <li><strong>Ingin membatalkan/ubah reservasi:</strong> Gunakan tombol <em>Kirim ke WhatsApp</em> atau hubungi CS <span class="font-mono">0838-2184-6574</span> dengan menyertakan kode tiket <span class="font-mono">RSV-...</span>.</li>
        </ul>
      </div>
    </div>

    <div class="callout">
      <span class="callout-title">Ringkasan Keamanan &amp; Ketentuan Operasional Kasir</span>
      Untuk pesanan <strong>Paket Pelajar &amp; Mahasiswa (Rp 15.000)</strong>, kasir outlet wajib memverifikasi Kartu Tanda Pelajar atau KTM Mahasiswa asli saat pengambilan di gerai. Untuk pembayaran QRIS atau Virtual Account, petugas dapur memproses pesanan segera setelah kode pesanan (<span class="font-mono">GPA-...</span>) atau bukti transfer ke <strong>083821846574</strong> dikonfirmasi pelanggan.
    </div>

    <!-- Kolofon Buku Resmi -->
    <div style="margin-top:auto;background:#1E1915;color:#FAF7F2;border-radius:3mm;padding:5.5mm 6.5mm;border:1pt solid #D97706;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6mm;">
        <div style="flex:1;">
          <div class="font-mono" style="font-size:7.3pt;letter-spacing:0.12em;color:#FDBA74;text-transform:uppercase;margin-bottom:1.5mm;">
            Kolofon &amp; Informasi Penyusunan Dokumen
          </div>
          <h3 class="font-display" style="margin:0;font-size:14pt;font-weight:800;color:#FFFFFF;">
            Manual Book Website Geprek Aja Wonogiri
          </h3>
          <p style="font-size:8.4pt;color:#E5D9C8;margin-top:1.5mm;line-height:1.5;">
            Disusun sebagai buku panduan resmi pengoperasian aplikasi web pemesanan kuliner, sistem pembayaran digital (QRIS/E-Wallet/VA 083821846574), layanan pelanggan, serta distribusi halaman offline.
          </p>
        </div>
        <div style="text-align:right;border-left:0.8pt solid rgba(255,255,255,0.2);padding-left:5mm;min-width:62mm;">
          <div class="font-mono" style="font-size:7pt;color:#FDBA74;letter-spacing:0.08em;">PENYUSUN DOKUMEN</div>
          <div class="font-display" style="font-size:11.5pt;font-weight:800;color:#FFFFFF;margin-top:0.8mm;">
            ${escapeHtml(MANUAL_BOOK_AUTHOR.name)}
          </div>
          <div class="font-mono" style="font-size:10pt;font-weight:700;color:#FDE68A;margin-top:0.6mm;">
            NIM ${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}
          </div>
          <div class="font-editorial" style="font-size:9.3pt;color:#FED7AA;margin-top:0.8mm;">
            ${escapeHtml(MANUAL_BOOK_AUTHOR.university)}
          </div>
        </div>
      </div>
    </div>
  </main>
  ${renderRunningFooter(10, totalPages)}
</section>

</body>
</html>`;
}

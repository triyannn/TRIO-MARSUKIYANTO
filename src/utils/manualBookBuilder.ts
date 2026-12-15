import { MENU_ITEMS, OUTLETS, SPICE_LEVELS } from '../data/menuData';

export const MANUAL_BOOK_AUTHOR = {
  name: 'TRIO MARSIUKIYANTO',
  nim: '062502035',
  university: 'UNIVERSITAS SUGENG HARTONO',
  edition: 'Edisi Ringkas 12 Halaman · 2026',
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
    number: 'PRA',
    title: 'Kata Pengantar, Maskot & Sistem Desain',
    subtitle: 'Prakata penyusun, data akademik, pasangan tipografi & palet warna identitas',
    page: 2,
  },
  {
    number: 'TOC',
    title: 'Daftar Isi & Arsitektur Sistem Aplikasi',
    subtitle: 'Navigasi 12 halaman A4 (1 halaman web per lembar) & cetak biru modul sistem',
    page: 3,
  },
  {
    number: '01',
    title: 'Halaman Beranda & Video HD Utama (#/beranda)',
    subtitle: 'Hero interaktif Level 0–5, sapaan maskot & video Geprek Mozza–Matah–Bakar Madu',
    page: 4,
  },
  {
    number: '02',
    title: 'Halaman Menu, 27 Hidangan & Level Pedas (#/menu)',
    subtitle: 'Filter 4 kategori, alur pilih varian, sajian populer & skala kepedasan Level 0–5',
    page: 5,
  },
  {
    number: '03',
    title: 'Keranjang, Opsi Nasi & Pembayaran QRIS Nasional',
    subtitle: 'Tampilan modal QRIS aktif, pilihan Nasi Putih/Daun Jeruk, E-Wallet, VA & SOP kasir',
    page: 6,
  },
  {
    number: '04',
    title: 'Halaman Galeri, Video HD Olahan & Promo (#/promo)',
    subtitle: 'Pemutar video kedua (Chicken Katsu, Karage & Dimsum) beserta paket bundling hemat',
    page: 7,
  },
  {
    number: '05',
    title: 'Layanan Nasi Kotak Rombongan (#/promo · Nasi Box)',
    subtitle: 'Foto wadah food-grade, kalkulator pesanan 10–500 kotak & diskon otomatis 5%–10%',
    page: 8,
  },
  {
    number: '06',
    title: 'Halaman Reservasi Meja & Fasilitas Keluarga (#/reservasi)',
    subtitle: 'Formulir booking cabang, 4 zona duduk, Area Anak & Ruang Indoor AC nyaman',
    page: 9,
  },
  {
    number: '07',
    title: 'Halaman Lokasi 3 Cabang Wonogiri (#/lokasi)',
    subtitle: 'Peta satelit Google Maps interaktif, alamat resmi, Musholla & Dapur Terbuka',
    page: 10,
  },
  {
    number: '08',
    title: 'Contact Us, Komplain Servis & Mode Luring (#/contact)',
    subtitle: 'Daftar centang komplain 4 servis, alur tiket 1×24 jam, kontak & berkas offline-html',
    page: 11,
  },
  {
    number: 'END',
    title: 'Salam Penutup, Mozaik Sajian & Kolofon Resmi',
    subtitle: 'Ucapan penutup penulis, galeri sajian hangat & pengesahan dokumen',
    page: 12,
  },
];

export interface ManualBookAssets {
  logoDataUri: string;
  coverOutletDataUri: string;
  coverPaketHematDataUri: string;
  coverMozzaDataUri: string;
  prefaceMascotDataUri: string;
  tocLombokIjoDataUri: string;
  tocPedasNagihDataUri: string;
  tocPaketDuoDataUri: string;
  shotBerandaHeroDataUri: string;
  shotBerandaVideoDataUri: string;
  shotMenuDataUri: string;
  dishBakarMaduDataUri: string;
  dishPaketPelajarDataUri: string;
  dishEsSegerDataUri: string;
  shotCheckoutQrisDataUri: string;
  ricePutihDataUri: string;
  riceDaunJerukDataUri: string;
  shotPromoVideoDataUri: string;
  promoKatsuDataUri: string;
  promoKarageDataUri: string;
  promoDimsumDataUri: string;
  shotNasiBoxDataUri: string;
  boxWadahDataUri: string;
  boxAcaraDataUri: string;
  shotReservasiDataUri: string;
  facKidsAreaDataUri: string;
  facIndoorAcDataUri: string;
  shotLokasiDataUri: string;
  facMushollaDataUri: string;
  facOpenKitchenDataUri: string;
  shotContactDataUri: string;
  closingDapurKrispiDataUri: string;
  closingMieGeprekDataUri: string;
  closingTehTarikDataUri: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderRunningHeader(chapterLabel: string, pageNum: number, totalPages: number): string {
  const padded = String(pageNum).padStart(2, '0');
  const totalPadded = String(totalPages).padStart(2, '0');
  return `
  <header class="running-header">
    <div class="rh-left">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#C81E1E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
      </svg>
      <span>GEPREK AJA · MANUAL PENGGUNA</span>
    </div>
    <div class="rh-center">${escapeHtml(chapterLabel)}</div>
    <div class="rh-right">HAL ${padded} / ${totalPadded}</div>
  </header>`;
}

function renderRunningFooter(noteText: string): string {
  return `
  <footer class="running-footer">
    <div class="rf-left">${escapeHtml(noteText)}</div>
    <div class="rf-right">${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</div>
  </footer>`;
}

function renderBrowserShot(
  dataUri: string,
  urlText: string,
  figNumber: string,
  caption: string,
  heightMm = 95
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
  const totalPages = 12;
  const ayamCount = MENU_ITEMS.filter((m) => m.category === 'ayam').length;
  const paketCount = MENU_ITEMS.filter((m) => m.category === 'paket').length;
  const olahanCount = MENU_ITEMS.filter((m) => m.category === 'olahan').length;
  const minumanCount = MENU_ITEMS.filter((m) => m.category === 'minuman').length;

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Manual Book Website Geprek Aja (12 Halaman) — ${escapeHtml(MANUAL_BOOK_AUTHOR.name)} (${escapeHtml(MANUAL_BOOK_AUTHOR.nim)})</title>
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
    padding-top: 1.9mm;
    border-top: 1pt solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 7pt;
    color: var(--muted);
  }
  .rf-left { font-weight: 500; }
  .rf-right {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.9pt;
    font-weight: 700;
    color: var(--ink);
  }

  .page-body {
    position: relative;
    z-index: 3;
    flex: 1;
    padding: 3.2mm 14mm 2.6mm 17mm;
    display: flex;
    flex-direction: column;
    gap: 2.7mm;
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
    font-size: 24pt;
    line-height: 0.85;
    float: left;
    padding: 2pt 6pt 0 0;
    color: var(--crimson);
  }

  p { margin: 0; }

  .card {
    background: var(--card);
    border: 0.8pt solid var(--border);
    border-radius: 2.6mm;
    padding: 2.8mm 3.5mm;
  }
  .card-warm {
    background: var(--paper-soft);
    border: 0.8pt solid var(--border);
    border-radius: 2.6mm;
    padding: 2.8mm 3.5mm;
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
    overflow: hidden;
  }
  .bf-screen img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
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
    letter-spacing: 0.04em;
    flex-shrink: 0;
  }

  .step-item { display: flex; gap: 2.2mm; align-items: flex-start; }
  .step-num {
    flex-shrink: 0;
    width: 5.2mm;
    height: 5.2mm;
    border-radius: 99px;
    background: var(--crimson);
    color: #fff;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 800;
    font-size: 7.5pt;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-top: 0.2mm;
  }
  .step-num.green { background: var(--leaf); }
  .step-num.ember { background: var(--ember); }

  table.book-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 7.4pt;
    background: #fff;
    border: 0.8pt solid var(--border);
    border-radius: 2mm;
    overflow: hidden;
  }
  table.book-table th {
    background: #1E1915;
    color: #FAF7F2;
    text-align: left;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 700;
    padding: 1.35mm 2.1mm;
    font-size: 7.3pt;
  }
  table.book-table td {
    padding: 1.25mm 2.1mm;
    border-bottom: 0.6pt solid #EDE4D8;
    vertical-align: top;
  }
  table.book-table tr:last-child td { border-bottom: none; }
  table.book-table tr:nth-child(even) td { background: #FDFBF8; }

  .editorial-note {
    background: linear-gradient(135deg, #FFFDF9 0%, #FFF7ED 100%);
    border: 0.85pt solid #F3D1AE;
    border-radius: 2.5mm;
    padding: 2.3mm 3.2mm;
    display: flex;
    gap: 2.6mm;
    align-items: flex-start;
    font-size: 7.9pt;
  }
  .editorial-note.green {
    background: linear-gradient(135deg, #F9FEFB 0%, #ECFDF5 100%);
    border-color: #B7E4C7;
  }
  .en-icon {
    width: 6.4mm;
    height: 6.4mm;
    border-radius: 1.7mm;
    background: var(--ember);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 0.2mm;
  }
  .editorial-note.green .en-icon { background: var(--leaf); }
  .en-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 800;
    font-size: 8.4pt;
    color: var(--ink);
    display: block;
    margin-bottom: 0.4mm;
  }

  .ornament-rule {
    display: flex;
    align-items: center;
    gap: 3mm;
    margin: 0.5mm 0;
    color: var(--gold);
    font-size: 8.5pt;
  }
  .ornament-rule::before,
  .ornament-rule::after {
    content: '';
    flex: 1;
    height: 0.7pt;
    background: linear-gradient(90deg, transparent, #D6C7B2, transparent);
  }

  /* Cover Page */
  .cover-page {
    background:
      radial-gradient(circle at 86% 14%, rgba(234, 88, 12, 0.09) 0%, transparent 40%),
      radial-gradient(circle at 14% 86%, rgba(22, 101, 52, 0.08) 0%, transparent 42%),
      linear-gradient(165deg, #FFFDF9 0%, #FAF7F2 60%, #F4ECE0 100%);
  }
  .cover-inner {
    position: relative;
    z-index: 3;
    flex: 1;
    margin: 9.5mm 11.5mm 9.5mm 14.5mm;
    border: 1.4pt solid var(--ink);
    border-radius: 4mm;
    padding: 7.5mm 9mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: rgba(255, 255, 255, 0.68);
  }
  .cover-inner::before {
    content: '';
    position: absolute;
    inset: 2mm;
    border: 0.6pt solid #D97706;
    border-radius: 2.5mm;
    pointer-events: none;
  }
  .cover-corner {
    position: absolute;
    width: 6.5mm;
    height: 6.5mm;
    border-color: var(--crimson);
    border-style: solid;
    pointer-events: none;
  }
  .cc-tl { top: 4mm; left: 4mm; border-width: 1.7pt 0 0 1.7pt; }
  .cc-tr { top: 4mm; right: 4mm; border-width: 1.7pt 1.7pt 0 0; }
  .cc-bl { bottom: 4mm; left: 4mm; border-width: 0 0 1.7pt 1.7pt; }
  .cc-br { bottom: 4mm; right: 4mm; border-width: 0 1.7pt 1.7pt 0; }

  .cover-top-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 3.5mm;
    border-bottom: 1pt solid var(--border);
  }
  .cover-brand { display: flex; align-items: center; gap: 3.2mm; }
  .cover-brand img {
    width: 13mm;
    height: 13mm;
    object-fit: contain;
    border-radius: 2.5mm;
    background: #fff;
    border: 0.8pt solid var(--border);
    padding: 1mm;
  }
  .cover-edition {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.2pt;
    font-weight: 700;
    color: var(--leaf);
    background: #ECFDF5;
    border: 0.75pt solid #A7F3D0;
    padding: 1.4mm 3mm;
    border-radius: 1.5mm;
  }
  .cover-title-block { padding: 4mm 0 3.2mm; }
  .cover-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.8pt;
    font-weight: 700;
    letter-spacing: 0.13em;
    color: var(--ember);
    margin-bottom: 2mm;
  }
  .cover-h1 {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 30pt;
    font-weight: 800;
    line-height: 1.04;
    margin: 0;
    color: var(--ink);
  }
  .cover-h1 .italic-serif {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    color: var(--crimson);
    font-weight: 700;
  }
  .cover-subtitle {
    margin-top: 2.6mm;
    font-size: 9.5pt;
    color: var(--muted);
    max-width: 152mm;
    line-height: 1.5;
  }

  .cover-photo-card {
    position: relative;
    border-radius: 3mm;
    overflow: hidden;
    border: 0.9pt solid var(--border);
    background: #1E1915;
  }
  .cover-photo-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .photo-scrim-caption {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(180deg, transparent 0%, rgba(20, 16, 12, 0.85) 100%);
    color: #fff;
    padding: 4mm 2.8mm 2mm;
    font-size: 7.2pt;
    font-weight: 600;
  }

  .author-plaque {
    background: var(--ink);
    color: #FAF7F2;
    border-radius: 3mm;
    padding: 4.5mm 5.5mm;
    border: 1.1pt solid #D97706;
    display: grid;
    grid-template-columns: 1.25fr 0.75fr;
    gap: 4mm;
    align-items: center;
  }
  .ap-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7pt;
    letter-spacing: 0.11em;
    color: #FDBA74;
    text-transform: uppercase;
    margin-bottom: 0.8mm;
  }
  .ap-name {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 15.5pt;
    font-weight: 800;
    letter-spacing: 0.02em;
    color: #FFFFFF;
    margin: 0;
  }
  .ap-meta {
    margin-top: 1mm;
    font-size: 8.5pt;
    color: #FDE68A;
    font-weight: 600;
  }
  .ap-right {
    border-left: 0.8pt solid rgba(255, 255, 255, 0.22);
    padding-left: 4mm;
    text-align: right;
  }
  .ap-nim {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12.6pt;
    font-weight: 700;
    color: #FFFFFF;
  }
  .ap-uni {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-size: 9pt;
    color: #FED7AA;
    margin-top: 0.6mm;
  }

  .toc-list { display: flex; flex-direction: column; gap: 1.25mm; }
  .toc-row {
    display: flex;
    align-items: center;
    gap: 2.2mm;
    padding: 1.2mm 2.4mm;
    background: var(--card);
    border: 0.7pt solid var(--border);
    border-radius: 1.8mm;
  }
  .toc-num {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.9pt;
    font-weight: 700;
    color: #fff;
    background: var(--crimson);
    padding: 0.45mm 1.6mm;
    border-radius: 1.2mm;
    min-width: 9.8mm;
    text-align: center;
  }
  .toc-num.intro { background: var(--leaf); }
  .toc-main { flex: 1; min-width: 0; }
  .toc-title-line { display: flex; align-items: baseline; gap: 1.8mm; }
  .toc-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 700;
    font-size: 8.2pt;
    color: var(--ink);
  }
  .toc-dots { flex: 1; border-bottom: 0.9pt dotted #B8A996; margin: 0 1.2mm; }
  .toc-page {
    font-family: 'JetBrains Mono', monospace;
    font-weight: 700;
    font-size: 7.6pt;
    color: var(--crimson);
  }
  .toc-sub { font-size: 6.9pt; color: var(--muted); margin-top: 0.1mm; }

  .swatch-box {
    border: 0.75pt solid var(--border);
    border-radius: 2.2mm;
    overflow: hidden;
    background: var(--card);
  }
  .swatch-color { height: 11mm; border-bottom: 0.6pt solid var(--border); }
  .swatch-meta { padding: 1.5mm 2mm; font-size: 7.2pt; }
  .swatch-name { font-weight: 700; color: var(--ink); display: block; }
  .swatch-hex { font-family: 'JetBrains Mono', monospace; color: var(--muted); font-size: 6.8pt; }

  .photo-tile {
    position: relative;
    border-radius: 2.4mm;
    overflow: hidden;
    border: 0.8pt solid var(--border);
    background: #1E1915;
  }
  .photo-tile img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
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
    gap: 0.95mm;
  }
  ul.clean-list li { font-size: 7.8pt; color: var(--muted); }
  ul.clean-list li strong { color: var(--ink); }

  @media print {
    html, body { background: #FAF7F2; }
    .book-page { margin: 0; box-shadow: none; }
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
            <div class="font-display" style="font-size:13.5pt;font-weight:800;color:#1E1915;line-height:1.1;">
              GEPREK <span style="color:#C81E1E;">AJA</span>
            </div>
            <div style="font-size:8.1pt;color:#5B5149;font-weight:600;">
              Kuliner Ayam Geprek &amp; Sambal Ulek Segar · Wonogiri
            </div>
          </div>
        </div>
        <span class="cover-edition">EDISI 12 HALAMAN · 2026</span>
      </div>

      <div class="cover-title-block">
        <div class="cover-tag">DOKUMENTASI RESMI &amp; MANUAL PENGGUNA</div>
        <h1 class="cover-h1">
          Manual Book<br />
          <span class="italic-serif">Website</span> Geprek Aja
        </h1>
        <p class="cover-subtitle">
          Panduan ringkas 12 halaman A4 yang dirancang fokus satu halaman website per lembar: mengulas Beranda, Menu 27 hidangan, QRIS, Galeri Video HD, Nasi Kotak, Reservasi, Lokasi &amp; Customer Service.
        </p>
      </div>

      <div style="display:flex;flex-direction:column;gap:3mm;">
        <div class="cover-photo-card" style="height:75mm;">
          <img src="${assets.coverOutletDataUri}" alt="Tampak depan dan suasana makan di outlet Geprek Aja Wonogiri" />
          <div class="photo-scrim-caption">
            Suasana Hangat Outlet Geprek Aja Kabupaten Wonogiri — Dine-In Keluarga &amp; Takeaway
          </div>
        </div>
        <div class="grid-2" style="gap:3mm;">
          <div class="cover-photo-card" style="height:42mm;">
            <img src="${assets.coverPaketHematDataUri}" alt="Paket Ayam Geprek dan Es Teh Manis di Meja Kayu Hangat" />
            <div class="photo-scrim-caption">Paket Ayam Geprek Hangat &amp; Es Teh Manis</div>
          </div>
          <div class="cover-photo-card" style="height:42mm;">
            <img src="${assets.coverMozzaDataUri}" alt="Ayam Geprek Mozza Keju Lumer" />
            <div class="photo-scrim-caption">Ayam Geprek Mozza Keju Lumer Torch</div>
          </div>
        </div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(3,1fr);background:#FFFDF9;border:0.8pt solid #E2D5C2;border-radius:2.6mm;padding:2.6mm 3mm;gap:2mm;text-align:center;">
      <div style="border-right:0.6pt solid #E2D5C2;padding-right:2mm;">
        <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#C81E1E;">FORMAT BUKU</div>
        <div class="font-display" style="font-size:8.9pt;font-weight:800;color:#1E1915;margin-top:0.3mm;">12 Halaman A4 Eksklusif</div>
      </div>
      <div style="border-right:0.6pt solid #E2D5C2;padding-right:2mm;">
        <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#EA580C;">STRUKTUR FOKUS</div>
        <div class="font-display" style="font-size:8.9pt;font-weight:800;color:#1E1915;margin-top:0.3mm;">1 Page Web = 1 Lembar</div>
      </div>
      <div>
        <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#166534;">CAKUPAN FITUR</div>
        <div class="font-display" style="font-size:8.9pt;font-weight:800;color:#1E1915;margin-top:0.3mm;">27 Menu · QRIS · 3 Cabang</div>
      </div>
    </div>

    <div class="author-plaque">
      <div>
        <div class="ap-label">Disusun &amp; Dirancang Oleh</div>
        <p class="ap-name">${escapeHtml(MANUAL_BOOK_AUTHOR.name)}</p>
        <div class="ap-meta">Pengembang &amp; Penulis Dokumentasi Sistem</div>
      </div>
      <div class="ap-right">
        <div class="ap-label" style="margin-bottom:0.4mm;">NIM Mahasiswa</div>
        <div class="ap-nim">${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}</div>
        <div class="ap-uni">${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</div>
      </div>
    </div>
  </div>
</section>

<!-- ==================== HALAMAN 2: KATA PENGANTAR & SISTEM VISUAL ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Kata Pengantar & Sistem Estetika', 2, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Bagian Awal · Prakata, Maskot &amp; Identitas Desain</p>
        <h2 class="chapter-title">Kata <span class="accent">Pengantar</span> &amp; Sistem Visual</h2>
      </div>
      <span class="chapter-numeral">i</span>
    </div>

    <div style="display:grid;grid-template-columns:1.35fr 0.65fr;gap:3mm;align-items:stretch;">
      <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <p class="drop-cap" style="font-size:8.8pt;color:#2E2620;">
            Puji syukur ke hadirat Tuhan Yang Maha Esa atas tersusunnya dokumen <strong>Manual Book Website Geprek Aja</strong> edisi ringkas 12 halaman. Panduan berilustrasi ini disusun agar setiap lembar mengulas tepat satu halaman website maupun fitur intinya secara lugas, bersih, dan enak dibaca.
          </p>
          <p style="font-size:8.4pt;color:#5B5149;margin-top:2mm;">
            Seluruh alur layanan digital—mulai dari etalase Beranda, katalog 27 hidangan Level 0–5, transaksi QRIS Standar Nasional, Galeri Video HD, kalkulator Nasi Kotak acara, reservasi meja keluarga, peta satelit 3 cabang Wonogiri, hingga layanan pengaduan pelanggan—terangkum urut tanpa gambar maupun kalimat yang berulang.
          </p>
        </div>
        <div style="margin-top:2.2mm;padding-top:1.8mm;border-top:0.6pt dashed #D6C7B2;display:flex;justify-content:space-between;align-items:center;font-size:7.9pt;">
          <span class="font-editorial" style="font-size:9.1pt;color:#C81E1E;">“Kuliner hangat yang rapi di meja, jernih di layar.”</span>
          <span style="font-weight:700;color:#1E1915;">Wonogiri, 2026</span>
        </div>
      </div>

      <div class="card-warm" style="padding:2.3mm;display:flex;flex-direction:column;justify-content:space-between;">
        <div class="photo-tile" style="height:46mm;">
          <img src="${assets.prefaceMascotDataUri}" alt="Maskot Resmi Ayam Ceria Geprek Aja" />
          <div class="photo-scrim-caption" style="font-size:6.8pt;padding:3mm 2mm 1.5mm;">
            Maskot Resmi Ayam Ceria
          </div>
        </div>
        <div style="margin-top:1.7mm;font-size:7.2pt;color:#5B5149;line-height:1.35;">
          <strong style="color:#1E1915;">Ikon Sambutan Interaktif:</strong> Menyapa tamu di Beranda serta pintasan promo mengambang.
        </div>
      </div>
    </div>

    <div class="ornament-rule">❖</div>

    <div class="grid-2">
      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.6mm;font-size:9.6pt;color:#1E1915;">Identitas Penyusun &amp; Proyek</h3>
        <table class="book-table">
          <tbody>
            <tr><td><strong>Nama Penyusun</strong></td><td class="font-mono">${escapeHtml(MANUAL_BOOK_AUTHOR.name)}</td></tr>
            <tr><td><strong>Nomor Induk</strong></td><td class="font-mono" style="color:#C81E1E;font-weight:700;">${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}</td></tr>
            <tr><td><strong>Perguruan Tinggi</strong></td><td><strong>${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</strong></td></tr>
            <tr><td><strong>Cakupan Layanan</strong></td><td>6 Halaman Web &amp; 6 Halaman Offline</td></tr>
            <tr><td><strong>Wilayah Outlet</strong></td><td>Kabupaten Wonogiri, Jawa Tengah</td></tr>
            <tr><td><strong>Format Manual Book</strong></td><td>12 Halaman A4 (1 Page = 1 Lembar)</td></tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.6mm;font-size:9.6pt;color:#1E1915;">Pasangan Tipografi Estetik</h3>
        <div style="display:flex;flex-direction:column;gap:1.7mm;">
          <div style="padding:1.5mm 2.2mm;background:#FAF7F2;border:0.6pt solid #E2D5C2;border-radius:1.8mm;">
            <span class="font-mono" style="font-size:6.5pt;color:#166534;font-weight:700;">DISPLAY · JUDUL UTAMA</span>
            <div class="font-display" style="font-size:11.5pt;font-weight:800;margin-top:0.2mm;">Bricolage Grotesque</div>
          </div>
          <div style="padding:1.5mm 2.2mm;background:#FAF7F2;border:0.6pt solid #E2D5C2;border-radius:1.8mm;">
            <span class="font-mono" style="font-size:6.5pt;color:#EA580C;font-weight:700;">EDITORIAL · AKSEN &amp; KUTIPAN</span>
            <div class="font-editorial" style="font-size:11.5pt;color:#C81E1E;margin-top:0.2mm;">Playfair Display Italic</div>
          </div>
          <div style="padding:1.5mm 2.2mm;background:#FAF7F2;border:0.6pt solid #E2D5C2;border-radius:1.8mm;">
            <span class="font-mono" style="font-size:6.5pt;color:#5B5149;font-weight:700;">BODY &amp; ANGKA · PLUS JAKARTA &amp; JETBRAINS MONO</span>
            <div style="font-size:7.8pt;color:#5B5149;margin-top:0.2mm;">Keterbacaan bersih berpadu angka tabular <span class="font-mono" style="color:#1E1915;">Rp 26.000</span></div>
          </div>
        </div>
      </div>
    </div>

    <div>
      <h3 class="font-display" style="margin:0 0 1.5mm;font-size:9.4pt;color:#1E1915;">Palet Warna Identitas Buku &amp; Website</h3>
      <div class="grid-4">
        <div class="swatch-box">
          <div class="swatch-color" style="background:#FAF7F2;"></div>
          <div class="swatch-meta"><span class="swatch-name">Krem Kertas</span><span class="swatch-hex">#FAF7F2 · Latar Hangat</span></div>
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
  ${renderRunningFooter('Prakata, Maskot & Identitas Visual')}
</section>

<!-- ==================== HALAMAN 3: DAFTAR ISI & ARSITEKTUR SISTEM ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Daftar Isi & Arsitektur Sistem', 3, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Navigasi 12 Halaman · Peta Struktur &amp; Teknologi</p>
        <h2 class="chapter-title">Daftar <span class="accent">Isi</span> &amp; Arsitektur Sistem</h2>
      </div>
      <span class="chapter-numeral">ii</span>
    </div>

    <div class="grid-3" style="gap:2.5mm;">
      <div class="photo-tile" style="height:21mm;">
        <img src="${assets.tocLombokIjoDataUri}" alt="Geprek Lombok Ijo" />
        <div class="photo-scrim-caption" style="font-size:6.8pt;padding:2.5mm 2mm 1.3mm;">Geprek Lombok Ijo</div>
      </div>
      <div class="photo-tile" style="height:21mm;">
        <img src="${assets.tocPedasNagihDataUri}" alt="Geprek Pedas Nagih" />
        <div class="photo-scrim-caption" style="font-size:6.8pt;padding:2.5mm 2mm 1.3mm;">Geprek Pedas Nagih</div>
      </div>
      <div class="photo-tile" style="height:21mm;">
        <img src="${assets.tocPaketDuoDataUri}" alt="Paket Duo Hemat" />
        <div class="photo-scrim-caption" style="font-size:6.8pt;padding:2.5mm 2mm 1.3mm;">Paket Duo Berdua</div>
      </div>
    </div>

    <div class="toc-list">
      ${MANUAL_BOOK_CHAPTERS.map(
        (ch, idx) => `
      <div class="toc-row">
        <span class="toc-num ${idx < 2 || idx === MANUAL_BOOK_CHAPTERS.length - 1 ? 'intro' : ''}">${idx < 2 || idx === MANUAL_BOOK_CHAPTERS.length - 1 ? ch.number : `BAB ${ch.number}`}</span>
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

    <div class="svg-diagram-box">
      <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#EA580C;margin-bottom:1.2mm;">ARSITEKTUR SISTEM WEBSITE GEPREK AJA</div>
      <svg viewBox="0 0 700 62" style="width:100%;height:auto;display:block;" role="img" aria-label="Blueprint Arsitektur Website Geprek Aja">
        <rect x="2" y="4" width="198" height="54" rx="7" fill="#FAF7F2" stroke="#D9C9B3" stroke-width="1.2"/>
        <text x="16" y="21" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#C81E1E">ANTARMUKA PENGGUNA</text>
        <text x="16" y="36" font-family="Bricolage Grotesque" font-size="11" font-weight="800" fill="#1E1915">React SPA · 6 Rute Web</text>
        <text x="16" y="50" font-family="Plus Jakarta Sans" font-size="8.2" fill="#5B5149">Beranda · Menu · Promo · Reservasi · Lokasi · CS</text>

        <path d="M206 31 H234 M228 26 L235 31 L228 36" stroke="#C81E1E" stroke-width="1.8" fill="none" stroke-linecap="round"/>

        <rect x="242" y="4" width="214" height="54" rx="7" fill="#1E1915"/>
        <text x="256" y="21" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#FDBA74">MODUL LOGIKA TERUJI</text>
        <text x="256" y="36" font-family="Bricolage Grotesque" font-size="11" font-weight="800" fill="#FFFFFF">5 Mesin TypeScript</text>
        <text x="256" y="50" font-family="JetBrains Mono" font-size="7.8" fill="#E5D9C8">order · feedback · promo · reservasi · offline</text>

        <path d="M462 31 H490 M484 26 L491 31 L484 36" stroke="#166534" stroke-width="1.8" fill="none" stroke-linecap="round"/>

        <rect x="498" y="4" width="200" height="54" rx="7" fill="#ECFDF5" stroke="#86EFAC" stroke-width="1.2"/>
        <text x="512" y="21" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#166534">EKOSISTEM LAYANAN</text>
        <text x="512" y="36" font-family="Bricolage Grotesque" font-size="11" font-weight="800" fill="#1E1915">QRIS, Maps &amp; WA Resmi</text>
        <text x="512" y="50" font-family="Plus Jakarta Sans" font-size="8.2" fill="#1E1915">EMVCo · Barcode-39 · 100% Tanpa DB Rumit</text>
      </svg>
    </div>

    <div class="editorial-note green">
      <div class="en-icon">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
      </div>
      <div>
        <span class="en-title">Aturan Penyusunan 1 Halaman = 1 Lembar A4</span>
        Bab 01 hingga Bab 08 pada halaman 4 sampai 11 masing-masing membedah satu halaman website atau fitur spesifik secara tuntas, disertai foto nyata dan pratinjau layar penuh sebelum ditutup Salam Penutup di halaman 12.
      </div>
    </div>
  </main>
  ${renderRunningFooter('Navigasi Daftar Isi 12 Halaman & Cetak Biru')}
</section>

<!-- ==================== HALAMAN 4: BERANDA (#/beranda) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 1 · Halaman Beranda (#/beranda)', 4, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Halaman Web 01 · #/beranda</p>
        <h2 class="chapter-title">Halaman <span class="accent">Beranda</span> &amp; Video HD Utama</h2>
      </div>
      <span class="chapter-numeral">01</span>
    </div>

    ${renderBrowserShot(
      assets.shotBerandaHeroDataUri,
      'geprek-aja.wonogiri/#/beranda · Seksi Hero Atas',
      'GAMBAR 1.1',
      'Bagian pembuka Beranda memuat penguji Level 0–5 interaktif, Maskot Ayam Ceria menyapa, dan foto tampak depan outlet.',
      84
    )}

    <div class="grid-2" style="align-items:stretch;">
      ${renderBrowserShot(
        assets.shotBerandaVideoDataUri,
        'geprek-aja.wonogiri/#/beranda · Pemutar Video HD Baru',
        'GAMBAR 1.2',
        'Video HD 1280×720 terbaru (Mozza Torch, Saus Keju, Matah, Lombok Ijo & Bakar Madu) lengkap tombol Jeda & Suara.',
        66
      )}

      <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <h3 class="font-display" style="margin:0 0 2mm;font-size:9.8pt;color:#C81E1E;">Empat Bagian Inti Halaman Beranda</h3>
          <div style="display:flex;flex-direction:column;gap:2.1mm;">
            <div class="step-item">
              <span class="step-num">1</span>
              <div style="font-size:7.9pt;"><strong>Penguji Level Pedas (Lv.0–5):</strong> Pelanggan dapat mengecek tingkat kepedasan beserta deskripsi sambal sebelum membuka katalog.</div>
            </div>
            <div class="step-item">
              <span class="step-num ember">2</span>
              <div style="font-size:7.9pt;"><strong>Cerita &amp; 4 Langkah Pesan:</strong> Menjelaskan marinasi rempah, cobek dadakan, pembayaran QRIS, hingga pengambilan di kasir.</div>
            </div>
            <div class="step-item">
              <span class="step-num green">3</span>
              <div style="font-size:7.9pt;"><strong>Video HD &amp; Kartu Pesan Cepat:</strong> Di bawah pemutar video terdapat 3 tombol pesan langsung untuk Mozza, Sambal Matah &amp; Bakar Madu.</div>
            </div>
            <div class="step-item">
              <span class="step-num">4</span>
              <div style="font-size:7.9pt;"><strong>Testimoni &amp; Pintasan Lokasi:</strong> Menampilkan ulasan pelanggan 3 cabang Wonogiri, tautan ShopeeFood/GrabFood, dan dok promo mengambang.</div>
            </div>
          </div>
        </div>
        <div style="margin-top:2mm;padding-top:1.7mm;border-top:0.6pt dashed #E2D5C2;font-size:7.4pt;color:#5B5149;">
          <strong>Jam Operasional:</strong> Seluruh cabang Wonogiri melayani dine-in, takeaway &amp; antar setiap hari pukul <strong>10:00 – 22:00 WIB</strong>.
        </div>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 1 · Dokumentasi Khusus Halaman Beranda')}
</section>

<!-- ==================== HALAMAN 5: MENU (#/menu) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 2 · Halaman Menu (#/menu)', 5, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Halaman Web 02 · #/menu</p>
        <h2 class="chapter-title">Katalog <span class="accent">${MENU_ITEMS.length} Menu</span> &amp; Level Pedas</h2>
      </div>
      <span class="chapter-numeral">02</span>
    </div>

    ${renderBrowserShot(
      assets.shotMenuDataUri,
      'geprek-aja.wonogiri/#/menu',
      'GAMBAR 2.1',
      'Tampilan Halaman Menu lengkap tab filter, panduan level pedas, bundling hemat, serta foto nyata tiap hidangan.',
      82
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

    <div class="grid-3" style="gap:2.4mm;">
      <div class="photo-tile" style="height:24mm;">
        <img src="${assets.dishBakarMaduDataUri}" alt="Geprek Bakar Madu" />
        <div class="photo-scrim-caption" style="font-size:6.8pt;padding:2.5mm 2mm 1.3mm;">Geprek Bakar Madu · Rp 26.000</div>
      </div>
      <div class="photo-tile" style="height:24mm;">
        <img src="${assets.dishPaketPelajarDataUri}" alt="Paket Pelajar & Mahasiswa" />
        <div class="photo-scrim-caption" style="font-size:6.8pt;padding:2.5mm 2mm 1.3mm;">Paket Pelajar/KTM · Rp 15.000</div>
      </div>
      <div class="photo-tile" style="height:24mm;">
        <img src="${assets.dishEsSegerDataUri}" alt="Es Seger Mbok Sri" />
        <div class="photo-scrim-caption" style="font-size:6.8pt;padding:2.5mm 2mm 1.3mm;">Es Seger Mbok Sri · Rp 12.000</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.3pt;color:#1E1915;">Pengelompokan ${MENU_ITEMS.length} Menu</h3>
        <ul class="clean-list">
          <li><strong>Ayam Geprek (${ayamCount}):</strong> Mozza, Lombok Ijo, Pedas Nagih, Matah, Saus Keju, Korek &amp; Bakar Madu.</li>
          <li><strong>Menu Paket (${paketCount}):</strong> Paket Duo, Hemat, Spesial, Dower &amp; Paket Pelajar (wajib KTM).</li>
          <li><strong>Olahan &amp; Add-ons (${olahanCount}):</strong> Karage, Katsu Panko, Dimsum, Keju Bites, Kulit-Tahu, Dadar &amp; Mie Geprek.</li>
          <li><strong>Minuman (${minumanCount}):</strong> Es Teh, Le Minerale, Lemon Tea, Es Jeruk, Milo, Teh Tarik, Kopi Aren &amp; Es Mbok Sri.</li>
        </ul>
      </div>

      <div>
        <h3 class="font-display" style="margin:0 0 1.2mm;font-size:9.3pt;color:#1E1915;">Skala Level Pedas (0–5)</h3>
        <table class="book-table" style="font-size:7pt;">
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
  ${renderRunningFooter('Bab 2 · Dokumentasi Khusus Halaman Menu & Level Pedas')}
</section>

<!-- ==================== HALAMAN 6: KERANJANG & PEMBAYARAN QRIS ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 3 · Keranjang & Pembayaran Digital QRIS', 6, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Fitur Inti 03 · Laci Keranjang &amp; Kasir</p>
        <h2 class="chapter-title">Keranjang, <span class="accent">Opsi Nasi</span> &amp; Pembayaran QRIS</h2>
      </div>
      <span class="chapter-numeral">03</span>
    </div>

    ${renderBrowserShot(
      assets.shotCheckoutQrisDataUri,
      'geprek-aja.wonogiri/#/menu · Modal Pembayaran QRIS Standar Nasional',
      'GAMBAR 3.1',
      'Kode QRIS dinamis GEPREK AJA (NMID ID1026565859703) lengkap penghitung waktu 15 menit, tombol Simpan QRIS & Kirim Bukti.',
      94
    )}

    <div class="svg-diagram-box">
      <svg viewBox="0 0 700 40" style="width:100%;height:auto;display:block;" role="img" aria-label="Diagram Alur Verifikasi Kasir">
        <rect x="2" y="3" width="212" height="34" rx="6" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.1"/>
        <text x="16" y="17" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#166534">1. VALIDASI PEMBAYARAN</text>
        <text x="16" y="29" font-family="Plus Jakarta Sans" font-size="9" font-weight="700" fill="#1E1915">Cek Kode GPA / KTM / Bukti QRIS</text>
        <path d="M220 20 H238 M233 15 L239 20 L233 25" stroke="#1E1915" stroke-width="1.7" fill="none"/>

        <rect x="244" y="3" width="212" height="34" rx="6" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.1"/>
        <text x="258" y="17" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#EA580C">2. ANTREAN DAPUR</text>
        <text x="258" y="29" font-family="Plus Jakarta Sans" font-size="9" font-weight="700" fill="#1E1915">Proses Level Pedas &amp; Jenis Nasi</text>
        <path d="M462 20 H480 M475 15 L481 20 L475 25" stroke="#1E1915" stroke-width="1.7" fill="none"/>

        <rect x="486" y="3" width="212" height="34" rx="6" fill="#1E1915"/>
        <text x="500" y="17" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#FDBA74">3. SERAH TERIMA</text>
        <text x="500" y="29" font-family="Plus Jakarta Sans" font-size="9" font-weight="700" fill="#FFFFFF">Sajikan Hangat (10–12 Menit)</text>
      </svg>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.6mm;font-size:9.5pt;color:#166534;">Opsi Nasi &amp; Layanan di Keranjang</h3>
        <div class="grid-2" style="gap:2.4mm;margin-bottom:1.8mm;">
          <div style="border:0.6pt solid #E2D5C2;border-radius:2mm;overflow:hidden;background:#FAF7F2;">
            <img src="${assets.ricePutihDataUri}" alt="Nasi Putih Pulen Hangat" style="width:100%;height:22mm;object-fit:cover;display:block;" />
            <div style="padding:1.1mm 1.8mm;font-size:7pt;"><strong>Nasi Putih Pulen</strong> · <span style="color:#166534;font-weight:700;">Termasuk</span></div>
          </div>
          <div style="border:0.6pt solid #E2D5C2;border-radius:2mm;overflow:hidden;background:#FAF7F2;">
            <img src="${assets.riceDaunJerukDataUri}" alt="Nasi Daun Jeruk Wangi" style="width:100%;height:22mm;object-fit:cover;display:block;" />
            <div style="padding:1.1mm 1.8mm;font-size:7pt;"><strong>Nasi Daun Jeruk</strong> · <span style="color:#EA580C;font-weight:700;">+Rp 3.000</span></div>
          </div>
        </div>
        <p style="font-size:7.6pt;color:#5B5149;">
          Pelanggan dapat memilih layanan <strong>Ambil Sendiri</strong> (Gratis), <strong>Makan di Sini</strong> (Gratis), atau <strong>Antar Kurir</strong> (+Rp 8.000 flat area sekitar outlet).
        </p>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.6mm;font-size:9.5pt;color:#1E1915;">4 Jalur Pembayaran Resmi</h3>
        <table class="book-table">
          <thead>
            <tr><th>Saluran</th><th>Nomor &amp; Verifikasi</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>QRIS Nasional</strong></td><td>Scan QR merchant <span class="font-mono">ID1026565859703</span> a.n. GEPREK AJA.</td></tr>
            <tr><td><strong>E-Wallet</strong></td><td>GoPay / OVO / DANA / ShopeePay tujuan <span class="font-mono">0838-2184-6574</span>.</td></tr>
            <tr><td><strong>Virtual Account</strong></td><td>BCA, Mandiri, BRI &amp; BNI ke nomor <span class="font-mono" style="color:#C81E1E;font-weight:700;">083821846574</span>.</td></tr>
            <tr><td><strong>Bayar Kasir</strong></td><td>Terbitkan struk kode <span class="font-mono">GPA-YYMMDD-XXXX</span> ber-barcode untuk tunai.</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 3 · Dokumentasi Khusus Keranjang, Opsi Nasi & Pembayaran')}
</section>

<!-- ==================== HALAMAN 7: GALERI & PROMO (#/promo) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 4 · Halaman Galeri & Promo (#/promo)', 7, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Halaman Web 03 · #/promo</p>
        <h2 class="chapter-title">Galeri Dapur, <span class="accent">Video HD Kedua</span> &amp; Promo</h2>
      </div>
      <span class="chapter-numeral">04</span>
    </div>

    ${renderBrowserShot(
      assets.shotPromoVideoDataUri,
      'geprek-aja.wonogiri/#/promo · Pemutar Video HD Olahan Baru',
      'GAMBAR 4.1',
      'Video HD kedua terbaru di Galeri menampilkan Ayam Keju Bites, Kulit-Tahu, Telur Dadar, Karage, Katsu & Dimsum Kukus.',
      88
    )}

    <div>
      <h3 class="font-display" style="margin:0 0 1.3mm;font-size:9.3pt;color:#1E1915;">Tiga Menu Sorotan pada Video Galeri Terbaru</h3>
      <div class="grid-3" style="gap:2.5mm;">
        <div class="photo-tile" style="height:26mm;">
          <img src="${assets.promoKatsuDataUri}" alt="Chicken Katsu Geprek" />
          <div class="photo-scrim-caption" style="font-size:7pt;padding:3mm 2.2mm 1.4mm;">Chicken Katsu Geprek · Rp 24.000</div>
        </div>
        <div class="photo-tile" style="height:26mm;">
          <img src="${assets.promoKarageDataUri}" alt="Ayam Karage Krispi" />
          <div class="photo-scrim-caption" style="font-size:7pt;padding:3mm 2.2mm 1.4mm;">Ayam Karage Krispi · Rp 16.000</div>
        </div>
        <div class="photo-tile" style="height:26mm;">
          <img src="${assets.promoDimsumDataUri}" alt="Dimsum Ayam Kukus" />
          <div class="photo-scrim-caption" style="font-size:7pt;padding:3mm 2.2mm 1.4mm;">Dimsum Ayam Kukus · Rp 15.000</div>
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.5mm;font-size:9.5pt;color:#EA580C;">Keunggulan Galeri Foto &amp; Video</h3>
        <ul class="clean-list">
          <li><strong>Video Khusus Olahan &amp; Pelengkap:</strong> Memperlihatkan penyajian Chicken Katsu, Karage, Dimsum Kukus, hingga meja makan lengkap (berbeda dari Video Beranda).</li>
          <li><strong>Dokumentasi Kualitas Dapur:</strong> Menampilkan foto proses penggorengan renyah, cobek sambal dadakan, dan standar kemasan.</li>
        </ul>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.5mm;font-size:9.5pt;color:#166534;">Paket Promo Bundling Hemat Hari Ini</h3>
        <div style="display:flex;flex-direction:column;gap:1.5mm;">
          <div class="step-item">
            <span class="step-num">A</span>
            <div style="font-size:7.7pt;"><strong>Pedas Nagih + Lemon Tea:</strong> Hemat Rp 4.000 menjadi <span class="font-mono" style="color:#C81E1E;font-weight:700;">Rp 26.000</span>.</div>
          </div>
          <div class="step-item">
            <span class="step-num ember">B</span>
            <div style="font-size:7.7pt;"><strong>Mozza Torch + Es Jeruk:</strong> Hemat Rp 4.000 menjadi <span class="font-mono" style="color:#C81E1E;font-weight:700;">Rp 30.000</span>.</div>
          </div>
          <div class="step-item">
            <span class="step-num green">C</span>
            <div style="font-size:7.7pt;"><strong>Paket Ramah Anak + Milo:</strong> Karage + Dimsum menjadi <span class="font-mono" style="color:#C81E1E;font-weight:700;">Rp 36.000</span>.</div>
          </div>
        </div>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 4 · Dokumentasi Khusus Halaman Galeri & Promo')}
</section>

<!-- ==================== HALAMAN 8: NASI KOTAK ROMBONGAN (#/promo · Nasi Box) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 5 · Layanan Nasi Kotak Rombongan', 8, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Layanan Acara 05 · #/promo · #nasi-box</p>
        <h2 class="chapter-title">Layanan <span class="accent">Nasi Kotak</span> &amp; Kalkulator Acara</h2>
      </div>
      <span class="chapter-numeral">05</span>
    </div>

    ${renderBrowserShot(
      assets.shotNasiBoxDataUri,
      'geprek-aja.wonogiri/#/promo · Kalkulator Nasi Kotak Acara',
      'GAMBAR 5.1',
      'Simulasi perhitungan biaya pesanan rombongan (10–500 kotak) lengkap pilihan cabang dapur serta pengiriman format WhatsApp.',
      84
    )}

    <div class="grid-2" style="gap:2.8mm;">
      <div class="photo-tile" style="height:29mm;">
        <img src="${assets.boxWadahDataUri}" alt="Kemasan Box Kraft Food-Grade & Paper Bowl Geprek Aja" />
        <div class="photo-scrim-caption" style="font-size:7.1pt;padding:3mm 2.4mm 1.5mm;">Wadah Kraft Food-Grade, Segel Rapi &amp; Cup Sambal Terpisah</div>
      </div>
      <div class="photo-tile" style="height:29mm;">
        <img src="${assets.boxAcaraDataUri}" alt="Tumpukan Nasi Kotak Acara Siap Kirim" />
        <div class="photo-scrim-caption" style="font-size:7.1pt;padding:3mm 2.4mm 1.5mm;">Kapasitas 15–500 Kotak/Hari untuk Pengajian, Rapat &amp; Sekolah</div>
      </div>
    </div>

    <div class="grid-2">
      <div>
        <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.5pt;color:#166534;">Daftar Paket &amp; Diskon Otomatis</h3>
        <table class="book-table">
          <thead>
            <tr><th>Pilihan Paket Box</th><th>Harga</th><th>Skema Diskon Rombongan</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Box Geprek Hemat</strong></td><td class="font-mono">Rp 20.000</td><td>Minimal 10 box (Harga normal)</td></tr>
            <tr><td><strong>Box Mozza / Matah</strong></td><td class="font-mono">Rp 25.000</td><td><strong>50–99 box: Diskon otomatis 5%</strong></td></tr>
            <tr><td><strong>Box Komplit + Minum</strong></td><td class="font-mono">Rp 28.000</td><td><strong>100–500 box: Diskon otomatis 10%</strong></td></tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.5mm;font-size:9.5pt;color:#C81E1E;">Cara Menggunakan Kalkulator Acara</h3>
        <ul class="clean-list">
          <li><strong>Jumlah &amp; Minuman:</strong> Pilih cepat <em>20/30/50/100 box</em> atau ketik manual hingga 500 kotak serta tambahan air mineral/es teh.</li>
          <li><strong>Penjadwalan Dapur:</strong> Pilih salah satu dari 3 cabang Wonogiri beserta jam acara agar nasi box matang hangat tepat waktu.</li>
          <li><strong>Kirim ke Admin:</strong> Tombol WhatsApp mengirim ringkasan harga bersih beserta potongan diskon ke admin cabang.</li>
        </ul>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 5 · Dokumentasi Khusus Layanan & Kalkulator Nasi Kotak')}
</section>

<!-- ==================== HALAMAN 9: RESERVASI MEJA (#/reservasi) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 6 · Halaman Reservasi Meja (#/reservasi)', 9, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Halaman Web 04 · #/reservasi</p>
        <h2 class="chapter-title">Halaman <span class="accent">Reservasi Meja</span> &amp; Ruang Keluarga</h2>
      </div>
      <span class="chapter-numeral">06</span>
    </div>

    ${renderBrowserShot(
      assets.shotReservasiDataUri,
      'geprek-aja.wonogiri/#/reservasi',
      'GAMBAR 6.1',
      'Formulir Reservasi Meja lengkap pemilihan cabang, tanggal kunjungan, slot waktu, jumlah tamu 1–60 orang & zona duduk.',
      84
    )}

    <div class="grid-4" style="gap:2.2mm;">
      <div class="card" style="padding:2mm 2.3mm;text-align:center;">
        <div class="font-mono" style="font-size:6.5pt;color:#C81E1E;font-weight:700;">ZONA 01</div>
        <div class="font-display" style="font-size:8.2pt;font-weight:800;margin-top:0.4mm;">Keluarga + Anak</div>
        <div style="font-size:6.8pt;color:#5B5149;margin-top:0.3mm;">Kursi balita kayu</div>
      </div>
      <div class="card" style="padding:2mm 2.3mm;text-align:center;">
        <div class="font-mono" style="font-size:6.5pt;color:#166534;font-weight:700;">ZONA 02</div>
        <div class="font-display" style="font-size:8.2pt;font-weight:800;margin-top:0.4mm;">Sofa Booth AC</div>
        <div style="font-size:6.8pt;color:#5B5149;margin-top:0.3mm;">Sejuk &amp; Wi-Fi gratis</div>
      </div>
      <div class="card" style="padding:2mm 2.3mm;text-align:center;">
        <div class="font-mono" style="font-size:6.5pt;color:#EA580C;font-weight:700;">ZONA 03</div>
        <div class="font-display" style="font-size:8.2pt;font-weight:800;margin-top:0.4mm;">Meja Rombongan</div>
        <div style="font-size:6.8pt;color:#5B5149;margin-top:0.3mm;">Hingga 60 tamu</div>
      </div>
      <div class="card" style="padding:2mm 2.3mm;text-align:center;">
        <div class="font-mono" style="font-size:6.5pt;color:#1E1915;font-weight:700;">ZONA 04</div>
        <div class="font-display" style="font-size:8.2pt;font-weight:800;margin-top:0.4mm;">Dekat Musholla</div>
        <div style="font-size:6.8pt;color:#5B5149;margin-top:0.3mm;">Akses mudah lansia</div>
      </div>
    </div>

    <div class="grid-2" style="gap:2.8mm;">
      <div class="photo-tile" style="height:29mm;">
        <img src="${assets.facKidsAreaDataUri}" alt="Area Makan Anak & High Chair Kayu Geprek Aja" />
        <div class="photo-scrim-caption" style="font-size:7pt;padding:3mm 2.2mm 1.4mm;">Fasilitas Area Makan Anak &amp; High Chair Kayu Aman</div>
      </div>
      <div class="photo-tile" style="height:29mm;">
        <img src="${assets.facIndoorAcDataUri}" alt="Ruang Indoor Ber-AC & Sofa Booth Nyaman" />
        <div class="photo-scrim-caption" style="font-size:7pt;padding:3mm 2.2mm 1.4mm;">Ruang Indoor AC, Sofa Booth Keluarga &amp; Stopkontak</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.3pt;color:#166534;">Langkah Pengisian Formulir Booking</h3>
        <div style="display:flex;flex-direction:column;gap:1.4mm;">
          <div class="step-item">
            <span class="step-num green">1</span>
            <div style="font-size:7.7pt;">Tentukan cabang, tanggal kedatangan (min. hari ini), jam 11:00–20:30 WIB &amp; jumlah kursi.</div>
          </div>
          <div class="step-item">
            <span class="step-num">2</span>
            <div style="font-size:7.7pt;">Tambahkan catatan kursi bayi atau menu pre-order agar langsung siap saat tamu datang.</div>
          </div>
        </div>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.3pt;color:#C81E1E;">Aturan Tempat &amp; Kode Booking</h3>
        <ul class="clean-list">
          <li><strong>Gratis Tanpa DP (&lt;10 Orang):</strong> Toleransi keterlambatan 20 menit untuk reservasi keluarga.</li>
          <li><strong>Kode Unik &amp; Riwayat:</strong> Sistem menerbitkan kode <span class="font-mono">RSV-MMDD-XXXX</span> beserta konfirmasi WhatsApp cabang.</li>
        </ul>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 6 · Dokumentasi Khusus Halaman Reservasi Meja')}
</section>

<!-- ==================== HALAMAN 10: LOKASI CABANG (#/lokasi) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 7 · Halaman Lokasi Cabang (#/lokasi)', 10, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Halaman Web 05 · #/lokasi</p>
        <h2 class="chapter-title">Halaman <span class="accent">Lokasi</span> 3 Cabang Wonogiri</h2>
      </div>
      <span class="chapter-numeral">07</span>
    </div>

    ${renderBrowserShot(
      assets.shotLokasiDataUri,
      'geprek-aja.wonogiri/#/lokasi',
      'GAMBAR 7.1',
      'Peta satelit Google Maps interaktif menampilkan citra udara Wonogiri, pin cabang, kontrol mode peta & tombol penunjuk rute.',
      84
    )}

    <div>
      <h3 class="font-display" style="margin:0 0 1.1mm;font-size:9.3pt;color:#1E1915;">Direktori Resmi 3 Outlet Kabupaten Wonogiri</h3>
      <table class="book-table" style="font-size:7pt;">
        <thead>
          <tr><th>Cabang</th><th>Alamat &amp; Patokan</th><th>Jam Buka</th><th>Fasilitas &amp; Pengantaran</th></tr>
        </thead>
        <tbody>
          ${OUTLETS.map(
            (o) => `
          <tr>
            <td><strong>${escapeHtml(o.name)}</strong><br /><span style="font-size:6.6pt;color:#5B5149;">${escapeHtml(o.district)}</span></td>
            <td>${escapeHtml(o.address)}<br /><span style="font-size:6.6pt;color:#166534;">Patokan: ${escapeHtml(o.landmarks.join(' · '))}</span></td>
            <td class="font-mono" style="white-space:nowrap;">${escapeHtml(o.hours)}</td>
            <td>${escapeHtml(o.amenities.join(', '))}<br /><span style="font-size:6.6pt;color:#EA580C;">Google Maps · ShopeeFood · GrabFood</span></td>
          </tr>`
          ).join('')}
        </tbody>
      </table>
    </div>

    <div class="grid-2" style="gap:2.8mm;">
      <div class="photo-tile" style="height:26mm;">
        <img src="${assets.facMushollaDataUri}" alt="Musholla Tenang & Area Wudhu Bersih" />
        <div class="photo-scrim-caption" style="font-size:6.9pt;padding:2.5mm 2.2mm 1.3mm;">Musholla Bersih &amp; Area Wudhu Terpisah</div>
      </div>
      <div class="photo-tile" style="height:26mm;">
        <img src="${assets.facOpenKitchenDataUri}" alt="Dapur Terbuka Berkaca Higienis" />
        <div class="photo-scrim-caption" style="font-size:6.9pt;padding:2.5mm 2.2mm 1.3mm;">Dapur Kaca Higienis &amp; Kontrol Mutu Harian</div>
      </div>
    </div>

    <div class="editorial-note green">
      <div class="en-icon">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
      </div>
      <div>
        <span class="en-title">Mode Peta Satelit &amp; Kunci Cabang Tujuan</span>
        Pengunjung dapat berganti antara tampilan <em>Satelit + Label</em>, <em>Satelit Murni</em>, <em>Peta Jalan</em>, <em>Medan</em>, atau <em>Lihat Semua Cabang</em> serta mengklik <strong>“Pesan di Outlet Ini”</strong> agar pesanan di keranjang langsung mengarah ke dapur cabang pilihan.
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 7 · Dokumentasi Khusus Halaman Lokasi & Direktori Cabang')}
</section>

<!-- ==================== HALAMAN 11: CONTACT US & CUSTOMER SERVICE (#/contact) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 8 · Contact Us & Customer Service (#/contact)', 11, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Halaman Web 06 · #/contact</p>
        <h2 class="chapter-title">Contact Us, <span class="accent">Komplain Servis</span> &amp; Mode Offline</h2>
      </div>
      <span class="chapter-numeral">08</span>
    </div>

    ${renderBrowserShot(
      assets.shotContactDataUri,
      'geprek-aja.wonogiri/#/contact',
      'GAMBAR 8.1',
      'Halaman Contact Us dilengkapi 4 tab kategori servis, kotak centang komplain beragam, rating bintang, FAQ & kontak resmi.',
      84
    )}

    <div class="svg-diagram-box">
      <svg viewBox="0 0 700 38" style="width:100%;height:auto;display:block;" role="img" aria-label="Alur Pengajuan Tiket Komplain Customer Service">
        <rect x="2" y="3" width="160" height="32" rx="6" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.1"/>
        <text x="14" y="16" font-family="JetBrains Mono" font-size="7.8" font-weight="700" fill="#C81E1E">1. PILIH SERVIS</text>
        <text x="14" y="28" font-family="Plus Jakarta Sans" font-size="9" font-weight="600" fill="#1E1915">4 Area Layanan Outlet</text>
        <path d="M167 19 H182 M177 14 L183 19 L177 24" stroke="#C81E1E" stroke-width="1.6" fill="none"/>

        <rect x="187" y="3" width="160" height="32" rx="6" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.1"/>
        <text x="199" y="16" font-family="JetBrains Mono" font-size="7.8" font-weight="700" fill="#EA580C">2. CENTANG KELUHAN</text>
        <text x="199" y="28" font-family="Plus Jakarta Sans" font-size="9" font-weight="600" fill="#1E1915">Multi-Pilih Lintas Servis</text>
        <path d="M352 19 H367 M362 14 L368 19 L362 24" stroke="#C81E1E" stroke-width="1.6" fill="none"/>

        <rect x="372" y="3" width="155" height="32" rx="6" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.1"/>
        <text x="384" y="16" font-family="JetBrains Mono" font-size="7.8" font-weight="700" fill="#166534">3. TERBIT TIKET</text>
        <text x="384" y="28" font-family="Plus Jakarta Sans" font-size="9" font-weight="600" fill="#1E1915">Kode CS-MMDD-XXXX</text>
        <path d="M532 19 H547 M542 14 L548 19 L542 24" stroke="#C81E1E" stroke-width="1.6" fill="none"/>

        <rect x="552" y="3" width="146" height="32" rx="6" fill="#1E1915"/>
        <text x="564" y="16" font-family="JetBrains Mono" font-size="7.8" font-weight="700" fill="#FDBA74">4. SOLUSI 1×24 JAM</text>
        <text x="564" y="28" font-family="Plus Jakarta Sans" font-size="9" font-weight="600" fill="#FFFFFF">Ditangani Manager</text>
      </svg>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.3pt;color:#C81E1E;">Daftar Centang 4 Kategori Servis</h3>
        <ul class="clean-list">
          <li><strong>Kasir &amp; Pramusaji:</strong> Kasir tidak sopan/ketus, salah kembalian, lupa struk, hingga pramusaji lambat.</li>
          <li><strong>Kualitas Ayam &amp; Sambal:</strong> Ayam tidak layak konsumsi (berbau/kurang matang), dingin, atau level sambal tertukar.</li>
          <li><strong>Ketepatan &amp; Antrean:</strong> Pesanan kurang item, antrean lama, wadah bocor, atau catatan dapur terlewat.</li>
          <li><strong>Kebersihan &amp; Pembayaran:</strong> Meja/kursi anak kotor, musholla kurang rapi, maupun kendala scan QRIS/VA.</li>
        </ul>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.3pt;color:#1E1915;">Kontak Resmi &amp; Berkas Offline</h3>
        <table class="book-table" style="margin-bottom:1.6mm;">
          <tbody>
            <tr><td><strong>WhatsApp CS</strong></td><td class="font-mono">0838-2184-6574 (09:00–22:00 WIB)</td></tr>
            <tr><td><strong>Instagram &amp; TikTok</strong></td><td><strong style="color:#C81E1E;">@geprek_aja.id</strong> · <strong>@geprek_aja</strong></td></tr>
            <tr><td><strong>Mode Offline Kasir</strong></td><td class="font-mono">6 folder offline-html/*/index.html</td></tr>
          </tbody>
        </table>
        <p style="font-size:7.4pt;color:#5B5149;line-height:1.4;">
          <strong>Catatan Privasi Dokumen:</strong> Berkas Manual Book PDF ini dikelola terpisah khusus pemilik/pengelola sistem dan tidak ditautkan di halaman publik website.
        </p>
      </div>
    </div>

    <div class="editorial-note">
      <div class="en-icon">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
      </div>
      <div>
        <span class="en-title">Solusi Kendala Umum &amp; Jaminan Tindak Lanjut</span>
        Pastikan minimal 1 centang keluhan aktif dan pesan ≥ 8 huruf saat mengirim laporan CS. Setiap tiket <span class="font-mono">CS-MMDD-XXXX</span> ditindaklanjuti Manager Outlet maksimal 1×24 jam via WhatsApp resmi.
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 8 · Dokumentasi Khusus Halaman Contact Us & Operasional')}
</section>

<!-- ==================== HALAMAN 12: SALAM PENUTUP & KOLOFON RESMI ==================== -->
<section class="book-page cover-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab Akhir · Salam Penutup & Kolofon Resmi', 12, totalPages)}
  <main class="page-body" style="justify-content:space-between;">
    <div style="display:flex;flex-direction:column;gap:3.2mm;">
      <div class="chapter-head">
        <div>
          <p class="chapter-kicker">Halaman Terakhir · Penutup, Apresiasi &amp; Mozaik Sajian</p>
          <h2 class="chapter-title">Salam <span class="accent">Penutup</span> &amp; Terima Kasih</h2>
        </div>
        <span class="chapter-numeral">END</span>
      </div>

      <div class="card" style="padding:4.2mm 5mm;border-width:0.9pt;">
        <p class="drop-cap" style="font-size:9.2pt;color:#2E2620;line-height:1.56;">
          Demikian keseluruhan isi <strong>Manual Book Website Geprek Aja</strong> edisi 12 halaman ini kami hadirkan sebagai panduan lengkap yang merangkum setiap halaman dan fitur utama website dalam satu lembar khusus yang rapi, visual, dan mudah diikuti.
        </p>
        <p style="font-size:8.6pt;color:#5B5149;margin-top:2.2mm;line-height:1.54;">
          Penulis menyampaikan terima kasih sebesar-besarnya kepada pengelola Geprek Aja Kabupaten Wonogiri, rekan-rekan tim operasional, serta sivitas akademika <strong>${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</strong> atas dukungan selama perancangan sistem hingga penyusunan buku petunjuk ini selesai dengan baik.
        </p>

        <div class="ornament-rule" style="margin:3mm 0 2.4mm;">❖ ✦ ❖</div>

        <div style="text-align:center;padding:1mm 2mm;">
          <p class="font-editorial" style="font-size:11.5pt;color:#C81E1E;line-height:1.42;">
            “Terima kasih telah membaca panduan ini hingga halaman akhir.<br />
            Hangat sajiannya, tulus pelayanannya, berkesan pengalamannya.”
          </p>
          <p style="font-size:8.1pt;color:#5B5149;margin-top:1.6mm;">
            Wassalamu’alaikum Warahmatullahi Wabarakatuh · Salam hangat dari Kabupaten Wonogiri.
          </p>
        </div>
      </div>

      <div class="card-warm" style="padding:3mm 3.4mm;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:2mm;">
          <span class="font-display" style="font-size:9.6pt;font-weight:800;color:#1E1915;">Mozaik Sajian Hangat Geprek Aja</span>
          <span class="font-mono" style="font-size:6.8pt;color:#EA580C;font-weight:700;">CATATAN AKHIR PENULIS</span>
        </div>
        <div class="grid-3" style="gap:2.6mm;">
          <div class="photo-tile" style="height:34mm;">
            <img src="${assets.closingDapurKrispiDataUri}" alt="Ayam Krispi Hangat Dapur Geprek Aja" />
            <div class="photo-scrim-caption" style="font-size:6.9pt;padding:3mm 2mm 1.3mm;">Ayam Krispi Baru Matang</div>
          </div>
          <div class="photo-tile" style="height:34mm;">
            <img src="${assets.closingMieGeprekDataUri}" alt="Mie Goreng Geprek" />
            <div class="photo-scrim-caption" style="font-size:6.9pt;padding:3mm 2mm 1.3mm;">Mie Goreng Geprek Spesial</div>
          </div>
          <div class="photo-tile" style="height:34mm;">
            <img src="${assets.closingTehTarikDataUri}" alt="Es Teh Tarik Creamy" />
            <div class="photo-scrim-caption" style="font-size:6.9pt;padding:3mm 2mm 1.3mm;">Es Teh Tarik Creamy</div>
          </div>
        </div>
        <p style="font-size:7.8pt;color:#5B5149;margin-top:2mm;line-height:1.42;">
          Kebutuhan kuliner dan teknologi terus berkembang; setiap saran konstruktif dari pelanggan dan pengguna sistem menjadi pijakan utama untuk peningkatan kualitas pada edisi mendatang.
        </p>
      </div>
    </div>

    <div style="background:#1E1915;color:#FAF7F2;border-radius:3.2mm;padding:5mm 6mm;border:1.2pt solid #D97706;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:5mm;">
        <div style="flex:1;">
          <div class="font-mono" style="font-size:7pt;letter-spacing:0.12em;color:#FDBA74;text-transform:uppercase;margin-bottom:1mm;">
            Kolofon &amp; Pengesahan Dokumen Resmi
          </div>
          <h3 class="font-display" style="margin:0;font-size:13.5pt;font-weight:800;color:#FFFFFF;">
            Manual Book Website Geprek Aja
          </h3>
          <p style="font-size:8pt;color:#E5D9C8;margin-top:1mm;line-height:1.42;">
            Edisi 12 Halaman A4 · Disusun terstruktur satu lembar per halaman website lengkap gambar asli, diagram visual &amp; salam penutup.
          </p>
        </div>
        <div style="text-align:right;border-left:0.8pt solid rgba(255,255,255,0.22);padding-left:5mm;min-width:62mm;">
          <div class="font-mono" style="font-size:6.8pt;color:#FDBA74;letter-spacing:0.08em;">PENYUSUN DOKUMEN</div>
          <div class="font-display" style="font-size:11.4pt;font-weight:800;color:#FFFFFF;margin-top:0.6mm;">
            ${escapeHtml(MANUAL_BOOK_AUTHOR.name)}
          </div>
          <div class="font-mono" style="font-size:10pt;font-weight:700;color:#FDE68A;margin-top:0.4mm;">
            NIM ${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}
          </div>
          <div class="font-editorial" style="font-size:8.8pt;color:#FED7AA;margin-top:0.4mm;">
            ${escapeHtml(MANUAL_BOOK_AUTHOR.university)}
          </div>
        </div>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Halaman 12 · Salam Penutup & Pengesahan Akhir')}
</section>

</body>
</html>`;
}

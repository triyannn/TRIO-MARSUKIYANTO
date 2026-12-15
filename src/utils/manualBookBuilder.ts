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
    number: 'PRA',
    title: 'Kata Pengantar, Identitas & Sistem Desain',
    subtitle: 'Prakata penyusun, foto maskot, data akademik, palet warna & tipografi',
    page: 2,
  },
  {
    number: 'TOC',
    title: 'Daftar Isi & Peta Alur Penggunaan',
    subtitle: 'Navigasi 16 halaman berilustrasi penuh tanpa pengulangan gambar maupun teks',
    page: 3,
  },
  {
    number: '01',
    title: 'Halaman Beranda (#/beranda)',
    subtitle: 'Hero interaktif, maskot sapaan, pratinjau Video HD Mozza & cerita brand',
    page: 4,
  },
  {
    number: '02',
    title: 'Halaman Menu & Kustomisasi (#/menu)',
    subtitle: '4 kategori hidangan, meteran Level 0–5, dan alur pilih varian',
    page: 5,
  },
  {
    number: '03',
    title: 'Etalase Visual Hidangan & Paket Spesial',
    subtitle: '6 foto menu unggulan, paket pelajar, olahan fillet & minuman khas',
    page: 6,
  },
  {
    number: '04',
    title: 'Keranjang, Pilihan Nasi & Pembayaran Digital',
    subtitle: 'Modal QRIS Nasional aktif, Nasi Putih vs Daun Jeruk, E-Wallet & VA',
    page: 7,
  },
  {
    number: '05',
    title: 'Halaman Galeri Foto, Video HD Kedua & Promo (#/promo)',
    subtitle: 'Pemutar Video HD Olahan Katsu–Karage–Dimsum, galeri sajian & bundling hemat',
    page: 8,
  },
  {
    number: '06',
    title: 'Layanan Nasi Kotak Rombongan & Kalkulator Acara',
    subtitle: 'Foto wadah food-grade, isi nasi box acara & skema diskon bertingkat',
    page: 9,
  },
  {
    number: '07',
    title: 'Halaman Reservasi Meja Keluarga (#/reservasi)',
    subtitle: 'Formulir booking cabang, 4 zona tempat duduk & kode RSV-MMDD-XXXX',
    page: 10,
  },
  {
    number: '08',
    title: 'Pengalaman Dine-In & Fasilitas Outlet Keluarga',
    subtitle: 'Area makan anak, ruang indoor AC, musholla bersih & dapur kaca higienis',
    page: 11,
  },
  {
    number: '09',
    title: 'Halaman Lokasi 3 Cabang Wonogiri (#/lokasi)',
    subtitle: 'Peta satelit Google Maps interaktif dan direktori seluruh cabang resmi',
    page: 12,
  },
  {
    number: '10',
    title: 'Contact Us, Komplain Servis & Customer Service (#/contact)',
    subtitle: 'Daftar centang komplain per servis, alur tiket 1×24 jam & media sosial',
    page: 13,
  },
  {
    number: '11',
    title: 'Mode Offline HTML, SOP Kasir & Troubleshooting',
    subtitle: 'Foto kemasan operasional, diagram verifikasi kasir & panduan luring mandiri',
    page: 14,
  },
  {
    number: '12',
    title: 'Arsitektur Teknis, Keamanan & Modul Sistem',
    subtitle: 'Blueprint arsitektur sistem, matriks modul teruji & ragam katalog modern',
    page: 15,
  },
  {
    number: 'END',
    title: 'Salam Penutup, Mozaik Sajian & Kolofon Resmi',
    subtitle: 'Pesan apresiasi penutup, galeri penutup hangat & pengesahan dokumen',
    page: 16,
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
  dishPaketDowerDataUri: string;
  dishChickenKatsuDataUri: string;
  dishTelurDadarDataUri: string;
  dishEsSegerDataUri: string;
  shotCheckoutQrisDataUri: string;
  ricePutihDataUri: string;
  riceDaunJerukDataUri: string;
  shotPromoVideoDataUri: string;
  promoMatahDataUri: string;
  promoKejuDataUri: string;
  promoKorekDataUri: string;
  shotNasiBoxDataUri: string;
  boxWadahDataUri: string;
  boxAcaraDataUri: string;
  shotReservasiDataUri: string;
  facKidsAreaDataUri: string;
  facIndoorAcDataUri: string;
  facMushollaDataUri: string;
  facOpenKitchenDataUri: string;
  shotLokasiDataUri: string;
  shotContactDataUri: string;
  offlinePackagingMenuDataUri: string;
  offlinePaketSpesialDataUri: string;
  techKarageDataUri: string;
  techDimsumDataUri: string;
  techKopiSusuDataUri: string;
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
  heightMm = 100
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
  const totalPages = 16;
  const ayamCount = MENU_ITEMS.filter((m) => m.category === 'ayam').length;
  const paketCount = MENU_ITEMS.filter((m) => m.category === 'paket').length;
  const olahanCount = MENU_ITEMS.filter((m) => m.category === 'olahan').length;
  const minumanCount = MENU_ITEMS.filter((m) => m.category === 'minuman').length;

  const showcaseDishes = [
    {
      img: assets.dishBakarMaduDataUri,
      tag: 'Varian Sambal & Panggang',
      name: 'Ayam Geprek Bakar Madu',
      price: 'Rp 25.000',
      desc: 'Ayam renyah berbalut olesan madu bakar karamel dan sambal cobek sesuai level.',
    },
    {
      img: assets.dishPaketPelajarDataUri,
      tag: 'Promo Pelajar & KTM',
      name: 'Paket Pelajar & Mahasiswa',
      price: 'Rp 15.000',
      desc: 'Sayap krispi geprek + nasi putih hangat khusus pemegang Kartu Pelajar atau KTM.',
    },
    {
      img: assets.dishPaketDowerDataUri,
      tag: 'Komplit Extra Sambal',
      name: 'Paket Dower',
      price: 'Rp 30.000',
      desc: 'Ayam geprek porsi besar lengkap tahu tempe krispi, nasi hangat, dan es teh manis.',
    },
    {
      img: assets.dishChickenKatsuDataUri,
      tag: 'Olahan Favorit',
      name: 'Chicken Katsu Geprek',
      price: 'Rp 24.000',
      desc: 'Fillet ayam balur panko renyah tanpa tulang dengan siraman sambal korek segar.',
    },
    {
      img: assets.dishTelurDadarDataUri,
      tag: 'Pendamping Ekonomis',
      name: 'Telur Dadar Geprek',
      price: 'Rp 12.000',
      desc: 'Telur dadar tebal kriuk di tepian digeprek langsung bersama sambal ulek cobek.',
    },
    {
      img: assets.dishEsSegerDataUri,
      tag: 'Minuman Signature',
      name: 'Es Seger Mbok Sri',
      price: 'Rp 12.000',
      desc: 'Perpaduan segar jeruk nipis, serai wangi, dan biji selasih pereda rasa pedas.',
    },
  ];

  const facilityCards = [
    {
      img: assets.facKidsAreaDataUri,
      badge: '01 · RAMAH ANAK',
      title: 'Area Makan Anak & High Chair',
      desc: 'Tersedia kursi makan balita berbahan kayu kokoh, sudut meja tumpul aman, serta sudut baca anak.',
    },
    {
      img: assets.facIndoorAcDataUri,
      badge: '02 · DINE-IN NYAMAN',
      title: 'Ruang Indoor AC & Sofa Booth',
      desc: 'Ruangan sejuk ber-AC dilengkapi sofa empuk untuk keluarga, colokan meja, dan Wi-Fi gratis.',
    },
    {
      img: assets.facMushollaDataUri,
      badge: '03 · BERSIH & HALAL',
      title: 'Musholla Tenang & Area Wudhu',
      desc: 'Fasilitas ibadah bersih dengan sajadah, mukena terawat, serta tempat wudhu terpisah.',
    },
    {
      img: assets.facOpenKitchenDataUri,
      badge: '04 · DAPUR TERBUKA',
      title: 'Dapur Kaca Higienis & Standar Mutu',
      desc: 'Proses penggorengan dan pengulekan sambal cobek dapat dipantau langsung untuk jaminan kebersihan.',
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
    font-size: 9.2pt;
    line-height: 1.48;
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

  /* Spine gradient ribbon */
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
    margin: 10.8mm 14mm 0 17mm;
    padding-bottom: 1.9mm;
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
    padding-top: 2mm;
    border-top: 1pt solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 7.1pt;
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
    padding-bottom: 2.1mm;
  }
  .chapter-kicker {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.1pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--leaf);
    margin: 0 0 0.8mm;
  }
  .chapter-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 16.5pt;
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
    font-size: 23pt;
    line-height: 0.88;
    color: rgba(200, 30, 30, 0.24);
    flex-shrink: 0;
  }

  .drop-cap::first-letter {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-weight: 700;
    font-size: 25pt;
    line-height: 0.85;
    float: left;
    padding: 2pt 6pt 0 0;
    color: var(--crimson);
  }

  p { margin: 0; }

  .card {
    background: var(--card);
    border: 0.8pt solid var(--border);
    border-radius: 2.8mm;
    padding: 3.1mm 3.8mm;
  }
  .card-warm {
    background: var(--paper-soft);
    border: 0.8pt solid var(--border);
    border-radius: 2.8mm;
    padding: 3.1mm 3.8mm;
  }

  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 3.2mm; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.8mm; }
  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2.4mm; }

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
    padding: 1.7mm 3.2mm;
    display: flex;
    align-items: center;
    gap: 2.8mm;
  }
  .bf-dots { display: flex; gap: 1.3mm; }
  .bf-dots span { width: 2mm; height: 2mm; border-radius: 99px; display: inline-block; }
  .bf-dots .d-red { background: #EF4444; }
  .bf-dots .d-amber { background: #F59E0B; }
  .bf-dots .d-green { background: #22C55E; }
  .bf-url {
    flex: 1;
    background: #FFFFFF;
    border: 0.6pt solid #E2D5C2;
    border-radius: 1.3mm;
    padding: 0.45mm 2.5mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7pt;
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
    padding: 1.6mm 3.2mm;
    display: flex;
    align-items: center;
    gap: 2.2mm;
    font-size: 7.7pt;
    color: var(--ink);
  }
  .fig-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.7pt;
    font-weight: 700;
    background: var(--crimson);
    color: #fff;
    padding: 0.45mm 1.9mm;
    border-radius: 1.2mm;
    letter-spacing: 0.04em;
    flex-shrink: 0;
  }

  .step-item { display: flex; gap: 2.4mm; align-items: flex-start; }
  .step-num {
    flex-shrink: 0;
    width: 5.5mm;
    height: 5.5mm;
    border-radius: 99px;
    background: var(--crimson);
    color: #fff;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 800;
    font-size: 7.8pt;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-top: 0.3mm;
  }
  .step-num.green { background: var(--leaf); }
  .step-num.ember { background: var(--ember); }

  table.book-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 7.7pt;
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
    padding: 1.5mm 2.3mm;
    font-size: 7.5pt;
  }
  table.book-table td {
    padding: 1.45mm 2.3mm;
    border-bottom: 0.6pt solid #EDE4D8;
    vertical-align: top;
  }
  table.book-table tr:last-child td { border-bottom: none; }
  table.book-table tr:nth-child(even) td { background: #FDFBF8; }

  /* Editorial Boxed Callout (All-around hairline frame + SVG badge, zero thick left stripe) */
  .editorial-note {
    background: linear-gradient(135deg, #FFFDF9 0%, #FFF7ED 100%);
    border: 0.85pt solid #F3D1AE;
    border-radius: 2.6mm;
    padding: 2.5mm 3.4mm;
    display: flex;
    gap: 2.8mm;
    align-items: flex-start;
    font-size: 8.1pt;
  }
  .editorial-note.green {
    background: linear-gradient(135deg, #F9FEFB 0%, #ECFDF5 100%);
    border-color: #B7E4C7;
  }
  .en-icon {
    width: 6.8mm;
    height: 6.8mm;
    border-radius: 1.8mm;
    background: var(--ember);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 0.3mm;
  }
  .editorial-note.green .en-icon { background: var(--leaf); }
  .en-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 800;
    font-size: 8.7pt;
    color: var(--ink);
    display: block;
    margin-bottom: 0.5mm;
  }

  .ornament-rule {
    display: flex;
    align-items: center;
    gap: 3mm;
    margin: 0.6mm 0;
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
    font-size: 9.6pt;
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
    padding: 4.5mm 3mm 2.2mm;
    font-size: 7.5pt;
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

  /* TOC Dotted Leaders */
  .toc-list { display: flex; flex-direction: column; gap: 1.15mm; }
  .toc-row {
    display: flex;
    align-items: center;
    gap: 2.2mm;
    padding: 1.05mm 2.3mm;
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
    min-width: 9.5mm;
    text-align: center;
  }
  .toc-num.intro { background: var(--leaf); }
  .toc-main { flex: 1; min-width: 0; }
  .toc-title-line { display: flex; align-items: baseline; gap: 1.8mm; }
  .toc-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 700;
    font-size: 8.3pt;
    color: var(--ink);
  }
  .toc-dots { flex: 1; border-bottom: 0.9pt dotted #B8A996; margin: 0 1.2mm; }
  .toc-page {
    font-family: 'JetBrains Mono', monospace;
    font-weight: 700;
    font-size: 7.8pt;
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

  .dish-card {
    background: #FFFFFF;
    border: 0.85pt solid var(--border);
    border-radius: 2.6mm;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .dish-card img {
    width: 100%;
    height: 40mm;
    object-fit: cover;
    display: block;
    border-bottom: 0.7pt solid var(--border);
  }
  .dish-card-body {
    padding: 2.2mm 2.7mm;
    display: flex;
    flex-direction: column;
    gap: 0.9mm;
    flex: 1;
  }

  .facility-card {
    background: #FFFFFF;
    border: 0.85pt solid var(--border);
    border-radius: 2.8mm;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .facility-card-img-wrap {
    position: relative;
    height: 54mm;
    overflow: hidden;
    border-bottom: 0.7pt solid var(--border);
  }
  .facility-card-img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .facility-corner-num {
    position: absolute;
    top: 2.4mm;
    left: 2.4mm;
    background: rgba(30, 25, 21, 0.86);
    color: #fff;
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.8pt;
    font-weight: 700;
    padding: 0.8mm 2.2mm;
    border-radius: 1.4mm;
  }
  .facility-card-body { padding: 2.5mm 3mm; }

  .svg-diagram-box {
    background: #FFFFFF;
    border: 0.85pt solid var(--border);
    border-radius: 2.8mm;
    padding: 2.5mm 3.2mm;
  }

  ul.clean-list {
    margin: 0;
    padding-left: 4.2mm;
    display: flex;
    flex-direction: column;
    gap: 1mm;
  }
  ul.clean-list li { font-size: 8pt; color: var(--muted); }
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
        <span class="cover-edition">EDISI LENGKAP 2026</span>
      </div>

      <div class="cover-title-block">
        <div class="cover-tag">DOKUMENTASI RESMI &amp; MANUAL PENGGUNA</div>
        <h1 class="cover-h1">
          Manual Book<br />
          <span class="italic-serif">Website</span> Geprek Aja
        </h1>
        <p class="cover-subtitle">
          Buku petunjuk berilustrasi lengkap yang mengulas setiap halaman website, ragam hidangan, fasilitas outlet keluarga, transaksi digital QRIS, hingga layanan pengaduan pelanggan.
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
        <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#C81E1E;">CAKUPAN PANDUAN</div>
        <div class="font-display" style="font-size:8.9pt;font-weight:800;color:#1E1915;margin-top:0.3mm;">16 Halaman Berilustrasi</div>
      </div>
      <div style="border-right:0.6pt solid #E2D5C2;padding-right:2mm;">
        <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#EA580C;">KATALOG &amp; LAYANAN</div>
        <div class="font-display" style="font-size:8.9pt;font-weight:800;color:#1E1915;margin-top:0.3mm;">27 Menu · 3 Cabang</div>
      </div>
      <div>
        <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#166534;">TRANSAKSI &amp; MODE</div>
        <div class="font-display" style="font-size:8.9pt;font-weight:800;color:#1E1915;margin-top:0.3mm;">QRIS, Reservasi &amp; Offline</div>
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

<!-- ==================== HALAMAN 2: KATA PENGANTAR & SISTEM ESTETIKA ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Kata Pengantar & Sistem Estetika', 2, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Bagian Awal · Prakata, Maskot &amp; Standar Visual</p>
        <h2 class="chapter-title">Kata <span class="accent">Pengantar</span> &amp; Sistem Desain</h2>
      </div>
      <span class="chapter-numeral">i</span>
    </div>

    <div style="display:grid;grid-template-columns:1.35fr 0.65fr;gap:3.2mm;align-items:stretch;">
      <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <p class="drop-cap" style="font-size:8.9pt;color:#2E2620;">
            Puji syukur ke hadirat Tuhan Yang Maha Esa atas tersusunnya dokumen <strong>Manual Book Website Geprek Aja</strong>. Edisi lengkap 16 halaman ini disusun sebagai panduan visual bagi pengelola cabang, staf kasir, serta pelanggan agar seluruh fitur layanan digital dimanfaatkan secara optimal.
          </p>
          <p style="font-size:8.5pt;color:#5B5149;margin-top:2mm;">
            Setiap bab tersusun selaras dengan perjalanan kunjungan nyata—dari etalase depan, pemilihan menu dan level sambal, pembayaran digital QRIS, pemesanan nasi kotak acara, reservasi meja, pencarian lokasi satelit, hingga pengaduan layanan.
          </p>
        </div>
        <div style="margin-top:2.4mm;padding-top:2mm;border-top:0.6pt dashed #D6C7B2;display:flex;justify-content:space-between;align-items:center;font-size:8pt;">
          <span class="font-editorial" style="font-size:9.3pt;color:#C81E1E;">“Kuliner hangat yang rapi di meja, jernih di layar.”</span>
          <span style="font-weight:700;color:#1E1915;">Wonogiri, 2026</span>
        </div>
      </div>

      <div class="card-warm" style="padding:2.4mm;display:flex;flex-direction:column;justify-content:space-between;">
        <div class="photo-tile" style="height:46mm;">
          <img src="${assets.prefaceMascotDataUri}" alt="Maskot Resmi Ayam Ceria Geprek Aja" />
          <div class="photo-scrim-caption" style="font-size:6.8pt;padding:3mm 2mm 1.5mm;">
            Maskot Resmi Ayam Ceria
          </div>
        </div>
        <div style="margin-top:1.8mm;font-size:7.3pt;color:#5B5149;line-height:1.35;">
          <strong style="color:#1E1915;">Ikon Sambutan Interaktif:</strong> Menyapa tamu di Beranda serta pintasan promo mengambang.
        </div>
      </div>
    </div>

    <div class="ornament-rule">❖</div>

    <div class="grid-2">
      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.8pt;color:#1E1915;">Identitas Penyusun &amp; Proyek</h3>
        <table class="book-table">
          <tbody>
            <tr><td><strong>Nama Penyusun</strong></td><td class="font-mono">${escapeHtml(MANUAL_BOOK_AUTHOR.name)}</td></tr>
            <tr><td><strong>Nomor Induk</strong></td><td class="font-mono" style="color:#C81E1E;font-weight:700;">${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}</td></tr>
            <tr><td><strong>Perguruan Tinggi</strong></td><td><strong>${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</strong></td></tr>
            <tr><td><strong>Cakupan Layanan</strong></td><td>6 Halaman Web &amp; 6 Halaman Offline</td></tr>
            <tr><td><strong>Wilayah Outlet</strong></td><td>Kabupaten Wonogiri, Jawa Tengah</td></tr>
            <tr><td><strong>Edisi Dokumen</strong></td><td>Edisi Visual 2026 (16 Halaman A4)</td></tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.8pt;color:#1E1915;">Pasangan Tipografi Estetik</h3>
        <div style="display:flex;flex-direction:column;gap:1.8mm;">
          <div style="padding:1.6mm 2.3mm;background:#FAF7F2;border:0.6pt solid #E2D5C2;border-radius:1.8mm;">
            <span class="font-mono" style="font-size:6.6pt;color:#166534;font-weight:700;">DISPLAY · JUDUL UTAMA</span>
            <div class="font-display" style="font-size:11.8pt;font-weight:800;margin-top:0.3mm;">Bricolage Grotesque</div>
          </div>
          <div style="padding:1.6mm 2.3mm;background:#FAF7F2;border:0.6pt solid #E2D5C2;border-radius:1.8mm;">
            <span class="font-mono" style="font-size:6.6pt;color:#EA580C;font-weight:700;">EDITORIAL · AKSEN &amp; KUTIPAN</span>
            <div class="font-editorial" style="font-size:11.8pt;color:#C81E1E;margin-top:0.3mm;">Playfair Display Italic</div>
          </div>
          <div style="padding:1.6mm 2.3mm;background:#FAF7F2;border:0.6pt solid #E2D5C2;border-radius:1.8mm;">
            <span class="font-mono" style="font-size:6.6pt;color:#5B5149;font-weight:700;">BODY &amp; ANGKA · PLUS JAKARTA &amp; JETBRAINS MONO</span>
            <div style="font-size:8pt;color:#5B5149;margin-top:0.3mm;">Keterbacaan bersih berpadu angka tabular <span class="font-mono" style="color:#1E1915;">Rp 26.000</span></div>
          </div>
        </div>
      </div>
    </div>

    <div>
      <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.6pt;color:#1E1915;">Palet Warna Identitas Buku &amp; Website</h3>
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
  ${renderRunningFooter('Prakata, Maskot & Sistem Visual')}
</section>

<!-- ==================== HALAMAN 3: DAFTAR ISI & PANDUAN BACA ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Daftar Isi & Peta Alur Penggunaan', 3, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Navigasi Buku · Struktur 16 Lembar Berilustrasi</p>
        <h2 class="chapter-title">Daftar <span class="accent">Isi</span> &amp; Peta Panduan</h2>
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

    <div class="editorial-note green">
      <div class="en-icon">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
      </div>
      <div>
        <span class="en-title">Cara Membaca Buku Panduan Ini</span>
        Setiap halaman website memiliki satu lembar khusus disertai pratinjau layar nyata, diselingi slide foto hidangan, fasilitas outlet, diagram operasional, serta diakhiri dengan Salam Penutup tanpa pengulangan gambar maupun kalimat.
      </div>
    </div>
  </main>
  ${renderRunningFooter('Navigasi Daftar Isi Lengkap')}
</section>

<!-- ==================== HALAMAN 4: BERANDA (#/beranda) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 1 · Halaman Beranda (#/beranda)', 4, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Khusus 01 · Halaman Utama (#/beranda)</p>
        <h2 class="chapter-title">Halaman <span class="accent">Beranda</span> &amp; Video Pembuka</h2>
      </div>
      <span class="chapter-numeral">01</span>
    </div>

    ${renderBrowserShot(
      assets.shotBerandaHeroDataUri,
      'geprek-aja.wonogiri/#/beranda · Bagian Hero Atas',
      'GAMBAR 1.1',
      'Hero Beranda dengan penguji Level 0–5 interaktif, Maskot Ayam Ceria, dan foto tampak depan outlet.',
      84
    )}

    <div class="grid-2" style="align-items:stretch;">
      ${renderBrowserShot(
        assets.shotBerandaVideoDataUri,
        'geprek-aja.wonogiri/#/beranda · Seksi Video HD 1',
        'GAMBAR 1.2',
        'Pemutar Video HD Pertama (Geprek Mozza, Sambal Matah & Bakar Madu) lengkap kontrol Jeda, Suara & Layar Penuh.',
        64
      )}

      <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <h3 class="font-display" style="margin:0 0 2mm;font-size:9.8pt;color:#C81E1E;">Elemen Penting Halaman Beranda</h3>
          <div style="display:flex;flex-direction:column;gap:2mm;">
            <div class="step-item">
              <span class="step-num">1</span>
              <div style="font-size:7.9pt;"><strong>Penguji Level Pedas:</strong> Tab Lv.0–Lv.5 interaktif untuk melihat deskripsi kepedasan sebelum memesan.</div>
            </div>
            <div class="step-item">
              <span class="step-num ember">2</span>
              <div style="font-size:7.9pt;"><strong>Cerita &amp; 4 Langkah Pesan:</strong> Alur jelas dari marinasi rempah, cobek dadakan, hingga ambil di kasir.</div>
            </div>
            <div class="step-item">
              <span class="step-num green">3</span>
              <div style="font-size:7.9pt;"><strong>Video HD &amp; Kartu Pesan Cepat:</strong> Video keju mozzarella di-torch disertai tombol pesan langsung.</div>
            </div>
            <div class="step-item">
              <span class="step-num">4</span>
              <div style="font-size:7.9pt;"><strong>Testimoni &amp; Plugin Cabang:</strong> Ulasan pelanggan nyata plus pintasan promo mengambang di pojok layar.</div>
            </div>
          </div>
        </div>
        <div style="margin-top:2mm;padding-top:1.8mm;border-top:0.6pt dashed #E2D5C2;font-size:7.4pt;color:#5B5149;">
          <strong>Mitra Pengantaran:</strong> Terhubung pula ke etalase resmi ShopeeFood dan GrabFood Wonogiri.
        </div>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 1 · Dokumentasi Halaman Beranda')}
</section>

<!-- ==================== HALAMAN 5: MENU (#/menu) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 2 · Halaman Menu (#/menu)', 5, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Khusus 02 · Katalog Hidangan (#/menu)</p>
        <h2 class="chapter-title">Katalog <span class="accent">${MENU_ITEMS.length} Menu</span> &amp; Level Pedas</h2>
      </div>
      <span class="chapter-numeral">02</span>
    </div>

    ${renderBrowserShot(
      assets.shotMenuDataUri,
      'geprek-aja.wonogiri/#/menu',
      'GAMBAR 2.1',
      'Halaman Menu memuat filter 4 kategori, panduan level pedas, bundling hemat, serta tombol pilih level & pesan.',
      98
    )}

    <div class="svg-diagram-box" style="padding:2mm 3mm;">
      <svg viewBox="0 0 700 44" width="100%" height="auto" role="img" aria-label="Diagram Alur Pemesanan Menu">
        <rect x="2" y="4" width="154" height="36" rx="7" fill="#FFF7ED" stroke="#F59E0B" stroke-width="1.2"/>
        <text x="16" y="19" font-family="JetBrains Mono" font-size="8.5" font-weight="700" fill="#EA580C">TAHAP 01</text>
        <text x="16" y="32" font-family="Bricolage Grotesque" font-size="10.5" font-weight="800" fill="#1E1915">Filter 4 Kategori</text>
        <path d="M162 22 H178 M173 17 L179 22 L173 27" stroke="#C81E1E" stroke-width="1.8" fill="none" stroke-linecap="round"/>

        <rect x="184" y="4" width="154" height="36" rx="7" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.2"/>
        <text x="198" y="19" font-family="JetBrains Mono" font-size="8.5" font-weight="700" fill="#C81E1E">TAHAP 02</text>
        <text x="198" y="32" font-family="Bricolage Grotesque" font-size="10.5" font-weight="800" fill="#1E1915">Pilih Level 0–5</text>
        <path d="M344 22 H360 M355 17 L361 22 L355 27" stroke="#C81E1E" stroke-width="1.8" fill="none" stroke-linecap="round"/>

        <rect x="366" y="4" width="154" height="36" rx="7" fill="#F0FDF4" stroke="#22C55E" stroke-width="1.2"/>
        <text x="380" y="19" font-family="JetBrains Mono" font-size="8.5" font-weight="700" fill="#166534">TAHAP 03</text>
        <text x="380" y="32" font-family="Bricolage Grotesque" font-size="10.5" font-weight="800" fill="#1E1915">Atur Potongan &amp; Catatan</text>
        <path d="M526 22 H542 M537 17 L543 22 L537 27" stroke="#C81E1E" stroke-width="1.8" fill="none" stroke-linecap="round"/>

        <rect x="548" y="4" width="150" height="36" rx="7" fill="#1E1915"/>
        <text x="562" y="19" font-family="JetBrains Mono" font-size="8.5" font-weight="700" fill="#FDBA74">TAHAP 04</text>
        <text x="562" y="32" font-family="Bricolage Grotesque" font-size="10.5" font-weight="800" fill="#FFFFFF">Masuk Keranjang</text>
      </svg>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.6mm;font-size:9.6pt;color:#1E1915;">Pengelompokan ${MENU_ITEMS.length} Item Menu</h3>
        <ul class="clean-list">
          <li><strong>Ayam Geprek (${ayamCount} varian):</strong> Mozza, Lombok Ijo, Pedas Nagih, Matah, Saus Keju, Korek, hingga Bakar Madu.</li>
          <li><strong>Paket Duo &amp; Hemat (${paketCount} paket):</strong> Paket berdua, Paket Spesial, Paket Dower, serta Paket Pelajar bersyarat KTM.</li>
          <li><strong>Olahan &amp; Add-ons (${olahanCount} item):</strong> Katsu, karage, dimsum kukus, kulit-tahu, telur dadar geprek, dan mie geprek.</li>
          <li><strong>Minuman (${minumanCount} item):</strong> Es Teh, Le Minerale, Lemon Tea, Es Jeruk, Milo, Teh Tarik, Kopi Aren &amp; Es Mbok Sri.</li>
        </ul>
      </div>

      <div>
        <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.6pt;color:#1E1915;">Skala Resmi Level Kepedasan (0–5)</h3>
        <table class="book-table">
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
  ${renderRunningFooter('Bab 2 · Katalog & Panduan Level Pedas')}
</section>

<!-- ==================== HALAMAN 6: SLIDE TAMBAHAN — ETALASE HIDANGAN ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 3 · Etalase Sajian & Paket Unggulan', 6, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Slide Visual 03 · Ragam Hidangan &amp; Minuman</p>
        <h2 class="chapter-title">Etalase <span class="accent">Sajian Populer</span> &amp; Pelengkap</h2>
      </div>
      <span class="chapter-numeral">03</span>
    </div>

    <p style="font-size:8.4pt;color:#5B5149;">
      Selain varian utama di halaman pembuka katalog, website menampilkan sajian panggang, paket hemat pelajar, olahan fillet tanpa tulang, pendamping ekonomis, serta minuman pereda pedas berikut ini.
    </p>

    <div class="grid-3">
      ${showcaseDishes
        .map(
          (dish) => `
      <article class="dish-card">
        <img src="${dish.img}" alt="${escapeHtml(dish.name)}" />
        <div class="dish-card-body">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
            <span class="font-mono" style="font-size:6.4pt;font-weight:700;color:#EA580C;">${escapeHtml(dish.tag)}</span>
            <span class="font-mono" style="font-size:7.5pt;font-weight:700;color:#C81E1E;">${escapeHtml(dish.price)}</span>
          </div>
          <div class="font-display" style="font-size:9.1pt;font-weight:800;color:#1E1915;line-height:1.18;">${escapeHtml(dish.name)}</div>
          <p style="font-size:7.3pt;color:#5B5149;line-height:1.36;">${escapeHtml(dish.desc)}</p>
        </div>
      </article>`
        )
        .join('')}
    </div>

    <div class="editorial-note">
      <div class="en-icon">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
      </div>
      <div>
        <span class="en-title">Kustomisasi Porsi &amp; Potongan Ayam Saat Pemesanan</span>
        Jendela kustomisasi mengizinkan pelanggan memilih bagian potongan ayam (Dada / Paha Atas / Paha Bawah), ekstra keju parut atau telur, serta catatan dapur khusus tanpa cabai bagi anak-anak.
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 3 · Etalase Foto Hidangan Asli')}
</section>

<!-- ==================== HALAMAN 7: CHECKOUT, PILIHAN NASI & PEMBAYARAN ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 4 · Keranjang & Pembayaran Digital', 7, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Khusus 04 · Alur Checkout &amp; Transaksi</p>
        <h2 class="chapter-title">Keranjang, <span class="accent">Pilihan Nasi</span> &amp; Pembayaran</h2>
      </div>
      <span class="chapter-numeral">04</span>
    </div>

    ${renderBrowserShot(
      assets.shotCheckoutQrisDataUri,
      'geprek-aja.wonogiri/#/menu · Modal QRIS Resmi GEPREK AJA',
      'GAMBAR 4.1',
      'Jendela pembayaran QRIS Standar Nasional (NMID ID1026565859703), batas waktu 15 menit, simpan QR, dan konfirmasi bukti.',
      102
    )}

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.6pt;color:#166534;">Opsi Nasi Pendamping di Keranjang</h3>
        <div class="grid-2" style="gap:2.5mm;margin-bottom:2mm;">
          <div style="border:0.6pt solid #E2D5C2;border-radius:2mm;overflow:hidden;background:#FAF7F2;">
            <img src="${assets.ricePutihDataUri}" alt="Nasi Putih Pulen Hangat" style="width:100%;height:24mm;object-fit:cover;display:block;" />
            <div style="padding:1.2mm 2mm;font-size:7.2pt;"><strong>Nasi Putih Pulen</strong> · <span style="color:#166534;font-weight:700;">Termasuk</span></div>
          </div>
          <div style="border:0.6pt solid #E2D5C2;border-radius:2mm;overflow:hidden;background:#FAF7F2;">
            <img src="${assets.riceDaunJerukDataUri}" alt="Nasi Daun Jeruk Wangi" style="width:100%;height:24mm;object-fit:cover;display:block;" />
            <div style="padding:1.2mm 2mm;font-size:7.2pt;"><strong>Nasi Daun Jeruk</strong> · <span style="color:#EA580C;font-weight:700;">+Rp 3.000</span></div>
          </div>
        </div>
        <p style="font-size:7.8pt;color:#5B5149;">
          Tersedia tiga jenis layanan: <strong>Ambil Sendiri</strong> (Gratis), <strong>Makan di Sini</strong> (Gratis), atau <strong>Antar Kurir</strong> (+Rp 8.000 flat area sekitar outlet).
        </p>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.6pt;color:#1E1915;">4 Jalur Pembayaran Resmi</h3>
        <table class="book-table">
          <thead>
            <tr><th>Saluran</th><th>Nomor &amp; Cara Verifikasi</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>QRIS Nasional</strong></td><td>Scan QR merchant <span class="font-mono">ID1026565859703</span> a.n. GEPREK AJA.</td></tr>
            <tr><td><strong>E-Wallet</strong></td><td>GoPay / OVO / DANA / ShopeePay tujuan <span class="font-mono">0838-2184-6574</span>.</td></tr>
            <tr><td><strong>Virtual Account</strong></td><td>Seluruh bank (BCA, Mandiri, BRI, BNI) memakai nomor <span class="font-mono" style="color:#C81E1E;font-weight:700;">083821846574</span>.</td></tr>
            <tr><td><strong>Bayar Kasir</strong></td><td>Terbitkan kode pesanan <span class="font-mono">GPA-YYMMDD-XXXX</span> ber-barcode untuk dibayar tunai.</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 4 · Panduan Keranjang & Transaksi Digital')}
</section>

<!-- ==================== HALAMAN 8: GALERI & PROMO (#/promo) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 5 · Halaman Galeri & Promo (#/promo)', 8, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Khusus 05 · Video Kedua &amp; Promo (#/promo)</p>
        <h2 class="chapter-title">Galeri <span class="accent">Video Kedua</span> &amp; Promo Hemat</h2>
      </div>
      <span class="chapter-numeral">05</span>
    </div>

    ${renderBrowserShot(
      assets.shotPromoVideoDataUri,
      'geprek-aja.wonogiri/#/promo · Pemutar Video HD Kedua',
      'GAMBAR 5.1',
      'Pemutar Video HD kedua di halaman Galeri (Chicken Katsu, Karage & Dimsum Kukus) dengan tombol pesan langsung.',
      88
    )}

    <div>
      <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.3pt;color:#1E1915;">Tiga Menu Sajian Utama dalam Video Galeri</h3>
      <div class="grid-3" style="gap:2.6mm;">
        <div class="photo-tile" style="height:26mm;">
          <img src="${assets.promoMatahDataUri}" alt="Geprek Sambal Matah" />
          <div class="photo-scrim-caption" style="font-size:7pt;padding:3mm 2.2mm 1.5mm;">Geprek Sambal Matah · Rp 24.000</div>
        </div>
        <div class="photo-tile" style="height:26mm;">
          <img src="${assets.promoKejuDataUri}" alt="Geprek Saus Keju" />
          <div class="photo-scrim-caption" style="font-size:7pt;padding:3mm 2.2mm 1.5mm;">Geprek Saus Keju · Rp 25.000</div>
        </div>
        <div class="photo-tile" style="height:26mm;">
          <img src="${assets.promoKorekDataUri}" alt="Geprek Sambal Korek" />
          <div class="photo-scrim-caption" style="font-size:7pt;padding:3mm 2.2mm 1.5mm;">Geprek Sambal Korek · Rp 22.000</div>
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.6mm;font-size:9.5pt;color:#EA580C;">Fitur Galeri Foto &amp; Video</h3>
        <ul class="clean-list">
          <li><strong>Video Berbeda per Halaman:</strong> Video di Galeri menampilkan ragam olahan Katsu, Karage, Dimsum &amp; Ayam Keju Bites (berbeda dari Video Beranda).</li>
          <li><strong>Dokumentasi Dapur:</strong> Memperlihatkan proses goreng suhu terkontrol, pengulekan cobek batu, dan pengemasan higienis.</li>
        </ul>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.6mm;font-size:9.5pt;color:#166534;">Paket Promo Bundling Hari Ini</h3>
        <div style="display:flex;flex-direction:column;gap:1.5mm;">
          <div class="step-item">
            <span class="step-num">A</span>
            <div style="font-size:7.7pt;"><strong>Pedas Nagih + Lemon Tea:</strong> Hemat Rp 4.000 menjadi Rp 26.000.</div>
          </div>
          <div class="step-item">
            <span class="step-num ember">B</span>
            <div style="font-size:7.7pt;"><strong>Mozza Torch + Es Jeruk:</strong> Hemat Rp 4.000 menjadi Rp 30.000.</div>
          </div>
          <div class="step-item">
            <span class="step-num green">C</span>
            <div style="font-size:7.7pt;"><strong>Paket Ramah Anak + Milo:</strong> Karage + Dimsum menjadi Rp 36.000.</div>
          </div>
        </div>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 5 · Dokumentasi Galeri Foto, Video & Promo')}
</section>

<!-- ==================== HALAMAN 9: NASI KOTAK ROMBONGAN (#/promo · Nasi Box) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 6 · Layanan Nasi Kotak Rombongan', 9, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Khusus 06 · Pesanan Acara &amp; Rombongan</p>
        <h2 class="chapter-title">Kemasan <span class="accent">Nasi Kotak</span> &amp; Kalkulator Acara</h2>
      </div>
      <span class="chapter-numeral">06</span>
    </div>

    ${renderBrowserShot(
      assets.shotNasiBoxDataUri,
      'geprek-aja.wonogiri/#/promo · Kalkulator Nasi Kotak',
      'GAMBAR 6.1',
      'Etalase kemasan box kraft, paper bowl, isi nasi bungkus food-grade, dan kalkulator estimasi harga acara.',
      84
    )}

    <div class="grid-2" style="gap:2.8mm;">
      <div class="photo-tile" style="height:29mm;">
        <img src="${assets.boxWadahDataUri}" alt="Kemasan Box Kraft Food-Grade & Paper Bowl Geprek Aja" />
        <div class="photo-scrim-caption" style="font-size:7.1pt;padding:3mm 2.4mm 1.5mm;">Wadah Kraft Kokoh, Segel Rapi &amp; Cup Sambal Terpisah</div>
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
            <tr><th>Pilihan Paket Box</th><th>Harga</th><th>Ketentuan Diskon</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Box Geprek Hemat</strong></td><td class="font-mono">Rp 20.000</td><td>Minimal 10 box (Harga normal)</td></tr>
            <tr><td><strong>Box Mozza / Matah</strong></td><td class="font-mono">Rp 25.000</td><td><strong>50–99 box: Diskon otomatis 5%</strong></td></tr>
            <tr><td><strong>Box Komplit + Minum</strong></td><td class="font-mono">Rp 28.000</td><td><strong>100–500 box: Diskon otomatis 10%</strong></td></tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.6mm;font-size:9.5pt;color:#C81E1E;">Alur Simulasi Pesanan Acara</h3>
        <ul class="clean-list">
          <li><strong>Isi Jumlah &amp; Minuman:</strong> Pilih cepat <em>20/30/50/100 box</em> atau ketik manual (maks. 500 box), plus pilihan air mineral/es teh.</li>
          <li><strong>Cabang &amp; Jadwal Masak:</strong> Tentukan dapur penyiapan serta jam ambil agar ayam tiba dalam kondisi hangat renyah.</li>
          <li><strong>Kirim ke Admin Acara:</strong> Total hemat &amp; rincian langsung tersusun rapi untuk dikirim lewat WhatsApp resmi.</li>
        </ul>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 6 · Kemasan & Pemesanan Nasi Kotak Acara')}
</section>

<!-- ==================== HALAMAN 10: RESERVASI MEJA (#/reservasi) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 7 · Halaman Reservasi Meja (#/reservasi)', 10, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Khusus 07 · Pemesanan Tempat (#/reservasi)</p>
        <h2 class="chapter-title">Halaman <span class="accent">Reservasi Meja</span> &amp; Acara</h2>
      </div>
      <span class="chapter-numeral">07</span>
    </div>

    ${renderBrowserShot(
      assets.shotReservasiDataUri,
      'geprek-aja.wonogiri/#/reservasi',
      'GAMBAR 7.1',
      'Formulir Reservasi Meja lengkap dengan pilihan cabang, slot jam kunjungan, jumlah tamu, dan preferensi area duduk.',
      96
    )}

    <div class="grid-4" style="gap:2.2mm;">
      <div class="card" style="padding:2.1mm 2.4mm;text-align:center;">
        <div class="font-mono" style="font-size:6.5pt;color:#C81E1E;font-weight:700;">ZONA 01</div>
        <div class="font-display" style="font-size:8.2pt;font-weight:800;margin-top:0.5mm;">Keluarga + Anak</div>
        <div style="font-size:6.9pt;color:#5B5149;margin-top:0.4mm;">Dilengkapi high chair kayu</div>
      </div>
      <div class="card" style="padding:2.1mm 2.4mm;text-align:center;">
        <div class="font-mono" style="font-size:6.5pt;color:#166534;font-weight:700;">ZONA 02</div>
        <div class="font-display" style="font-size:8.2pt;font-weight:800;margin-top:0.5mm;">Sofa Booth AC</div>
        <div style="font-size:6.9pt;color:#5B5149;margin-top:0.4mm;">Sejuk, colokan &amp; Wi-Fi</div>
      </div>
      <div class="card" style="padding:2.1mm 2.4mm;text-align:center;">
        <div class="font-mono" style="font-size:6.5pt;color:#EA580C;font-weight:700;">ZONA 03</div>
        <div class="font-display" style="font-size:8.2pt;font-weight:800;margin-top:0.5mm;">Meja Rombongan</div>
        <div style="font-size:6.9pt;color:#5B5149;margin-top:0.4mm;">Gabungan hingga 60 tamu</div>
      </div>
      <div class="card" style="padding:2.1mm 2.4mm;text-align:center;">
        <div class="font-mono" style="font-size:6.5pt;color:#1E1915;font-weight:700;">ZONA 04</div>
        <div class="font-display" style="font-size:8.2pt;font-weight:800;margin-top:0.5mm;">Dekat Musholla</div>
        <div style="font-size:6.9pt;color:#5B5149;margin-top:0.4mm;">Akses mudah lansia &amp; wudhu</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.6mm;font-size:9.5pt;color:#166534;">Panduan Mengisi Formulir Booking</h3>
        <div style="display:flex;flex-direction:column;gap:1.5mm;">
          <div class="step-item">
            <span class="step-num green">1</span>
            <div style="font-size:7.9pt;"><strong>Data Kunjungan:</strong> Pilih cabang tujuan, tanggal kedatangan (minimal hari ini), slot jam 11:00–20:30 WIB, dan jumlah tamu 1–60 orang.</div>
          </div>
          <div class="step-item">
            <span class="step-num">2</span>
            <div style="font-size:7.9pt;"><strong>Catatan Pre-Order:</strong> Tuliskan permintaan kursi bayi atau daftar hidangan awal agar disajikan tepat waktu saat tamu tiba.</div>
          </div>
        </div>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.6mm;font-size:9.5pt;color:#C81E1E;">Aturan Tempat &amp; Kode Booking</h3>
        <ul class="clean-list">
          <li><strong>Gratis Tanpa DP (&lt;10 Orang):</strong> Reservasi keluarga kecil bebas uang muka dengan toleransi keterlambatan 20 menit.</li>
          <li><strong>Kode Unik &amp; Riwayat Browser:</strong> Sistem menerbitkan kode <span class="font-mono">RSV-MMDD-XXXX</span> dan menyimpannya otomatis di riwayat tamu.</li>
          <li><strong>Konfirmasi Cabang:</strong> Pengelola outlet menyiapkan penanda meja sebelum jam kedatangan sesuai slot pilihan.</li>
        </ul>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 7 · Dokumentasi Reservasi Meja Outlet')}
</section>

<!-- ==================== HALAMAN 11: SLIDE TAMBAHAN — FASILITAS DINE-IN ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 8 · Pengalaman Dine-In & Fasilitas Outlet', 11, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Slide Visual 08 · Kenyamanan Ruang Makan &amp; Keluarga</p>
        <h2 class="chapter-title">Fasilitas <span class="accent">Ramah Keluarga</span> &amp; Standar Mutu</h2>
      </div>
      <span class="chapter-numeral">08</span>
    </div>

    <p style="font-size:8.4pt;color:#5B5149;">
      Selain kemudahan pemesanan daring, seluruh cabang Geprek Aja dilengkapi fasilitas fisik yang menunjang kenyamanan bersantap bersama anak-anak, orang tua, maupun rekan kerja.
    </p>

    <div class="grid-2">
      ${facilityCards
        .map(
          (f, idx) => `
      <article class="facility-card">
        <div class="facility-card-img-wrap">
          <img src="${f.img}" alt="${escapeHtml(f.title)}" />
          <span class="facility-corner-num">0${idx + 1}</span>
        </div>
        <div class="facility-card-body">
          <div class="font-mono" style="font-size:6.7pt;font-weight:700;color:#166534;margin-bottom:0.5mm;">${escapeHtml(f.badge)}</div>
          <div class="font-display" style="font-size:9.5pt;font-weight:800;color:#1E1915;margin-bottom:0.6mm;">${escapeHtml(f.title)}</div>
          <p style="font-size:7.7pt;color:#5B5149;line-height:1.38;">${escapeHtml(f.desc)}</p>
        </div>
      </article>`
        )
        .join('')}
    </div>

    <div class="editorial-note green">
      <div class="en-icon">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
      </div>
      <div>
        <span class="en-title">Komitmen Kebersihan &amp; Kenyamanan Outlet</span>
        Minyak penggorengan diganti berkala sesuai jadwal kontrol dapur harian, meja makan dan <em>high chair</em> disanitasi setiap pergantian tamu, serta area parkir motor dan mobil dijaga agar akses masuk-keluar tetap leluasa.
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 8 · Fasilitas Fisik & Standar Pelayanan Outlet')}
</section>

<!-- ==================== HALAMAN 12: LOKASI CABANG (#/lokasi) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 9 · Halaman Lokasi Cabang (#/lokasi)', 12, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Khusus 09 · Peta Satelit &amp; Alamat (#/lokasi)</p>
        <h2 class="chapter-title">Halaman <span class="accent">Lokasi</span> 3 Cabang Wonogiri</h2>
      </div>
      <span class="chapter-numeral">09</span>
    </div>

    ${renderBrowserShot(
      assets.shotLokasiDataUri,
      'geprek-aja.wonogiri/#/lokasi',
      'GAMBAR 9.1',
      'Peta satelit Google Maps interaktif menampilkan citra udara Wonogiri, pin lokasi cabang, mode peta & tombol rute.',
      95
    )}

    <div>
      <h3 class="font-display" style="margin:0 0 1.2mm;font-size:9.5pt;color:#1E1915;">Direktori Resmi 3 Outlet Kabupaten Wonogiri</h3>
      <table class="book-table" style="font-size:7.2pt;">
        <thead>
          <tr><th style="padding:1.3mm 2mm;">Cabang</th><th style="padding:1.3mm 2mm;">Alamat &amp; Patokan Lokasi</th><th style="padding:1.3mm 2mm;">Jam Buka</th><th style="padding:1.3mm 2mm;">Layanan Tersedia</th></tr>
        </thead>
        <tbody>
          ${OUTLETS.map(
            (o) => `
          <tr>
            <td style="padding:1.2mm 2mm;"><strong>${escapeHtml(o.name)}</strong><br /><span style="font-size:6.8pt;color:#5B5149;">${escapeHtml(o.district)}</span></td>
            <td style="padding:1.2mm 2mm;">${escapeHtml(o.address)}<br /><span style="font-size:6.8pt;color:#166534;">Patokan: ${escapeHtml(o.landmarks.join(' · '))}</span></td>
            <td class="font-mono" style="padding:1.2mm 2mm;white-space:nowrap;">${escapeHtml(o.hours)}</td>
            <td style="padding:1.2mm 2mm;">${escapeHtml(o.amenities.join(', '))}<br /><span style="font-size:6.8pt;color:#EA580C;">Google Maps · ShopeeFood · GrabFood</span></td>
          </tr>`
          ).join('')}
        </tbody>
      </table>
    </div>

    <div class="editorial-note green">
      <div class="en-icon">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
      </div>
      <div>
        <span class="en-title">Fitur Peta Satelit &amp; Kunci Cabang di Keranjang</span>
        Pengunjung dapat beralih antar tampilan <em>Satelit + Label</em>, <em>Satelit Murni</em>, <em>Peta Jalan</em>, <em>Medan</em>, atau <em>Lihat Semua Cabang</em> serta menekan <strong>“Pesan di Outlet Ini”</strong> untuk mengunci dapur cabang tujuan.
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 9 · Direktori Lokasi & Peta Cabang')}
</section>

<!-- ==================== HALAMAN 13: CONTACT US & CUSTOMER SERVICE (#/contact) ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 10 · Contact Us & Customer Service (#/contact)', 13, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Lembar Khusus 10 · Layanan Pelanggan (#/contact)</p>
        <h2 class="chapter-title">Contact Us, <span class="accent">Komplain Servis</span> &amp; CS</h2>
      </div>
      <span class="chapter-numeral">10</span>
    </div>

    ${renderBrowserShot(
      assets.shotContactDataUri,
      'geprek-aja.wonogiri/#/contact',
      'GAMBAR 10.1',
      'Formulir Customer Service menampilkan 4 tab kategori servis, checklist centang keluhan beragam, rating & kontak resmi.',
      96
    )}

    <div class="svg-diagram-box" style="padding:1.8mm 3mm;">
      <svg viewBox="0 0 700 40" width="100%" height="auto" role="img" aria-label="Alur Pengajuan Tiket Komplain Customer Service">
        <rect x="2" y="3" width="160" height="34" rx="6" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.1"/>
        <text x="14" y="17" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#C81E1E">1. PILIH SERVIS</text>
        <text x="14" y="29" font-family="Plus Jakarta Sans" font-size="9.2" font-weight="600" fill="#1E1915">4 Area Layanan Outlet</text>
        <path d="M167 20 H182 M177 15 L183 20 L177 25" stroke="#C81E1E" stroke-width="1.6" fill="none"/>

        <rect x="187" y="3" width="160" height="34" rx="6" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.1"/>
        <text x="199" y="17" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#EA580C">2. CENTANG POIN</text>
        <text x="199" y="29" font-family="Plus Jakarta Sans" font-size="9.2" font-weight="600" fill="#1E1915">Pilih Beberapa Keluhan</text>
        <path d="M352 20 H367 M362 15 L368 20 L362 25" stroke="#C81E1E" stroke-width="1.6" fill="none"/>

        <rect x="372" y="3" width="155" height="34" rx="6" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.1"/>
        <text x="384" y="17" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#166534">3. TERBIT TIKET</text>
        <text x="384" y="29" font-family="Plus Jakarta Sans" font-size="9.2" font-weight="600" fill="#1E1915">Kode CS-MMDD-XXXX</text>
        <path d="M532 20 H547 M542 15 L548 20 L542 25" stroke="#C81E1E" stroke-width="1.6" fill="none"/>

        <rect x="552" y="3" width="146" height="34" rx="6" fill="#1E1915"/>
        <text x="564" y="17" font-family="JetBrains Mono" font-size="8" font-weight="700" fill="#FDBA74">4. SOLUSI 1×24 JAM</text>
        <text x="564" y="29" font-family="Plus Jakarta Sans" font-size="9.2" font-weight="600" fill="#FFFFFF">Ditindaklanjuti Manager</text>
      </svg>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.5mm;font-size:9.5pt;color:#C81E1E;">Daftar Centang Komplain Per Servis</h3>
        <ul class="clean-list">
          <li><strong>1. Servis Kasir &amp; Pramusaji:</strong> Kasir tidak sopan/ketus, salah hitung kembalian, lupa struk, hingga pramusaji lambat.</li>
          <li><strong>2. Kualitas Ayam, Sambal &amp; Minum:</strong> Ayam tidak layak konsumsi (berbau/kurang matang), keras/dingin, sambal tertukar.</li>
          <li><strong>3. Ketepatan &amp; Antrean:</strong> Pesanan kurang lengkap, antrean terlalu lama, wadah bocor, atau catatan dapur terlewat.</li>
          <li><strong>4. Kebersihan &amp; Pembayaran:</strong> Meja/kursi anak kotor, area ibadah kurang rapi, maupun kendala scan QRIS/VA.</li>
        </ul>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.5mm;font-size:9.5pt;color:#1E1915;">Saluran Resmi &amp; Media Sosial Geprek Aja</h3>
        <table class="book-table" style="margin-bottom:1.6mm;">
          <tbody>
            <tr><td><strong>Nomor Tiket CS</strong></td><td class="font-mono" style="color:#166534;font-weight:700;">CS-MMDD-XXXX (Garansi 1×24 Jam)</td></tr>
            <tr><td><strong>WhatsApp Resmi</strong></td><td class="font-mono">0838-2184-6574 (09:00–22:00 WIB)</td></tr>
            <tr><td><strong>Instagram</strong></td><td style="color:#C81E1E;font-weight:700;">@geprek_aja.id</td></tr>
            <tr><td><strong>TikTok</strong></td><td style="font-weight:700;">@geprek_aja</td></tr>
          </tbody>
        </table>
        <p style="font-size:7.6pt;color:#5B5149;">
          Seluruh poin keluhan yang dicentang lintas servis otomatis tersusun dalam ringkasan tiket serta pesan WhatsApp CS, dilengkapi panel Tanya Jawab (FAQ) di bawah halaman.
        </p>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 10 · Panduan Pengaduan Pelanggan & Kontak Resmi')}
</section>

<!-- ==================== HALAMAN 14: MODE OFFLINE, SOP KASIR & TROUBLESHOOTING ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 11 · Mode Offline, SOP Kasir & Troubleshooting', 14, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Bab 11 · Operasional Luring &amp; Penanganan Kendala</p>
        <h2 class="chapter-title">Akses <span class="accent">Offline HTML</span> &amp; SOP Kasir</h2>
      </div>
      <span class="chapter-numeral">11</span>
    </div>

    <div class="grid-2" style="gap:3mm;">
      <div class="photo-tile" style="height:35mm;">
        <img src="${assets.offlinePackagingMenuDataUri}" alt="Standar pengemasan pesanan takeaway di meja kasir" />
        <div class="photo-scrim-caption" style="font-size:7.2pt;padding:3.5mm 2.6mm 1.7mm;">Verifikasi Kesesuaian Item &amp; Kemasan Sebelum Diserahkan</div>
      </div>
      <div class="photo-tile" style="height:35mm;">
        <img src="${assets.offlinePaketSpesialDataUri}" alt="Paket Spesial Ayam Geprek Siap Saji" />
        <div class="photo-scrim-caption" style="font-size:7.2pt;padding:3.5mm 2.6mm 1.7mm;">Pemeriksaan Kualitas Porsi Paket Spesial &amp; Kelengkapan Pelengkap</div>
      </div>
    </div>

    <div class="svg-diagram-box" style="padding:2.2mm 3mm;">
      <svg viewBox="0 0 700 48" width="100%" height="auto" role="img" aria-label="Diagram Alur Operasional Kasir dan Verifikasi Kode">
        <rect x="2" y="4" width="212" height="40" rx="7" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.2"/>
        <text x="16" y="19" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#166534">LANGKAH 1 · VALIDASI BERKAS</text>
        <text x="16" y="34" font-family="Plus Jakarta Sans" font-size="9.4" font-weight="700" fill="#1E1915">Cek Kode GPA / KTM / Bukti QRIS</text>
        <path d="M220 24 H238 M233 19 L239 24 L233 29" stroke="#1E1915" stroke-width="1.8" fill="none"/>

        <rect x="244" y="4" width="212" height="40" rx="7" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.2"/>
        <text x="258" y="19" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#EA580C">LANGKAH 2 · ANTREAN DAPUR</text>
        <text x="258" y="34" font-family="Plus Jakarta Sans" font-size="9.4" font-weight="700" fill="#1E1915">Cetak Level Pedas &amp; Jenis Nasi</text>
        <path d="M462 24 H480 M475 19 L481 24 L475 29" stroke="#1E1915" stroke-width="1.8" fill="none"/>

        <rect x="486" y="4" width="212" height="40" rx="7" fill="#1E1915"/>
        <text x="500" y="19" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#FDBA74">LANGKAH 3 · SERAH TERIMA</text>
        <text x="500" y="34" font-family="Plus Jakarta Sans" font-size="9.4" font-weight="700" fill="#FFFFFF">Sajikan Hangat &amp; Ramah di Meja</text>
      </svg>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.5mm;font-size:9.5pt;color:#166534;">Struktur 6 Berkas Offline Mandiri</h3>
        <p style="font-size:7.6pt;color:#5B5149;margin-bottom:1.6mm;">
          Direktori <span class="font-mono">offline-html/</span> menyimpan halaman statis bergambar tertanam untuk dibuka di perangkat kasir meski tanpa internet:
        </p>
        <table class="book-table">
          <thead>
            <tr><th>Berkas HTML Luring</th><th>Halaman Tujuan</th></tr>
          </thead>
          <tbody>
            <tr><td class="font-mono">offline-html/beranda/index.html</td><td>Halaman Beranda</td></tr>
            <tr><td class="font-mono">offline-html/menu/index.html</td><td>Katalog Menu &amp; Checkout</td></tr>
            <tr><td class="font-mono">offline-html/promo/index.html</td><td>Galeri, Promo &amp; Nasi Box</td></tr>
            <tr><td class="font-mono">offline-html/reservasi/index.html</td><td>Booking Meja</td></tr>
            <tr><td class="font-mono">offline-html/lokasi/index.html</td><td>Lokasi Cabang</td></tr>
            <tr><td class="font-mono">offline-html/contact/index.html</td><td>Contact Us &amp; Checklist CS</td></tr>
          </tbody>
        </table>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.5mm;font-size:9.5pt;color:#C81E1E;">Solusi Kendala Umum Pengguna</h3>
        <ul class="clean-list">
          <li><strong>Keranjang masih kosong:</strong> Tekan tombol <em>Tambah ke Keranjang</em> setelah memilih level pedas sebelum membuka laci keranjang.</li>
          <li><strong>Gagal mengirim komplain:</strong> Pastikan minimal satu kotak centang keluhan servis aktif serta uraian pesan minimal 8 huruf.</li>
          <li><strong>Diskon nasi box belum muncul:</strong> Potongan harga diterapkan otomatis pada kelipatan 50 kotak dan 100 kotak di kolom jumlah.</li>
          <li><strong>Aset offline tidak tampil:</strong> Buka berkas <span class="font-mono">index.html</span> langsung dari dalam folder aslinya tanpa memisahkannya.</li>
        </ul>
      </div>
    </div>

    <div class="editorial-note">
      <div class="en-icon">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
      </div>
      <div>
        <span class="en-title">Prosedur Standar Operasional (SOP) Kasir Cabang</span>
        1) Periksa keaslian Kartu Pelajar/KTM sebelum memproses Paket Pelajar. 2) Cocokkan kode booking <span class="font-mono">GPA-...</span> dan tangkapan bukti QRIS/VA sebelum mencetak antrean dapur. 3) Tindak lanjuti tiket keluhan CS bersama Manager Shift maksimal 1×24 jam.
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 11 · Mode Luring & Prosedur Operasional Kasir')}
</section>

<!-- ==================== HALAMAN 15: SLIDE TAMBAHAN — ARSITEKTUR & FITUR TEKNIS ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab 12 · Arsitektur Sistem & Spesifikasi Teknis', 15, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Slide Teknis 12 · Ringkasan Rekayasa Perangkat Lunak</p>
        <h2 class="chapter-title">Arsitektur <span class="accent">Sistem</span> &amp; Modul Katalog</h2>
      </div>
      <span class="chapter-numeral">12</span>
    </div>

    <div class="svg-diagram-box">
      <div class="font-mono" style="font-size:7pt;font-weight:700;color:#EA580C;margin-bottom:1.4mm;">BLUEPRINT ARSITEKTUR APLIKASI GEPREK AJA</div>
      <svg viewBox="0 0 700 84" width="100%" height="auto" role="img" aria-label="Blueprint Arsitektur Website Geprek Aja">
        <!-- Layer 1 -->
        <rect x="4" y="6" width="196" height="72" rx="8" fill="#FAF7F2" stroke="#D9C9B3" stroke-width="1.2"/>
        <text x="18" y="25" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#C81E1E">LAPISAN ANTARMUKA</text>
        <text x="18" y="42" font-family="Bricolage Grotesque" font-size="11.5" font-weight="800" fill="#1E1915">React SPA · 6 Rute</text>
        <text x="18" y="57" font-family="Plus Jakarta Sans" font-size="8.5" fill="#5B5149">Beranda · Menu · Promo</text>
        <text x="18" y="69" font-family="Plus Jakarta Sans" font-size="8.5" fill="#5B5149">Reservasi · Lokasi · CS</text>

        <path d="M206 42 H234 M228 36 L235 42 L228 48" stroke="#C81E1E" stroke-width="2" fill="none" stroke-linecap="round"/>

        <!-- Layer 2 -->
        <rect x="242" y="6" width="212" height="72" rx="8" fill="#1E1915"/>
        <text x="256" y="25" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#FDBA74">MESIN LOGIKA TERUJI</text>
        <text x="256" y="42" font-family="Bricolage Grotesque" font-size="11.5" font-weight="800" fill="#FFFFFF">5 Modul TypeScript</text>
        <text x="256" y="57" font-family="JetBrains Mono" font-size="8" fill="#E5D9C8">orderLogic · feedbackLogic</text>
        <text x="256" y="69" font-family="JetBrains Mono" font-size="8" fill="#E5D9C8">promo · reservation · offline</text>

        <path d="M460 42 H488 M482 36 L489 42 L482 48" stroke="#166534" stroke-width="2" fill="none" stroke-linecap="round"/>

        <!-- Layer 3 -->
        <rect x="496" y="6" width="200" height="72" rx="8" fill="#ECFDF5" stroke="#86EFAC" stroke-width="1.2"/>
        <text x="510" y="25" font-family="JetBrains Mono" font-size="8.2" font-weight="700" fill="#166534">INTEGRASI EKOSISTEM</text>
        <text x="510" y="42" font-family="Bricolage Grotesque" font-size="11.5" font-weight="800" fill="#1E1915">Standar Transaksi</text>
        <text x="510" y="57" font-family="Plus Jakarta Sans" font-size="8.5" fill="#1E1915">QRIS EMVCo &amp; Code-39</text>
        <text x="510" y="69" font-family="Plus Jakarta Sans" font-size="8.5" fill="#1E1915">Google Maps · WhatsApp CS</text>
      </svg>
    </div>

    <div class="card-warm">
      <h3 class="font-display" style="margin:0 0 1.5mm;font-size:9.5pt;color:#1E1915;">Matriks Modul Sistem Website Geprek Aja</h3>
      <table class="book-table">
        <thead>
          <tr><th>Modul Logika</th><th>Peran Fungsional</th><th>Hasil Verifikasi</th></tr>
        </thead>
        <tbody>
          <tr><td><span class="font-mono">orderLogic.ts</span></td><td>Perhitungan harga satuan, varian pedas, biaya kurir, kode GPA &amp; QRIS EMVCo</td><td>Lulus uji unit otomatis</td></tr>
          <tr><td><span class="font-mono">feedbackLogic.ts</span></td><td>Pengelompokan 4 kategori servis centang keluhan &amp; format pesan WhatsApp CS</td><td>Validasi form &amp; URL aktif</td></tr>
          <tr><td><span class="font-mono">promoLogic.ts</span></td><td>Paket bundling promo &amp; kalkulator diskon bertingkat nasi box acara</td><td>Kalkulasi real-time akurat</td></tr>
          <tr><td><span class="font-mono">reservationLogic.ts</span></td><td>Validasi tanggal kedatangan, kapasitas tamu &amp; penyimpanan riwayat lokal</td><td>Kode RSV deterministik</td></tr>
          <tr><td><span class="font-mono">offlineHtmlBuilder.ts</span></td><td>Kompilasi 6 halaman statis mandiri lengkap gambar &amp; gaya tertanam</td><td>Siap dipakai tanpa internet</td></tr>
        </tbody>
      </table>
    </div>

    <div>
      <h3 class="font-display" style="margin:0 0 1.4mm;font-size:9.3pt;color:#1E1915;">Ragam Menu Olahan &amp; Minuman Modern pada Katalog</h3>
      <div class="grid-3" style="gap:2.6mm;">
        <div class="photo-tile" style="height:26mm;">
          <img src="${assets.techKarageDataUri}" alt="Ayam Karage Krispi" />
          <div class="photo-scrim-caption" style="font-size:7pt;padding:3mm 2.2mm 1.4mm;">Ayam Karage Fillet · Rp 16.000</div>
        </div>
        <div class="photo-tile" style="height:26mm;">
          <img src="${assets.techDimsumDataUri}" alt="Dimsum Ayam Kukus" />
          <div class="photo-scrim-caption" style="font-size:7pt;padding:3mm 2.2mm 1.4mm;">Dimsum Ayam Kukus · Rp 15.000</div>
        </div>
        <div class="photo-tile" style="height:26mm;">
          <img src="${assets.techKopiSusuDataUri}" alt="Es Kopi Gula Aren" />
          <div class="photo-scrim-caption" style="font-size:7pt;padding:3mm 2.2mm 1.4mm;">Es Kopi Gula Aren · Rp 13.000</div>
        </div>
      </div>
    </div>

    <div class="editorial-note green">
      <div class="en-icon">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
      </div>
      <div>
        <span class="en-title">Kebijakan Kerahasiaan Dokumen Manual Book</span>
        Sesuai permintaan pemilik sistem, berkas Manual Book PDF ini dikelola terpisah sebagai dokumentasi privat bagi pengelola dan tidak ditautkan di halaman publik website.
      </div>
    </div>
  </main>
  ${renderRunningFooter('Bab 12 · Ringkasan Arsitektur & Rekayasa Sistem')}
</section>

<!-- ==================== HALAMAN 16: SALAM PENUTUP & KOLOFON RESMI ==================== -->
<section class="book-page cover-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab Akhir · Salam Penutup & Kolofon Resmi', 16, totalPages)}
  <main class="page-body" style="justify-content:space-between;">
    <div style="display:flex;flex-direction:column;gap:3.2mm;">
      <div class="chapter-head">
        <div>
          <p class="chapter-kicker">Bagian Akhir · Penutup, Apresiasi &amp; Mozaik Sajian</p>
          <h2 class="chapter-title">Salam <span class="accent">Penutup</span> &amp; Terima Kasih</h2>
        </div>
        <span class="chapter-numeral">END</span>
      </div>

      <div class="card" style="padding:4.2mm 5mm;border-width:0.9pt;">
        <p class="drop-cap" style="font-size:9.2pt;color:#2E2620;line-height:1.56;">
          Demikian keseluruhan isi <strong>Manual Book Website Geprek Aja</strong> ini kami hadirkan sebagai panduan menyeluruh dalam mengenal, mengoperasikan, dan merawat seluruh layanan digital outlet. Harapan kami, setiap halaman dari buku petunjuk ini mampu memudahkan pelanggan menikmati sajian hangat maupun membantu tim operasional memberikan pelayanan yang semakin cepat, ramah, dan terukur.
        </p>
        <p style="font-size:8.7pt;color:#5B5149;margin-top:2.2mm;line-height:1.54;">
          Penulis menyampaikan rasa terima kasih sebesar-besarnya kepada seluruh pihak, pengelola Geprek Aja Wonogiri, serta sivitas akademika <strong>${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</strong> atas dukungan dan inspirasi selama perancangan sistem hingga penyusunan dokumentasi visual ini rampung dengan baik.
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
          <div class="photo-tile" style="height:32mm;">
            <img src="${assets.closingDapurKrispiDataUri}" alt="Ayam Krispi Hangat Dapur Geprek Aja" />
            <div class="photo-scrim-caption" style="font-size:6.9pt;padding:3mm 2mm 1.3mm;">Ayam Krispi Baru Matang</div>
          </div>
          <div class="photo-tile" style="height:32mm;">
            <img src="${assets.closingMieGeprekDataUri}" alt="Mie Goreng Geprek" />
            <div class="photo-scrim-caption" style="font-size:6.9pt;padding:3mm 2mm 1.3mm;">Mie Goreng Geprek Spesial</div>
          </div>
          <div class="photo-tile" style="height:32mm;">
            <img src="${assets.closingTehTarikDataUri}" alt="Es Teh Tarik Creamy" />
            <div class="photo-scrim-caption" style="font-size:6.9pt;padding:3mm 2mm 1.3mm;">Es Teh Tarik Creamy</div>
          </div>
        </div>
        <p style="font-size:7.8pt;color:#5B5149;margin-top:2mm;line-height:1.42;">
          Kebutuhan kuliner dan teknologi terus berkembang; setiap masukan konstruktif dari pelanggan maupun pengguna sistem akan selalu menjadi bahan evaluasi berharga pada pembaruan edisi berikutnya.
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
            Edisi 16 Halaman A4 · Disusun sistematis satu lembar per halaman website beserta slide foto pelengkap, diagram arsitektur &amp; salam penutup.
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
          <div class="font-editorial" style="font-size:9pt;color:#FED7AA;margin-top:0.5mm;">
            ${escapeHtml(MANUAL_BOOK_AUTHOR.university)}
          </div>
        </div>
      </div>
    </div>
  </main>
  ${renderRunningFooter('Halaman Penutup · Akhir Dokumentasi Resmi')}
</section>

</body>
</html>`;
}

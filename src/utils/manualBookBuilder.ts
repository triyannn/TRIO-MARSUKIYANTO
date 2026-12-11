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
    subtitle: 'Prakata penyusun, data akademik, palet warna, dan pasangan tipografi',
    page: 2,
  },
  {
    number: 'TOC',
    title: 'Daftar Isi & Panduan Membaca Buku',
    subtitle: 'Peta terstruktur 16 halaman tanpa pengulangan konten maupun visual',
    page: 3,
  },
  {
    number: '01',
    title: 'Halaman Beranda (#/beranda)',
    subtitle: 'Hero interaktif, maskot sapaan, video HD Mozza, ulasan & plugin outlet',
    page: 4,
  },
  {
    number: '02',
    title: 'Halaman Menu & Kustomisasi (#/menu)',
    subtitle: '4 kategori hidangan, tabel resmi Level 0–5, dan alur pilih varian',
    page: 5,
  },
  {
    number: '03',
    title: 'Etalase Visual Hidangan & Paket Spesial',
    subtitle: 'Galeri menu populer, paket pelajar, olahan pendamping & minuman khas',
    page: 6,
  },
  {
    number: '04',
    title: 'Keranjang, Pilihan Nasi & Pembayaran Digital',
    subtitle: 'Opsi Nasi Putih vs Daun Jeruk, QRIS resmi, E-Wallet & Virtual Account',
    page: 7,
  },
  {
    number: '05',
    title: 'Halaman Galeri Foto, Video HD & Promo (#/promo)',
    subtitle: 'Video sajian Sambal Matah–Keju, paket bundling hemat & galeri dapur',
    page: 8,
  },
  {
    number: '06',
    title: 'Layanan Nasi Kotak Rombongan & Kalkulator Acara',
    subtitle: 'Etalase wadah kemasan food-grade, harga per box & skema diskon bertingkat',
    page: 9,
  },
  {
    number: '07',
    title: 'Halaman Reservasi Meja Keluarga (#/reservasi)',
    subtitle: 'Formulir booking cabang, pemilihan area tempat duduk & kode RSV',
    page: 10,
  },
  {
    number: '08',
    title: 'Pengalaman Dine-In & Fasilitas Outlet Keluarga',
    subtitle: 'Area makan anak, ruang indoor AC, musholla bersih & dapur higienis',
    page: 11,
  },
  {
    number: '09',
    title: 'Halaman Lokasi 3 Cabang Wonogiri (#/lokasi)',
    subtitle: 'Peta satelit interaktif dan direktori lengkap seluruh cabang resmi',
    page: 12,
  },
  {
    number: '10',
    title: 'Contact Us, Komplain Servis & Customer Service (#/contact)',
    subtitle: 'Daftar centang komplain per servis, tiket CS, FAQ & kanal media sosial',
    page: 13,
  },
  {
    number: '11',
    title: 'Mode Offline HTML, SOP Kasir & Troubleshooting',
    subtitle: 'Struktur berkas luring mandiri, verifikasi kasir & solusi kendala umum',
    page: 14,
  },
  {
    number: '12',
    title: 'Arsitektur Teknis, Keamanan & Fitur Interaktif Sistem',
    subtitle: 'Spesifikasi teknis QRIS EMVCo, Barcode Code-39, Peta & privasi sistem',
    page: 15,
  },
  {
    number: 'END',
    title: 'Salam Penutup, Ucapan Terima Kasih & Kolofon Resmi',
    subtitle: 'Pesan penutup penyusun dan pengesahan dokumentasi resmi',
    page: 16,
  },
];

export interface ManualBookAssets {
  logoDataUri: string;
  coverCulinaryDataUri: string;
  dishBakarMaduDataUri: string;
  dishPaketPelajarDataUri: string;
  dishPaketDowerDataUri: string;
  dishChickenKatsuDataUri: string;
  dishTelurDadarDataUri: string;
  dishEsSegerDataUri: string;
  ricePutihDataUri: string;
  riceDaunJerukDataUri: string;
  facKidsAreaDataUri: string;
  facIndoorAcDataUri: string;
  facMushollaDataUri: string;
  facOpenKitchenDataUri: string;
  closingDapurKrispiDataUri: string;
  shotBerandaDataUri: string;
  shotMenuDataUri: string;
  shotCheckoutQrisDataUri: string;
  shotPromoGaleriDataUri: string;
  shotNasiBoxDataUri: string;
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

function renderRunningHeader(chapterLabel: string, pageNum: number, totalPages: number): string {
  const padded = String(pageNum).padStart(2, '0');
  const totalPadded = String(totalPages).padStart(2, '0');
  return `
  <header class="running-header">
    <div class="rh-left">
      <span class="rh-dot"></span>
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
  heightMm = 104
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
    font-size: 9.4pt;
    line-height: 1.5;
  }
  .book-page {
    width: 210mm;
    height: 297mm;
    background:
      radial-gradient(circle at 92% 8%, rgba(217, 119, 6, 0.045) 0%, transparent 36%),
      radial-gradient(circle at 12% 94%, rgba(200, 30, 30, 0.035) 0%, transparent 38%),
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
    border: 0.8pt solid #E2D4C0;
    border-radius: 3mm;
    pointer-events: none;
    z-index: 1;
  }
  .page-frame::after {
    content: '';
    position: absolute;
    inset: 1.4mm;
    border: 0.45pt dashed rgba(217, 119, 6, 0.36);
    border-radius: 2mm;
  }

  .running-header {
    position: relative;
    z-index: 3;
    margin: 11mm 14mm 0 17mm;
    padding-bottom: 2.1mm;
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
  }
  .rh-right {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.8pt;
    font-weight: 700;
    color: var(--ink);
    background: var(--card);
    border: 0.6pt solid var(--border);
    padding: 0.8px 7px;
    border-radius: 99px;
  }

  .running-footer {
    position: relative;
    z-index: 3;
    margin: 0 14mm 10.5mm 17mm;
    padding-top: 2.2mm;
    border-top: 1pt solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 7.2pt;
    color: var(--muted);
  }
  .rf-left {
    font-weight: 500;
  }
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
    padding: 3.8mm 14mm 3mm 17mm;
    display: flex;
    flex-direction: column;
    gap: 3.3mm;
  }

  .font-display { font-family: 'Bricolage Grotesque', sans-serif; }
  .font-editorial { font-family: 'Playfair Display', Georgia, serif; font-style: italic; }
  .font-mono { font-family: 'JetBrains Mono', monospace; }

  .chapter-head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 10px;
    border-bottom: 1.5pt solid var(--ink);
    padding-bottom: 2.4mm;
  }
  .chapter-kicker {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.3pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.09em;
    color: var(--leaf);
    margin: 0 0 1mm;
  }
  .chapter-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 17pt;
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
    font-size: 24pt;
    line-height: 0.9;
    color: rgba(200, 30, 30, 0.22);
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
    border: 0.85pt solid var(--border);
    border-radius: 3mm;
    padding: 3.4mm 4mm;
  }
  .card-warm {
    background: var(--paper-soft);
    border: 0.85pt solid var(--border);
    border-radius: 3mm;
    padding: 3.4mm 4mm;
  }

  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 3.4mm; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; }
  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2.6mm; }

  .browser-frame {
    background: #FFFFFF;
    border: 1pt solid #D9C9B3;
    border-radius: 3.2mm;
    overflow: hidden;
    margin: 0;
    box-shadow: 0 3px 10px rgba(30, 25, 21, 0.06);
  }
  .bf-chrome {
    background: #F4EDE2;
    border-bottom: 0.8pt solid #E2D5C2;
    padding: 2mm 3.4mm;
    display: flex;
    align-items: center;
    gap: 3mm;
  }
  .bf-dots { display: flex; gap: 1.4mm; }
  .bf-dots span { width: 2.2mm; height: 2.2mm; border-radius: 99px; display: inline-block; }
  .bf-dots .d-red { background: #EF4444; }
  .bf-dots .d-amber { background: #F59E0B; }
  .bf-dots .d-green { background: #22C55E; }
  .bf-url {
    flex: 1;
    background: #FFFFFF;
    border: 0.6pt solid #E2D5C2;
    border-radius: 1.4mm;
    padding: 0.6mm 2.8mm;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.2pt;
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
    border-top: 0.75pt solid #E8DCCB;
    padding: 1.8mm 3.4mm;
    display: flex;
    align-items: center;
    gap: 2.4mm;
    font-size: 7.9pt;
    color: var(--ink);
  }
  .fig-badge {
    font-family: 'JetBrains Mono', monospace;
    font-size: 6.9pt;
    font-weight: 700;
    background: var(--crimson);
    color: #fff;
    padding: 0.5mm 2.1mm;
    border-radius: 1.3mm;
    letter-spacing: 0.04em;
    flex-shrink: 0;
  }

  .step-item { display: flex; gap: 2.6mm; align-items: flex-start; }
  .step-num {
    flex-shrink: 0;
    width: 5.8mm;
    height: 5.8mm;
    border-radius: 99px;
    background: var(--crimson);
    color: #fff;
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 800;
    font-size: 8.2pt;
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
    font-size: 7.9pt;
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
    padding: 1.8mm 2.5mm;
    font-size: 7.7pt;
  }
  table.book-table td {
    padding: 1.7mm 2.5mm;
    border-bottom: 0.6pt solid #EDE4D8;
    vertical-align: top;
  }
  table.book-table tr:last-child td { border-bottom: none; }
  table.book-table tr:nth-child(even) td { background: #FDFBF8; }

  .callout {
    border-left: 3pt solid var(--ember);
    background: linear-gradient(90deg, #FFF7ED 0%, #FFFFFF 100%);
    border-top: 0.75pt solid #FED7AA;
    border-right: 0.75pt solid #FED7AA;
    border-bottom: 0.75pt solid #FED7AA;
    border-radius: 0 2.5mm 2.5mm 0;
    padding: 2.7mm 3.6mm;
    font-size: 8.3pt;
  }
  .callout-green {
    border-left: 3pt solid var(--leaf);
    background: linear-gradient(90deg, #ECFDF5 0%, #FFFFFF 100%);
    border-top: 0.75pt solid #BBF7D0;
    border-right: 0.75pt solid #BBF7D0;
    border-bottom: 0.75pt solid #BBF7D0;
    border-radius: 0 2.5mm 2.5mm 0;
    padding: 2.7mm 3.6mm;
    font-size: 8.3pt;
  }
  .callout-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 800;
    font-size: 8.9pt;
    margin-bottom: 0.7mm;
    display: block;
    color: var(--ink);
  }

  .ornament-rule {
    display: flex;
    align-items: center;
    gap: 3mm;
    margin: 0.8mm 0;
    color: var(--gold);
    font-size: 8.8pt;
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
      radial-gradient(circle at 86% 14%, rgba(234, 88, 12, 0.085) 0%, transparent 40%),
      radial-gradient(circle at 14% 86%, rgba(22, 101, 52, 0.07) 0%, transparent 42%),
      linear-gradient(165deg, #FFFDF9 0%, #FAF7F2 60%, #F4ECE0 100%);
  }
  .cover-inner {
    position: relative;
    z-index: 3;
    flex: 1;
    margin: 10mm 12mm 10mm 15mm;
    border: 1.4pt solid var(--ink);
    border-radius: 4mm;
    padding: 9mm 10mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: rgba(255, 255, 255, 0.62);
  }
  .cover-inner::before {
    content: '';
    position: absolute;
    inset: 2.2mm;
    border: 0.6pt solid #D97706;
    border-radius: 2.5mm;
    pointer-events: none;
  }
  .cover-corner {
    position: absolute;
    width: 7mm;
    height: 7mm;
    border-color: var(--crimson);
    border-style: solid;
    pointer-events: none;
  }
  .cc-tl { top: 4.5mm; left: 4.5mm; border-width: 1.8pt 0 0 1.8pt; }
  .cc-tr { top: 4.5mm; right: 4.5mm; border-width: 1.8pt 1.8pt 0 0; }
  .cc-bl { bottom: 4.5mm; left: 4.5mm; border-width: 0 0 1.8pt 1.8pt; }
  .cc-br { bottom: 4.5mm; right: 4.5mm; border-width: 0 1.8pt 1.8pt 0; }

  .cover-top-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 4.5mm;
    border-bottom: 1pt solid var(--border);
  }
  .cover-brand {
    display: flex;
    align-items: center;
    gap: 3.4mm;
  }
  .cover-brand img {
    width: 14mm;
    height: 14mm;
    object-fit: contain;
    border-radius: 2.8mm;
    background: #fff;
    border: 0.8pt solid var(--border);
    padding: 1.2mm;
  }
  .cover-edition {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.4pt;
    font-weight: 700;
    color: var(--leaf);
    background: #ECFDF5;
    border: 0.8pt solid #A7F3D0;
    padding: 1.6mm 3.4mm;
    border-radius: 99px;
  }
  .cover-title-block {
    padding: 5.5mm 0 4.5mm;
  }
  .cover-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 8.2pt;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: var(--ember);
    margin-bottom: 2.8mm;
  }
  .cover-h1 {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 32pt;
    font-weight: 800;
    line-height: 1.05;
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
    margin-top: 3.4mm;
    font-size: 10.2pt;
    color: var(--muted);
    max-width: 152mm;
    line-height: 1.56;
  }
  .cover-hero-photo {
    position: relative;
    border-radius: 3.5mm;
    overflow: hidden;
    border: 1pt solid var(--border);
    height: 92mm;
    background: #1E1915;
  }
  .cover-hero-photo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .cover-hero-caption {
    position: absolute;
    left: 3.2mm;
    bottom: 3.2mm;
    background: rgba(30, 25, 21, 0.88);
    color: #fff;
    padding: 1.5mm 3.4mm;
    border-radius: 1.8mm;
    font-size: 7.8pt;
    font-weight: 600;
  }

  .author-plaque {
    background: var(--ink);
    color: #FAF7F2;
    border-radius: 3.2mm;
    padding: 5.2mm 6mm;
    border: 1.1pt solid #D97706;
    display: grid;
    grid-template-columns: 1.25fr 0.75fr;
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
    margin-top: 1.1mm;
    font-size: 8.8pt;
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
    font-size: 13pt;
    font-weight: 700;
    color: #FFFFFF;
  }
  .ap-uni {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-size: 9.2pt;
    color: #FED7AA;
    margin-top: 0.8mm;
  }

  /* TOC Dotted Leaders */
  .toc-list { display: flex; flex-direction: column; gap: 1.5mm; }
  .toc-row {
    display: flex;
    align-items: baseline;
    gap: 2.3mm;
    padding: 1.35mm 2.5mm;
    background: var(--card);
    border: 0.75pt solid var(--border);
    border-radius: 2mm;
  }
  .toc-num {
    font-family: 'JetBrains Mono', monospace;
    font-size: 7.2pt;
    font-weight: 700;
    color: #fff;
    background: var(--crimson);
    padding: 0.55mm 1.8mm;
    border-radius: 1.3mm;
    min-width: 10mm;
    text-align: center;
  }
  .toc-num.intro { background: var(--leaf); }
  .toc-main { flex: 1; min-width: 0; }
  .toc-title-line { display: flex; align-items: baseline; gap: 2mm; }
  .toc-title {
    font-family: 'Bricolage Grotesque', sans-serif;
    font-weight: 700;
    font-size: 8.7pt;
    color: var(--ink);
  }
  .toc-dots { flex: 1; border-bottom: 1pt dotted #B8A996; margin: 0 1.4mm; }
  .toc-page {
    font-family: 'JetBrains Mono', monospace;
    font-weight: 700;
    font-size: 8.2pt;
    color: var(--crimson);
  }
  .toc-sub { font-size: 7.1pt; color: var(--muted); margin-top: 0.2mm; }

  /* Swatch & Visual Cards */
  .swatch-box {
    border: 0.75pt solid var(--border);
    border-radius: 2.2mm;
    overflow: hidden;
    background: var(--card);
  }
  .swatch-color { height: 11mm; border-bottom: 0.6pt solid var(--border); }
  .swatch-meta { padding: 1.5mm 2mm; font-size: 7.3pt; }
  .swatch-name { font-weight: 700; color: var(--ink); display: block; }
  .swatch-hex { font-family: 'JetBrains Mono', monospace; color: var(--muted); font-size: 6.9pt; }

  .pill-tag {
    display: inline-block;
    font-family: 'JetBrains Mono', monospace;
    font-size: 7pt;
    font-weight: 700;
    padding: 0.5mm 2mm;
    border-radius: 1.3mm;
    background: var(--paper-soft);
    border: 0.6pt solid var(--border);
    color: var(--ink);
  }

  .dish-card {
    background: #FFFFFF;
    border: 0.85pt solid var(--border);
    border-radius: 2.8mm;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .dish-card img {
    width: 100%;
    height: 41mm;
    object-fit: cover;
    display: block;
    border-bottom: 0.7pt solid var(--border);
  }
  .dish-card-body {
    padding: 2.3mm 2.8mm;
    display: flex;
    flex-direction: column;
    gap: 1mm;
    flex: 1;
  }

  .facility-card {
    background: #FFFFFF;
    border: 0.85pt solid var(--border);
    border-radius: 3mm;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .facility-card img {
    width: 100%;
    height: 55mm;
    object-fit: cover;
    display: block;
    border-bottom: 0.7pt solid var(--border);
  }
  .facility-card-body {
    padding: 2.6mm 3.2mm;
  }

  ul.clean-list {
    margin: 0;
    padding-left: 4.5mm;
    display: flex;
    flex-direction: column;
    gap: 1.1mm;
  }
  ul.clean-list li { font-size: 8.3pt; color: var(--muted); }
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
            <div style="font-size:8.2pt;color:#5B5149;font-weight:600;">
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
          Buku petunjuk visual yang membahas tuntas setiap halaman website, etalase sajian favorit, fasilitas keluarga, sistem transaksi digital, hingga layanan pengaduan pelanggan secara berurutan.
        </p>
      </div>

      <div class="cover-hero-photo">
        <img src="${assets.coverCulinaryDataUri}" alt="Sajian Ayam Geprek & Sambal Cobek Ulek Geprek Aja" />
        <div class="cover-hero-caption">
          Racikan Sambal Cobek Ulek Dadakan &amp; Ayam Geprek Krispi
        </div>
      </div>
    </div>

    <div class="author-plaque">
      <div>
        <div class="ap-label">Disusun &amp; Dirancang Oleh</div>
        <p class="ap-name">${escapeHtml(MANUAL_BOOK_AUTHOR.name)}</p>
        <div class="ap-meta">Pengembang &amp; Penulis Dokumentasi Sistem</div>
      </div>
      <div class="ap-right">
        <div class="ap-label" style="margin-bottom:0.5mm;">NIM Mahasiswa</div>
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
        <p class="chapter-kicker">Bagian Awal · Prakata &amp; Standar Visual</p>
        <h2 class="chapter-title">Kata <span class="accent">Pengantar</span> &amp; Sistem Desain</h2>
      </div>
      <span class="chapter-numeral">i</span>
    </div>

    <div class="card">
      <p class="drop-cap" style="font-size:9.2pt;color:#2E2620;">
        Puji syukur ke hadirat Tuhan Yang Maha Esa atas tersusunnya dokumen <strong>Manual Book Website Geprek Aja</strong>. Buku panduan edisi 16 halaman ini dirancang sebagai pegangan resmi bagi pengelola cabang, staf kasir, dan pelanggan agar setiap fitur website dapat dimanfaatkan secara optimal dan konsisten.
      </p>
      <p style="font-size:8.9pt;color:#5B5149;margin-top:2.2mm;">
        Setiap bab disusun berurutan sesuai alur kunjungan nyata—dimulai dari etalase depan, pemilihan menu dan paket favorit, transaksi pembayaran digital, pemesanan nasi kotak acara, reservasi kursi keluarga, pencarian lokasi cabang, hingga penanganan komplain layanan.
      </p>
      <div style="margin-top:3mm;padding-top:2.4mm;border-top:0.6pt dashed #D6C7B2;display:flex;justify-content:space-between;align-items:center;font-size:8.3pt;">
        <span class="font-editorial" style="font-size:9.8pt;color:#C81E1E;">“Kuliner hangat yang rapi di meja, jernih dan ramah di layar.”</span>
        <span style="font-weight:700;color:#1E1915;">Wonogiri, 2026</span>
      </div>
    </div>

    <div class="ornament-rule">❖</div>

    <div class="grid-2">
      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 2mm;font-size:10.2pt;color:#1E1915;">Identitas Penyusun &amp; Proyek</h3>
        <table class="book-table">
          <tbody>
            <tr><td><strong>Nama Penyusun</strong></td><td class="font-mono">${escapeHtml(MANUAL_BOOK_AUTHOR.name)}</td></tr>
            <tr><td><strong>Nomor Induk</strong></td><td class="font-mono" style="color:#C81E1E;font-weight:700;">${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}</td></tr>
            <tr><td><strong>Perguruan Tinggi</strong></td><td><strong>${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</strong></td></tr>
            <tr><td><strong>Cakupan Layanan</strong></td><td>6 Halaman Web &amp; 6 Halaman Offline</td></tr>
            <tr><td><strong>Wilayah Outlet</strong></td><td>Kabupaten Wonogiri, Jawa Tengah</td></tr>
            <tr><td><strong>Tahun Terbit</strong></td><td>Edisi Lengkap 2026 (16 Halaman A4)</td></tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <h3 class="font-display" style="margin:0 0 2mm;font-size:10.2pt;color:#1E1915;">Pasangan Tipografi Estetik</h3>
        <div style="display:flex;flex-direction:column;gap:2mm;">
          <div style="padding:1.8mm 2.5mm;background:#FAF7F2;border:0.6pt solid #E5D9C8;border-radius:1.8mm;">
            <span class="pill-tag">Display · Judul Utama</span>
            <div class="font-display" style="font-size:12pt;font-weight:800;margin-top:0.6mm;">Bricolage Grotesque</div>
          </div>
          <div style="padding:1.8mm 2.5mm;background:#FAF7F2;border:0.6pt solid #E5D9C8;border-radius:1.8mm;">
            <span class="pill-tag">Editorial · Aksen &amp; Kutipan</span>
            <div class="font-editorial" style="font-size:12pt;color:#C81E1E;margin-top:0.6mm;">Playfair Display Italic</div>
          </div>
          <div style="padding:1.8mm 2.5mm;background:#FAF7F2;border:0.6pt solid #E5D9C8;border-radius:1.8mm;">
            <span class="pill-tag">Body &amp; Angka · Plus Jakarta &amp; JetBrains Mono</span>
            <div style="font-size:8.1pt;color:#5B5149;margin-top:0.6mm;">Keterbacaan bersih berpadu angka tabular <span class="font-mono" style="color:#1E1915;">Rp 26.000</span></div>
          </div>
        </div>
      </div>
    </div>

    <div>
      <h3 class="font-display" style="margin:0 0 2mm;font-size:10pt;color:#1E1915;">Palet Warna Identitas Buku &amp; Website</h3>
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
  ${renderRunningFooter('Prakata & Identitas Penyusun')}
</section>

<!-- ==================== HALAMAN 3: DAFTAR ISI & PANDUAN BACA ==================== -->
<section class="book-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Daftar Isi & Panduan Baca', 3, totalPages)}
  <main class="page-body">
    <div class="chapter-head">
      <div>
        <p class="chapter-kicker">Navigasi Buku · Struktur 16 Lembar</p>
        <h2 class="chapter-title">Daftar <span class="accent">Isi</span> &amp; Peta Panduan</h2>
      </div>
      <span class="chapter-numeral">ii</span>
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

    <div class="callout-green">
      <span class="callout-title">Cara Membaca Buku Panduan Ini</span>
      Setiap halaman website mendapat <strong>satu lembar khusus</strong> disertai pratinjau layar berukuran besar, diselingi slide etalase hidangan, fasilitas outlet, arsitektur sistem, serta ditutup dengan Salam Penutup tanpa mengulang gambar atau kalimat yang sama.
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
        <h2 class="chapter-title">Halaman <span class="accent">Beranda</span> &amp; Sajian Pembuka</h2>
      </div>
      <span class="chapter-numeral">01</span>
    </div>

    ${renderBrowserShot(
      assets.shotBerandaDataUri,
      'geprek-aja.wonogiri/#/beranda',
      'GAMBAR 1.1',
      'Tampilan awal Halaman Beranda dengan penguji Level 0–5 interaktif, Maskot Ayam Ceria, dan foto tampak depan outlet.',
      112
    )}

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.8pt;color:#C81E1E;">Blok Interaktif di Atas Lipatan</h3>
        <div style="display:flex;flex-direction:column;gap:1.8mm;">
          <div class="step-item">
            <span class="step-num">1</span>
            <div style="font-size:8.2pt;"><strong>Penguji Level Pedas (Lv.0–Lv.5):</strong> Pelanggan langsung mengklik tab level untuk membaca deskripsi pedas sebelum menekan tombol <em>Pesan Menu Sekarang</em>.</div>
          </div>
          <div class="step-item">
            <span class="step-num ember">2</span>
            <div style="font-size:8.2pt;"><strong>Maskot Interaktif:</strong> Klik tombol <em>Sapa Lagi</em> atau gambar maskot ayam untuk memutar kalimat sambutan ramah khas outlet.</div>
          </div>
          <div class="step-item">
            <span class="step-num green">3</span>
            <div style="font-size:8.2pt;"><strong>Tautan Cepat Mitra:</strong> Tersedia akses langsung menuju etalase ShopeeFood dan GrabFood selain pemesanan langsung web.</div>
          </div>
        </div>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.8pt;color:#166534;">Bagian Lanjutan ke Bawah</h3>
        <ul class="clean-list">
          <li><strong>Cerita Brand &amp; Alur 4 Langkah:</strong> Menjelaskan marinasi rempah, sambal cobek ulek dadakan, hingga cara pengambilan pesanan di kasir.</li>
          <li><strong>Cuplikan Video HD Pertama (720p):</strong> Menampilkan lelehan keju mozzarella yang di-torch di atas ayam geprek beserta tombol Jeda, Suara, dan Layar Penuh.</li>
          <li><strong>Menu Favorit &amp; Testimoni Pelanggan:</strong> Memuat tiga kartu favorit serta ulasan nyata dari keluarga, mahasiswa, dan pekerja.</li>
          <li><strong>Floating Promo Dock:</strong> Pintasan mengambang di pojok kanan bawah untuk melompat cepat ke promo maupun nasi kotak.</li>
        </ul>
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
      'Tampilan Halaman Menu menampilkan filter 4 kategori, panduan level pedas, bundling hemat, serta tombol pilih level & pesan.',
      106
    )}

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.8pt;color:#1E1915;">Pengelompokan ${MENU_ITEMS.length} Item Menu</h3>
        <ul class="clean-list">
          <li><strong>Ayam Geprek (${ayamCount} varian):</strong> Pilihan sambal khas mulai dari Mozza, Lombok Ijo, Pedas Nagih, Matah, Saus Keju, Korek, hingga Bakar Madu.</li>
          <li><strong>Paket Duo &amp; Hemat (${paketCount} paket):</strong> Paket ekonomis berdua, Paket Spesial, Paket Dower, serta Paket Pelajar bersyarat kartu pelajar/KTM.</li>
          <li><strong>Olahan &amp; Add-ons (${olahanCount} item):</strong> Tambahan katsu, karage, dimsum kukus, kulit-tahu, telur dadar geprek, dan mie goreng geprek.</li>
          <li><strong>Minuman (${minumanCount} item):</strong> Es Teh, Le Minerale, Lemon Tea, Es Jeruk, Milo, Teh Tarik, Kopi Gula Aren, dan Es Seger Mbok Sri.</li>
        </ul>
      </div>

      <div>
        <h3 class="font-display" style="margin:0 0 1.5mm;font-size:9.8pt;color:#1E1915;">Skala Resmi Level Kepedasan (0–5)</h3>
        <table class="book-table">
          <thead>
            <tr><th>Kode</th><th>Tingkat</th><th>Karakteristik Sambal</th><th>Tambahan</th></tr>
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

    <p style="font-size:8.6pt;color:#5B5149;">
      Selain varian utama di halaman pembuka katalog, website juga menyediakan sajian panggang, paket hemat pelajar, olahan fillet tanpa tulang, pendamping ekonomis, serta minuman pereda pedas berikut ini.
    </p>

    <div class="grid-3">
      ${showcaseDishes
        .map(
          (dish) => `
      <article class="dish-card">
        <img src="${dish.img}" alt="${escapeHtml(dish.name)}" />
        <div class="dish-card-body">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
            <span class="font-mono" style="font-size:6.5pt;font-weight:700;color:#EA580C;">${escapeHtml(dish.tag)}</span>
            <span class="font-mono" style="font-size:7.6pt;font-weight:700;color:#C81E1E;">${escapeHtml(dish.price)}</span>
          </div>
          <div class="font-display" style="font-size:9.3pt;font-weight:800;color:#1E1915;line-height:1.18;">${escapeHtml(dish.name)}</div>
          <p style="font-size:7.4pt;color:#5B5149;line-height:1.38;">${escapeHtml(dish.desc)}</p>
        </div>
      </article>`
        )
        .join('')}
    </div>

    <div class="callout">
      <span class="callout-title">Kustomisasi Porsi &amp; Potongan Ayam Saat Pemesanan</span>
      Saat menekan tombol pesan pada setiap menu ayam, jendela kustomisasi mengizinkan pelanggan memilih bagian potongan (Dada / Paha Atas / Paha Bawah), ekstra keju parut atau telur, serta catatan dapur khusus tanpa cabai bagi anak-anak.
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
      'geprek-aja.wonogiri/#/menu · Modal Pembayaran QRIS',
      'GAMBAR 4.1',
      'Jendela pembayaran menampilkan QRIS Standar Nasional, batas waktu 15 menit, tombol unduh QRIS, dan konfirmasi bukti bayar.',
      102
    )}

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.7pt;color:#166534;">Opsi Nasi Pendamping di Keranjang</h3>
        <div class="grid-2" style="gap:2.5mm;margin-bottom:2mm;">
          <div style="border:0.6pt solid #E5D9C8;border-radius:2mm;overflow:hidden;background:#FAF7F2;">
            <img src="${assets.ricePutihDataUri}" alt="Nasi Putih Pulen Hangat" style="width:100%;height:24mm;object-fit:cover;display:block;" />
            <div style="padding:1.2mm 2mm;font-size:7.3pt;"><strong>Nasi Putih Pulen</strong> · <span style="color:#166534;font-weight:700;">Termasuk</span></div>
          </div>
          <div style="border:0.6pt solid #E5D9C8;border-radius:2mm;overflow:hidden;background:#FAF7F2;">
            <img src="${assets.riceDaunJerukDataUri}" alt="Nasi Daun Jeruk Wangi" style="width:100%;height:24mm;object-fit:cover;display:block;" />
            <div style="padding:1.2mm 2mm;font-size:7.3pt;"><strong>Nasi Daun Jeruk</strong> · <span style="color:#EA580C;font-weight:700;">+Rp 3.000</span></div>
          </div>
        </div>
        <p style="font-size:7.9pt;color:#5B5149;">
          Tersedia tiga jenis layanan: <strong>Ambil Sendiri</strong> (Gratis), <strong>Makan di Sini</strong> (Gratis), atau <strong>Antar Kurir</strong> (+Rp 8.000 flat area sekitar outlet).
        </p>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.7pt;color:#1E1915;">4 Jalur Pembayaran Resmi</h3>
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
        <p class="chapter-kicker">Lembar Khusus 05 · Bagian Atas Galeri (#/promo)</p>
        <h2 class="chapter-title">Galeri <span class="accent">Video Kedua</span> &amp; Promo Hemat</h2>
      </div>
      <span class="chapter-numeral">05</span>
    </div>

    ${renderBrowserShot(
      assets.shotPromoGaleriDataUri,
      'geprek-aja.wonogiri/#/promo',
      'GAMBAR 5.1',
      'Halaman Galeri & Promo menampilkan pemutar Video HD kedua (Sambal Matah, Saus Keju & Sambal Korek) dan kartu menu video.',
      114
    )}

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.8pt;color:#EA580C;">Cuplikan Video Sajian Galeri</h3>
        <ul class="clean-list">
          <li><strong>Konten Video Unik:</strong> Menampilkan sajian berbeda dari halaman Beranda, yaitu <em>Geprek Sambal Matah</em>, <em>Geprek Saus Keju</em>, dan <em>Geprek Sambal Korek</em>.</li>
          <li><strong>Kartu Pesan di Bawah Video:</strong> Pengunjung bisa langsung menambahkan tiga hidangan yang tampil di video ke keranjang dengan satu klik.</li>
          <li><strong>Galeri Dokumentasi Dapur:</strong> Memperlihatkan aktivitas dapur higienis, racikan sambal ulek cobek segar, serta hasil jadi kemasan paket acara.</li>
        </ul>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.8pt;color:#166534;">Paket Promo Bundling Hari Ini</h3>
        <div style="display:flex;flex-direction:column;gap:1.8mm;">
          <div class="step-item">
            <span class="step-num">A</span>
            <div style="font-size:8pt;"><strong>Paket Pedas Nagih + Lemon Tea:</strong> Diskon langsung Rp 4.000 menjadi Rp 26.000.</div>
          </div>
          <div class="step-item">
            <span class="step-num ember">B</span>
            <div style="font-size:8pt;"><strong>Paket Mozza Torch + Es Jeruk:</strong> Diskon Rp 4.000 menjadi Rp 30.000.</div>
          </div>
          <div class="step-item">
            <span class="step-num green">C</span>
            <div style="font-size:8pt;"><strong>Paket Ramah Anak + Es Milo:</strong> Ayam Karage tanpa cabai + Dimsum menjadi Rp 36.000.</div>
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
      'Etalase kemasan box kraft, paper bowl, isi nasi bungkus food-grade, beserta kalkulator estimasi harga acara secara langsung.',
      110
    )}

    <div class="grid-2">
      <div>
        <h3 class="font-display" style="margin:0 0 1.5mm;font-size:9.7pt;color:#166534;">Daftar Paket &amp; Skema Diskon Otomatis</h3>
        <table class="book-table">
          <thead>
            <tr><th>Pilihan Paket Box</th><th>Harga Satuan</th><th>Ketentuan Diskon</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Box Geprek Hemat</strong></td><td class="font-mono">Rp 20.000</td><td>Minimal pemesanan 10 box (Harga normal)</td></tr>
            <tr><td><strong>Box Geprek Mozza / Matah</strong></td><td class="font-mono">Rp 25.000</td><td><strong>50–99 box: Potongan otomatis 5%</strong></td></tr>
            <tr><td><strong>Box Komplit Acara + Minum</strong></td><td class="font-mono">Rp 28.000</td><td><strong>100–500 box: Potongan otomatis 10%</strong></td></tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.7pt;color:#C81E1E;">Cara Menghitung &amp; Mengirim Pesanan Acara</h3>
        <ul class="clean-list">
          <li><strong>Isi Jumlah &amp; Tambahan:</strong> Pilih tombol cepat <em>20 / 30 / 50 / 100 box</em> atau ketik angka manual (maksimal 500 box), lalu pilih opsi air mineral atau es teh per kotak.</li>
          <li><strong>Tentukan Cabang &amp; Jadwal:</strong> Isi cabang dapur penyiapan serta perkiraan tanggal dan jam pengambilan agar tim produksi dapat menjadwalkan penggorengan tepat waktu.</li>
          <li><strong>Ringkasan Instan:</strong> Total biaya dan nominal hemat langsung terhitung real-time sebelum dikirim ke admin acara.</li>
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
      'Tampilan penuh formulir Reservasi Meja lengkap dengan pilihan cabang, slot jam kunjungan, jumlah tamu, dan preferensi area.',
      114
    )}

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.8pt;color:#166534;">Panduan Mengisi Formulir Booking</h3>
        <div style="display:flex;flex-direction:column;gap:1.8mm;">
          <div class="step-item">
            <span class="step-num green">1</span>
            <div style="font-size:8.1pt;"><strong>Data Kunjungan:</strong> Pilih cabang tujuan, tanggal kedatangan (minimal hari ini), slot jam tersedia (11:00–20:30 WIB), serta jumlah tamu 1–60 orang.</div>
          </div>
          <div class="step-item">
            <span class="step-num">2</span>
            <div style="font-size:8.1pt;"><strong>Preferensi Zona Meja:</strong> Tersedia empat zona khusus: <em>Area Keluarga + Kursi Anak</em>, <em>Sofa Booth AC Indoor</em>, <em>Area Rombongan</em>, atau <em>Dekat Musholla &amp; Akses Mudah</em>.</div>
          </div>
        </div>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.8pt;color:#C81E1E;">Aturan Tempat &amp; Kode Booking</h3>
        <ul class="clean-list">
          <li><strong>Gratis Tanpa Uang Muka (&lt;10 Orang):</strong> Pemesanan meja keluarga kecil tidak memerlukan DP dan berlaku toleransi keterlambatan 20 menit.</li>
          <li><strong>Kode Unik &amp; Riwayat Lokal:</strong> Setelah dikirim, sistem menerbitkan kode <span class="font-mono">RSV-MMDD-XXXX</span> dan menyimpannya di panel riwayat browser tamu.</li>
          <li><strong>Pre-Order Catatan Menu:</strong> Rombongan 10+ tamu disarankan menuliskan daftar menu awal agar hidangan matang bertepatan dengan jam tiba.</li>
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

    <p style="font-size:8.6pt;color:#5B5149;">
      Selain kemudahan pemesanan daring, seluruh cabang Geprek Aja dilengkapi fasilitas fisik yang menunjang kenyamanan bersantap bersama anak-anak, orang tua, maupun rekan kerja.
    </p>

    <div class="grid-2">
      ${facilityCards
        .map(
          (f) => `
      <article class="facility-card">
        <img src="${f.img}" alt="${escapeHtml(f.title)}" />
        <div class="facility-card-body">
          <div class="font-mono" style="font-size:6.8pt;font-weight:700;color:#166534;margin-bottom:0.6mm;">${escapeHtml(f.badge)}</div>
          <div class="font-display" style="font-size:9.7pt;font-weight:800;color:#1E1915;margin-bottom:0.8mm;">${escapeHtml(f.title)}</div>
          <p style="font-size:7.8pt;color:#5B5149;line-height:1.4;">${escapeHtml(f.desc)}</p>
        </div>
      </article>`
        )
        .join('')}
    </div>

    <div class="callout-green">
      <span class="callout-title">Komitmen Kebersihan &amp; Kenyamanan Outlet</span>
      Minyak penggorengan diganti berkala mengikuti jadwal kontrol dapur harian, meja makan dan <em>high chair</em> disanitasi setiap pergantian tamu, serta area parkir motor dan mobil dijaga agar akses masuk-keluar tetap leluasa.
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
      'Peta satelit Google Maps interaktif memperlihatkan pin outlet Geprek Aja lengkap dengan tombol mode peta dan petunjuk arah.',
      95
    )}

    <div>
      <h3 class="font-display" style="margin:0 0 1.3mm;font-size:9.6pt;color:#1E1915;">Direktori Resmi 3 Outlet Kabupaten Wonogiri</h3>
      <table class="book-table" style="font-size:7.3pt;">
        <thead>
          <tr><th style="padding:1.4mm 2mm;">Cabang</th><th style="padding:1.4mm 2mm;">Alamat &amp; Patokan Lokasi</th><th style="padding:1.4mm 2mm;">Jam Buka</th><th style="padding:1.4mm 2mm;">Layanan Tersedia</th></tr>
        </thead>
        <tbody>
          ${OUTLETS.map(
            (o) => `
          <tr>
            <td style="padding:1.3mm 2mm;"><strong>${escapeHtml(o.name)}</strong><br /><span style="font-size:7pt;color:#5B5149;">${escapeHtml(o.district)}</span></td>
            <td style="padding:1.3mm 2mm;">${escapeHtml(o.address)}<br /><span style="font-size:7pt;color:#166534;">Patokan: ${escapeHtml(o.landmarks.join(' · '))}</span></td>
            <td class="font-mono" style="padding:1.3mm 2mm;white-space:nowrap;">${escapeHtml(o.hours)}</td>
            <td style="padding:1.3mm 2mm;">${escapeHtml(o.amenities.join(', '))}<br /><span style="font-size:7pt;color:#EA580C;">Google Maps · ShopeeFood · GrabFood</span></td>
          </tr>`
          ).join('')}
        </tbody>
      </table>
    </div>

    <div class="callout-green" style="padding:2.3mm 3.4mm;font-size:8pt;">
      <span class="callout-title">Fitur Peta Satelit &amp; Pemesanan Langsung dari Cabang</span>
      Pengunjung dapat mengganti mode peta (<em>Satelit + Label</em>, <em>Satelit Murni</em>, <em>Peta Jalan</em>, <em>Medan</em>, atau <em>Lihat Semua Cabang</em>) serta menekan <strong>“Pesan di Outlet Ini”</strong> agar dapur tujuan langsung terkunci di keranjang belanja.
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
      'Formulir Customer Service menampilkan tab kategori servis, checklist centang keluhan beragam, rating bintang, dan kontak resmi.',
      106
    )}

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.8pt;color:#C81E1E;">Daftar Centang Komplain Per Servis</h3>
        <ul class="clean-list">
          <li><strong>1. Servis Kasir &amp; Pramusaji:</strong> Kasir tidak sopan/ketus, salah hitung kembalian, lupa struk, hingga pramusaji lambat membantu.</li>
          <li><strong>2. Kualitas Ayam, Sambal &amp; Minuman:</strong> Ayam tidak layak konsumsi (berbau/kurang matang), keras/dingin, sambal tertukar, atau minuman hambar.</li>
          <li><strong>3. Ketepatan &amp; Kecepatan Pesanan:</strong> Menu kurang lengkap, antrean terlalu lama, wadah bocor, atau catatan dapur terlewat.</li>
          <li><strong>4. Kebersihan, Fasilitas &amp; Pembayaran:</strong> Meja atau kursi anak kotor, area ibadah kurang rapi, maupun kendala scan QRIS/VA.</li>
        </ul>
      </div>

      <div class="card-warm">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.8pt;color:#1E1915;">Saluran Resmi &amp; Media Sosial Geprek Aja</h3>
        <table class="book-table" style="margin-bottom:2mm;">
          <tbody>
            <tr><td><strong>Nomor Tiket CS</strong></td><td class="font-mono" style="color:#166534;font-weight:700;">CS-MMDD-XXXX (Garansi 1×24 Jam)</td></tr>
            <tr><td><strong>WhatsApp Resmi</strong></td><td class="font-mono">0838-2184-6574 (09:00–22:00 WIB)</td></tr>
            <tr><td><strong>Instagram</strong></td><td style="color:#C81E1E;font-weight:700;">@geprek_aja.id</td></tr>
            <tr><td><strong>TikTok</strong></td><td style="font-weight:700;">@geprek_aja</td></tr>
          </tbody>
        </table>
        <p style="font-size:7.9pt;color:#5B5149;">
          Seluruh keluhan yang dicentang lintas servis otomatis tersusun dalam ringkasan tiket serta pesan WhatsApp CS, dilengkapi panel Tanya Jawab (FAQ) di bagian bawah halaman.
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

    <div class="grid-2">
      <div class="card">
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.8pt;color:#166534;">Struktur 6 Berkas Offline Mandiri</h3>
        <p style="font-size:8pt;color:#5B5149;margin-bottom:2mm;">
          Seluruh halaman pada direktori <span class="font-mono">offline-html/</span> telah dibangun mandiri dengan gaya serta gambar tertanam agar dapat dibuka langsung di perangkat kasir meski tanpa koneksi internet:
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
        <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.8pt;color:#C81E1E;">Solusi Kendala Umum Pengguna</h3>
        <ul class="clean-list">
          <li><strong>Keranjang masih kosong:</strong> Pastikan tombol <em>Tambah ke Keranjang</em> di jendela pilihan level pedas sudah ditekan sebelum membuka laci keranjang.</li>
          <li><strong>Gagal mengirim komplain:</strong> Periksa bahwa minimal satu kotak centang keluhan servis aktif dan uraian pesan berisi minimal 8 huruf.</li>
          <li><strong>Diskon nasi box belum muncul:</strong> Potongan harga diterapkan otomatis pada batas kelipatan 50 kotak dan 100 kotak di kolom jumlah.</li>
          <li><strong>Aset halaman offline tidak tampil:</strong> Jalankan file <span class="font-mono">index.html</span> langsung dari dalam folder masing-masing tanpa memisahkan struktur foldernya.</li>
        </ul>
      </div>
    </div>

    <div class="callout">
      <span class="callout-title">Prosedur Standar Operasional (SOP) Kasir Cabang</span>
      1) Periksa keaslian Kartu Pelajar/KTM sebelum memproses pesanan Paket Pelajar. 2) Cocokkan kode booking <span class="font-mono">GPA-...</span> dan tangkapan bukti transfer QRIS/VA sebelum mencetak antrean dapur. 3) Tindak lanjuti setiap tiket keluhan pelanggan bersama penanggung jawab shift maksimal 1×24 jam.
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
        <h2 class="chapter-title">Arsitektur <span class="accent">Sistem</span> &amp; Fitur Teknis Web</h2>
      </div>
      <span class="chapter-numeral">12</span>
    </div>

    <div class="grid-3">
      <div class="card" style="padding:3mm;">
        <div class="font-mono" style="font-size:7pt;font-weight:700;color:#C81E1E;">ANTARMUKA &amp; NAVIGASI</div>
        <div class="font-display" style="font-size:10pt;font-weight:800;margin:0.8mm 0;">React SPA + Hash Router</div>
        <p style="font-size:7.8pt;color:#5B5149;">Navigasi cepat 6 halaman tanpa muat ulang penuh serta responsif pada layar ponsel maupun desktop.</p>
      </div>
      <div class="card" style="padding:3mm;">
        <div class="font-mono" style="font-size:7pt;font-weight:700;color:#166534;">STANDAR TRANSAKSI</div>
        <div class="font-display" style="font-size:10pt;font-weight:800;margin:0.8mm 0;">QRIS EMVCo &amp; Code-39</div>
        <p style="font-size:7.8pt;color:#5B5149;">Validasi checksum CRC-16/CCITT-FALSE pada payload QRIS serta generator barcode struk Code-39.</p>
      </div>
      <div class="card" style="padding:3mm;">
        <div class="font-mono" style="font-size:7pt;font-weight:700;color:#EA580C;">MEDIA &amp; PETA</div>
        <div class="font-display" style="font-size:10pt;font-weight:800;margin:0.8mm 0;">Dual Video HD &amp; Satelit</div>
        <p style="font-size:7.8pt;color:#5B5149;">Dua video dapur MP4 1280×720 yang berbeda di Beranda serta Galeri, berpadu Google Maps API.</p>
      </div>
    </div>

    <div class="card-warm">
      <h3 class="font-display" style="margin:0 0 1.8mm;font-size:9.8pt;color:#1E1915;">Matriks Modul Sistem Website Geprek Aja</h3>
      <table class="book-table">
        <thead>
          <tr><th>Modul Logika</th><th>Peran Fungsional</th><th>Hasil Verifikasi</th></tr>
        </thead>
        <tbody>
          <tr><td><span class="font-mono">orderLogic.ts</span></td><td>Perhitungan unit harga, varian pedas, biaya kurir, voucher &amp; QRIS</td><td>Lulus uji unit otomatis</td></tr>
          <tr><td><span class="font-mono">feedbackLogic.ts</span></td><td>Pengelompokan 4 kategori servis centang keluhan &amp; format pesan CS</td><td>Validasi form &amp; URL aktif</td></tr>
          <tr><td><span class="font-mono">promoLogic.ts</span></td><td>Paket bundling promo &amp; kalkulator diskon bertingkat nasi box</td><td>Kalkulasi real-time akurat</td></tr>
          <tr><td><span class="font-mono">reservationLogic.ts</span></td><td>Validasi tanggal kedatangan, jumlah tamu &amp; penyimpanan riwayat lokal</td><td>Kode booking deterministik</td></tr>
          <tr><td><span class="font-mono">offlineHtmlBuilder.ts</span></td><td>Kompilasi 6 halaman statis mandiri lengkap gambar tertanam</td><td>Siap dipakai tanpa internet</td></tr>
        </tbody>
      </table>
    </div>

    <div class="callout-green">
      <span class="callout-title">Kebijakan Kerahasiaan Dokumen Manual Book</span>
      Sesuai permintaan pemilik sistem, berkas Manual Book PDF ini dikelola terpisah sebagai dokumentasi privat bagi pengelola dan tidak ditautkan di halaman publik website.
    </div>
  </main>
  ${renderRunningFooter('Bab 12 · Ringkasan Arsitektur & Rekayasa Sistem')}
</section>

<!-- ==================== HALAMAN 16: SALAM PENUTUP & KOLOFON RESMI ==================== -->
<section class="book-page cover-page">
  <div class="page-frame"></div>
  ${renderRunningHeader('Bab Akhir · Salam Penutup & Kolofon Resmi', 16, totalPages)}
  <main class="page-body" style="justify-content:space-between;">
    <div style="display:flex;flex-direction:column;gap:3.6mm;">
      <div class="chapter-head">
        <div>
          <p class="chapter-kicker">Bagian Akhir · Penutup &amp; Apresiasi</p>
          <h2 class="chapter-title">Salam <span class="accent">Penutup</span> &amp; Terima Kasih</h2>
        </div>
        <span class="chapter-numeral">END</span>
      </div>

      <div class="card" style="padding:5mm 5.8mm;border-width:1pt;">
        <p class="drop-cap" style="font-size:9.6pt;color:#2E2620;line-height:1.62;">
          Demikian keseluruhan isi <strong>Manual Book Website Geprek Aja</strong> ini kami hadirkan sebagai panduan menyeluruh dalam mengenal, mengoperasikan, dan merawat seluruh layanan digital outlet. Harapan kami, setiap halaman dari buku petunjuk ini mampu memudahkan pelanggan menikmati sajian hangat maupun membantu tim operasional memberikan pelayanan yang semakin cepat, ramah, dan terukur.
        </p>
        <p style="font-size:9.1pt;color:#5B5149;margin-top:2.8mm;line-height:1.6;">
          Penulis menyampaikan rasa terima kasih sebesar-besarnya kepada seluruh pihak, pengelola Geprek Aja Wonogiri, serta sivitas akademika <strong>${escapeHtml(MANUAL_BOOK_AUTHOR.university)}</strong> atas dukungan dan inspirasi selama perancangan sistem hingga penyusunan dokumentasi ini rampung dengan baik.
        </p>

        <div class="ornament-rule" style="margin:4mm 0 3mm;">❖ ✦ ❖</div>

        <div style="text-align:center;padding:1.5mm 3mm;">
          <p class="font-editorial" style="font-size:12pt;color:#C81E1E;line-height:1.45;">
            “Terima kasih telah membaca panduan ini hingga halaman akhir.<br />
            Hangat sajiannya, tulus pelayanannya, berkesan pengalamannya.”
          </p>
          <p style="font-size:8.4pt;color:#5B5149;margin-top:2mm;">
            Wassalamu’alaikum Warahmatullahi Wabarakatuh · Salam hangat dari Kabupaten Wonogiri.
          </p>
        </div>
      </div>

      <div class="card-warm" style="display:grid;grid-template-columns:56mm 1fr;gap:4mm;align-items:center;padding:3.4mm 4mm;">
        <div style="border-radius:2.4mm;overflow:hidden;border:0.8pt solid #E5D9C8;height:36mm;">
          <img src="${assets.closingDapurKrispiDataUri}" alt="Suasana dapur penyajian ayam geprek hangat" style="width:100%;height:100%;object-fit:cover;display:block;" />
        </div>
        <div>
          <div class="font-mono" style="font-size:7pt;font-weight:700;color:#EA580C;margin-bottom:0.8mm;">CATATAN AKHIR PENULIS</div>
          <div class="font-display" style="font-size:10.5pt;font-weight:800;color:#1E1915;margin-bottom:1mm;">Terbuka untuk Penyempurnaan Berkelanjutan</div>
          <p style="font-size:8pt;color:#5B5149;line-height:1.48;">
            Kebutuhan kuliner dan teknologi terus berkembang; masukan konstruktif dari pelanggan maupun pengguna sistem akan selalu menjadi bahan evaluasi berharga pada pembaruan edisi berikutnya.
          </p>
        </div>
      </div>
    </div>

    <div style="background:#1E1915;color:#FAF7F2;border-radius:3.4mm;padding:5.5mm 6.5mm;border:1.2pt solid #D97706;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6mm;">
        <div style="flex:1;">
          <div class="font-mono" style="font-size:7.2pt;letter-spacing:0.12em;color:#FDBA74;text-transform:uppercase;margin-bottom:1.2mm;">
            Kolofon &amp; Pengesahan Dokumen Resmi
          </div>
          <h3 class="font-display" style="margin:0;font-size:14pt;font-weight:800;color:#FFFFFF;">
            Manual Book Website Geprek Aja
          </h3>
          <p style="font-size:8.2pt;color:#E5D9C8;margin-top:1.2mm;line-height:1.45;">
            Edisi 16 Halaman A4 · Disusun sistematis satu lembar per halaman website beserta slide pelengkap dan salam penutup.
          </p>
        </div>
        <div style="text-align:right;border-left:0.8pt solid rgba(255,255,255,0.22);padding-left:5.5mm;min-width:64mm;">
          <div class="font-mono" style="font-size:7pt;color:#FDBA74;letter-spacing:0.08em;">PENYUSUN DOKUMEN</div>
          <div class="font-display" style="font-size:11.8pt;font-weight:800;color:#FFFFFF;margin-top:0.8mm;">
            ${escapeHtml(MANUAL_BOOK_AUTHOR.name)}
          </div>
          <div class="font-mono" style="font-size:10.2pt;font-weight:700;color:#FDE68A;margin-top:0.5mm;">
            NIM ${escapeHtml(MANUAL_BOOK_AUTHOR.nim)}
          </div>
          <div class="font-editorial" style="font-size:9.3pt;color:#FED7AA;margin-top:0.6mm;">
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

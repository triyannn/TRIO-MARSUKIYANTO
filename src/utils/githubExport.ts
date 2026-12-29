import JSZip from 'jszip';
import {
  CHICKEN_ADDONS,
  MENU_ITEMS,
  OUTLETS,
  PLATFORM_LINKS,
  RICE_OPTIONS,
  SPICE_LEVELS,
} from '../data/menuData';
import { DISH_PHOTO_PATHS } from '../data/dishPhotos';
import { getDishSvgMarkup } from './dishSvgArt';

export interface GitHubExportFile {
  path: string;
  content: string;
  language?: 'html' | 'css' | 'js' | 'ts' | 'json' | 'yaml' | 'md' | 'txt' | 'svg';
}

const FAVICON_PUBLIC_PATH = '/favicon.ico';
const MASCOT_PUBLIC_PATH =
  '/assets/aistudio/Logo_Ayam_Ceria_Geprek_Aja_1cb8013f.png';

export const GITHUB_MENU_VIDEOS: Array<{ publicPath: string; fileName: string }> = [
  {
    publicPath: '/assets/videos/geprek-aja-iklan-profil.mp4',
    fileName: 'geprek-aja-iklan-profil.mp4',
  },
  {
    publicPath: '/assets/videos/room-tour-geprek-aja.mp4',
    fileName: 'room-tour-geprek-aja.mp4',
  },
  {
    publicPath: '/assets/aistudio/gemini_generated_video_06863728_84d746f5.mp4',
    fileName: 'gemini_generated_video_06863728_84d746f5.mp4',
  },
  {
    publicPath: '/assets/aistudio/gemini_generated_video_6ef446c1_0310892f.mp4',
    fileName: 'gemini_generated_video_6ef446c1_0310892f.mp4',
  },
];

async function fetchAssetBytes(assetPath: string): Promise<Uint8Array | null> {
  if (typeof window === 'undefined' || typeof fetch === 'undefined') {
    return null;
  }
  try {
    const res = await fetch(assetPath);
    if (!res.ok) return null;
    const buffer = await res.arrayBuffer();
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
}

function buildSharedHead(title: string, description: string, basePrefix = ''): string {
  return `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="icon" type="image/x-icon" href="${basePrefix}assets/icon/favicon.ico" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=JetBrains+Mono:wght@500;700&family=Playfair+Display:ital,wght@1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${basePrefix}assets/style/css/geprek-style.css" />
</head>
<body class="ga-body" data-base="${basePrefix}">`;
}

function buildSharedHeader(
  activePage: 'beranda' | 'menu' | 'mitra' | 'voucher',
  basePrefix = ''
): string {
  const linkCls = (id: string) =>
    activePage === id ? ' class="ga-nav-link is-active"' : ' class="ga-nav-link"';
  const homeHref = `${basePrefix}index.html`;
  const menuHref = `${basePrefix}pages/menu.html`;
  const mitraHref = `${basePrefix}pages/mitra.html`;
  const voucherHref = `${basePrefix}pages/voucher.html`;
  return `
  <header class="ga-header">
    <div class="ga-accent-bar"></div>
    <div class="ga-container ga-header-inner">
      <a class="ga-brand" href="${homeHref}">
        <img src="${basePrefix}assets/logo/logo-ayam-geprek-aja.png" alt="Logo Ayam Ceria Geprek Aja" class="ga-brand-logo" />
        <span>Geprek <strong>Aja</strong></span>
      </a>
      <nav class="ga-nav" aria-label="Navigasi Halaman Utama">
        <a href="${homeHref}"${linkCls('beranda')}>Beranda</a>
        <a href="${menuHref}"${linkCls('menu')}>Menu</a>
        <a href="${mitraHref}"${linkCls('mitra')}>Open Mitra</a>
        <a href="${voucherHref}"${linkCls('voucher')}>Voucher &amp; Kode</a>
      </nav>
      <div class="ga-header-actions">
        <button type="button" id="ga-open-cart" class="ga-btn-primary">
          Keranjang (<span id="ga-cart-count">0</span>)
        </button>
        <button type="button" id="ga-mobile-toggle" class="ga-mobile-toggle" aria-label="Buka menu navigasi">Menu</button>
      </div>
    </div>
    <nav id="ga-mobile-nav" class="ga-mobile-nav" hidden aria-label="Navigasi Seluler">
      <a href="${homeHref}">Beranda</a>
      <a href="${menuHref}">Menu &amp; Paket</a>
      <a href="${mitraHref}">Open Mitra</a>
      <a href="${voucherHref}">Voucher &amp; Kode</a>
    </nav>
  </header>`;
}

function buildSharedCartAndFooter(basePrefix = ''): string {
  const homeHref = `${basePrefix}index.html`;
  const menuHref = `${basePrefix}pages/menu.html`;
  const mitraHref = `${basePrefix}pages/mitra.html`;
  const voucherHref = `${basePrefix}pages/voucher.html`;
  return `
  <div id="ga-customize-modal" class="ga-modal" hidden>
    <div class="ga-modal-panel">
      <div class="ga-drawer-head">
        <h3 id="ga-modal-title" style="margin:0;">Kustomisasi Pesanan</h3>
        <button type="button" id="ga-close-modal" class="ga-btn-outline">Tutup</button>
      </div>
      <div id="ga-modal-body" class="ga-modal-body"></div>
      <div class="ga-modal-foot">
        <strong id="ga-modal-price">Rp 0</strong>
        <button type="button" id="ga-modal-add" class="ga-btn-primary">Masukkan Keranjang</button>
      </div>
    </div>
  </div>

  <div id="ga-qris-modal" class="ga-modal" hidden>
    <div class="ga-modal-panel">
      <div class="ga-drawer-head">
        <h3 style="margin:0;">Pembayaran QRIS Standar Nasional</h3>
        <button type="button" id="ga-close-qris" class="ga-btn-outline">Batal</button>
      </div>
      <div id="ga-qris-body" class="ga-modal-body"></div>
      <div class="ga-modal-foot" style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #E8DFD1;padding-top:14px;">
        <strong id="ga-qris-total">Rp 0</strong>
        <button type="button" id="ga-qris-confirm" class="ga-btn-green">Konfirmasi Pembayaran &amp; Terbitkan Voucher</button>
      </div>
    </div>
  </div>

  <aside id="ga-cart-drawer" class="ga-drawer" hidden>
    <div class="ga-drawer-panel">
      <div class="ga-drawer-head">
        <h3 style="margin:0;">Keranjang Pesanan</h3>
        <button type="button" id="ga-close-cart" class="ga-btn-outline">Tutup</button>
      </div>
      <div id="ga-cart-items" class="ga-cart-list"></div>
      <div class="ga-drawer-foot">
        <div class="ga-total-row"><span>Total</span><strong id="ga-cart-total">Rp 0</strong></div>
        <select id="ga-fulfillment">
          <option value="pickup">Ambil Sendiri di Outlet (Gratis)</option>
          <option value="dinein">Makan di Sini (Gratis)</option>
          <option value="delivery">Antar Kurir Lokal (+Rp 8.000)</option>
        </select>
        <select id="ga-rice-option">
          ${RICE_OPTIONS.map((r) => `<option value="${r.id}">${r.name} (${r.priceDelta > 0 ? `+Rp ${r.priceDelta}` : 'Standar Gratis'})</option>`).join('')}
        </select>
        <input type="text" id="ga-customer-name" placeholder="Nama Pemesan" />
        <select id="ga-payment-method">
          <option value="QRIS Instan">QRIS Instan (Voucher Barcode)</option>
          <option value="E-Wallet">E-Wallet (GoPay / OVO / DANA)</option>
          <option value="Virtual Account">Transfer Virtual Account</option>
          <option value="Tunai Kasir">Bayar Tunai di Kasir</option>
        </select>
        <button type="button" id="ga-checkout-btn" class="ga-btn-primary">Bayar &amp; Terbitkan Barcode</button>
      </div>
    </div>
  </aside>

  <footer class="ga-footer">
    <div class="ga-container ga-footer-inner">
      <div>
        <strong>Geprek Aja</strong> · Kabupaten Wonogiri · Copyright © 2027 · Trio Marsukiyanto, Fauzia Dhiyaa' Farros, S.Kom., M.Kom.
      </div>
      <div class="ga-footer-links">
        <a href="${homeHref}">Beranda</a>
        <a href="${menuHref}">Menu</a>
        <a href="${mitraHref}">Open Mitra</a>
        <a href="${voucherHref}">Voucher &amp; Kode</a>
        <a href="https://wa.me/${PLATFORM_LINKS.whatsappMain}" target="_blank" rel="noopener noreferrer">WhatsApp 0838-2184-6574</a>
        <a href="https://www.instagram.com/geprek_aja.id" target="_blank" rel="noopener noreferrer">Instagram @geprek_aja.id</a>
        <a href="https://www.tiktok.com/@geprek_aja" target="_blank" rel="noopener noreferrer">TikTok @geprek_aja</a>
      </div>
    </div>
  </footer>

  <script src="${basePrefix}assets/style/js/geprek-order.js"></script>
</body>
</html>`;
}

export function buildGitHubStaticFiles(): GitHubExportFile[] {
  const menuJson = JSON.stringify(MENU_ITEMS, null, 2);
  const spiceJson = JSON.stringify(SPICE_LEVELS, null, 2);
  const addOnsJson = JSON.stringify(CHICKEN_ADDONS, null, 2);
  const outletsJson = JSON.stringify(OUTLETS, null, 2);

  const geprekStyleCss = `:root {
  --ga-bg: #FAF7F2;
  --ga-surface: #FFFFFF;
  --ga-surface-warm: #F5EFE6;
  --ga-ink: #1E1915;
  --ga-muted: #5B5149;
  --ga-border: #E8DFD1;
  --ga-red: #C81E1E;
  --ga-red-dark: #991B1B;
  --ga-orange: #EA580C;
  --ga-green: #166534;
  --ga-green-dark: #14532D;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body.ga-body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  background: var(--ga-bg);
  color: var(--ga-ink);
  line-height: 1.6;
  overflow-x: clip;
}
main.ga-main { flex: 1; }
h1, h2, h3, h4 {
  font-family: 'Bricolage Grotesque', system-ui, sans-serif;
  margin: 0 0 0.65rem;
  letter-spacing: -0.02em;
}
.ga-editorial {
  font-family: 'Playfair Display', Georgia, serif;
  font-style: italic;
  color: var(--ga-red);
}
.ga-accent-bar {
  height: 4px;
  width: 100%;
  background: linear-gradient(90deg, var(--ga-green), var(--ga-orange), var(--ga-red));
}
.ga-container { max-width: 1152px; margin: 0 auto; padding: 0 20px; }
.ga-header {
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--ga-border);
  position: sticky;
  top: 0;
  z-index: 40;
}
.ga-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 64px;
}
.ga-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 800;
  font-size: 1.25rem;
  color: var(--ga-ink);
  text-decoration: none;
  white-space: nowrap;
}
.ga-brand strong { color: var(--ga-red); }
.ga-brand-logo { width: 34px; height: 34px; object-fit: contain; }
.ga-nav { display: flex; gap: 24px; }
.ga-nav-link {
  color: var(--ga-muted);
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 600;
  padding: 6px 0;
  border-bottom: 2px solid transparent;
  white-space: nowrap;
}
.ga-nav-link:hover { color: var(--ga-ink); border-bottom-color: var(--ga-border); }
.ga-nav-link.is-active { color: var(--ga-red); font-weight: 700; border-bottom-color: var(--ga-red); }
.ga-header-actions { display: flex; align-items: center; gap: 8px; }
.ga-mobile-toggle {
  display: none;
  border: 1px solid var(--ga-border);
  background: #FFF;
  color: var(--ga-ink);
  padding: 8px 12px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.82rem;
  cursor: pointer;
}
.ga-mobile-nav {
  border-top: 1px solid var(--ga-border);
  background: #FFF;
  padding: 10px 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ga-mobile-nav[hidden] { display: none; }
.ga-mobile-nav a {
  text-decoration: none;
  color: var(--ga-ink);
  font-weight: 600;
  font-size: 0.9rem;
  padding: 8px 10px;
  border-radius: 8px;
}
.ga-mobile-nav a:hover { background: var(--ga-surface-warm); }

.ga-btn-primary, .ga-btn-green, .ga-btn-orange, .ga-btn-outline {
  border-radius: 10px;
  padding: 10px 16px;
  font-weight: 600;
  font-size: 0.88rem;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  white-space: nowrap;
  transition: background-color 0.2s ease, transform 0.15s ease;
}
.ga-btn-primary { background: var(--ga-red); color: #FFF; }
.ga-btn-primary:hover { background: var(--ga-red-dark); }
.ga-btn-green { background: var(--ga-green); color: #FFF; }
.ga-btn-green:hover { background: var(--ga-green-dark); }
.ga-btn-orange { background: var(--ga-orange); color: #FFF; }
.ga-btn-orange:hover { background: #C2410C; }
.ga-btn-outline { background: var(--ga-surface); color: var(--ga-ink); border: 1px solid var(--ga-border); }
.ga-btn-outline:hover { background: var(--ga-surface-warm); }

.ga-hero-grid {
  display: grid;
  grid-template-columns: 1.25fr 0.95fr;
  gap: 32px;
  align-items: center;
}
.ga-kicker { color: var(--ga-green); font-size: 0.82rem; font-weight: 700; margin: 0 0 8px; }
h1 { font-size: clamp(2rem, 4vw, 3.25rem); line-height: 1.08; }
.ga-lead { color: var(--ga-muted); max-width: 58ch; margin: 0 0 22px; }
.ga-hero-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 16px; }

@keyframes mascotFloat {
  0%, 100% { transform: translateY(0px) rotate(-1deg); }
  50% { transform: translateY(-6px) rotate(1deg); }
}
.ga-mascot-float { width: 148px; height: 148px; object-fit: contain; animation: mascotFloat 4s ease-in-out infinite; }
.ga-mascot-card {
  background: linear-gradient(135deg, #ECFDF5 0%, #FFF7ED 55%, #FEF2F2 100%);
  border: 1px solid var(--ga-border);
  border-radius: 18px;
  padding: 24px;
  text-align: center;
}
.ga-mascot-title { font-weight: 700; color: var(--ga-green); font-size: 0.86rem; margin: 8px 0 4px; }
.ga-mascot-msg {
  background: #FFF;
  border: 1px solid var(--ga-border);
  border-radius: 10px;
  padding: 12px;
  font-size: 0.9rem;
  font-weight: 600;
  margin: 0 0 12px;
}

.ga-section { padding: 40px 20px; }
.ga-section-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 22px; }
.ga-tabs { display: flex; flex-wrap: wrap; gap: 6px; background: var(--ga-surface-warm); padding: 4px; border-radius: 10px; border: 1px solid var(--ga-border); }
.ga-tab {
  border: none;
  background: transparent;
  padding: 8px 14px;
  border-radius: 7px;
  font-weight: 600;
  font-size: 0.84rem;
  cursor: pointer;
  color: var(--ga-muted);
}
.ga-tab.is-active { background: #FFF; color: var(--ga-ink); box-shadow: 0 1px 2px rgba(30, 25, 21, 0.08); }

.ga-pillars { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 16px; margin-top: 26px; }
.ga-pillar { background: #FFF; border: 1px solid var(--ga-border); border-radius: 14px; padding: 18px; min-width: 0; }
.ga-pillar strong { display: block; margin-bottom: 4px; font-family: 'Bricolage Grotesque', sans-serif; }
.ga-pillar p { margin: 0; font-size: 0.86rem; color: var(--ga-muted); }

.ga-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 270px), 1fr)); gap: 22px; }
.ga-card {
  background: var(--ga-surface);
  border: 1px solid var(--ga-border);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
  transition: border-color 0.2s ease, transform 0.2s ease;
}
.ga-card:hover { border-color: #D97706; transform: translateY(-2px); }
.ga-card-img-wrap { aspect-ratio: 4 / 3; width: 100%; border-bottom: 1px solid var(--ga-border); background: var(--ga-surface-warm); }
.ga-card-img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ga-card-body { padding: 18px; }
.ga-card-meta { font-size: 0.76rem; color: var(--ga-muted); margin-bottom: 4px; }
.ga-card-tag { display: inline-block; font-size: 0.72rem; font-weight: 700; color: var(--ga-orange); margin-bottom: 4px; }
.ga-card-price { font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 1rem; font-variant-numeric: tabular-nums; }
.ga-card-foot { padding: 12px 18px 16px; display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; align-items: center; border-top: 1px solid var(--ga-surface-warm); }

.ga-location-box, .ga-voucher-box, .ga-mitra-box {
  background: var(--ga-surface);
  border: 1px solid var(--ga-border);
  border-radius: 16px;
  padding: 24px;
  min-width: 0;
}

.ga-mitra-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap: 10px; margin-top: 16px; }
.ga-mitra-form input, .ga-mitra-form select,
.ga-drawer-foot input, .ga-drawer-foot select,
.ga-modal-body input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--ga-border);
  border-radius: 8px;
  font-size: 0.88rem;
  font-family: inherit;
  background: #FFF;
  color: var(--ga-ink);
}

.ga-modal {
  position: fixed;
  inset: 0;
  background: rgba(30, 25, 21, 0.55);
  z-index: 65;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.ga-modal[hidden] { display: none; }
.ga-modal-panel {
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  background: #FFF;
  border: 1px solid var(--ga-border);
  border-radius: 16px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.ga-modal-body { display: flex; flex-direction: column; gap: 14px; }
.ga-modal-foot { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--ga-border); padding-top: 14px; }
.ga-option-grid { display: flex; flex-wrap: wrap; gap: 6px; }
.ga-chip-btn {
  border: 1px solid var(--ga-border);
  background: var(--ga-bg);
  color: var(--ga-ink);
  padding: 7px 11px;
  border-radius: 8px;
  font-size: 0.8rem;
  cursor: pointer;
}
.ga-chip-btn.is-selected { border-color: var(--ga-red); background: #FEF2F2; color: var(--ga-red); font-weight: 700; }

.ga-drawer { position: fixed; inset: 0; background: rgba(30, 25, 21, 0.5); z-index: 60; display: flex; justify-content: flex-end; }
.ga-drawer[hidden] { display: none; }
.ga-drawer-panel {
  width: 100%;
  max-width: 430px;
  background: #FFF;
  height: 100%;
  padding: 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow-y: auto;
  gap: 14px;
}
.ga-drawer-head { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--ga-border); padding-bottom: 12px; }
.ga-cart-list { flex: 1; overflow-y: auto; }
.ga-drawer-foot { border-top: 1px solid var(--ga-border); padding-top: 14px; display: flex; flex-direction: column; gap: 10px; }
.ga-total-row { display: flex; justify-content: space-between; font-size: 1.05rem; }

.ga-barcode-wrap {
  background: #FFF;
  border: 1px dashed var(--ga-border);
  border-radius: 10px;
  padding: 16px;
  text-align: center;
  margin: 12px 0;
}
.ga-qris-card {
  border: 1px solid #D8CBB8;
  border-radius: 14px;
  overflow: hidden;
  background: #FFF;
}
.ga-qris-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid var(--ga-border);
  background: #FFF;
}
.ga-qris-gpn {
  font-size: 0.72rem;
  font-weight: 800;
  color: #991B1B;
  background: #FEF2F2;
  border: 1px solid #FECACA;
  padding: 3px 8px;
  border-radius: 6px;
}
.ga-voucher-status { color: var(--ga-green); font-weight: 700; white-space: nowrap; }

.ga-footer { border-top: 1px solid var(--ga-border); background: var(--ga-surface); padding: 26px 0; margin-top: auto; }
.ga-footer-inner { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; align-items: center; }
.ga-footer-links { display: flex; gap: 18px; flex-wrap: wrap; }
.ga-footer-links a { color: var(--ga-muted); text-decoration: none; font-size: 0.88rem; }
.ga-footer-links a:hover { color: var(--ga-red); }

@media (max-width: 960px) {
  .ga-nav { display: none; }
  .ga-mobile-toggle { display: inline-flex; }
  .ga-hero-grid { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .ga-container { padding: 0 14px; }
  .ga-section { padding: 28px 14px; }
  .ga-header-inner { gap: 8px; }
  .ga-brand { font-size: 1.05rem; gap: 6px; }
  .ga-btn-primary, .ga-btn-green, .ga-btn-orange, .ga-btn-outline { padding: 9px 12px; font-size: 0.82rem; }
  .ga-hero-actions .ga-btn-primary,
  .ga-hero-actions .ga-btn-green { width: 100%; }
  .ga-location-box, .ga-voucher-box, .ga-mitra-box { padding: 16px; }
  .ga-modal { padding: 0; align-items: flex-end; }
  .ga-modal-panel { border-radius: 16px 16px 0 0; max-height: 92dvh; padding: 16px; }
  .ga-drawer-panel { padding: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .ga-mascot-float { animation: none; }
}
@media print {
  header, footer, .ga-no-print { display: none !important; }
}
`;

  const geprekOrderJs = `(function() {
  var MENU = ${menuJson};
  var SPICE = ${spiceJson};
  var ADDONS = ${addOnsJson};
  var OUTLETS = ${outletsJson};
  var RICE_OPTS = ${JSON.stringify(RICE_OPTIONS.map((r) => ({ id: r.id, name: r.name, priceDelta: r.priceDelta })))};
  var VOUCHER_STORAGE = 'geprek_aja_vouchers_v1';
  var CART_STORAGE = 'geprek_aja_cart_v2';
  var basePrefix = document.body.getAttribute('data-base') || '';
  var assetBase = basePrefix + 'assets/menu/';
  var voucherPageUrl = basePrefix + 'pages/voucher.html';

  var CODE39 = {
    '0':'nnnwwnwnn','1':'wnnwnnnnw','2':'nnwwnnnnw','3':'wnwwnnnnn',
    '4':'nnnwwnnnw','5':'wnnwwnnnn','6':'nnwwwnnnn','7':'nnnwnnwnw',
    '8':'wnnwnnwnn','9':'nnwwnnwnn','A':'wnnnnwnnw','B':'nnwnnwnnw',
    'C':'wnwnnwnnn','D':'nnnnwwnnw','E':'wnnnwwnnn','F':'nnwnwwnnn',
    'G':'nnnnnwwnw','H':'wnnnnwwnn','I':'nnwnnwwnn','J':'nnnnwwwnn',
    'K':'wnnnnnnww','L':'nnwnnnnww','M':'wnwnnnnwn','N':'nnnnwnnww',
    'O':'wnnnwnnwn','P':'nnwnwnnwn','Q':'nnnnnnwww','R':'wnnnnnwwn',
    'S':'nnwnnnwwn','T':'nnnnwnwwn','U':'wwnnnnnnw','V':'nwwnnnnnw',
    'W':'wwwnnnnnn','X':'nwnnwnnnw','Y':'wwnnwnnnn','Z':'nwwnwnnnn',
    '-':'nwnnnnwnw','*':'nwnnwnwnn'
  };

  var cart = [];
  try {
    cart = JSON.parse(localStorage.getItem(CART_STORAGE) || '[]');
  } catch (e) {
    cart = [];
  }

  var activeFilter = 'all';
  var activeOutletId = OUTLETS[0] ? OUTLETS[0].id : '';
  var modalState = null;
  var greetIndex = 0;
  var greetings = [
    'Hallo! Ada ayam geprek renyah & sambal ulek segar hari ini!',
    'Mau Mozza leleh, Lombok Ijo wangi, atau Pedas Nagih level 0–5?',
    'Semua ' + MENU.length + ' menu punya sajian visual & racikan sambal berbeda!',
    'Bayar QRIS langsung terbit Voucher Barcode untuk kasir Wonogiri!'
  ];

  function persistCart() {
    try { localStorage.setItem(CART_STORAGE, JSON.stringify(cart)); } catch (e) {}
  }

  function formatRp(n) {
    return 'Rp ' + Math.round(n).toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.');
  }

  function encodeBarcodeSvg(code) {
    var upper = '*' + String(code || 'GPA-000000-0000').toUpperCase() + '*';
    var x = 0;
    var rects = [];
    for (var i = 0; i < upper.length; i++) {
      var pat = CODE39[upper[i]] || CODE39['-'];
      for (var j = 0; j < pat.length; j++) {
        var w = pat[j] === 'w' ? 3.5 : 1.4;
        if (j % 2 === 0) {
          rects.push('<rect x="' + x + '" y="0" width="' + w + '" height="54" fill="#1E1915" />');
        }
        x += w;
      }
      x += 1.4;
    }
    return '<svg viewBox="0 0 ' + Math.ceil(x) + ' 54" width="100%" height="58" role="img" aria-label="Barcode Voucher ' + code + '">' + rects.join('') + '</svg>';
  }

  function loadVouchers() {
    try { return JSON.parse(localStorage.getItem(VOUCHER_STORAGE) || '[]'); } catch (e) { return []; }
  }

  function saveVoucher(v) {
    var list = loadVouchers();
    list.unshift(v);
    try { localStorage.setItem(VOUCHER_STORAGE, JSON.stringify(list.slice(0, 10))); } catch (e) {}
  }

  function renderMenuGrid(targetId, limitItems) {
    var grid = document.getElementById(targetId);
    if (!grid) return;
    var items = MENU.filter(function(m) { return activeFilter === 'all' || m.category === activeFilter; });
    if (limitItems) items = items.slice(0, limitItems);
    grid.innerHTML = items.map(function(item) {
      var jpgSrc = assetBase + 'menu-' + item.id + '.jpg';
      var svgFallback = assetBase + 'menu-' + item.id + '.svg';
      return '<article class="ga-card">' +
        '<div>' +
          '<div class="ga-card-img-wrap">' +
            '<img class="ga-card-img" src="' + jpgSrc + '" onerror="this.onerror=null;this.src=\'' + svgFallback + '\';" alt="' + item.name + '" loading="lazy" />' +
          '</div>' +
          '<div class="ga-card-body">' +
            (item.featuredTag ? '<span class="ga-card-tag">' + item.featuredTag + '</span>' : '') +
            '<div class="ga-card-meta">' + item.categoryLabel + ' · ' + item.shortSpec + '</div>' +
            '<h3>' + item.name + '</h3>' +
            '<p style="color:#5B5149;font-size:0.86rem;margin:0;">' + item.description + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="ga-card-foot">' +
          '<span class="ga-card-price">' + formatRp(item.price) + '</span>' +
          '<button type="button" class="ga-btn-primary ga-open-modal" data-id="' + item.id + '">' +
            (item.isSpicyCustomizable ? 'Pilih Level &amp; Pesan' : 'Pilih &amp; Tambah') +
          '</button>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function openCustomizeModal(menuId) {
    var item = MENU.find(function(m) { return m.id === menuId; });
    if (!item) return;
    var opts = item.defaultCutOptions || item.drinkTempOptions || ['Standar'];
    modalState = { item: item, spice: item.isSpicyCustomizable ? 2 : null, option: opts[0], addOns: [], note: '' };
    var modal = document.getElementById('ga-customize-modal');
    var titleEl = document.getElementById('ga-modal-title');
    if (titleEl) titleEl.textContent = item.name;
    renderModalBody();
    if (modal) modal.hidden = false;
  }

  function computeModalUnitPrice() {
    if (!modalState) return 0;
    var spFound = SPICE.find(function(s) { return s.level === modalState.spice; });
    var extraSpice = spFound ? spFound.priceDelta : 0;
    var extraAddOns = modalState.addOns.reduce(function(sum, id) {
      var found = ADDONS.find(function(a) { return a.id === id; });
      return sum + (found ? found.price : 0);
    }, 0);
    return modalState.item.price + extraSpice + extraAddOns;
  }

  function renderModalBody() {
    var body = document.getElementById('ga-modal-body');
    var priceEl = document.getElementById('ga-modal-price');
    if (!body || !modalState) return;
    var item = modalState.item;
    var opts = item.defaultCutOptions || item.drinkTempOptions || ['Standar'];

    var spiceHtml = item.isSpicyCustomizable
      ? '<div><strong style="display:block;font-size:0.84rem;margin-bottom:6px;">Pilih Level Kepedasan</strong>' +
          '<div class="ga-option-grid">' +
          SPICE.map(function(s) {
            return '<button type="button" class="ga-chip-btn ga-m-spice' + (modalState.spice === s.level ? ' is-selected' : '') + '" data-lvl="' + s.level + '">' +
              'Lv.' + s.level + ' ' + s.name + (s.priceDelta ? ' (+2rb)' : '') +
            '</button>';
          }).join('') +
        '</div></div>'
      : '';

    var optHtml = '<div><strong style="display:block;font-size:0.84rem;margin-bottom:6px;">Pilihan Penyajian / Potongan</strong>' +
      '<div class="ga-option-grid">' +
      opts.map(function(o) {
        return '<button type="button" class="ga-chip-btn ga-m-opt' + (modalState.option === o ? ' is-selected' : '') + '" data-opt="' + o + '">' + o + '</button>';
      }).join('') +
      '</div></div>';

    var addOnsHtml = item.category !== 'minuman'
      ? '<div><strong style="display:block;font-size:0.84rem;margin-bottom:6px;">Add-ons Olahan Ayam &amp; Pelengkap</strong>' +
          '<div class="ga-option-grid">' +
          ADDONS.map(function(a) {
            var active = modalState.addOns.indexOf(a.id) >= 0;
            return '<button type="button" class="ga-chip-btn ga-m-addon' + (active ? ' is-selected' : '') + '" data-addon="' + a.id + '">' +
              a.name + ' (+' + formatRp(a.price) + ')' +
            '</button>';
          }).join('') +
        '</div></div>'
      : '';

    body.innerHTML = spiceHtml + optHtml + addOnsHtml +
      '<div><label style="display:block;font-size:0.84rem;font-weight:700;margin-bottom:6px;">Catatan Dapur (Opsional)</label>' +
      '<input type="text" id="ga-modal-note" value="' + (modalState.note || '') + '" placeholder="Contoh: sambal dipisah, nasi hangat..." /></div>';

    if (priceEl) priceEl.textContent = formatRp(computeModalUnitPrice());
  }

  function renderCart() {
    var countEl = document.getElementById('ga-cart-count');
    var itemsEl = document.getElementById('ga-cart-items');
    var totalEl = document.getElementById('ga-cart-total');
    var count = cart.reduce(function(acc, c) { return acc + c.qty; }, 0);
    if (countEl) countEl.textContent = String(count);
    if (!itemsEl || !totalEl) return;

    var fulfillEl = document.getElementById('ga-fulfillment');
    var riceEl = document.getElementById('ga-rice-option');
    var riceObj = RICE_OPTS.find(function(r) { return r.id === (riceEl ? riceEl.value : 'nasi-putih'); }) || RICE_OPTS[0];
    var fee = fulfillEl && fulfillEl.value === 'delivery' ? 8000 : 0;
    var riceFee = cart.length > 0 && riceObj ? riceObj.priceDelta : 0;
    var sub = cart.reduce(function(acc, c) { return acc + c.price * c.qty; }, 0);
    totalEl.textContent = formatRp(cart.length > 0 ? sub + fee + riceFee : 0);

    if (cart.length === 0) {
      itemsEl.innerHTML = '<p style="color:#5B5149;font-size:0.9rem;">Keranjang masih kosong. Buka halaman <a href="menu.html" style="color:#C81E1E;font-weight:700;">Menu</a> untuk memilih pesanan.</p>';
      return;
    }

    itemsEl.innerHTML = cart.map(function(c, idx) {
      return '<div style="padding:10px 0;border-bottom:1px solid #E8DFD1;display:flex;justify-content:space-between;gap:10px;align-items:center;">' +
        '<div><strong>' + c.qty + 'x ' + c.name + '</strong>' +
          '<div style="font-size:0.78rem;color:#5B5149;">' +
            (c.spice !== null ? 'Level ' + c.spice + ' · ' : '') + c.option +
            (c.addOnNames.length ? ' · +' + c.addOnNames.join(', ') : '') +
          '</div>' +
        '</div>' +
        '<div style="text-align:right;white-space:nowrap;">' +
          '<div style="font-family:JetBrains Mono,monospace;font-weight:600;font-size:0.86rem;">' + formatRp(c.price * c.qty) + '</div>' +
          '<button type="button" class="ga-cart-del" data-idx="' + idx + '" style="background:none;border:none;color:#C81E1E;font-size:0.75rem;cursor:pointer;padding:2px 0;">Hapus</button>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  function renderOutlets() {
    var tabsEl = document.getElementById('ga-outlet-tabs');
    var detailEl = document.getElementById('ga-outlet-detail');
    if (!tabsEl || !detailEl) return;

    tabsEl.innerHTML = OUTLETS.map(function(o) {
      return '<button type="button" class="ga-tab ga-outlet-tab' + (o.id === activeOutletId ? ' is-active' : '') + '" data-outlet="' + o.id + '">' + o.name.replace('Outlet ', '') + '</button>';
    }).join('');

    var active = OUTLETS.find(function(o) { return o.id === activeOutletId; }) || OUTLETS[0];
    if (!active) return;

    detailEl.innerHTML = '<p class="ga-kicker">' + active.district + ' · ' + active.hours + '</p>' +
      '<h2 style="margin-bottom:6px;">' + active.name + '</h2>' +
      '<p style="color:#5B5149;margin:0 0 10px;">' + active.address + '</p>' +
      '<p style="font-size:0.84rem;margin:0 0 14px;">Patokan: ' + active.landmarks.join(' · ') + '</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
        '<a href="' + active.googleMapsUrl + '" target="_blank" rel="noopener noreferrer" class="ga-btn-primary">Buka Google Maps</a>' +
        '<a href="' + active.shopeeFoodUrl + '" target="_blank" rel="noopener noreferrer" class="ga-btn-orange">ShopeeFood</a>' +
        '<a href="' + active.grabFoodUrl + '" target="_blank" rel="noopener noreferrer" class="ga-btn-green">GrabFood</a>' +
        '<a href="https://wa.me/' + active.whatsapp + '" target="_blank" rel="noopener noreferrer" class="ga-btn-outline">WhatsApp 0838-2184-6574</a>' +
      '</div>';
  }

  function renderVouchersList() {
    var voucherEl = document.getElementById('ga-voucher-display');
    if (!voucherEl) return;
    var list = loadVouchers();
    if (!list.length) {
      voucherEl.innerHTML = '<p style="color:#5B5149;margin:0 0 14px;">Belum ada voucher aktif. Selesaikan pemesanan di halaman Menu untuk menerbitkan barcode Code-39 kasir.</p>' +
        '<a href="menu.html" class="ga-btn-primary">Pesan Menu Sekarang &rarr;</a>';
      return;
    }
    voucherEl.innerHTML = list.map(function(v) {
      return '<div style="padding:18px;border:1px solid #E8DFD1;border-radius:12px;margin-bottom:14px;background:#FAF7F2;">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;align-items:center;">' +
          '<div><strong style="font-size:1.1rem;">Voucher Kasir: ' + v.code + '</strong><div style="font-size:0.84rem;color:#5B5149;">Pemesan: ' + v.customerName + ' · Metode: ' + v.paymentMethod + ' · Outlet: ' + v.outletName + '</div></div>' +
          '<span class="ga-voucher-status">' + (v.paid ? 'LUNAS · SIAP TUKAR' : 'BAYAR DI KASIR') + '</span>' +
        '</div>' +
        '<div class="ga-barcode-wrap">' + encodeBarcodeSvg(v.code) + '<div style="font-family:JetBrains Mono,monospace;font-size:0.9rem;font-weight:700;margin-top:6px;">' + v.code + '</div></div>' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">' +
          '<strong>Total: ' + formatRp(v.total) + '</strong>' +
          '<div style="display:flex;gap:8px;">' +
            '<button type="button" onclick="window.print()" class="ga-btn-outline ga-no-print">Cetak Voucher</button>' +
            '<a href="https://wa.me/6283821846574?text=' + encodeURIComponent('Halo Geprek Aja! Pesanan kode ' + v.code + ' a/n ' + v.customerName + ' total ' + formatRp(v.total)) + '" target="_blank" rel="noopener noreferrer" class="ga-btn-green ga-no-print">Kirim ke WhatsApp</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  function buildQrisMatrixSvg(refText, totalAmount) {
    var size = 21;
    var cell = 8;
    var seedStr = String(refText) + ':' + String(totalAmount);
    var hash = 2166136261;
    for (var s = 0; s < seedStr.length; s++) {
      hash ^= seedStr.charCodeAt(s);
      hash = Math.imul(hash, 16777619);
    }
    var rects = [];
    function finder(fx, fy) {
      rects.push('<rect x="' + (fx * cell) + '" y="' + (fy * cell) + '" width="' + (7 * cell) + '" height="' + (7 * cell) + '" fill="#1E1915"/>');
      rects.push('<rect x="' + ((fx + 1) * cell) + '" y="' + ((fy + 1) * cell) + '" width="' + (5 * cell) + '" height="' + (5 * cell) + '" fill="#FFFFFF"/>');
      rects.push('<rect x="' + ((fx + 2) * cell) + '" y="' + ((fy + 2) * cell) + '" width="' + (3 * cell) + '" height="' + (3 * cell) + '" fill="#D91A2A"/>');
    }
    finder(0, 0);
    finder(size - 7, 0);
    finder(0, size - 7);
    for (var r = 0; r < size; r++) {
      for (var c = 0; c < size; c++) {
        var inTL = r < 8 && c < 8;
        var inTR = r < 8 && c >= size - 8;
        var inBL = r >= size - 8 && c < 8;
        if (inTL || inTR || inBL) continue;
        hash ^= (hash << 13);
        hash ^= (hash >>> 17);
        hash ^= (hash << 5);
        if ((hash & 1) === 1) {
          rects.push('<rect x="' + (c * cell) + '" y="' + (r * cell) + '" width="' + cell + '" height="' + cell + '" fill="#111111"/>');
        }
      }
    }
    var dim = size * cell;
    return '<svg viewBox="0 0 ' + dim + ' ' + dim + '" width="184" height="184" role="img" aria-label="QRIS GEPREK AJA WONOGIRI">' + rects.join('') + '</svg>';
  }

  var pendingGatewayOrder = null;

  function openQrisGateway(orderData) {
    pendingGatewayOrder = orderData;
    var modal = document.getElementById('ga-qris-modal');
    var body = document.getElementById('ga-qris-body');
    var totalEl = document.getElementById('ga-qris-total');
    if (totalEl) totalEl.textContent = formatRp(orderData.total);
    if (body) {
      body.innerHTML =
        '<div class="ga-qris-card">' +
          '<div class="ga-qris-head">' +
            '<div><strong style="font-size:1.05rem;">QRIS</strong><span style="display:block;font-size:0.72rem;color:#5B5149;">QR Code Standar Pembayaran Nasional</span></div>' +
            '<span class="ga-qris-gpn">GPN</span>' +
          '</div>' +
          '<div style="padding:16px;text-align:center;">' +
            '<strong style="display:block;font-size:0.98rem;">GEPREK AJA</strong>' +
            '<div style="font-size:0.78rem;color:#5B5149;margin-bottom:8px;">' + orderData.outletName + ' · NMID: ID1026565859703 · A01</div>' +
            '<div style="display:inline-block;padding:10px;border:2px solid #1E1915;border-radius:12px;background:#FFF;">' +
              buildQrisMatrixSvg(orderData.code, orderData.total) +
            '</div>' +
            '<div style="font-size:0.76rem;color:#166534;margin-top:8px;font-weight:700;">Pembayaran / Konfirmasi: 0838-2184-6574 (a.n. GEPREK AJA)</div>' +
            '<div style="font-size:0.76rem;color:#5B5149;margin-top:4px;">Mendukung GoPay · OVO · DANA · ShopeePay · BCA · Mandiri · BRI</div>' +
          '</div>' +
        '</div>';
    }
    if (modal) modal.hidden = false;
  }

  function finalizeStaticOrder(orderData, paidFlag) {
    saveVoucher({
      code: orderData.code,
      customerName: orderData.customerName,
      paymentMethod: orderData.paymentMethod,
      outletName: orderData.outletName,
      total: orderData.total,
      paid: paidFlag
    });
    cart = [];
    persistCart();
    renderCart();
    window.location.href = voucherPageUrl;
  }

  document.addEventListener('click', function(e) {
    if (e.target.id === 'ga-mobile-toggle') {
      var mNav = document.getElementById('ga-mobile-nav');
      if (mNav) mNav.hidden = !mNav.hidden;
      return;
    }

    var tab = e.target.closest('.ga-tab[data-filter]');
    if (tab) {
      document.querySelectorAll('.ga-tab[data-filter]').forEach(function(t) { t.classList.remove('is-active'); });
      tab.classList.add('is-active');
      activeFilter = tab.getAttribute('data-filter') || 'all';
      renderMenuGrid('ga-menu-grid');
      return;
    }

    var outletTab = e.target.closest('.ga-outlet-tab');
    if (outletTab) {
      activeOutletId = outletTab.getAttribute('data-outlet') || activeOutletId;
      renderOutlets();
      return;
    }

    var modalBtn = e.target.closest('.ga-open-modal');
    if (modalBtn) { openCustomizeModal(modalBtn.getAttribute('data-id')); return; }

    if (e.target.id === 'ga-close-modal') {
      document.getElementById('ga-customize-modal').hidden = true;
      return;
    }

    var spiceChip = e.target.closest('.ga-m-spice');
    if (spiceChip && modalState) { modalState.spice = Number(spiceChip.getAttribute('data-lvl')); renderModalBody(); return; }

    var optChip = e.target.closest('.ga-m-opt');
    if (optChip && modalState) { modalState.option = optChip.getAttribute('data-opt') || 'Standar'; renderModalBody(); return; }

    var addonChip = e.target.closest('.ga-m-addon');
    if (addonChip && modalState) {
      var aid = addonChip.getAttribute('data-addon');
      var pos = modalState.addOns.indexOf(aid);
      if (pos >= 0) modalState.addOns.splice(pos, 1); else modalState.addOns.push(aid);
      renderModalBody();
      return;
    }

    if (e.target.id === 'ga-modal-add' && modalState) {
      var noteEl = document.getElementById('ga-modal-note');
      var addOnNames = modalState.addOns.map(function(id) {
        var found = ADDONS.find(function(a) { return a.id === id; });
        return found ? found.name : '';
      }).filter(Boolean);
      cart.push({
        id: modalState.item.id,
        name: modalState.item.name,
        price: computeModalUnitPrice(),
        qty: 1,
        spice: modalState.spice,
        option: modalState.option,
        addOnNames: addOnNames,
        note: noteEl ? noteEl.value.trim() : ''
      });
      persistCart();
      document.getElementById('ga-customize-modal').hidden = true;
      renderCart();
      document.getElementById('ga-cart-drawer').hidden = false;
      return;
    }

    var delBtn = e.target.closest('.ga-cart-del');
    if (delBtn) {
      cart.splice(Number(delBtn.getAttribute('data-idx')), 1);
      persistCart();
      renderCart();
      return;
    }

    if (e.target.id === 'ga-open-cart') { document.getElementById('ga-cart-drawer').hidden = false; return; }
    if (e.target.id === 'ga-close-cart') { document.getElementById('ga-cart-drawer').hidden = true; return; }

    if (e.target.id === 'ga-greet-btn') {
      greetIndex = (greetIndex + 1) % greetings.length;
      var bubble = document.getElementById('ga-mascot-bubble');
      if (bubble) bubble.textContent = greetings[greetIndex];
      return;
    }

    if (e.target.id === 'ga-mitra-send') {
      var mName = (document.getElementById('ga-mitra-name').value || 'Calon Mitra').trim();
      var mCity = (document.getElementById('ga-mitra-city').value || 'Wonogiri').trim();
      var mPkg = document.getElementById('ga-mitra-pkg').value;
      var txt = 'Halo Tim Kemitraan Geprek Aja!\\nNama: ' + mName + '\\nPaket: ' + mPkg + '\\nLokasi: ' + mCity + '\\nMohon info detail Open Mitra. Terima kasih.';
      window.open('https://wa.me/6283821846574?text=' + encodeURIComponent(txt), '_blank', 'noopener');
      return;
    }

    if (e.target.id === 'ga-close-qris') {
      document.getElementById('ga-qris-modal').hidden = true;
      return;
    }

    if (e.target.id === 'ga-qris-confirm' && pendingGatewayOrder) {
      document.getElementById('ga-qris-modal').hidden = true;
      finalizeStaticOrder(pendingGatewayOrder, true);
      return;
    }

    if (e.target.id === 'ga-checkout-btn') {
      if (cart.length === 0) return;
      var cName = (document.getElementById('ga-customer-name').value || 'Pelanggan Geprek Aja').trim();
      var payMethod = document.getElementById('ga-payment-method').value;
      var fulfillEl = document.getElementById('ga-fulfillment');
      var riceEl = document.getElementById('ga-rice-option');
      var riceObj = RICE_OPTS.find(function(r) { return r.id === (riceEl ? riceEl.value : 'nasi-putih'); }) || RICE_OPTS[0];
      var fee = fulfillEl && fulfillEl.value === 'delivery' ? 8000 : 0;
      var riceFee = riceObj ? riceObj.priceDelta : 0;
      var total = cart.reduce(function(acc, c) { return acc + c.price * c.qty; }, 0) + fee + riceFee;
      var now = new Date();
      var code = 'GPA-' + String(now.getFullYear()).slice(-2) + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0') + '-' + String(Math.floor(1000 + Math.random() * 9000));
      var outlet = OUTLETS.find(function(o) { return o.id === activeOutletId; }) || OUTLETS[0];
      var orderPayload = {
        code: code,
        customerName: cName,
        paymentMethod: payMethod,
        outletName: outlet ? outlet.name : 'Outlet Wonogiri Kota',
        total: total
      };
      if (payMethod === 'Tunai Kasir') {
        finalizeStaticOrder(orderPayload, false);
      } else {
        document.getElementById('ga-cart-drawer').hidden = true;
        openQrisGateway(orderPayload);
      }
    }
  });

  document.addEventListener('change', function(e) {
    if (e.target.id === 'ga-fulfillment' || e.target.id === 'ga-rice-option') renderCart();
  });

  renderMenuGrid('ga-featured-grid', 3);
  renderMenuGrid('ga-menu-grid');
  renderCart();
  renderOutlets();
  renderVouchersList();
})();
`;

  // 1. index.html — Halaman Beranda (root)
  const indexHtml = `${buildSharedHead(
    'Geprek Aja Wonogiri — Beranda Resmi',
    'Situs resmi Geprek Aja Kabupaten Wonogiri. Ayam Geprek Mozza, Lombok Ijo, Pedas Nagih, Paket Duo & Hemat, Karage, Dimsum, serta Open Mitra 0838-2184-6574.',
    ''
  )}
${buildSharedHeader('beranda', '')}
  <main class="ga-main">
    <section class="ga-section ga-container">
      <div class="ga-hero-grid">
        <div>
          <p class="ga-kicker">Situs Resmi Geprek Aja · Kabupaten Wonogiri</p>
          <h1>Ayam Geprek <em class="ga-editorial">Renyah</em> dengan Sambal Sesuai Levelmu.</h1>
          <p class="ga-lead">Lahir di Kabupaten Wonogiri, Geprek Aja memadukan ayam krispi marinasi rempah dengan sambal ulek dadakan Level 0–5, Paket Duo, Spesial, Dower &amp; Pelajar, serta camilan Karage, Katsu &amp; Dimsum Ayam.</p>
          <div class="ga-hero-actions">
            <a href="pages/menu.html" class="ga-btn-primary">Buka Halaman Menu &rarr;</a>
            <a href="pages/mitra.html" class="ga-btn-green">Open Mitra 0838-2184-6574</a>
            <a href="pages/voucher.html" class="ga-btn-outline">Voucher &amp; Kode</a>
          </div>
        </div>
        <div class="ga-mascot-card">
          <img src="assets/logo/logo-ayam-geprek-aja.png" alt="Maskot Ayam Ceria Geprek Aja" class="ga-mascot-float" />
          <p class="ga-mascot-title">Hallo, Sobat Geprek!</p>
          <p id="ga-mascot-bubble" class="ga-mascot-msg">Hallo! Ada ayam geprek renyah &amp; sambal ulek segar hari ini!</p>
          <button type="button" id="ga-greet-btn" class="ga-btn-orange">Sapa Ayam Lagi &rarr;</button>
        </div>
      </div>

      <div class="ga-pillars">
        <div class="ga-pillar">
          <strong style="color:#C81E1E;">Ayam Segar Marinasi 12 Jam</strong>
          <p>Pasokan ayam segar harian dengan racikan tepung renyah gurih sampai ke tulang.</p>
        </div>
        <div class="ga-pillar">
          <strong style="color:#EA580C;">${MENU_ITEMS.length} Menu Unik &amp; Sambal Level 0–5</strong>
          <p>Dari Mozza Torch, Lombok Ijo Cobek, Pedas Nagih, Sambal Matah, hingga Dimsum &amp; Karage.</p>
        </div>
        <div class="ga-pillar">
          <strong style="color:#166534;">Voucher Barcode Kasir</strong>
          <p>Pesan di halaman <a href="pages/menu.html" style="color:#C81E1E;font-weight:700;">Menu</a> dan tukar barcode di halaman <a href="pages/voucher.html" style="color:#166534;font-weight:700;">Voucher</a>.</p>
        </div>
      </div>
    </section>

    <section class="ga-section ga-container" style="border-top:1px solid #E8DFD1;">
      <div class="ga-section-head">
        <div>
          <p class="ga-kicker">Menu Terlaris Hari Ini</p>
          <h2>Cuplikan Menu Andalan</h2>
        </div>
        <a href="pages/menu.html" class="ga-btn-primary">Lihat Semua ${MENU_ITEMS.length} Menu &rarr;</a>
      </div>
      <div id="ga-featured-grid" class="ga-grid"></div>
    </section>

    <section class="ga-section ga-container" style="border-top:1px solid #E8DFD1;">
      <div class="ga-section-head">
        <div>
          <p class="ga-kicker">Video Profil &amp; Suasana Outlet</p>
          <h2>Tonton Iklan Resmi Geprek Aja</h2>
        </div>
        <a href="assets/menu/room-tour-geprek-aja.mp4" class="ga-btn-outline" target="_blank" rel="noopener noreferrer">Video Room Tour</a>
      </div>
      <div style="border-radius:16px;overflow:hidden;border:1px solid #E8DFD1;background:#1E1915;">
        <video controls preload="metadata" style="width:100%;display:block;max-height:520px;background:#1E1915;">
          <source src="assets/menu/geprek-aja-iklan-profil.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  </main>
${buildSharedCartAndFooter('')}`;

  // 2. pages/menu.html — Halaman Menu & Paket Lengkap
  const menuHtml = `${buildSharedHead(
    'Menu & Paket Geprek Aja Wonogiri',
    'Daftar menu lengkap Ayam Geprek Mozza, Lombok Ijo, Pedas Nagih, Paket Duo, Paket Hemat, Karage, Dimsum, dan Minuman Pendamping.',
    '../'
  )}
${buildSharedHeader('menu', '../')}
  <main class="ga-main ga-container ga-section">
    <div class="ga-section-head">
      <div>
        <p class="ga-kicker">${MENU_ITEMS.length} Menu Lengkap dengan Foto Sajian Berbeda · Level 0–5</p>
        <h1>Daftar <em class="ga-editorial">Menu</em> &amp; Add-ons</h1>
      </div>
      <div class="ga-tabs" role="tablist">
        <button type="button" class="ga-tab is-active" data-filter="all">Semua Menu</button>
        <button type="button" class="ga-tab" data-filter="ayam">Ayam Geprek</button>
        <button type="button" class="ga-tab" data-filter="paket">Paket Duo &amp; Hemat</button>
        <button type="button" class="ga-tab" data-filter="olahan">Olahan &amp; Add-ons</button>
        <button type="button" class="ga-tab" data-filter="minuman">Minuman</button>
      </div>
    </div>
    <div id="ga-menu-grid" class="ga-grid"></div>
  </main>
${buildSharedCartAndFooter('../')}`;

  // 3. pages/mitra.html — Halaman Open Mitra
  const mitraHtml = `${buildSharedHead(
    'Open Mitra Usaha Kuliner Geprek Aja',
    'Bergabung menjadi mitra booth dan outlet ruko Geprek Aja tanpa royalti bulanan. Hubungi WhatsApp resmi 0838-2184-6574.',
    '../'
  )}
${buildSharedHeader('mitra', '../')}
  <main class="ga-main ga-container ga-section">
    <div class="ga-mitra-box">
      <p class="ga-kicker">Kemitraan Usaha Kuliner · WhatsApp 0838-2184-6574</p>
      <h1>Open <em class="ga-editorial">Mitra</em> Geprek Aja</h1>
      <p class="ga-lead">Tanpa biaya royalti bulanan (100% laba mitra), racikan bumbu tepung krispi &amp; sambal standar, sistem voucher barcode kasir, serta pendampingan ShopeeFood &amp; GrabFood.</p>
      <div class="ga-pillars" style="margin-bottom:22px;">
        <div class="ga-pillar">
          <strong style="color:#EA580C;">Paket Booth Usaha</strong>
          <p>Cocok untuk teras minimarket, area kampus, atau foodcourt dengan perlengkapan masak siap jualan.</p>
        </div>
        <div class="ga-pillar">
          <strong style="color:#166534;">Paket Outlet Ruko</strong>
          <p>Konsep dine-in lengkap dengan branding interior, menu olahan lengkap, dan pelatihan kru dapur.</p>
        </div>
      </div>
      <div class="ga-mitra-form">
        <input type="text" id="ga-mitra-name" placeholder="Nama Calon Mitra" />
        <input type="text" id="ga-mitra-city" value="Wonogiri Kota" placeholder="Kecamatan / Kota Rencana Lokasi" />
        <select id="ga-mitra-pkg">
          <option value="Paket Booth Usaha">Paket Booth Usaha</option>
          <option value="Paket Outlet Ruko">Paket Outlet Ruko</option>
        </select>
        <button type="button" id="ga-mitra-send" class="ga-btn-green">Hubungi Open Mitra (0838-2184-6574)</button>
      </div>
    </div>
  </main>
${buildSharedCartAndFooter('../')}`;

  // 4. pages/voucher.html — Halaman Cek & Cetak Voucher Barcode
  const voucherHtml = `${buildSharedHead(
    'Voucher Barcode Kasir — Geprek Aja',
    'Tunjukkan barcode Code-39 hasil pembayaran digital di kasir cabang Geprek Aja Kabupaten Wonogiri.',
    '../'
  )}
${buildSharedHeader('voucher', '../')}
  <main class="ga-main ga-container ga-section">
    <p class="ga-kicker">Pembayaran Digital &amp; Penukaran Cepat</p>
    <h1>Voucher <em class="ga-editorial">Barcode</em> Kasir</h1>
    <p class="ga-lead">Setelah checkout di halaman <a href="menu.html" style="color:#C81E1E;font-weight:700;">Menu</a>, voucher barcode Anda otomatis muncul di halaman ini dan siap dipindai kasir.</p>
    <div id="ga-voucher-display" class="ga-voucher-box"></div>
  </main>
${buildSharedCartAndFooter('../')}`;

  const packageJson = JSON.stringify(
    {
      name: 'geprek-aja-wonogiri-multipage',
      version: '2.3.0',
      private: true,
      description:
        'Website multi-halaman resmi Geprek Aja Wonogiri (struktur assets/, pages/, package/, root index.html & README.md) © 2027.',
      scripts: {
        start: 'npx serve .',
        preview: 'npx serve . -l 3000',
      },
      license: 'MIT',
    },
    null,
    2
  );

  const viteConfigTs = `import { defineConfig } from 'vite';

export default defineConfig({
  root: '..',
  publicDir: '../assets',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    target: 'es2020',
  },
  server: {
    port: 3000,
  },
});
`;

  const vercelJson = JSON.stringify(
    {
      $schema: 'https://openapi.vercel.sh/vercel.json',
      cleanUrls: false,
      headers: [
        {
          source: '/(.*)',
          headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }],
        },
        {
          source: '/assets/(.*)',
          headers: [
            {
              key: 'Cache-Control',
              value: 'public, max-age=31536000, immutable',
            },
          ],
        },
      ],
    },
    null,
    2
  );

  const tsconfigJson = JSON.stringify(
    {
      compilerOptions: {
        target: 'ES2022',
        module: 'ESNext',
        moduleResolution: 'bundler',
        strict: true,
        skipLibCheck: true,
        allowJs: true,
        noEmit: true,
      },
      include: ['../assets/style/js/**/*.js'],
    },
    null,
    2
  );

  const readmeMd = `# Geprek Aja Wonogiri — Source Code Web Multi-Halaman (2027)

Domain Publikasi: \`https://geprek-aja.vercel.app/\`

Penulis: Trio Marsukiyanto, Fauzia Dhiyaa' Farros, S.Kom., M.Kom.

## Struktur Direktori GitHub
\`\`\`text
├── assets/                     # semua aset web
│   ├── icon/                   # favicon
│   │   └── favicon.ico
│   ├── logo/                   # logo Geprek Aja
│   │   └── logo-ayam-geprek-aja.png
│   ├── menu/                   # foto & video (${MENU_ITEMS.length} menu + 4 video)
│   │   ├── menu-*.jpg
│   │   ├── menu-*.svg
│   │   ├── geprek-aja-iklan-profil.mp4
│   │   ├── room-tour-geprek-aja.mp4
│   │   ├── gemini_generated_video_06863728_84d746f5.mp4
│   │   └── gemini_generated_video_6ef446c1_0310892f.mp4
│   └── style/
│       ├── css/                # tampilan
│       │   └── geprek-style.css
│       └── js/                 # fungsi web
│           └── geprek-order.js
├── pages/                      # landing page
│   ├── menu.html               # Halaman Menu & Paket Lengkap
│   ├── mitra.html              # Halaman Open Mitra (0838-2184-6574)
│   └── voucher.html            # Halaman Voucher Barcode Code-39 Kasir
├── package/                    # JSON & config
│   ├── package.json
│   ├── vite.config.ts
│   ├── vercel.json
│   ├── tsconfig.json
│   ├── menu-data.json          # Data katalog ${MENU_ITEMS.length} menu
│   ├── spice-levels.json       # Data level pedas 0–5
│   ├── addons.json             # Data tambahan topping & add-ons
│   └── outlets.json            # Data 3 cabang Wonogiri
├── index.html                  # Halaman Beranda utama
└── README.md                   # Dokumentasi proyek
\`\`\`

## Push ke GitHub
\`\`\`bash
git init
git add .
git commit -m "Update struktur assets, pages, dan package Geprek Aja 2027"
git branch -M main
git remote add origin https://github.com/triyannn/TRIO-MARSUKIYANTO.git
git push -u origin main
\`\`\`

---

Copyright © 2027 · Trio Marsukiyanto, Fauzia Dhiyaa' Farros, S.Kom., M.Kom.
`;

  const ghFiles: GitHubExportFile[] = [];

  for (const item of MENU_ITEMS) {
    ghFiles.push({
      path: `geprek-aja-github/assets/menu/menu-${item.id}.svg`,
      content: getDishSvgMarkup(item.id),
      language: 'svg',
    });
  }

  ghFiles.push(
    { path: 'geprek-aja-github/assets/style/css/geprek-style.css', content: geprekStyleCss, language: 'css' },
    { path: 'geprek-aja-github/assets/style/js/geprek-order.js', content: geprekOrderJs, language: 'js' },
    { path: 'geprek-aja-github/pages/menu.html', content: menuHtml, language: 'html' },
    { path: 'geprek-aja-github/pages/mitra.html', content: mitraHtml, language: 'html' },
    { path: 'geprek-aja-github/pages/voucher.html', content: voucherHtml, language: 'html' },
    { path: 'geprek-aja-github/package/package.json', content: packageJson, language: 'json' },
    { path: 'geprek-aja-github/package/vite.config.ts', content: viteConfigTs, language: 'ts' },
    { path: 'geprek-aja-github/package/vercel.json', content: vercelJson, language: 'json' },
    { path: 'geprek-aja-github/package/tsconfig.json', content: tsconfigJson, language: 'json' },
    { path: 'geprek-aja-github/package/menu-data.json', content: menuJson, language: 'json' },
    { path: 'geprek-aja-github/package/spice-levels.json', content: spiceJson, language: 'json' },
    { path: 'geprek-aja-github/package/addons.json', content: addOnsJson, language: 'json' },
    { path: 'geprek-aja-github/package/outlets.json', content: outletsJson, language: 'json' },
    { path: 'geprek-aja-github/index.html', content: indexHtml, language: 'html' },
    { path: 'geprek-aja-github/README.md', content: readmeMd, language: 'md' }
  );

  return ghFiles;
}

export async function generateGitHubSourceZipBlob(): Promise<Blob> {
  const zip = new JSZip();
  const ghFiles = buildGitHubStaticFiles();

  const [faviconBytes, mascotBytes, photoResults, videoResults] = await Promise.all([
    fetchAssetBytes(FAVICON_PUBLIC_PATH),
    fetchAssetBytes(MASCOT_PUBLIC_PATH),
    Promise.all(
      MENU_ITEMS.map(async (item) => {
        const photoPath = DISH_PHOTO_PATHS[item.id];
        if (!photoPath) return null;
        const bytes = await fetchAssetBytes(photoPath);
        return bytes ? { path: `geprek-aja-github/assets/menu/menu-${item.id}.jpg`, bytes } : null;
      })
    ),
    Promise.all(
      GITHUB_MENU_VIDEOS.map(async (video) => {
        const bytes = await fetchAssetBytes(video.publicPath);
        return bytes ? { path: `geprek-aja-github/assets/menu/${video.fileName}`, bytes } : null;
      })
    ),
  ]);

  // 1. assets/icon/
  if (faviconBytes) {
    zip.file('geprek-aja-github/assets/icon/favicon.ico', faviconBytes);
  }
  // 2. assets/logo/
  if (mascotBytes) {
    zip.file('geprek-aja-github/assets/logo/logo-ayam-geprek-aja.png', mascotBytes);
  }
  // 3. assets/menu/ (foto JPG, ilustrasi SVG, lalu video MP4)
  for (const entry of photoResults) {
    if (entry) {
      zip.file(entry.path, entry.bytes);
    }
  }
  for (const file of ghFiles) {
    if (file.path.startsWith('geprek-aja-github/assets/menu/')) {
      zip.file(file.path, file.content);
    }
  }
  for (const entry of videoResults) {
    if (entry) {
      zip.file(entry.path, entry.bytes);
    }
  }
  // 4. assets/style/{css,js}/ -> pages/ -> package/ -> index.html -> README.md
  for (const file of ghFiles) {
    if (!file.path.startsWith('geprek-aja-github/assets/menu/')) {
      zip.file(file.path, file.content);
    }
  }

  return zip.generateAsync({ type: 'blob' });
}

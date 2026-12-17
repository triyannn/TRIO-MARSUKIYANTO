import {
  CHICKEN_ADDONS,
  MENU_ITEMS,
  OUTLETS,
  PLATFORM_LINKS,
  RICE_OPTIONS,
  SPICE_LEVELS,
} from '../data/menuData';
import { OUTLET_FACILITIES } from '../data/facilityData';
import {
  GALERI_HIGHLIGHTS,
  NASI_BOX_DRINK_OPTIONS,
  NASI_BOX_PACKAGING_GALLERY,
  NASI_BOX_PACKAGES,
  PROMO_BUNDLES,
} from './promoLogic';
import { formatRupiah } from './orderLogic';
import { SERVICE_COMPLAINT_GROUPS } from './feedbackLogic';

export type OfflinePageId = 'beranda' | 'menu' | 'promo' | 'reservasi' | 'lokasi' | 'contact';

export interface OfflinePageFile {
  pageId: OfflinePageId;
  relativePath: string;
  title: string;
  html: string;
}

export type OfflineImageMap = Record<string, string>;

const FALLBACK_PIXEL =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

function esc(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function imgSrc(images: OfflineImageMap, key: string): string {
  return images[key] || FALLBACK_PIXEL;
}

function buildSharedCss(): string {
  return `
:root{
  --bg:#FAF7F2;--surface:#FFFFFF;--warm:#F5EFE6;--ink:#1E1915;--muted:#5B5149;
  --border:#E8DFD1;--red:#C81E1E;--red-dark:#991B1B;--orange:#EA580C;
  --green:#166534;--green-dark:#14532D;--amber:#FDBA74;
  --font-display:'Bricolage Grotesque','Outfit','Segoe UI',system-ui,-apple-system,sans-serif;
  --font-sans:'Plus Jakarta Sans','Segoe UI',system-ui,-apple-system,sans-serif;
  --font-serif:'Playfair Display',Georgia,serif;
  --font-mono:'JetBrains Mono',ui-monospace,SFMono-Regular,Consolas,monospace;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
  margin:0;min-height:100vh;display:flex;flex-direction:column;
  font-family:var(--font-sans);background:var(--bg);color:var(--ink);
  line-height:1.6;overflow-x:clip;-webkit-font-smoothing:antialiased;
}
h1,h2,h3,h4,.font-display{font-family:var(--font-display);letter-spacing:-0.02em;margin:0}
.font-editorial{font-family:var(--font-serif);font-style:italic;color:var(--red)}
.font-mono{font-family:var(--font-mono);font-variant-numeric:tabular-nums}
.container{max-width:1152px;margin:0 auto;padding:0 20px}
a{color:inherit}
button,input,select,textarea{font-family:inherit}

/* Header */
.site-header{
  position:sticky;top:0;z-index:40;background:rgba(255,255,255,0.96);
  backdrop-filter:blur(8px);border-bottom:1px solid var(--border);
}
.accent-bar{height:4px;background:linear-gradient(90deg,var(--green),var(--orange),var(--red))}
.header-inner{display:flex;align-items:center;justify-content:space-between;gap:14px;height:66px}
.brand{display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-family:var(--font-display);font-weight:800;font-size:1.25rem;white-space:nowrap}
.brand span strong{color:var(--red)}
.brand-logo{width:36px;height:36px;object-fit:contain;border-radius:8px}
.nav{display:flex;align-items:center;gap:22px}
.nav a{text-decoration:none;font-size:0.9rem;font-weight:600;color:var(--muted);padding:6px 0;border-bottom:2px solid transparent;white-space:nowrap;transition:color .15s,border-color .15s}
.nav a:hover{color:var(--ink);border-bottom-color:var(--border)}
.nav a.active{color:var(--green);font-weight:700;border-bottom-color:var(--green)}
.header-actions{display:flex;align-items:center;gap:8px}
.menu-toggle{display:none;border:1px solid var(--border);background:#fff;color:var(--ink);padding:8px 12px;border-radius:10px;font-weight:700;font-size:0.82rem;cursor:pointer}
.mobile-nav{display:none;flex-direction:column;gap:4px;padding:10px 20px 14px;border-top:1px solid var(--border);background:#fff}
.mobile-nav.open{display:flex}
.mobile-nav a{text-decoration:none;padding:9px 12px;border-radius:10px;font-weight:600;font-size:0.9rem;color:var(--ink)}
.mobile-nav a.active{background:#ECFDF5;color:var(--green);font-weight:700}

/* Buttons */
.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:8px;
  padding:11px 18px;border-radius:12px;font-weight:700;font-size:0.86rem;
  border:none;cursor:pointer;text-decoration:none;white-space:nowrap;
  transition:transform .15s,background-color .15s,border-color .15s;
}
.btn:active{transform:scale(0.97)}
.btn-red{background:var(--red);color:#fff}
.btn-red:hover{background:var(--red-dark)}
.btn-green{background:var(--green);color:#fff}
.btn-green:hover{background:var(--green-dark)}
.btn-orange{background:var(--orange);color:#fff}
.btn-orange:hover{background:#C2410C}
.btn-dark{background:var(--ink);color:#fff}
.btn-dark:hover{background:var(--red)}
.btn-outline{background:#fff;color:var(--ink);border:1px solid var(--border)}
.btn-outline:hover{background:var(--warm)}
.btn-sm{padding:8px 13px;font-size:0.78rem;border-radius:10px}

/* Sections & Cards */
main{flex:1}
.section{padding:48px 0}
.section-white{background:#fff;border-bottom:1px solid var(--border)}
.section-warm{background:var(--bg);border-top:1px solid var(--border)}
.kicker{font-size:0.78rem;font-weight:700;color:var(--green);margin:0 0 6px}
.kicker-orange{color:var(--orange)}
.kicker-red{color:var(--red)}
h1{font-size:clamp(1.9rem,4.2vw,3.3rem);line-height:1.08}
h2{font-size:clamp(1.45rem,3vw,2.1rem);line-height:1.15}
.lead{color:var(--muted);font-size:0.98rem;max-width:60ch;margin:12px 0 0}
.section-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:26px}
.grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}
.grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
.grid-4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.card{
  background:#fff;border:1px solid var(--border);border-radius:18px;overflow:hidden;
  display:flex;flex-direction:column;justify-content:space-between;
  transition:border-color .2s,transform .2s;
}
.card:hover{border-color:#D97706;transform:translateY(-2px)}
.card-media{aspect-ratio:4/3;width:100%;background:var(--warm);border-bottom:1px solid var(--border);position:relative;overflow:hidden}
.card-media img{width:100%;height:100%;object-fit:cover;display:block}
.badge-corner{position:absolute;top:12px;left:12px;padding:4px 10px;border-radius:8px;font-size:0.72rem;font-weight:700;color:#fff;background:var(--orange)}
.badge-green{background:var(--green)}
.badge-red{background:var(--red)}
.card-body{padding:18px}
.card-meta{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:0.75rem;color:var(--muted);margin-bottom:6px}
.card-tag{font-weight:700;color:var(--orange)}
.card-title{font-size:1.12rem;font-weight:800;margin-bottom:6px}
.card-desc{font-size:0.86rem;color:var(--muted);margin:0}
.card-foot{padding:14px 18px 18px;border-top:1px solid var(--warm);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
.price{font-family:var(--font-mono);font-weight:700;font-size:1.02rem}

/* Hero & Mascot */
.hero-grid{display:grid;grid-template-columns:1.1fr 0.9fr;gap:32px;align-items:stretch}
.hero-left{display:flex;flex-direction:column;justify-content:space-between;gap:22px;padding:8px 0}
.hero-actions{display:flex;flex-wrap:wrap;gap:10px}
.hero-platforms{padding-top:14px;border-top:1px solid var(--border);display:flex;flex-wrap:wrap;gap:14px;font-size:0.8rem;color:var(--muted);align-items:center}
.hero-platforms a{font-weight:700;text-decoration:none}
.mascot-stage{
  border-radius:20px;border:1px solid var(--border);padding:20px;
  background:linear-gradient(135deg,#ECFDF5 0%,#FFF7ED 55%,#FEF2F2 100%);
  display:flex;flex-direction:column;justify-content:space-between;gap:16px;
}
.mascot-inner{display:grid;grid-template-columns:1.05fr 0.95fr;gap:16px;align-items:center}
@keyframes mascotBob{0%,100%{transform:translateY(0) rotate(-1.5deg)}50%{transform:translateY(-8px) rotate(1.5deg)}}
@keyframes mascotHop{0%{transform:translateY(0) scale(1)}35%{transform:translateY(-16px) scale(1.12) rotate(-6deg)}70%{transform:translateY(2px) scale(0.95) rotate(4deg)}100%{transform:translateY(0) scale(1)}}
@keyframes fadeRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
main>section{animation:fadeRise .35s cubic-bezier(.16,1,.3,1) both}
.mascot-hero-img{width:210px;max-width:100%;height:auto;margin:0 auto;display:block;animation:mascotBob 3.6s ease-in-out infinite;cursor:pointer;border-radius:16px;filter:drop-shadow(0 12px 18px rgba(30,25,21,.12))}
.mascot-bubble{background:#fff;border:1px solid var(--border);border-radius:14px;padding:14px;font-size:0.82rem;box-shadow:0 6px 18px rgba(30,25,21,.04)}
.mascot-foot{border-top:1px solid var(--border);padding-top:12px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;font-size:0.76rem;color:var(--muted)}
.outlet-hero-cap{position:absolute;inset:auto 0 0 0;padding:24px 12px 10px;background:linear-gradient(to top,rgba(0,0,0,.78),rgba(0,0,0,.25),transparent);color:#fff;font-size:0.74rem;line-height:1.3}

/* Tabs, Pills & Forms */
.tabs{display:inline-flex;flex-wrap:wrap;gap:4px;padding:4px;background:var(--warm);border:1px solid var(--border);border-radius:12px}
.tab-btn{border:none;background:transparent;color:var(--muted);padding:8px 13px;border-radius:9px;font-size:0.78rem;font-weight:700;cursor:pointer;white-space:nowrap}
.tab-btn.active{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(30,25,21,.08)}
.spice-bar{background:#fff;border:1px solid var(--border);border-radius:14px;padding:12px 16px;display:flex;flex-wrap:wrap;gap:14px;font-size:0.78rem;color:var(--muted);margin-bottom:24px;align-items:center}
.panel-box{background:#fff;border:1px solid var(--border);border-radius:18px;padding:24px}
.input,select.input,textarea.input{width:100%;padding:10px 13px;border:1px solid var(--border);border-radius:10px;font-size:0.88rem;background:#fff;color:var(--ink)}
.field-label{display:block;font-size:0.78rem;font-weight:700;margin-bottom:6px;color:var(--ink)}

/* Floating Mascot Plugin Dock */
.dock{position:fixed;bottom:20px;right:20px;z-index:35}
.dock-card{
  position:relative;width:244px;background:linear-gradient(180deg,#FFFDF9,#FFF4E6);
  border:2px solid rgba(253,186,116,.85);border-radius:24px;padding:70px 14px 14px;
  box-shadow:0 22px 50px rgba(30,25,21,.2);
}
.dock-card.hidden{display:none}
.dock-mini{
  display:none;align-items:center;gap:10px;background:var(--ink);color:#fff;
  padding:8px 16px 8px 8px;border-radius:999px;border:2px solid rgba(253,186,116,.8);
  box-shadow:0 16px 34px rgba(30,25,21,.28);cursor:pointer;font-weight:800;font-size:0.82rem;
}
.dock-mini.show{display:inline-flex}
.dock-min-btn{
  position:absolute;top:10px;right:10px;width:28px;height:28px;border-radius:999px;
  background:#fff;border:1px solid var(--border);color:var(--muted);cursor:pointer;font-weight:800;
}
.dock-medallion{
  position:absolute;top:-58px;left:50%;transform:translateX(-50%);
  width:116px;height:116px;border-radius:999px;background:#fff;border:3px solid var(--amber);
  box-shadow:0 14px 30px rgba(200,30,30,.22);padding:6px;cursor:pointer;overflow:hidden;
}
.dock-medallion img{width:100%;height:100%;object-fit:contain;animation:mascotBob 2.8s ease-in-out infinite}
.dock-medallion.hop img{animation:mascotHop .6s ease}
.dock-callout{
  display:block;width:100%;text-align:center;background:#fff;border:1px solid var(--amber);
  color:var(--red);font-family:var(--font-display);font-size:0.75rem;font-weight:800;
  padding:7px 10px;border-radius:14px;margin-bottom:10px;cursor:pointer;
}
.dock-action{
  display:flex;align-items:center;justify-content:space-between;gap:10px;text-decoration:none;
  padding:10px 12px;border-radius:14px;margin-top:8px;transition:transform .15s;
}
.dock-action:hover{transform:translateY(-2px)}
.dock-promo{background:linear-gradient(90deg,var(--red),var(--orange));color:#fff;box-shadow:0 8px 18px rgba(200,30,30,.22)}
.dock-box{background:#fff;border:1px solid var(--border);color:var(--ink)}

/* Modals & Cart Drawer */
.modal-backdrop{position:fixed;inset:0;background:rgba(30,25,21,.56);z-index:60;display:flex;align-items:center;justify-content:center;padding:16px}
.modal-backdrop[hidden]{display:none}
.modal-panel{width:100%;max-width:500px;max-height:90vh;overflow-y:auto;background:#fff;border:1px solid var(--border);border-radius:18px;padding:22px;display:flex;flex-direction:column;gap:14px}
.drawer-backdrop{position:fixed;inset:0;background:rgba(30,25,21,.5);z-index:55;display:flex;justify-content:flex-end}
.drawer-backdrop[hidden]{display:none}
.drawer-panel{width:100%;max-width:420px;height:100%;background:#fff;padding:22px;display:flex;flex-direction:column;justify-content:space-between;overflow-y:auto;gap:14px}
.chip-row{display:flex;flex-wrap:wrap;gap:6px}
.chip{border:1px solid var(--border);background:var(--bg);color:var(--ink);padding:7px 11px;border-radius:9px;font-size:0.78rem;font-weight:600;cursor:pointer}
.chip.selected{border-color:var(--red);background:#FEF2F2;color:var(--red);font-weight:700}
.qris-box{border:1px solid #D8CBB8;border-radius:16px;overflow:hidden;background:#fff;text-align:center}
.barcode-box{background:#fff;border:1px dashed var(--border);border-radius:12px;padding:14px;text-align:center}

/* Footer */
.site-footer{background:#fff;border-top:1px solid var(--border);padding:26px 0;margin-top:auto;font-size:0.82rem;color:var(--muted)}
.footer-inner{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px}
.footer-links{display:flex;flex-wrap:wrap;gap:16px}
.footer-links a{text-decoration:none;font-weight:600}
.footer-links a:hover{color:var(--red)}

@media(max-width:960px){
  .nav{display:none}
  .menu-toggle{display:inline-flex}
  .hero-grid,.mascot-inner,.grid-3,.grid-4{grid-template-columns:1fr}
}
@media(max-width:680px){
  .grid-2{grid-template-columns:1fr}
  .dock{bottom:12px;right:12px}
  .dock-card{width:auto;padding:6px 8px;border-radius:16px;display:flex;align-items:center;gap:6px}
  .dock-medallion{position:static;transform:none;width:44px;height:44px;margin-top:-14px;padding:2px;flex-shrink:0}
  .dock-callout{display:none}
  .dock-action{margin-top:0;padding:8px 11px;font-size:0.75rem;border-radius:11px}
  .dock-action small{display:none}
  .dock-min-btn{position:static;width:28px;height:34px;border:none;background:transparent}
}
@media(prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .mascot-hero-img,.dock-medallion img{animation:none}
}
@media print{
  header,footer,.dock,.no-print{display:none!important}
}
`;
}

function buildHead(title: string, description: string): string {
  return `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <style>${buildSharedCss()}</style>
</head>
<body>`;
}

function buildHeader(activePage: OfflinePageId, images: OfflineImageMap): string {
  const links: { id: OfflinePageId; label: string; href: string }[] = [
    { id: 'beranda', label: 'Beranda', href: '../beranda/index.html' },
    { id: 'menu', label: 'Menu', href: '../menu/index.html' },
    { id: 'promo', label: 'Galeri & Promo', href: '../promo/index.html' },
    { id: 'reservasi', label: 'Reservasi Meja', href: '../reservasi/index.html' },
    { id: 'lokasi', label: 'Lokasi', href: '../lokasi/index.html' },
    { id: 'contact', label: 'Contact Us', href: '../contact/index.html' },
  ];

  const desktopNav = links
    .map(
      (l) =>
        `<a href="${l.href}" class="${l.id === activePage ? 'active' : ''}">${l.label}</a>`
    )
    .join('');

  const mobileNav = links
    .map(
      (l) =>
        `<a href="${l.href}" class="${l.id === activePage ? 'active' : ''}">${l.label}</a>`
    )
    .join('');

  return `
<header class="site-header">
  <div class="accent-bar"></div>
  <div class="container header-inner">
    <a class="brand" href="../beranda/index.html">
      <img src="${imgSrc(images, 'logo')}" alt="Logo Ayam Ceria Geprek Aja" class="brand-logo" />
      <span>Geprek <strong>Aja</strong></span>
    </a>
    <nav class="nav" aria-label="Navigasi utama offline">${desktopNav}</nav>
    <div class="header-actions">
      <button type="button" id="ga-open-cart" class="btn btn-red btn-sm">
        Keranjang (<span id="ga-cart-count">0</span>)
      </button>
      <button type="button" id="ga-menu-toggle" class="menu-toggle" aria-expanded="false" aria-controls="ga-mobile-nav">Menu</button>
    </div>
  </div>
  <nav id="ga-mobile-nav" class="mobile-nav" aria-label="Navigasi mobile">${mobileNav}</nav>
</header>`;
}

function buildFloatingDock(
  activePage: OfflinePageId,
  images: OfflineImageMap
): string {
  if (activePage === 'promo' || activePage === 'contact') return '';
  return `
<aside class="dock no-print" aria-label="Pintasan Promo dan Pesanan Rombongan">
  <div id="ga-dock-card" class="dock-card">
    <button type="button" id="ga-dock-min" class="dock-min-btn" aria-label="Kecilkan pintasan">×</button>
    <button type="button" id="ga-dock-mascot" class="dock-medallion" aria-label="Sapa maskot Geprek Aja">
      <img src="${imgSrc(images, 'mascotWaving')}" alt="Maskot Geprek Aja melambaikan tangan" />
    </button>
    <button type="button" id="ga-dock-callout" class="dock-callout">Halo! Cek Promo Hemat yuk!</button>
    <a href="../promo/index.html" class="dock-action dock-promo">
      <div><strong>Promo</strong><br><small style="opacity:.9;font-size:.7rem;">Hemat s/d Rp 5.000</small></div>
      <span aria-hidden="true">↗</span>
    </a>
    <a href="../promo/index.html#nasibox-heading" class="dock-action dock-box">
      <div><strong>Rombongan</strong><br><small style="color:var(--muted);font-size:.7rem;">Nasi Box · Diskon 10%</small></div>
      <span aria-hidden="true">↗</span>
    </a>
  </div>
  <button type="button" id="ga-dock-mini" class="dock-mini" aria-label="Buka pintasan Promo dan Rombongan">
    <img src="${imgSrc(images, 'mascotWaving')}" alt="" style="width:40px;height:40px;border-radius:999px;background:#fff;padding:2px;object-fit:contain;" />
    <span>Promo &amp; Box</span>
  </button>
</aside>`;
}

function buildSharedDrawersAndScript(
  activePage: OfflinePageId,
  images: OfflineImageMap
): string {
  const menuLite = MENU_ITEMS.map((m) => ({
    ...m,
    img: activePage === 'menu' ? images[`menu:${m.id}`] || '' : '',
  }));

  return `
<div id="ga-customize-modal" class="modal-backdrop" hidden>
  <div class="modal-panel">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:10px;">
      <h3 id="ga-modal-title">Kustomisasi Pesanan</h3>
      <button type="button" id="ga-close-modal" class="btn btn-outline btn-sm">Tutup</button>
    </div>
    <div id="ga-modal-body" style="display:flex;flex-direction:column;gap:14px;"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--border);padding-top:12px;">
      <strong id="ga-modal-price" class="price">Rp 0</strong>
      <button type="button" id="ga-modal-add" class="btn btn-red">Masukkan Keranjang</button>
    </div>
  </div>
</div>

<div id="ga-qris-modal" class="modal-backdrop" hidden>
  <div class="modal-panel">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:10px;">
      <h3 id="ga-qris-heading">Pembayaran Digital &amp; Voucher Kasir</h3>
      <button type="button" id="ga-close-qris" class="btn btn-outline btn-sm">Tutup</button>
    </div>
    <div id="ga-qris-body"></div>
  </div>
</div>

<aside id="ga-cart-drawer" class="drawer-backdrop" hidden>
  <div class="drawer-panel">
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:12px;">
      <h3>Keranjang Pesanan</h3>
      <button type="button" id="ga-close-cart" class="btn btn-outline btn-sm">Tutup</button>
    </div>
    <div id="ga-cart-items" style="flex:1;overflow-y:auto;"></div>
    <div style="border-top:1px solid var(--border);padding-top:14px;display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;justify-content:space-between;font-weight:800;">
        <span>Total Pembayaran</span>
        <span id="ga-cart-total" class="price">Rp 0</span>
      </div>
      <select id="ga-fulfillment" class="input" aria-label="Metode pengambilan">
        <option value="pickup">Ambil Sendiri di Outlet (Gratis)</option>
        <option value="dinein">Makan di Tempat (Gratis)</option>
        <option value="delivery">Kurir Lokal Wonogiri (+Rp 8.000)</option>
      </select>
      <select id="ga-rice-option" class="input" aria-label="Pilihan nasi pendamping">
        ${RICE_OPTIONS.map((r) => `<option value="${esc(r.id)}">${esc(r.name)} (${r.priceDelta > 0 ? `+${formatRupiah(r.priceDelta)}` : 'Standar Gratis'})</option>`).join('')}
      </select>
      <select id="ga-outlet-select" class="input" aria-label="Cabang outlet">
        ${OUTLETS.map((o) => `<option value="${esc(o.id)}">${esc(o.name)}</option>`).join('')}
      </select>
      <input type="text" id="ga-customer-name" class="input" placeholder="Nama Pemesan (cth: Budi Santoso)" />
      <select id="ga-payment-method" class="input" aria-label="Metode pembayaran">
        <option value="QRIS Instan">QRIS Instan Standar Nasional</option>
        <option value="E-Wallet">E-Wallet (GoPay / OVO / DANA)</option>
        <option value="Virtual Account">Transfer Virtual Account</option>
        <option value="Tunai Kasir">Bayar Tunai di Kasir</option>
      </select>
      <button type="button" id="ga-checkout-btn" class="btn btn-red">Bayar &amp; Terbitkan Voucher</button>
    </div>
  </div>
</aside>

${buildFloatingDock(activePage, images)}

<footer class="site-footer">
  <div class="container footer-inner">
    <div style="display:flex;align-items:center;gap:10px;">
      <img src="${imgSrc(images, 'logo')}" alt="Logo Geprek Aja" style="width:28px;height:28px;object-fit:contain;" />
      <span><strong>Geprek Aja</strong> · Kabupaten Wonogiri · Ayam Geprek, Olahan &amp; Minuman (Mode Offline)</span>
    </div>
    <div class="footer-links">
      <a href="../beranda/index.html">Beranda</a>
      <a href="../menu/index.html">Menu</a>
      <a href="../promo/index.html">Galeri &amp; Promo</a>
      <a href="../reservasi/index.html">Reservasi Meja</a>
      <a href="../lokasi/index.html">Lokasi</a>
      <a href="../contact/index.html">Contact Us</a>
      <a href="https://wa.me/${PLATFORM_LINKS.whatsappMain}" target="_blank" rel="noopener noreferrer">WhatsApp 0838-2184-6574</a>
      <a href="https://www.instagram.com/geprek_aja.id" target="_blank" rel="noopener noreferrer" style="color:var(--red);">Instagram @geprek_aja.id</a>
      <a href="https://www.tiktok.com/@geprek_aja" target="_blank" rel="noopener noreferrer" style="color:var(--ink);">TikTok @geprek_aja</a>
    </div>
  </div>
</footer>

<script>
(function(){
  var MENU = ${JSON.stringify(menuLite)};
  var SPICE = ${JSON.stringify(SPICE_LEVELS)};
  var ADDONS = ${JSON.stringify(CHICKEN_ADDONS)};
  var OUTLETS = ${JSON.stringify(OUTLETS)};
  var PROMOS = ${JSON.stringify(PROMO_BUNDLES.map((p) => ({ ...p, img: '' })))};
  var BOX_PKGS = ${JSON.stringify(NASI_BOX_PACKAGES)};
  var BOX_DRINKS = ${JSON.stringify(NASI_BOX_DRINK_OPTIONS)};
  var RICE_OPTS = ${JSON.stringify(RICE_OPTIONS.map((r) => ({ id: r.id, name: r.name, shortLabel: r.shortLabel, priceDelta: r.priceDelta })))};
  var QRIS_REAL_IMG = ${JSON.stringify(images.qrisReal || '')};
  var CART_KEY = 'geprek_aja_cart_v1';
  var RICE_KEY = 'geprek_aja_rice_v1';
  var ORDERS_KEY = 'geprek_aja_orders_v1';
  var RSV_KEY = 'geprek_aja_reservations_v1';
  var CS_KEY = 'geprek_aja_cs_v1';
  var memoryCart = [];
  var activeFilter = 'all';
  var activeOutletId = OUTLETS[0].id;
  var activeRiceId = 'nasi-putih';
  try{ var savedRice=localStorage.getItem(RICE_KEY); if(savedRice==='nasi-daun-jeruk'||savedRice==='nasi-putih')activeRiceId=savedRice; }catch(e){}
  var modalState = null;

  function loadCart(){
    try{ var raw = localStorage.getItem(CART_KEY); return raw ? JSON.parse(raw) : memoryCart; }
    catch(e){ return memoryCart; }
  }
  function saveCart(list){
    memoryCart = list;
    try{ localStorage.setItem(CART_KEY, JSON.stringify(list)); }catch(e){}
  }
  function fmtRp(n){
    return 'Rp ' + Math.round(n).toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g,'.');
  }
  function crc16(str){
    var c=0xFFFF;
    for(var i=0;i<str.length;i++){
      c^=str.charCodeAt(i)<<8;
      for(var b=0;b<8;b++) c=(c&0x8000)?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF;
    }
    return c.toString(16).toUpperCase().padStart(4,'0');
  }
  function tlv(t,v){ return t+String(v.length).padStart(2,'0')+v; }
  function buildQris(amount,ref){
    var nmid='ID1026565859703';
    var f26=tlv('00','ID.CO.QRIS.WWW')+tlv('01','936009150000000000')+tlv('02',nmid)+tlv('03','UMI');
    var f51=tlv('00','ID.CO.QRIS.WWW')+tlv('02',nmid)+tlv('03','UMI');
    var f62=tlv('01',ref)+tlv('07','A01');
    var body=tlv('00','01')+tlv('01','12')+tlv('26',f26)+tlv('51',f51)+tlv('52','5812')+tlv('53','360')+tlv('54',String(Math.round(amount)))+tlv('58','ID')+tlv('59','GEPREK AJA')+tlv('60','WONOGIRI')+tlv('61','57612')+tlv('62',f62)+'6304';
    return body+crc16(body);
  }
  function qrisSvg(payload){
    var sz=21,cell=8,h=2166136261;
    for(var i=0;i<payload.length;i++){h^=payload.charCodeAt(i);h=Math.imul(h,16777619);}
    var r=[];
    function f(x,y){
      r.push('<rect x="'+(x*cell)+'" y="'+(y*cell)+'" width="'+(7*cell)+'" height="'+(7*cell)+'" fill="#1E1915"/>');
      r.push('<rect x="'+((x+1)*cell)+'" y="'+((y+1)*cell)+'" width="'+(5*cell)+'" height="'+(5*cell)+'" fill="#fff"/>');
      r.push('<rect x="'+((x+2)*cell)+'" y="'+((y+2)*cell)+'" width="'+(3*cell)+'" height="'+(3*cell)+'" fill="#D91A2A"/>');
    }
    f(0,0);f(sz-7,0);f(0,sz-7);
    for(var y=0;y<sz;y++){
      for(var x=0;x<sz;x++){
        if((y<8&&x<8)||(y<8&&x>=sz-8)||(y>=sz-8&&x<8))continue;
        h^=(h<<13);h^=(h>>>17);h^=(h<<5);
        if((h&1)===1)r.push('<rect x="'+(x*cell)+'" y="'+(y*cell)+'" width="'+cell+'" height="'+cell+'" fill="#111"/>');
      }
    }
    var d=sz*cell;
    return '<svg viewBox="0 0 '+d+' '+d+'" width="180" height="180" role="img" aria-label="QRIS Dinamis Geprek Aja">'+r.join('')+'</svg>';
  }
  var C39={'0':'nnnwwnwnn','1':'wnnwnnnnw','2':'nnwwnnnnw','3':'wnwwnnnnn','4':'nnnwwnnnw','5':'wnnwwnnnn','6':'nnwwwnnnn','7':'nnnwnnwnw','8':'wnnwnnwnn','9':'nnwwnnwnn','A':'wnnnnwnnw','B':'nnwnnwnnw','C':'wnwnnwnnn','D':'nnnnwwnnw','E':'wnnnwwnnn','F':'nnwnwwnnn','G':'nnnnnwwnw','H':'wnnnnwwnn','I':'nnwnnwwnn','J':'nnnnwwwnn','K':'wnnnnnnww','L':'nnwnnnnww','M':'wnwnnnnwn','N':'nnnnwnnww','O':'wnnnwnnwn','P':'nnwnwnnwn','Q':'nnnnnnwww','R':'wnnnnnwwn','S':'nnwnnnwwn','T':'nnnnwnwwn','U':'wwnnnnnnw','V':'nwwnnnnnw','W':'wwwnnnnnn','X':'nwnnwnnnw','Y':'wwnnwnnnn','Z':'nwwnwnnnn','-':'nwnnnnwnw','*':'nwnnwnwnn'};
  function barcodeSvg(code){
    var up='*'+code.toUpperCase()+'*',x=0,out=[];
    for(var i=0;i<up.length;i++){
      var p=C39[up[i]]||C39['-'];
      for(var j=0;j<p.length;j++){var w=p[j]==='w'?3.4:1.4;if(j%2===0)out.push('<rect x="'+x+'" y="0" width="'+w+'" height="52" fill="#1E1915"/>');x+=w;}
      x+=1.4;
    }
    return '<svg viewBox="0 0 '+Math.ceil(x)+' 52" width="100%" height="56" role="img" aria-label="Barcode '+code+'">'+out.join('')+'</svg>';
  }

  function getRiceFee(cartLen){
    if(!cartLen)return 0;
    var r=RICE_OPTS.find(function(x){return x.id===activeRiceId;});
    return r?r.priceDelta:0;
  }
  function syncRiceUI(){
    var rSel=document.getElementById('ga-rice-option');
    if(rSel)rSel.value=activeRiceId;
    document.querySelectorAll('.ga-select-rice').forEach(function(btn){
      var rid=btn.getAttribute('data-rice');
      var sel=rid===activeRiceId;
      btn.classList.toggle('btn-green',sel);
      btn.classList.toggle('btn-outline',!sel);
      var lbl=RICE_OPTS.find(function(x){return x.id===rid;});
      btn.textContent=sel?('Dipilih untuk Checkout ('+(lbl?lbl.shortLabel:'')+')'):('Pilih '+(lbl?lbl.shortLabel:'')+' untuk Checkout');
    });
  }
  function renderCart(){
    var cart=loadCart();
    var count=cart.reduce(function(s,i){return s+(i.quantity||1);},0);
    var cEl=document.getElementById('ga-cart-count');
    if(cEl)cEl.textContent=String(count);
    var listEl=document.getElementById('ga-cart-items');
    var totEl=document.getElementById('ga-cart-total');
    if(!listEl||!totEl)return;
    var fEl=document.getElementById('ga-fulfillment');
    var fee=(fEl&&fEl.value==='delivery'&&cart.length>0)?8000:0;
    var riceFee=getRiceFee(cart.length);
    var sub=cart.reduce(function(s,i){return s+(i.unitPrice*(i.quantity||1));},0);
    totEl.textContent=fmtRp(sub+fee+riceFee);
    if(!cart.length){
      listEl.innerHTML='<p style="color:var(--muted);font-size:.88rem;">Keranjang masih kosong. Pilih hidangan favorit di halaman Menu atau Promo.</p>';
      return;
    }
    listEl.innerHTML=cart.map(function(c,idx){
      return '<div style="padding:10px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;gap:10px;align-items:center;">'+
        '<div><strong>'+c.quantity+'x '+c.name+'</strong><div style="font-size:.76rem;color:var(--muted);">'+(c.spiceLabel?c.spiceLabel+' · ':'')+(c.optionChoice||'')+(c.addOnNames&&c.addOnNames.length?' · +'+c.addOnNames.join(', '):'')+'</div></div>'+
        '<div style="text-align:right;white-space:nowrap;"><div class="price" style="font-size:.88rem;">'+fmtRp(c.unitPrice*c.quantity)+'</div>'+
        '<button type="button" class="ga-cart-minus chip" data-idx="'+idx+'" style="padding:2px 8px;">-</button> '+
        '<button type="button" class="ga-cart-plus chip" data-idx="'+idx+'" style="padding:2px 8px;">+</button> '+
        '<button type="button" class="ga-cart-del" data-idx="'+idx+'" style="border:none;background:none;color:var(--red);font-size:.75rem;cursor:pointer;font-weight:700;">Hapus</button></div></div>';
    }).join('');
  }

  function renderMenuPage(){
    var grid=document.getElementById('ga-menu-grid');
    if(!grid)return;
    var list=MENU.filter(function(m){return activeFilter==='all'||m.category===activeFilter;});
    grid.innerHTML=list.map(function(m){
      return '<article class="card"><div><div class="card-media"><img src="'+m.img+'" alt="'+m.name+'" /></div><div class="card-body">'+
        '<div class="card-meta"><span>'+m.categoryLabel+' · '+m.shortSpec+'</span>'+(m.featuredTag?'<span class="card-tag">'+m.featuredTag+'</span>':'')+'</div>'+
        '<h3 class="card-title">'+m.name+'</h3><p class="card-desc">'+m.description+'</p></div></div>'+
        '<div class="card-foot"><span class="price">'+fmtRp(m.price)+'</span>'+
        '<button type="button" class="btn btn-dark btn-sm ga-open-modal" data-id="'+m.id+'">'+(m.isSpicyCustomizable?'Pilih Level &amp; Pesan':'Pilih &amp; Tambah')+'</button></div></article>';
    }).join('');
  }

  function openModal(menuId){
    var m=MENU.find(function(x){return x.id===menuId;});
    if(!m)return;
    var opts=m.defaultCutOptions||m.drinkTempOptions||['Standar'];
    modalState={item:m,spice:m.isSpicyCustomizable?2:null,option:opts[0],addOns:[],note:''};
    document.getElementById('ga-modal-title').textContent=m.name;
    renderModal();
    document.getElementById('ga-customize-modal').hidden=false;
  }
  function modalPrice(){
    if(!modalState)return 0;
    var spObj=SPICE.find(function(x){return x.level===modalState.spice;});
    var d=spObj?spObj.priceDelta:0;
    var a=modalState.addOns.reduce(function(s,id){var f=ADDONS.find(function(x){return x.id===id;});return s+(f?f.price:0);},0);
    return modalState.item.price+d+a;
  }
  function renderModal(){
    var b=document.getElementById('ga-modal-body');
    if(!b||!modalState)return;
    var m=modalState.item;
    var opts=m.defaultCutOptions||m.drinkTempOptions||['Standar'];
    var sHtml=m.isSpicyCustomizable?'<div><span class="field-label">Level Kepedasan</span><div class="chip-row">'+SPICE.map(function(s){
      return '<button type="button" class="chip ga-m-spice '+(modalState.spice===s.level?'selected':'')+'" data-lvl="'+s.level+'">Lv.'+s.level+' '+s.name+(s.priceDelta?' (+2rb)':'')+'</button>';
    }).join('')+'</div></div>':'';
    var oHtml='<div><span class="field-label">Potongan / Penyajian</span><div class="chip-row">'+opts.map(function(o){
      return '<button type="button" class="chip ga-m-opt '+(modalState.option===o?'selected':'')+'" data-opt="'+o+'">'+o+'</button>';
    }).join('')+'</div></div>';
    var aHtml=m.category!=='minuman'?'<div><span class="field-label">Add-ons Pelengkap</span><div class="chip-row">'+ADDONS.map(function(a){
      return '<button type="button" class="chip ga-m-addon '+(modalState.addOns.indexOf(a.id)>=0?'selected':'')+'" data-addon="'+a.id+'">'+a.name+' (+'+fmtRp(a.price)+')</button>';
    }).join('')+'</div></div>':'';
    b.innerHTML=sHtml+oHtml+aHtml+'<div><label class="field-label" for="ga-modal-note">Catatan (Opsional)</label><input id="ga-modal-note" class="input" value="'+(modalState.note||'')+'" placeholder="Contoh: sambal pisah, es sedikit..." /></div>';
    document.getElementById('ga-modal-price').textContent=fmtRp(modalPrice());
  }

  function renderOutletWidgets(){
    var active=OUTLETS.find(function(o){return o.id===activeOutletId;})||OUTLETS[0];
    document.querySelectorAll('.ga-outlet-tab').forEach(function(btn){
      btn.classList.toggle('active',btn.getAttribute('data-outlet')===active.id);
    });
    var d=document.getElementById('ga-outlet-detail');
    if(d){
      d.innerHTML='<p class="kicker">'+active.district+' · '+active.hours+'</p><h2 style="margin-bottom:8px;">'+active.name+'</h2>'+
        '<p style="color:var(--muted);margin:0 0 12px;">'+active.address+'</p>'+
        '<p style="font-size:.84rem;margin:0 0 10px;"><strong>Patokan:</strong> '+active.landmarks.join(' · ')+'</p>'+
        '<p style="font-size:.84rem;margin:0 0 16px;"><strong>Fasilitas:</strong> '+active.amenities.join(' · ')+'</p>'+
        '<div style="display:flex;flex-wrap:wrap;gap:8px;">'+
          '<a class="btn btn-dark btn-sm" href="'+active.googleMapsUrl+'" target="_blank" rel="noopener noreferrer">Buka Google Maps ↗</a>'+
          '<a class="btn btn-orange btn-sm" href="'+active.shopeeFoodUrl+'" target="_blank" rel="noopener noreferrer">ShopeeFood</a>'+
          '<a class="btn btn-green btn-sm" href="'+active.grabFoodUrl+'" target="_blank" rel="noopener noreferrer">GrabFood</a>'+
          '<a class="btn btn-outline btn-sm" href="https://wa.me/'+active.whatsapp+'" target="_blank" rel="noopener noreferrer">WhatsApp</a>'+
        '</div>';
    }
    var hTitle=document.getElementById('ga-home-outlet-title');
    var hAddr=document.getElementById('ga-home-outlet-addr');
    var hMaps=document.getElementById('ga-home-outlet-maps');
    if(hTitle)hTitle.textContent=active.name;
    if(hAddr)hAddr.textContent=active.address;
    if(hMaps)hMaps.href=active.googleMapsUrl;
  }

  function updateNasiBox(){
    var pkgEl=document.getElementById('ga-box-pkg');
    var qtyEl=document.getElementById('ga-box-qty');
    var drkEl=document.getElementById('ga-box-drink');
    var outEl=document.getElementById('ga-box-summary');
    if(!pkgEl||!qtyEl||!drkEl||!outEl)return;
    var pkg=BOX_PKGS.find(function(p){return p.id===pkgEl.value;})||BOX_PKGS[0];
    var drk=BOX_DRINKS.find(function(d){return d.id===drkEl.value;})||BOX_DRINKS[0];
    var qty=Math.max(10,Math.min(500,Number(qtyEl.value)||50));
    var extra=pkg.includesDrinkByDefault?0:drk.extraPricePerBox;
    var unit=pkg.basePrice+extra;
    var sub=unit*qty;
    var rate=qty>=100?0.10:(qty>=50?0.05:0);
    var disc=Math.round(sub*rate);
    var tot=sub-disc;
    outEl.innerHTML='<div style="display:flex;justify-content:space-between;"><span>Harga/box:</span><strong class="price">'+fmtRp(unit)+'</strong></div>'+
      '<div style="display:flex;justify-content:space-between;"><span>Subtotal ('+qty+' box):</span><span>'+fmtRp(sub)+'</span></div>'+
      (disc>0?'<div style="display:flex;justify-content:space-between;color:var(--green);font-weight:700;"><span>Diskon Rombongan ('+Math.round(rate*100)+'%):</span><span>-'+fmtRp(disc)+'</span></div>':'')+
      '<div style="display:flex;justify-content:space-between;font-size:1.1rem;font-weight:800;border-top:1px solid var(--border);padding-top:8px;margin-top:6px;"><span>Estimasi Total:</span><span class="price" style="color:var(--red);">'+fmtRp(tot)+'</span></div>';
    var waBtn=document.getElementById('ga-box-wa');
    if(waBtn){
      var cName=(document.getElementById('ga-box-name')||{}).value||'Pelanggan';
      var evNote=(document.getElementById('ga-box-note')||{}).value||'';
      var msg='*PESANAN NASI BOX ACARA — GEPREK AJA WONOGIRI*\\nNama: '+cName+'\\nPaket: '+pkg.name+'\\nMinuman: '+(pkg.includesDrinkByDefault?'Sudah Termasuk Minum':drk.label)+'\\nJumlah: '+qty+' box\\nEstimasi Total: *'+fmtRp(tot)+'*'+(evNote?'\\nAcara: '+evNote:'');
      waBtn.href='https://wa.me/6283821846574?text='+encodeURIComponent(msg);
    }
  }

  // Mascot Callouts & Greetings
  var heroGreetings=[
    'Hallo! Ada ayam geprek renyah & sambal ulek segar hari ini!',
    'Pilih level pedas 0–5 sesuai seleramu, siap tukar barcode di kasir!',
    'Tersedia juga Le Minerale, Lemon Tea, Es Jeruk, Karage & Dimsum!'
  ];
  var hIdx=0;
  var dockCallouts=['Halo! Cek Promo Hemat yuk!','Nasi Box Rombongan -10%!','Klik aku buat sapa ayamnya!'];
  var dIdx=0;
  if(document.getElementById('ga-dock-callout')){
    setInterval(function(){
      dIdx=(dIdx+1)%dockCallouts.length;
      var el=document.getElementById('ga-dock-callout');
      if(el)el.textContent=dockCallouts[dIdx];
    },4200);
  }

  document.addEventListener('click',function(e){
    var t=e.target;
    if(t.closest('#ga-menu-toggle')){
      var mn=document.getElementById('ga-mobile-nav');
      if(mn){mn.classList.toggle('open');}
      return;
    }
    if(t.closest('#ga-open-cart')){document.getElementById('ga-cart-drawer').hidden=false;return;}
    if(t.closest('#ga-close-cart')){document.getElementById('ga-cart-drawer').hidden=true;return;}
    if(t.closest('#ga-close-modal')){document.getElementById('ga-customize-modal').hidden=true;return;}
    if(t.closest('#ga-close-qris')){document.getElementById('ga-qris-modal').hidden=true;return;}
    if(t.closest('#ga-hero-greet')||t.closest('#ga-hero-mascot')){
      hIdx=(hIdx+1)%heroGreetings.length;
      var b=document.getElementById('ga-hero-bubble');
      if(b)b.textContent=heroGreetings[hIdx];
      return;
    }
    if(t.closest('#ga-dock-mascot')||t.closest('#ga-dock-callout')){
      var med=document.getElementById('ga-dock-mascot');
      if(med){med.classList.remove('hop');void med.offsetWidth;med.classList.add('hop');}
      dIdx=(dIdx+1)%dockCallouts.length;
      var dc=document.getElementById('ga-dock-callout');
      if(dc)dc.textContent=dockCallouts[dIdx];
      return;
    }
    if(t.closest('#ga-dock-min')){
      document.getElementById('ga-dock-card').classList.add('hidden');
      document.getElementById('ga-dock-mini').classList.add('show');
      return;
    }
    if(t.closest('#ga-dock-mini')){
      document.getElementById('ga-dock-card').classList.remove('hidden');
      document.getElementById('ga-dock-mini').classList.remove('show');
      return;
    }
    var ft=t.closest('.ga-filter-tab');
    if(ft){
      document.querySelectorAll('.ga-filter-tab').forEach(function(x){x.classList.remove('active');});
      ft.classList.add('active');
      activeFilter=ft.getAttribute('data-filter')||'all';
      renderMenuPage();
      return;
    }
    var ot=t.closest('.ga-outlet-tab');
    if(ot){
      activeOutletId=ot.getAttribute('data-outlet')||activeOutletId;
      renderOutletWidgets();
      return;
    }
    var om=t.closest('.ga-open-modal');
    if(om){openModal(om.getAttribute('data-id'));return;}
    var sp=t.closest('.ga-m-spice');
    if(sp&&modalState){modalState.spice=Number(sp.getAttribute('data-lvl'));renderModal();return;}
    var op=t.closest('.ga-m-opt');
    if(op&&modalState){modalState.option=op.getAttribute('data-opt');renderModal();return;}
    var ad=t.closest('.ga-m-addon');
    if(ad&&modalState){
      var id=ad.getAttribute('data-addon'),pos=modalState.addOns.indexOf(id);
      if(pos>=0)modalState.addOns.splice(pos,1);else modalState.addOns.push(id);
      renderModal();return;
    }
    if(t.closest('#ga-modal-add')&&modalState){
      var noteEl=document.getElementById('ga-modal-note');
      var addNames=modalState.addOns.map(function(id){var f=ADDONS.find(function(x){return x.id===id;});return f?f.name:'';}).filter(Boolean);
      var spObj=SPICE.find(function(s){return s.level===modalState.spice;});
      var cart=loadCart();
      cart.push({
        menuId:modalState.item.id,name:modalState.item.name,unitPrice:modalPrice(),quantity:1,
        spiceLabel:spObj?('Level '+spObj.level+' · '+spObj.name):null,
        optionChoice:modalState.option,addOnNames:addNames,note:noteEl?noteEl.value.trim():''
      });
      saveCart(cart);
      document.getElementById('ga-customize-modal').hidden=true;
      renderCart();
      document.getElementById('ga-cart-drawer').hidden=false;
      return;
    }
    var promoAdd=t.closest('.ga-add-promo');
    if(promoAdd){
      var pid=promoAdd.getAttribute('data-promo');
      var pr=PROMOS.find(function(x){return x.id===pid;});
      if(pr){
        var c=loadCart();
        c.push({menuId:pr.linkedMenuId,name:pr.title,unitPrice:pr.promoPrice,quantity:1,spiceLabel:pr.defaultSpiceLabel,optionChoice:pr.includesSummary,addOnNames:[],note:'Paket Promo'});
        saveCart(c);renderCart();document.getElementById('ga-cart-drawer').hidden=false;
      }
      return;
    }
    var cm=t.closest('.ga-cart-minus');
    if(cm){var c=loadCart(),ix=Number(cm.getAttribute('data-idx'));if(c[ix]){c[ix].quantity--;if(c[ix].quantity<=0)c.splice(ix,1);saveCart(c);renderCart();}return;}
    var cp=t.closest('.ga-cart-plus');
    if(cp){var c=loadCart(),ix=Number(cp.getAttribute('data-idx'));if(c[ix]){c[ix].quantity++;saveCart(c);renderCart();}return;}
    var cd=t.closest('.ga-cart-del');
    if(cd){var c=loadCart();c.splice(Number(cd.getAttribute('data-idx')),1);saveCart(c);renderCart();return;}

    var riceBtn=t.closest('.ga-select-rice');
    if(riceBtn){
      activeRiceId=riceBtn.getAttribute('data-rice')||'nasi-putih';
      try{localStorage.setItem(RICE_KEY,activeRiceId);}catch(err){}
      syncRiceUI();renderCart();return;
    }

    if(t.closest('#ga-checkout-btn')){
      var cart=loadCart();if(!cart.length)return;
      var cName=(document.getElementById('ga-customer-name').value||'Pelanggan Geprek Aja').trim();
      var payM=document.getElementById('ga-payment-method').value;
      var fulf=document.getElementById('ga-fulfillment').value;
      var rEl=document.getElementById('ga-rice-option');
      if(rEl)activeRiceId=rEl.value||'nasi-putih';
      var rObj=RICE_OPTS.find(function(x){return x.id===activeRiceId;})||RICE_OPTS[0];
      var outId=document.getElementById('ga-outlet-select').value;
      var outlet=OUTLETS.find(function(o){return o.id===outId;})||OUTLETS[0];
      var fee=fulf==='delivery'?8000:0;
      var riceFee=rObj?rObj.priceDelta:0;
      var total=cart.reduce(function(s,i){return s+(i.unitPrice*i.quantity);},0)+fee+riceFee;
      var now=new Date();
      var code='GPA-'+String(now.getFullYear()).slice(-2)+String(now.getMonth()+1).padStart(2,'0')+String(now.getDate()).padStart(2,'0')+'-'+String(Math.floor(1000+Math.random()*9000));
      var ref='TRX-'+String(now.getHours()).padStart(2,'0')+String(now.getMinutes()).padStart(2,'0')+'-'+String(Math.floor(1000+Math.random()*9000));
      var qBody=document.getElementById('ga-qris-body');
      var payload=buildQris(total,ref);
      var riceNote=rObj.name+(riceFee>0?' (+'+fmtRp(riceFee)+')':' (Standar)');
      var waMsg='Halo Geprek Aja! Pesanan kode '+code+' a/n '+cName+' ('+outlet.name+')\\nPilihan Nasi: '+riceNote+'\\nTotal '+fmtRp(total);
      try{
        var savedOrders=JSON.parse(localStorage.getItem(ORDERS_KEY)||'[]');
        savedOrders.unshift({
          voucherCode:code,createdAt:now.toISOString(),customerName:cName,customerPhone:'',
          paymentMethod:payM,paymentStatus:payM==='Tunai Kasir'?'MENUNGGU_KASIR':'LUNAS',
          fulfillment:fulf,outletId:outlet.id,outletName:outlet.name,
          riceOptionId:rObj.id,riceOptionLabel:rObj.name,riceUpgradeFee:riceFee,
          items:cart.slice(),subtotal:total-fee-riceFee,serviceFee:fee,total:total
        });
        localStorage.setItem(ORDERS_KEY,JSON.stringify(savedOrders.slice(0,15)));
      }catch(err){}
      var qrisVisual=QRIS_REAL_IMG
        ?'<img src="'+QRIS_REAL_IMG+'" alt="QRIS Resmi GEPREK AJA NMID ID1026565859703" style="width:100%;max-width:260px;height:auto;border-radius:10px;border:1px solid var(--border);display:block;margin:0 auto;" />'
        :qrisSvg(payload);
      var vaHtml=payM==='Virtual Account'
        ?'<div class="qris-box" style="padding:14px;margin-bottom:12px;text-align:left;"><strong style="display:block;margin-bottom:4px;">Virtual Account Resmi · GEPREK AJA</strong><div class="font-mono" style="font-size:1.25rem;font-weight:800;color:var(--red);letter-spacing:.04em;">083821846574</div><div style="font-size:.78rem;color:var(--muted);margin-top:4px;">Nomor VA seluruh bank (BCA / Mandiri / BRI / BNI) tetap menggunakan nomor 083821846574 a.n. GEPREK AJA · Total <strong>'+fmtRp(total)+'</strong></div></div>'
        :'';
      qBody.innerHTML=vaHtml+(payM!=='Tunai Kasir'&&payM!=='Virtual Account'?'<div class="qris-box" style="padding:14px;margin-bottom:12px;"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:8px;margin-bottom:10px;"><strong>QRIS RESMI · GEPREK AJA</strong><span style="font-size:.72rem;font-weight:800;color:var(--red);background:#FEF2F2;padding:3px 8px;border-radius:6px;">NMID: ID1026565859703</span></div>'+qrisVisual+'<div style="font-size:.76rem;color:var(--muted);margin-top:8px;">Terminal A01 · '+outlet.name+' · <strong>'+fmtRp(total)+'</strong></div><div style="margin-top:8px;padding:8px;border-radius:8px;background:#ECFDF5;border:1px solid #BBF7D0;font-size:.76rem;color:#166534;"><strong>Transfer / Konfirmasi Pembayaran:</strong><br/>0838-2184-6574 (a.n. GEPREK AJA)</div></div>':'')+
        '<div style="font-size:.82rem;background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:10px 12px;margin-bottom:12px;"><strong>Pilihan Nasi:</strong> '+riceNote+'</div>'+
        '<div class="barcode-box"><strong style="display:block;margin-bottom:6px;">Voucher Kasir: '+code+'</strong>'+barcodeSvg(code)+'<div class="font-mono" style="font-weight:700;margin-top:6px;">'+code+' · '+fmtRp(total)+'</div></div>'+
        '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;margin-top:14px;">'+
          '<button type="button" onclick="window.print()" class="btn btn-outline btn-sm no-print">Cetak Voucher</button>'+
          '<a href="../reservasi/index.html" class="btn btn-dark btn-sm no-print">Reservasi Meja →</a>'+
          '<a href="https://wa.me/6283821846574?text='+encodeURIComponent(waMsg)+'" target="_blank" rel="noopener noreferrer" class="btn btn-green btn-sm no-print">Kirim Bukti ke 0838-2184-6574</a>'+
        '</div>';
      saveCart([]);renderCart();
      document.getElementById('ga-cart-drawer').hidden=true;
      document.getElementById('ga-qris-modal').hidden=false;
      return;
    }

    var star=t.closest('.ga-star-btn');
    if(star){
      var val=Number(star.getAttribute('data-val'));
      var rInput=document.getElementById('ga-cs-rating');
      if(rInput)rInput.value=String(val);
      document.querySelectorAll('.ga-star-btn').forEach(function(b){
        b.style.color=Number(b.getAttribute('data-val'))<=val?'#EA580C':'#D6CBB8';
      });
    }
  });

  document.addEventListener('change',function(e){
    if(e.target.id==='ga-fulfillment')renderCart();
    if(e.target.id==='ga-rice-option'){
      activeRiceId=e.target.value||'nasi-putih';
      try{localStorage.setItem(RICE_KEY,activeRiceId);}catch(err){}
      syncRiceUI();renderCart();
    }
    if(e.target.closest('#ga-box-calc'))updateNasiBox();
  });
  document.addEventListener('input',function(e){
    if(e.target.closest('#ga-box-calc'))updateNasiBox();
  });

  var csForm=document.getElementById('ga-cs-form');
  if(csForm){
    var csCat=document.getElementById('ga-cs-cat');
    var csIssueWrap=document.getElementById('ga-cs-issue-wrap');
    function syncCsIssue(){
      if(csCat&&csIssueWrap){
        csIssueWrap.hidden=csCat.value!=='Kritik & Keluhan';
      }
    }
    if(csCat){csCat.addEventListener('change',syncCsIssue);syncCsIssue();}
    csForm.addEventListener('submit',function(ev){
      ev.preventDefault();
      var name=(document.getElementById('ga-cs-name').value||'').trim();
      var phone=(document.getElementById('ga-cs-phone').value||'').trim();
      var msg=(document.getElementById('ga-cs-msg').value||'').trim();
      var errEl=document.getElementById('ga-cs-error');
      var okEl=document.getElementById('ga-cs-success');
      var cat=csCat?csCat.value:'Kritik & Keluhan';
      var checkedIssues=[];
      if(cat==='Kritik & Keluhan'){
        csForm.querySelectorAll('.ga-cs-check:checked').forEach(function(cb){checkedIssues.push(cb.value);});
        if(checkedIssues.length===0){errEl.textContent='Mohon centang minimal satu poin keluhan servis.';errEl.hidden=false;return;}
      }
      if(!name){errEl.textContent='Mohon isi nama lengkap Anda.';errEl.hidden=false;return;}
      if(phone.replace(/\\D/g,'').length<9){errEl.textContent='Nomor WhatsApp minimal 9 digit.';errEl.hidden=false;return;}
      if(msg.length<8){errEl.textContent='Pesan minimal 8 karakter.';errEl.hidden=false;return;}
      errEl.hidden=true;
      var out=document.getElementById('ga-cs-outlet').value;
      var rat=document.getElementById('ga-cs-rating').value;
      var now=new Date();
      var ticket='CS-'+String(now.getMonth()+1).padStart(2,'0')+String(now.getDate()).padStart(2,'0')+'-'+String(Math.floor(1000+Math.random()*9000));
      var waLines=[
        'Halo Customer Service Geprek Aja Wonogiri! ('+ticket+')',
        'Kategori: '+cat
      ];
      if(checkedIssues.length){
        waLines.push('Keluhan Servis / Kualitas ('+checkedIssues.length+' poin):');
        checkedIssues.forEach(function(it){waLines.push('- '+it);});
      }
      waLines.push('Outlet: '+out,'Nama: '+name+' ('+phone+')','Penilaian: '+rat+'/5 Bintang','Pesan: '+msg);
      var wa=waLines.join('\\n');
      okEl.innerHTML='<strong>Tiket Tercatat: '+ticket+'</strong><p style="margin:6px 0 10px;font-size:.84rem;">Terima kasih '+name+'. '+(checkedIssues.length?'Poin keluhan (<strong>'+checkedIssues.join('; ')+'</strong>) tersimpan dan dapat langsung dikirim ke WhatsApp CS.':'Masukan Anda tersimpan dan dapat langsung dikirim ke WhatsApp CS.')+'</p><a class="btn btn-green btn-sm" target="_blank" rel="noopener noreferrer" href="https://wa.me/6283821846574?text='+encodeURIComponent(wa)+'">Kirim Tiket via WhatsApp CS ↗</a>';
      okEl.hidden=false;
      try{
        var hist=JSON.parse(localStorage.getItem(CS_KEY)||'[]');
        hist.unshift({ticket:ticket,cat:cat,issues:checkedIssues,name:name,msg:msg});
        localStorage.setItem(CS_KEY,JSON.stringify(hist.slice(0,5)));
      }catch(e){}
      csForm.reset();
      syncCsIssue();
    });
  }

  var rsvForm=document.getElementById('ga-rsv-form');
  if(rsvForm){
    var rsvDateEl=document.getElementById('ga-rsv-date');
    var todayD=new Date();
    var isoToday=todayD.getFullYear()+'-'+String(todayD.getMonth()+1).padStart(2,'0')+'-'+String(todayD.getDate()).padStart(2,'0');
    if(rsvDateEl){rsvDateEl.min=isoToday;if(!rsvDateEl.value)rsvDateEl.value=isoToday;}
    rsvForm.addEventListener('submit',function(ev){
      ev.preventDefault();
      var name=(document.getElementById('ga-rsv-name').value||'').trim();
      var phone=(document.getElementById('ga-rsv-phone').value||'').trim();
      var rDate=(document.getElementById('ga-rsv-date').value||'').trim();
      var rTime=(document.getElementById('ga-rsv-time').value||'12:30 WIB');
      var guests=Number(document.getElementById('ga-rsv-guests').value||4);
      var out=document.getElementById('ga-rsv-outlet').value;
      var area=document.getElementById('ga-rsv-area').value;
      var notes=(document.getElementById('ga-rsv-notes').value||'').trim();
      var errEl=document.getElementById('ga-rsv-error');
      var okEl=document.getElementById('ga-rsv-success');
      if(!name){errEl.textContent='Mohon isi nama pemesan untuk pencatatan meja.';errEl.hidden=false;return;}
      if(phone.replace(/\\D/g,'').length<9){errEl.textContent='Nomor WhatsApp minimal 9 digit.';errEl.hidden=false;return;}
      if(!rDate||rDate<isoToday){errEl.textContent='Pilih tanggal kedatangan hari ini atau setelahnya.';errEl.hidden=false;return;}
      errEl.hidden=true;
      var now=new Date();
      var code='RSV-'+String(now.getMonth()+1).padStart(2,'0')+String(now.getDate()).padStart(2,'0')+'-'+String(Math.floor(1000+Math.random()*9000));
      var wa='Halo Geprek Aja Wonogiri! Saya ingin Reservasi Meja ('+code+')\\nOutlet: '+out+'\\nNama: '+name+' ('+phone+')\\nTanggal & Jam: '+rDate+' pukul '+rTime+'\\nJumlah Tamu: '+guests+' orang\\nArea: '+area+(notes?'\\nCatatan: '+notes:'');
      okEl.innerHTML='<strong>Booking Meja Tercatat: '+code+'</strong><p style="margin:6px 0 10px;font-size:.84rem;">'+name+' ('+guests+' orang) · '+out+' pada '+rDate+' pukul '+rTime+'.</p><a class="btn btn-green btn-sm" target="_blank" rel="noopener noreferrer" href="https://wa.me/6283821846574?text='+encodeURIComponent(wa)+'">Konfirmasi via WhatsApp (0838-2184-6574) ↗</a>';
      okEl.hidden=false;
      try{
        var hist=JSON.parse(localStorage.getItem(RSV_KEY)||'[]');
        hist.unshift({bookingCode:code,outletName:out,customerName:name,date:rDate,timeSlot:rTime,guests:guests,areaPreference:area});
        localStorage.setItem(RSV_KEY,JSON.stringify(hist.slice(0,6)));
      }catch(e){}
      renderReservationHistory();
    });
  }

  function renderReservationHistory(){
    var el=document.getElementById('ga-rsv-history');
    if(!el)return;
    var hist=[];
    try{hist=JSON.parse(localStorage.getItem(RSV_KEY)||'[]');}catch(e){hist=[];}
    if(!hist.length){el.innerHTML='<p class="card-desc">Belum ada riwayat booking meja tersimpan di perangkat ini.</p>';return;}
    el.innerHTML=hist.slice(0,3).map(function(r){
      return '<div style="padding:10px 12px;border-radius:10px;background:var(--bg);border:1px solid var(--border);margin-top:8px;font-size:.8rem;">'+
        '<div style="display:flex;justify-content:space-between;gap:8px;"><strong>'+r.bookingCode+'</strong><span style="color:var(--green);font-weight:700;">'+r.date+' · '+r.timeSlot+'</span></div>'+
        '<div style="color:var(--muted);margin-top:2px;">'+r.customerName+' ('+r.guests+' org) · '+r.outletName+'</div></div>';
    }).join('');
  }

  syncRiceUI();
  renderCart();
  renderMenuPage();
  renderOutletWidgets();
  updateNasiBox();
  renderReservationHistory();
})();
</script>
</body>
</html>`;
}

function buildRiceShowcaseHtml(images: OfflineImageMap, isBeranda: boolean): string {
  return `
  <section class="section ${isBeranda ? 'section-white' : 'section-warm'}">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="kicker">Pilihan Nasi Saat Checkout · Disajikan Hangat &amp; Wangi</p>
          <h2>Pilih <span class="font-editorial">Nasi Putih</span> atau <span class="font-editorial" style="color:var(--green);">Nasi Daun Jeruk</span></h2>
          <p class="lead">Tentukan pilihan nasimu saat checkout lengkap dengan racikan taburan dan lalapan segar khas Geprek Aja.</p>
        </div>
        ${isBeranda ? '<a href="../menu/index.html" class="btn btn-green btn-sm">Pesan Menu Sekarang →</a>' : ''}
      </div>
      <div class="grid-2">
        ${RICE_OPTIONS.map(
          (r) => `
        <article class="card">
          <div>
            <div class="card-media">
              <img src="${imgSrc(images, `rice:${r.id}`)}" alt="${esc(r.name)} — ${esc(r.tagline)}" />
              <div class="outlet-hero-cap" style="display:flex;justify-content:space-between;align-items:flex-end;gap:10px;">
                <span><strong>${esc(r.shortLabel)}</strong><br/>${esc(r.tagline)}</span>
                <strong class="price" style="color:#FDE68A;font-size:.82rem;">${esc(r.priceLabel)}</strong>
              </div>
            </div>
            <div class="card-body">
              <div class="card-meta"><span>${r.priceDelta > 0 ? 'Rekomendasi Upgrade Wangi' : 'Termasuk di Semua Paket'}</span><span class="price" style="font-size:.86rem;">${r.priceDelta > 0 ? '+Rp 3.000' : 'Rp 0'}</span></div>
              <h3 class="card-title">${esc(r.name)}</h3>
              <p class="card-desc" style="margin-bottom:10px;">${esc(r.description)}</p>
              <div style="border-top:1px solid var(--border);padding-top:10px;font-size:.8rem;color:var(--ink);">
                <strong style="display:block;margin-bottom:4px;">Isian &amp; Topping yang Didapat:</strong>
                ${r.toppings.map((tp) => `<div>✓ ${esc(tp)}</div>`).join('')}
              </div>
            </div>
          </div>
          <div class="card-foot">
            <button type="button" class="btn btn-outline btn-sm ga-select-rice" data-rice="${esc(r.id)}" style="width:100%;">Pilih ${esc(r.shortLabel)} untuk Checkout</button>
          </div>
        </article>`
        ).join('')}
      </div>
    </div>
  </section>`;
}

function buildBerandaHtml(images: OfflineImageMap): string {
  const featured = MENU_ITEMS.filter((m) =>
    ['geprek-mozza', 'geprek-lombok-ijo', 'paket-duo'].includes(m.id)
  );
  return `${buildHead(
    'Beranda — Geprek Aja Kabupaten Wonogiri (Offline)',
    'Halaman beranda offline Geprek Aja Wonogiri: menu favorit, fasilitas ramah anak & keluarga, cara pesan QRIS, serta lokasi outlet.'
  )}
${buildHeader('beranda', images)}
<main>
  <section class="section section-white">
    <div class="container hero-grid">
      <div class="hero-left">
        <div>
          <p class="kicker">Geprek Aja · Kabupaten Wonogiri</p>
          <h1>Ayam Geprek <span class="font-editorial">Renyah</span> dengan Sambal Sesuai Levelmu.</h1>
          <p class="lead">Nikmati Ayam Geprek Mozza, Lombok Ijo, Pedas Nagih, Sambal Matah, Saus Keju, Paket Duo &amp; Hemat, serta olahan Karage &amp; Dimsum Ayam. Pesan langsung dan nikmati bersama keluarga di outlet nyaman Kabupaten Wonogiri.</p>
        </div>
        <div>
          <div class="hero-actions">
            <a href="../menu/index.html" class="btn btn-red">Pesan Menu Sekarang</a>
            <a href="https://wa.me/${PLATFORM_LINKS.whatsappMain}" target="_blank" rel="noopener noreferrer" class="btn btn-green">WhatsApp 0838-2184-6574</a>
          </div>
          <div class="hero-platforms">
            <strong style="color:var(--ink);">Tersedia juga di:</strong>
            <a href="${PLATFORM_LINKS.shopeeFood}" target="_blank" rel="noopener noreferrer" style="color:var(--orange);">ShopeeFood ↗</a>
            <a href="${PLATFORM_LINKS.grabFood}" target="_blank" rel="noopener noreferrer" style="color:var(--green);">GrabFood ↗</a>
            <a href="../promo/index.html" style="color:var(--red);">Lihat Promo &amp; Nasi Box →</a>
          </div>
        </div>
      </div>

      <div class="mascot-stage">
        <div class="mascot-inner">
          <img id="ga-hero-mascot" src="${imgSrc(images, 'logo')}" alt="Maskot Ayam Ceria Geprek Aja" class="mascot-hero-img" />
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div class="mascot-bubble">
              <strong style="color:var(--green);display:block;margin-bottom:4px;">Hallo, Sobat Geprek!</strong>
              <p id="ga-hero-bubble" style="margin:0 0 8px;">Hallo! Mampir ke outlet nyaman kami atau pesan langsung dari sini ya!</p>
              <button type="button" id="ga-hero-greet" style="border:none;background:none;padding:0;color:var(--orange);font-weight:700;font-size:.78rem;cursor:pointer;">Sapa Lagi →</button>
            </div>
            <div class="card-media" style="border-radius:16px;border:1px solid var(--border);position:relative;">
              <img src="${imgSrc(images, 'heroOutlet')}" alt="Tampak depan outlet restoran Geprek Aja yang modern dan hangat di Kabupaten Wonogiri" />
              <div class="outlet-hero-cap"><strong>Outlet Resto Geprek Aja</strong><br/><span>Suasana Dine-In Hangat &amp; Nyaman</span></div>
            </div>
          </div>
        </div>
        <div class="mascot-foot">
          <strong style="color:var(--green);">Buka Setiap Hari · 10:00 – 22:00 WIB</strong>
          <span>3 Cabang Wonogiri · Level 0–5</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-white">
    <div class="container">
      <div class="grid-2" style="align-items:start;">
        <div>
          <p class="kicker">Tentang Kami · Kabupaten Wonogiri</p>
          <h2>Cerita Geprek <span class="font-editorial">Aja</span></h2>
          <p class="lead"><strong>Geprek Aja</strong> adalah gerai kuliner spesialis ayam geprek krispi dan olahan ayam modern yang tumbuh di Kabupaten Wonogiri, Jawa Tengah, dengan tingkat kepedasan sambal ulek cobek dari Level 0 hingga Level 5.</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div class="panel-box" style="padding:16px;"><strong style="color:var(--red);">Marinasi Rempah Nusantara</strong><p class="card-desc" style="margin-top:4px;">Setiap potongan ayam dimarinasi bumbu rempah khas agar gurih meresap hingga ke tulang.</p></div>
          <div class="panel-box" style="padding:16px;"><strong style="color:var(--orange);">Sambal Cobek Dadakan Level 0–5</strong><p class="card-desc" style="margin-top:4px;">Cabai rawit merah, cabai lombok ijo, dan bawang pilihan diulek per pesanan tanpa pengawet.</p></div>
          <div class="panel-box" style="padding:16px;"><strong style="color:var(--green);">3 Cabang Nyaman di Wonogiri</strong><p class="card-desc" style="margin-top:4px;">Wonogiri Kota, Selogiri, dan Baturetno buka setiap hari pukul 10:00 – 22:00 WIB.</p></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-warm">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="kicker kicker-orange">Pilihan Favorit Pelanggan</p>
          <h2>Menu <span class="font-editorial">Favorit</span> Pelanggan</h2>
        </div>
        <a href="../menu/index.html" class="btn btn-dark btn-sm">Buka Semua ${MENU_ITEMS.length} Menu →</a>
      </div>
      <div class="grid-3">
        ${featured
          .map(
            (m) => `
        <article class="card">
          <div>
            <div class="card-media"><img src="${imgSrc(images, `menu:${m.id}`)}" alt="${esc(m.name)}" /></div>
            <div class="card-body">
              <div class="card-meta"><span>${esc(m.categoryLabel)} · ${esc(m.shortSpec)}</span>${m.featuredTag ? `<span class="card-tag">${esc(m.featuredTag)}</span>` : ''}</div>
              <h3 class="card-title">${esc(m.name)}</h3>
              <p class="card-desc">${esc(m.description)}</p>
            </div>
          </div>
          <div class="card-foot">
            <span class="price">${formatRupiah(m.price)}</span>
            <button type="button" class="btn btn-dark btn-sm ga-open-modal" data-id="${esc(m.id)}">Pilih Level &amp; Pesan</button>
          </div>
        </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section section-white">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="kicker">Kenyamanan Keluarga &amp; Anak · Fasilitas Seluruh Cabang</p>
          <h2>Fasilitas Nyaman untuk <span class="font-editorial">Anak &amp; Keluarga</span></h2>
        </div>
        <a href="../reservasi/index.html" class="btn btn-outline btn-sm">Reservasi Meja Keluarga →</a>
      </div>
      <div class="grid-3">
        ${OUTLET_FACILITIES.map(
          (f, i) => `
        <article class="card">
          <div>
            <div class="card-media">
              <img src="${imgSrc(images, `fac:${f.id}`)}" alt="${esc(f.title)}" />
              <span class="badge-corner ${i === 1 ? 'badge-green' : i === 2 ? 'badge-red' : ''}">${esc(f.badgeLabel)}</span>
            </div>
            <div class="card-body">
              <p class="kicker" style="margin-bottom:4px;">${esc(f.subtitle)}</p>
              <h3 class="card-title">${esc(f.title)}</h3>
              <p class="card-desc">${esc(f.description)}</p>
            </div>
          </div>
          <div style="padding:12px 18px 16px;border-top:1px solid var(--warm);font-size:.78rem;color:var(--muted);">
            ${f.highlights.map((h) => `<div>✓ ${esc(h)}</div>`).join('')}
          </div>
        </article>`
        ).join('')}
      </div>
    </div>
  </section>

  <section class="section section-warm">
    <div class="container">
      <div class="panel-box" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;">
        <div>
          <p class="kicker">Plugin Lokasi Outlet · 10:00 – 22:00 WIB</p>
          <h2 id="ga-home-outlet-title" style="font-size:1.3rem;">${esc(OUTLETS[0].name)}</h2>
          <p id="ga-home-outlet-addr" class="card-desc" style="margin-top:4px;">${esc(OUTLETS[0].address)}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <div class="tabs">
            ${OUTLETS.map(
              (o, idx) =>
                `<button type="button" class="tab-btn ga-outlet-tab ${idx === 0 ? 'active' : ''}" data-outlet="${esc(o.id)}">${esc(o.name.replace('Outlet ', '').replace(' (Pusat)', ''))}</button>`
            ).join('')}
          </div>
          <a id="ga-home-outlet-maps" href="${esc(OUTLETS[0].googleMapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-green btn-sm">Google Maps ↗</a>
          <a href="../lokasi/index.html" class="btn btn-outline btn-sm">Buka Peta Lokasi</a>
        </div>
      </div>
    </div>
  </section>
</main>
${buildSharedDrawersAndScript('beranda', images)}`;
}

function buildMenuHtml(images: OfflineImageMap): string {
  return `${buildHead(
    'Menu & Paket Lengkap — Geprek Aja Wonogiri (Offline)',
    `Daftar lengkap ${MENU_ITEMS.length} menu Geprek Aja Wonogiri: Ayam Geprek, Telur Dadar Geprek, Mie Goreng Geprek, Promo Hemat Hari Ini, Paket Spesial, Dower, Pelajar, Es Kopi Gula Aren & Es Seger Mbok Sri.`
  )}
${buildHeader('menu', images)}
<main>
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="kicker kicker-red">${MENU_ITEMS.length} Hidangan Unik · Kustomisasi Level 0–5 &amp; Minuman</p>
          <h1>Pilih <span class="font-editorial">Menu</span> &amp; Atur Level Pedas</h1>
        </div>
        <div class="tabs" role="tablist" aria-label="Filter kategori menu">
          <button type="button" class="tab-btn ga-filter-tab active" data-filter="all">Semua Menu</button>
          <button type="button" class="tab-btn ga-filter-tab" data-filter="ayam">Ayam Geprek</button>
          <button type="button" class="tab-btn ga-filter-tab" data-filter="paket">Paket Duo &amp; Hemat</button>
          <button type="button" class="tab-btn ga-filter-tab" data-filter="olahan">Olahan &amp; Add-ons</button>
          <button type="button" class="tab-btn ga-filter-tab" data-filter="minuman">Minuman</button>
        </div>
      </div>

      <div class="spice-bar">
        <strong style="color:var(--ink);">Panduan Level Pedas:</strong>
        ${SPICE_LEVELS.map(
          (s) =>
            `<span><strong>Lv.${s.level}</strong> ${esc(s.name)}</span>`
        ).join('')}
      </div>

      <div class="panel-box" style="margin-bottom:26px;background:linear-gradient(135deg,#FFF7ED 0%,#FFFFFF 60%,#FEF2F2 100%);border-color:#FED7AA;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
          <div>
            <p class="kicker kicker-red" style="margin-bottom:2px;">Menu Promo Hemat Hari Ini</p>
            <h2 style="font-size:1.25rem;">Paket Bundling Hemat <span class="font-editorial">Langsung Pesan</span></h2>
          </div>
          <a href="../promo/index.html" class="btn btn-outline btn-sm">Galeri &amp; Nasi Box →</a>
        </div>
        <div class="grid-3">
          ${PROMO_BUNDLES.map(
            (b) => `
          <div style="background:#fff;border:1px solid var(--border);border-radius:14px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
            <div>
              <p class="kicker kicker-orange" style="margin-bottom:2px;font-size:.7rem;">${esc(b.kicker)}</p>
              <strong style="font-family:var(--font-display);font-size:.98rem;display:block;margin-bottom:4px;">${esc(b.title)}</strong>
              <p class="card-desc" style="font-size:.78rem;">${esc(b.includesSummary)}</p>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--warm);padding-top:10px;">
              <div>
                <span style="font-size:.7rem;text-decoration:line-through;color:var(--muted);display:block;">${formatRupiah(b.normalPrice)}</span>
                <span class="price" style="color:var(--red);font-size:.92rem;">${formatRupiah(b.promoPrice)}</span>
              </div>
              <button type="button" class="btn btn-red btn-sm ga-add-promo" data-promo="${esc(b.id)}">Ambil Promo</button>
            </div>
          </div>`
          ).join('')}
        </div>
      </div>

      <div id="ga-menu-grid" class="grid-3"></div>
    </div>
  </section>
  ${buildRiceShowcaseHtml(images, false)}
</main>
${buildSharedDrawersAndScript('menu', images)}`;
}

function buildReservasiHtml(images: OfflineImageMap): string {
  return `${buildHead(
    'Reservasi Meja & Acara Outlet — Geprek Aja Wonogiri (Offline)',
    'Booking meja keluarga dengan kursi anak, sofa AC, maupun meja rombongan di cabang Wonogiri Kota, Selogiri, dan Baturetno.'
  )}
${buildHeader('reservasi', images)}
<main>
  <section class="section section-white">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="kicker">Booking Meja Keluarga, Bukber &amp; Rombongan · Tanpa DP (&lt;10 Orang)</p>
          <h1>Reservasi <span class="font-editorial">Meja</span> &amp; Acara Outlet</h1>
          <p class="lead">Amankan meja lebih awal di cabang Wonogiri Kota, Selogiri, atau Baturetno lengkap dengan kursi makan anak, sofa AC, hingga gabungan meja rombongan.</p>
        </div>
        <a href="../menu/index.html" class="btn btn-dark btn-sm">Lihat Menu &amp; Harga →</a>
      </div>

      <div class="grid-2" style="align-items:start;">
        <form id="ga-rsv-form" class="panel-box" style="display:flex;flex-direction:column;gap:12px;">
          <h3>Formulir Booking Meja Dine-In</h3>
          <div>
            <label class="field-label" for="ga-rsv-outlet">Pilih Cabang Geprek Aja Wonogiri</label>
            <select id="ga-rsv-outlet" class="input">
              ${OUTLETS.map((o) => `<option value="${esc(o.name)}">${esc(o.name)} (${esc(o.hours)})</option>`).join('')}
            </select>
          </div>
          <div class="grid-2" style="gap:10px;">
            <div><label class="field-label" for="ga-rsv-name">Nama Pemesan</label><input id="ga-rsv-name" class="input" placeholder="cth: Ibu Rina / Pak Budi" /></div>
            <div><label class="field-label" for="ga-rsv-phone">Nomor WhatsApp</label><input id="ga-rsv-phone" class="input" placeholder="cth: 081234567890" /></div>
          </div>
          <div class="grid-2" style="gap:10px;">
            <div><label class="field-label" for="ga-rsv-date">Tanggal Kedatangan</label><input id="ga-rsv-date" type="date" class="input" /></div>
            <div><label class="field-label" for="ga-rsv-guests">Jumlah Tamu (1–60)</label><input id="ga-rsv-guests" type="number" min="1" max="60" value="4" class="input" /></div>
          </div>
          <div class="grid-2" style="gap:10px;">
            <div>
              <label class="field-label" for="ga-rsv-time">Jam Kedatangan</label>
              <select id="ga-rsv-time" class="input">
                <option value="11:00 WIB">11:00 WIB</option>
                <option value="12:30 WIB" selected>12:30 WIB</option>
                <option value="15:00 WIB">15:00 WIB</option>
                <option value="17:30 WIB">17:30 WIB</option>
                <option value="19:00 WIB">19:00 WIB</option>
                <option value="20:30 WIB">20:30 WIB</option>
              </select>
            </div>
            <div>
              <label class="field-label" for="ga-rsv-area">Area &amp; Fasilitas Meja</label>
              <select id="ga-rsv-area" class="input">
                <option value="Area Keluarga + Kursi Anak (High Chair)">Area Keluarga + Kursi Anak</option>
                <option value="Sofa Booth AC Indoor">Sofa Booth AC Indoor</option>
                <option value="Area Rombongan / Bukber / Arisan">Area Rombongan / Acara</option>
                <option value="Dekat Musholla & Akses Mudah">Dekat Musholla &amp; Akses Mudah</option>
              </select>
            </div>
          </div>
          <div>
            <label class="field-label" for="ga-rsv-notes">Catatan Khusus / Pre-Order Menu (Opsional)</label>
            <textarea id="ga-rsv-notes" rows="2" class="input" placeholder="cth: Siapkan 1 kursi makan balita, pesan 4 Geprek Mozza saat datang..."></textarea>
          </div>
          <p id="ga-rsv-error" hidden style="color:var(--red);font-size:.82rem;font-weight:700;margin:0;"></p>
          <div id="ga-rsv-success" hidden style="background:#ECFDF5;border:1px solid #BBF7D0;border-radius:12px;padding:12px;"></div>
          <button type="submit" class="btn btn-red">Konfirmasi Booking Meja</button>
        </form>

        <div style="display:flex;flex-direction:column;gap:14px;">
          <div class="panel-box" style="background:var(--bg);">
            <p class="kicker" style="margin-bottom:4px;">Ketentuan Singkat Reservasi</p>
            <h3 style="margin-bottom:10px;">Fasilitas Dine-In Wonogiri</h3>
            <p class="card-desc" style="margin-bottom:8px;">✓ Gratis booking tanpa DP untuk reservasi 1–9 orang.</p>
            <p class="card-desc" style="margin-bottom:8px;">✓ Toleransi keterlambatan meja 20 menit dari jam booking.</p>
            <p class="card-desc" style="margin-bottom:0;">✓ Tersedia kursi makan balita, ruangan ber-AC, Wi-Fi, musholla &amp; parkir luas.</p>
          </div>
          <div class="panel-box">
            <h3 style="margin-bottom:6px;">Riwayat Booking Meja Anda</h3>
            <div id="ga-rsv-history"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>
${buildSharedDrawersAndScript('reservasi', images)}`;
}

function buildLokasiHtml(images: OfflineImageMap): string {
  return `${buildHead(
    'Lokasi 3 Cabang Wonogiri — Geprek Aja (Offline)',
    'Alamat resmi, peta offline, jam buka, dan link Google Maps Outlet Wonogiri Kota, Selogiri, dan Baturetno.'
  )}
${buildHeader('lokasi', images)}
<main>
  <section class="section section-white">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="kicker">Kabupaten Wonogiri, Jawa Tengah · Peta Cabang Offline</p>
          <h1>Lokasi Outlet <span class="font-editorial">Geprek Aja</span> Wonogiri</h1>
        </div>
        <div class="tabs" role="tablist">
          ${OUTLETS.map(
            (o, idx) =>
              `<button type="button" class="tab-btn ga-outlet-tab ${idx === 0 ? 'active' : ''}" data-outlet="${esc(o.id)}">${esc(o.name.replace('Outlet ', ''))}</button>`
          ).join('')}
        </div>
      </div>

      <div class="grid-2">
        <div class="panel-box" style="padding:16px;background:#E8EFEA;">
          <svg viewBox="0 0 600 340" width="100%" role="img" aria-label="Peta interaktif 3 cabang Geprek Aja Kabupaten Wonogiri" style="border-radius:12px;background:linear-gradient(160deg,#DCE7DF 0%,#EFE9DC 100%);border:1px solid var(--border);display:block;height:auto;">
            <path d="M90,30 L210,115 L305,170 L465,255 L560,305" stroke="#EA580C" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7" />
            <path d="M40,210 Q180,190 305,170 T560,120" stroke="#9CA3AF" stroke-width="3" stroke-dasharray="7 5" fill="none" />
            <ellipse cx="265" cy="272" rx="95" ry="38" fill="#BFDBFE" stroke="#60A5FA" stroke-width="1.5" />
            <text x="265" y="276" text-anchor="middle" font-size="11" font-weight="700" fill="#1E40AF">Waduk Gajah Mungkur</text>
            ${OUTLETS.map(
              (o) => `
            <g class="ga-outlet-tab" data-outlet="${esc(o.id)}" style="cursor:pointer;">
              <circle cx="${o.mapCoords.x}" cy="${o.mapCoords.y}" r="16" fill="#C81E1E" stroke="#fff" stroke-width="3" />
              <text x="${o.mapCoords.x}" y="${o.mapCoords.y + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">GA</text>
              <rect x="${o.mapCoords.x - 62}" y="${o.mapCoords.y - 42}" width="124" height="22" rx="6" fill="#1E1915" />
              <text x="${o.mapCoords.x}" y="${o.mapCoords.y - 27}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${esc(o.name.replace('Outlet ', '').replace(' Wonogiri', '').replace(' (Pusat)', ''))}</text>
            </g>`
            ).join('')}
          </svg>
          <p class="card-desc" style="margin-top:10px;text-align:center;">Klik pin cabang di peta untuk melihat detail alamat &amp; jam operasional.</p>
        </div>

        <div id="ga-outlet-detail" class="panel-box" style="background:var(--bg);"></div>
      </div>
    </div>
  </section>
</main>
${buildSharedDrawersAndScript('lokasi', images)}`;
}

function buildPromoHtml(images: OfflineImageMap): string {
  return `${buildHead(
    'Galeri, Promo Spesial & Nasi Box Rombongan — Geprek Aja (Offline)',
    'Galeri dapur Geprek Aja, paket promo hemat harian, dan kalkulator estimasi pesanan Nasi Box acara rombongan.'
  )}
${buildHeader('promo', images)}
<main>
  <section class="section section-white">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="kicker">Dapur Hangat Geprek Aja · Racikan Fresh Tiap Hari</p>
          <h1>Kriuknya <span class="font-editorial">Bikin Nagih,</span> Pedasnya Juara Segala Acara!</h1>
          <p class="lead">Ayam krispi hangat yang baru digeprek di cobek batu, siap dinikmati harian hingga paket rombongan pengajian, arisan, dan makan siang kantor di seluruh Wonogiri.</p>
        </div>
        <a href="../menu/index.html" class="btn btn-dark btn-sm">Lihat Semua ${MENU_ITEMS.length} Menu →</a>
      </div>

      <div class="grid-3">
        ${GALERI_HIGHLIGHTS.map(
          (g) => `
        <article class="card">
          <div class="card-media"><img src="${imgSrc(images, `galeri:${g.id}`)}" alt="${esc(g.title)}" /></div>
          <div class="card-body">
            <p class="kicker kicker-orange" style="margin-bottom:4px;">${esc(g.kicker)}</p>
            <h3 class="card-title">${esc(g.title)}</h3>
            <p class="card-desc">${esc(g.description)}</p>
          </div>
          <div class="card-foot" style="font-size:.78rem;color:var(--green);font-weight:700;">✓ ${esc(g.captionSpec)}</div>
        </article>`
        ).join('')}
      </div>
    </div>
  </section>

  <section class="section section-warm">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="kicker kicker-red">Bundling Hemat Mingguan</p>
          <h2>Promo Paket Pilihan Pelanggan</h2>
        </div>
      </div>
      <div class="grid-3">
        ${PROMO_BUNDLES.map(
          (b) => `
        <article class="card">
          <div>
            <div class="card-media"><img src="${imgSrc(images, `menu:${b.linkedMenuId}`)}" alt="${esc(b.title)}" /></div>
            <div class="card-body">
              <p class="kicker kicker-red" style="margin-bottom:4px;">${esc(b.kicker)}</p>
              <h3 class="card-title">${esc(b.title)}</h3>
              <p class="card-desc">${esc(b.includesSummary)}</p>
            </div>
          </div>
          <div class="card-foot">
            <div>
              <span style="font-size:.75rem;text-decoration:line-through;color:var(--muted);display:block;">${formatRupiah(b.normalPrice)}</span>
              <span class="price" style="color:var(--red);">${formatRupiah(b.promoPrice)}</span>
            </div>
            <button type="button" class="btn btn-red btn-sm ga-add-promo" data-promo="${esc(b.id)}">Tambah Paket</button>
          </div>
        </article>`
        ).join('')}
      </div>
    </div>
  </section>

  <section id="nasibox-heading" class="section section-white">
    <div class="container">
      <div class="panel-box" id="ga-box-calc" style="background:var(--bg);">
        <p class="kicker">Kalkulator Rombongan · Diskon 5% (50+ Box) &amp; 10% (100+ Box)</p>
        <h2 style="margin-bottom:16px;">Hitung Estimasi Pesanan Nasi Box Acara</h2>
        <div class="grid-2" style="margin-bottom:20px;">
          ${NASI_BOX_PACKAGING_GALLERY.map(
            (pk) => `
          <article class="card">
            <div class="card-media"><img src="${imgSrc(images, `pack:${pk.id}`)}" alt="${esc(pk.title)}" /></div>
            <div class="card-body">
              <p class="kicker kicker-orange" style="margin-bottom:4px;">${esc(pk.label)}</p>
              <h3 class="card-title">${esc(pk.title)}</h3>
              <p class="card-desc">${esc(pk.description)}</p>
            </div>
          </article>`
          ).join('')}
        </div>
        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div>
              <label class="field-label" for="ga-box-pkg">Pilih Paket Nasi Box</label>
              <select id="ga-box-pkg" class="input">
                ${NASI_BOX_PACKAGES.map((p) => `<option value="${esc(p.id)}">${esc(p.name)} — ${formatRupiah(p.basePrice)}/box</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="field-label" for="ga-box-qty">Jumlah Box (10 – 500)</label>
              <input id="ga-box-qty" type="number" min="10" max="500" value="50" class="input" />
            </div>
            <div>
              <label class="field-label" for="ga-box-drink">Tambahan Minuman</label>
              <select id="ga-box-drink" class="input">
                ${NASI_BOX_DRINK_OPTIONS.map((d) => `<option value="${esc(d.id)}">${esc(d.label)}</option>`).join('')}
              </select>
            </div>
            <div class="grid-2" style="gap:10px;">
              <div><label class="field-label" for="ga-box-name">Nama Pemesan</label><input id="ga-box-name" class="input" placeholder="cth: Ibu Rina / OSIS" /></div>
              <div><label class="field-label" for="ga-box-note">Tanggal / Acara</label><input id="ga-box-note" class="input" placeholder="cth: Sabtu 11.30 WIB" /></div>
            </div>
          </div>

          <div class="panel-box" style="display:flex;flex-direction:column;justify-content:space-between;gap:16px;">
            <div>
              <h3 style="margin-bottom:12px;">Ringkasan Biaya Rombongan</h3>
              <div id="ga-box-summary" style="display:flex;flex-direction:column;gap:8px;font-size:.9rem;"></div>
            </div>
            <a id="ga-box-wa" href="https://wa.me/${PLATFORM_LINKS.whatsappMain}" target="_blank" rel="noopener noreferrer" class="btn btn-green">Kirim Pesanan Rombongan via WhatsApp ↗</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>
${buildSharedDrawersAndScript('promo', images)}`;
}

function buildContactHtml(images: OfflineImageMap): string {
  return `${buildHead(
    'Contact Us & Customer Service — Geprek Aja Wonogiri (Offline)',
    'Layanan pelanggan Geprek Aja Kabupaten Wonogiri: pengaduan layanan kasir, kualitas makanan, tanya menu, serta kritik dan saran.'
  )}
${buildHeader('contact', images)}
<main>
  <section class="section section-white">
    <div class="container">
      <p class="kicker">Layanan Pelanggan &amp; Pengaduan Outlet · Kabupaten Wonogiri</p>
      <h1>Contact Us &amp; <span class="font-editorial">Customer Service</span></h1>
      <p class="lead" style="margin-bottom:32px;">Ajukan komplain layanan kasir atau kualitas hidangan, tanyakan menu, hingga pesan nasi kotak acara langsung kepada pengelola cabang.</p>

      <div class="grid-2" style="align-items:start;gap:28px;">
        <form id="ga-cs-form" class="panel-box" style="display:flex;flex-direction:column;gap:14px;">
          <div style="border-bottom:1px solid var(--border);padding-bottom:12px;">
            <h3 style="margin-bottom:4px;">Formulir Layanan &amp; Komplain Pelanggan</h3>
            <p class="card-desc">Semua laporan tercatat dengan nomor tiket resmi dan ditinjau pengelola cabang.</p>
          </div>
          <div>
            <label class="field-label" for="ga-cs-cat">Topik Layanan</label>
            <select id="ga-cs-cat" class="input">
              <option value="Kritik & Keluhan" selected>Komplain Resto (Servis &amp; Kualitas Makanan)</option>
              <option value="Tanya Menu & Pesanan">Tanya Menu &amp; Pesanan</option>
              <option value="Saran & Masukan">Saran &amp; Masukan</option>
              <option value="Pesan Nasi Kotak / Acara">Pesan Nasi Kotak / Acara</option>
            </select>
          </div>
          <div id="ga-cs-issue-wrap" style="display:flex;flex-direction:column;gap:10px;">
            <span class="field-label" style="margin-bottom:0;">Centang Keluhan Berdasarkan Bagian Servis</span>
            ${SERVICE_COMPLAINT_GROUPS.map(
              (grp) => `
              <div style="border:1px solid var(--border);border-radius:12px;padding:10px 12px;background:var(--bg);">
                <strong style="display:block;font-size:.78rem;color:var(--red);margin-bottom:6px;">${esc(grp.serviceName)}</strong>
                <div style="display:grid;grid-template-columns:1fr;gap:6px;">
                  ${grp.items
                    .map(
                      (it) => `<label style="display:flex;align-items:flex-start;gap:8px;font-size:.78rem;color:var(--ink);cursor:pointer;"><input type="checkbox" class="ga-cs-check" value="${esc(it.label)}" style="margin-top:2px;accent-color:#C81E1E;" /><span>${esc(it.label)}</span></label>`
                    )
                    .join('')}
                </div>
              </div>`
            ).join('')}
          </div>
          <div class="grid-2" style="gap:12px;">
            <div><label class="field-label" for="ga-cs-name">Nama Lengkap</label><input id="ga-cs-name" class="input" placeholder="cth: Siti Rahmawati" /></div>
            <div><label class="field-label" for="ga-cs-phone">Nomor WhatsApp</label><input id="ga-cs-phone" class="input" placeholder="cth: 081234567890" /></div>
          </div>
          <div class="grid-2" style="gap:12px;align-items:end;">
            <div>
              <label class="field-label" for="ga-cs-outlet">Cabang Terkait</label>
              <select id="ga-cs-outlet" class="input">
                ${OUTLETS.map((o) => `<option value="${esc(o.name)}">${esc(o.name)}</option>`).join('')}
              </select>
            </div>
            <div>
              <span class="field-label">Penilaian Pengalaman</span>
              <input id="ga-cs-rating" type="hidden" value="5" />
              <div style="display:flex;gap:6px;">
                ${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="ga-star-btn btn btn-outline btn-sm" data-val="${n}" style="color:#EA580C;font-size:1.05rem;padding:6px 10px;">★</button>`).join('')}
              </div>
            </div>
          </div>
          <div>
            <label class="field-label" for="ga-cs-msg">Ceritakan Keluhan atau Pesan Anda</label>
            <textarea id="ga-cs-msg" rows="3" class="input" placeholder="Contoh: Pelayanan kasir kurang ramah saat antre / ayam goreng kurang matang..."></textarea>
          </div>
          <p id="ga-cs-error" hidden style="color:var(--red);font-size:.82rem;font-weight:700;margin:0;"></p>
          <div id="ga-cs-success" hidden style="background:#ECFDF5;border:1px solid #BBF7D0;border-radius:12px;padding:12px;"></div>
          <button type="submit" class="btn btn-red">Kirim Komplain &amp; Buat Tiket CS</button>
        </form>

        <div class="panel-box" style="background:var(--bg);display:flex;flex-direction:column;gap:18px;">
          <div>
            <p class="kicker kicker-orange" style="margin-bottom:4px;">Bantuan Cepat &amp; Pengaduan</p>
            <h3 style="margin-bottom:10px;">Customer Service Resmi</h3>
            <p class="card-desc" style="margin-bottom:8px;"><strong>WhatsApp Resmi CS &amp; Komplain:</strong> <span class="font-mono" style="color:var(--green);font-weight:700;">0838-2184-6574</span></p>
            <p class="card-desc" style="margin-bottom:8px;"><strong>Jam Respons Layanan:</strong> Setiap Hari · 09:00 – 22:00 WIB</p>
            <p class="card-desc" style="margin-bottom:0;"><strong>Outlet Pusat:</strong> Jl. Jend. Sudirman No. 48, Wonogiri</p>
          </div>
          <a href="https://wa.me/${PLATFORM_LINKS.whatsappMain}" target="_blank" rel="noopener noreferrer" class="btn btn-green">Chat Langsung via WhatsApp ↗</a>
          <div style="border-top:1px solid var(--border);padding-top:14px;">
            <strong style="display:block;font-size:.82rem;margin-bottom:4px;">Garansi Kualitas &amp; Pelayanan</strong>
            <p class="card-desc">Laporan sikap kasir kurang ramah atau makanan tidak layak konsumsi langsung diprioritaskan Manager Cabang untuk penggantian menu atau solusi terbaik maksimal 1×24 jam.</p>
          </div>
          <div style="border-top:1px solid var(--border);padding-top:14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <span style="font-size:.78rem;font-weight:700;color:var(--muted);">Sosial Media Resmi</span>
            <div style="display:flex;gap:14px;font-size:.82rem;font-weight:700;">
              <a href="https://www.instagram.com/geprek_aja.id" target="_blank" rel="noopener noreferrer" style="color:var(--red);text-decoration:none;">@geprek_aja.id</a>
              <a href="https://www.tiktok.com/@geprek_aja" target="_blank" rel="noopener noreferrer" style="color:var(--ink);text-decoration:none;">@geprek_aja</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>
${buildSharedDrawersAndScript('contact', images)}`;
}

export function buildOfflinePages(images: OfflineImageMap = {}): OfflinePageFile[] {
  return [
    {
      pageId: 'beranda',
      relativePath: 'beranda/index.html',
      title: 'Beranda — Geprek Aja Wonogiri',
      html: buildBerandaHtml(images),
    },
    {
      pageId: 'menu',
      relativePath: 'menu/index.html',
      title: 'Menu — Geprek Aja Wonogiri',
      html: buildMenuHtml(images),
    },
    {
      pageId: 'promo',
      relativePath: 'promo/index.html',
      title: 'Galeri & Promo — Geprek Aja Wonogiri',
      html: buildPromoHtml(images),
    },
    {
      pageId: 'reservasi',
      relativePath: 'reservasi/index.html',
      title: 'Reservasi Meja — Geprek Aja Wonogiri',
      html: buildReservasiHtml(images),
    },
    {
      pageId: 'lokasi',
      relativePath: 'lokasi/index.html',
      title: 'Lokasi — Geprek Aja Wonogiri',
      html: buildLokasiHtml(images),
    },
    {
      pageId: 'contact',
      relativePath: 'contact/index.html',
      title: 'Contact Us — Geprek Aja Wonogiri',
      html: buildContactHtml(images),
    },
  ];
}

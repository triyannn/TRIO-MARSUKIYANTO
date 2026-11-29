import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { MENU_ITEMS, RICE_OPTIONS } from '../src/data/menuData';
import { DISH_PHOTO_PATHS } from '../src/data/dishPhotos';
import { OUTLET_FACILITIES } from '../src/data/facilityData';
import { GALERI_HIGHLIGHTS, NASI_BOX_PACKAGING_GALLERY } from '../src/utils/promoLogic';
import {
  buildOfflinePages,
  type OfflineImageMap,
} from '../src/utils/offlineHtmlBuilder';

const CACHE_DIR = '/tmp/geprek-offline-cache';

function encodeOptimizedImage(
  srcAbsPath: string,
  cacheName: string,
  kind: 'jpg' | 'png' | 'qris'
): string {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  const outPath = path.join(CACHE_DIR, cacheName);
  if (fs.existsSync(srcAbsPath)) {
    try {
      if (kind === 'png') {
        execFileSync('convert', [
          srcAbsPath,
          '-resize',
          '240x240>',
          '-strip',
          outPath,
        ]);
      } else if (kind === 'qris') {
        execFileSync('convert', [
          srcAbsPath,
          '-resize',
          '520x740>',
          '-quality',
          '86',
          '-strip',
          outPath,
        ]);
      } else {
        execFileSync('convert', [
          srcAbsPath,
          '-resize',
          '560x420>',
          '-quality',
          '82',
          '-strip',
          outPath,
        ]);
      }
      const b64 = fs.readFileSync(outPath).toString('base64');
      const mime = kind === 'png' ? 'image/png' : 'image/jpeg';
      return `data:${mime};base64,${b64}`;
    } catch {
      const b64 = fs.readFileSync(srcAbsPath).toString('base64');
      const mime = kind === 'png' ? 'image/png' : 'image/jpeg';
      return `data:${mime};base64,${b64}`;
    }
  }
  return '';
}

function main() {
  const rootDir = process.cwd();
  const outRoot = path.join(rootDir, 'offline-html');
  fs.mkdirSync(outRoot, { recursive: true });

  const images: OfflineImageMap = {};

  const logoPath = path.join(
    rootDir,
    'public',
    'assets',
    'aistudio',
    'Logo_Ayam_Ceria_Geprek_Aja_1cb8013f.png'
  );
  const wavingMascotPath = path.join(
    rootDir,
    'src',
    'assets',
    'images',
    'geprek_mascot_waving_1795680129000.jpg'
  );
  const heroOutletPath = path.join(
    rootDir,
    'src',
    'assets',
    'images',
    'hero_outlet_resto_1795866357604.jpg'
  );
  const qrisRealPath = path.join(
    rootDir,
    'public',
    'assets',
    'aistudio',
    'WhatsApp_Image_2026-11-29_at_19.16.37_c04df3ec.jpeg'
  );

  images.logo = encodeOptimizedImage(logoPath, 'logo.png', 'png');
  images.mascotWaving = encodeOptimizedImage(
    wavingMascotPath,
    'mascot-waving.jpg',
    'jpg'
  );
  images.heroOutlet = encodeOptimizedImage(
    heroOutletPath,
    'hero-outlet.jpg',
    'jpg'
  );
  images.qrisReal = encodeOptimizedImage(qrisRealPath, 'qris-real.jpg', 'qris');

  for (const item of MENU_ITEMS) {
    const rel = DISH_PHOTO_PATHS[item.id];
    if (!rel) continue;
    const abs = path.join(rootDir, rel.replace(/^\/+/, ''));
    images[`menu:${item.id}`] = encodeOptimizedImage(
      abs,
      `menu-${item.id}.jpg`,
      'jpg'
    );
  }

  for (const rice of RICE_OPTIONS) {
    const abs = path.join(rootDir, rice.imagePath.replace(/^\/+/, ''));
    images[`rice:${rice.id}`] = encodeOptimizedImage(
      abs,
      `rice-${rice.id}.jpg`,
      'jpg'
    );
  }

  for (const fac of OUTLET_FACILITIES) {
    const abs = path.join(rootDir, fac.imagePath.replace(/^\/+/, ''));
    images[`fac:${fac.id}`] = encodeOptimizedImage(
      abs,
      `fac-${fac.id}.jpg`,
      'jpg'
    );
  }

  for (const g of GALERI_HIGHLIGHTS) {
    const abs = path.join(rootDir, g.imagePath.replace(/^\/+/, ''));
    images[`galeri:${g.id}`] = encodeOptimizedImage(
      abs,
      `galeri-${g.id}.jpg`,
      'jpg'
    );
  }

  for (const pk of NASI_BOX_PACKAGING_GALLERY) {
    const abs = path.join(rootDir, pk.imagePath.replace(/^\/+/, ''));
    images[`pack:${pk.id}`] = encodeOptimizedImage(
      abs,
      `pack-${pk.id}.jpg`,
      'jpg'
    );
  }

  const pages = buildOfflinePages(images);
  for (const page of pages) {
    const targetPath = path.join(outRoot, page.relativePath);
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, page.html, 'utf8');
    const sizeKb = Math.round(Buffer.byteLength(page.html, 'utf8') / 1024);
    console.log(`Wrote offline-html/${page.relativePath} (${sizeKb} KB)`);
  }

  const guideTxt = `GEPREK AJA WONOGIRI — FILE OFFLINE PER HALAMAN (SELF-CONTAINED)
================================================================

Setiap folder berisi 1 file index.html mandiri yang bisa langsung dibuka offline (double-click tanpa server dan tanpa internet).
Semua CSS, JavaScript, ilustrasi/foto menu, foto fasilitas, maskot animasi, QRIS resmi GEPREK AJA, dan Barcode Kasir sudah tertanam di dalam masing-masing index.html.

Struktur folder (tautan navigasi antar halaman akan otomatis nyambung jika keenam folder ini diletakkan sejajar):
1. beranda/index.html   -> Halaman Beranda, Maskot Interaktif, Menu Favorit, Fasilitas Outlet, Plugin Lokasi
2. menu/index.html      -> Halaman Menu Lengkap (${MENU_ITEMS.length} Menu + Promo Hemat Hari Ini + Filter Kategori + Level 0-5 + Pilihan Nasi + Keranjang + QRIS & Barcode)
3. promo/index.html     -> Halaman Galeri Dapur, Paket Promo Spesial & Kalkulator Pesanan Rombongan (Nasi Box)
4. reservasi/index.html -> Halaman Reservasi Meja Keluarga, Bukber & Acara Outlet Wonogiri
5. lokasi/index.html    -> Halaman Lokasi 3 Cabang Kabupaten Wonogiri + Peta Pin Interaktif
6. contact/index.html   -> Halaman Contact Us, Form Kritik/Saran & Customer Service WhatsApp
`;
  fs.writeFileSync(path.join(outRoot, 'README.txt'), guideTxt, 'utf8');

  if (fs.existsSync(CACHE_DIR)) {
    fs.rmSync(CACHE_DIR, { recursive: true, force: true });
  }
}

main();

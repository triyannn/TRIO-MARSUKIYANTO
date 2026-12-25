# Geprek Aja Wonogiri

Website resmi pemesanan online dan informasi layanan **Geprek Aja Wonogiri** — menyajikan ayam geprek krispi dengan sambal ulek cobek segar (Level 0–5), paket bundling hemat, add-ons, minuman segar, reservasi meja, serta pusat layanan pelanggan terintegrasi WhatsApp.

**Demo Live:** https://geprek-aja-wonogiri.vercel.app/

## Fitur Utama

- **Beranda (`#/beranda`)** — Profil resmi outlet Wonogiri, fasilitas restoran, testimoni pelanggan, video singkat, dan informasi lokasi cabang.
- **Katalog Menu & Pesan Cepat (`#/menu`)** — Daftar lengkap menu Ayam Geprek, Paket Duo & Hemat (termasuk **Bundling Ayam Utuh 1 Ekor** untuk 4–5 orang), Olahan & Add-ons (Kentang Goreng Krispi, Mix Platter Sharing, Dimsum, dll.), serta Minuman. Dilengkapi kustomisasi level pedas 0–5 dan **Formulir Pesan Cepat** langsung dari katalog.
- **Galeri & Promo (`#/promo`)** — Galeri foto hidangan khas geprek, paket promo bundling siap pesan, serta informasi & estimasi pesanan Nasi Box / acara rombongan.
- **Reservasi Meja & Room Tour (`#/reservasi`)** — Video Room Tour suasana outlet Wonogiri, sorotan fasilitas ruangan, dan formulir reservasi meja via WhatsApp.
- **Contact Us & Komplain Pelanggan (`#/contact`)** — Formulir layanan pelanggan lebar penuh (100%) dengan 4 tab topik opsional (**Komplain Resto**, **Tanya Menu**, **Saran Layanan**, **Nasi Kotak**) yang dapat diisi lintas tab dan digabung dalam satu pesan WhatsApp CS. Dilengkapi identitas pelanggan (Nama, Email opsional, No. HP/WhatsApp) dengan validasi langsung (Nama hanya huruf & simbol, No. HP hanya angka).
- **Keranjang & Checkout Digital** — Manajemen keranjang pesanan, pilihan pengambilan/pengantaran, pembayaran digital QRIS, serta voucher pesanan kasir.

## Teknologi

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Motion, Lucide React
- **Utilitas:** QRCode, JSZip
- **Backend Dev/Server:** Express (`server.ts`)
- **Deployment:** Vercel (`vercel.json`)

## Struktur Proyek

```text
├── public/              # Aset publik & video Room Tour
├── src/
│   ├── assets/images/   # Foto menu, galeri, dan materi visual terkompresi
│   ├── components/      # Komponen UI (Header, Menu, Promo, Reservasi, Contact Us, Keranjang, dll.)
│   ├── data/            # Data menu, outlet, tautan platform, dan mapping foto
│   ├── utils/           # Logika pesanan, promo, validasi form CS, dan unit test
│   └── App.tsx          # Routing utama & tata letak aplikasi
├── server/              # Utilitas sisi server
├── server.ts            # Entry point Express + Vite middleware
├── vercel.json          # Konfigurasi build & rewrite Vercel
└── package.json
```

## Menjalankan Secara Lokal

1. **Install dependensi**
   ```bash
   npm install
   ```

2. **Siapkan environment variable**
   Salin `.env.example` menjadi `.env` lalu isi sesuai kebutuhan (opsional untuk peta interaktif atau integrasi server-side):
   ```bash
   cp .env.example .env
   ```

3. **Jalankan server pengembangan**
   ```bash
   npm run dev
   ```
   Aplikasi berjalan di `http://localhost:3000`.

4. **Pemeriksaan tipe, unit test, dan build produksi**
   ```bash
   npm run lint
   npx tsx --test src/utils/orderLogic.test.ts
   npm run build
   ```

## Deployment ke Vercel

Proyek ini sudah dilengkapi konfigurasi `vercel.json`:
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Cukup push repositori ke GitHub lalu hubungkan ke proyek Vercel Anda untuk deployment otomatis.

## Kontak Resmi

- **WhatsApp CS & Komplain:** 0838-2184-6574
- **Instagram:** [@geprek_aja.id](https://www.instagram.com/geprek_aja.id)
- **TikTok:** [@geprek_aja](https://www.tiktok.com/@geprek_aja)
- **Outlet Pusat:** Jl. Jend. Sudirman No. 88, Wonogiri

---

© 2027 Geprek Aja Wonogiri. Hak cipta dilindungi.

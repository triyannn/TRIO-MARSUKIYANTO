# Geprek Aja Wonogiri

Website resmi pemesanan online dan informasi layanan **Geprek Aja Wonogiri** — menyajikan ayam geprek krispi dengan sambal ulek cobek segar (Level 0–5), paket bundling hemat, add-ons, minuman segar, reservasi meja, serta pusat layanan pelanggan terintegrasi WhatsApp.

**Demo Live:** https://geprek-aja.vercel.app/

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
├── assets/                            # Dokumentasi, ikon sumber & skrip build (urutan pertama)
│   ├── dokumentasi/                   # Seluruh dokumentasi & arsip proyek
│   │   ├── dokumen-word/              # Deskripsi proyek (.docx)
│   │   ├── gmp-cache/                 # Arsip referensi Maps
│   │   ├── manual-book-pdf/           # Manual Book Website Geprek Aja (20 halaman)
│   │   └── offline-html/              # Versi HTML mandiri (offline)
│   ├── icon/                          # Sumber ikon resolusi tinggi
│   └── scripts/                       # Skrip build dokumen & ZIP ekspor
├── public/                            # Aset statis publik (ikon, logo, video, unduhan)
├── server/                            # Layanan backend API
├── src/                               # Kode sumber React + TypeScript
├── package.json                       # Dependensi & skrip build (di root untuk Vite & Vercel)
├── vite.config.ts, vercel.json, tsconfig.json
├── index.html
└── README.md
```

> Catatan teknis: pada repositori kerja utama berbasis Vite/Vercel & Git, file `.gitignore`, `.env.example`, `package.json`, `bun.lock`, `metadata.json`, `server.ts`, `vite.config.ts`, `vercel.json`, dan `tsconfig.json` wajib tetap di root agar Git, build, dan deployment otomatis tidak rusak. Sedangkan pada **paket ekspor GitHub statis** (`public/downloads/geprek-aja-github-multipage.zip`), seluruh file sudah masuk ke folder `assets/`, `pages/`, dan `package/` sehingga **di luar folder hanya `index.html` dan `README.md`**.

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

---

**Web Development Capstone Project: e-Commerce Company Profile**

Nama Lengkap: Trio Marsukiyanto  
NIM: 062502035  
Dosen Pengampu: Fauzia Dhiyaa’ Farros, S.Kom., M.Kom.  
Program Studi: S1 Bisnis Digital TA 2025/2026  
Universitas Sugeng Hartono

---

© 2027 Geprek Aja Wonogiri. Hak cipta dilindungi.

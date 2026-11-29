import React from 'react';
import { motion } from 'motion/react';
import {
  Award,
  ChefHat,
  Flame,
  Leaf,
  QrCode,
  ShieldCheck,
  Store,
  Utensils,
} from 'lucide-react';

export const OfficialProfileSection: React.FC = () => {
  const pillars = [
    {
      icon: ChefHat,
      color: 'text-[#EA580C]',
      bgAccent: 'bg-[#FFF7ED] border-[#FED7AA]',
      borderHover: 'hover:border-[#EA580C]',
      title: 'Marinasi Rempah Nusantara',
      desc: 'Setiap potongan dada, paha atas, dan paha bawah dimarinasi bumbu rempah khas agar gurih meresap hingga ke tulang.',
    },
    {
      icon: Flame,
      color: 'text-[#C81E1E]',
      bgAccent: 'bg-[#FEF2F2] border-[#FECACA]',
      borderHover: 'hover:border-[#C81E1E]',
      title: 'Sambal Cobek Dadakan Level 0–5',
      desc: 'Cabai rawit merah, cabai lombok ijo, dan bawang pilihan selalu diulek per pesanan tanpa bahan pengawet maupun pewarna.',
    },
    {
      icon: Leaf,
      color: 'text-[#166534]',
      bgAccent: 'bg-[#ECFDF5] border-[#BBF7D0]',
      borderHover: 'hover:border-[#166534]',
      title: '3 Cabang Nyaman di Wonogiri',
      desc: 'Melayani makan di tempat, ambil cepat, serta antar dari Outlet Wonogiri Kota, Selogiri, dan Baturetno pukul 10:00 – 22:00 WIB.',
    },
  ];

  const steps = [
    {
      num: '01',
      accent: 'text-[#166534] bg-[#ECFDF5] border-[#BBF7D0]',
      title: 'Pilih Menu & Level Pedas',
      desc: 'Tentukan varian geprek, paket hemat, olahan karage/dimsum, serta level kepedasan 0–5.',
      icon: Utensils,
    },
    {
      num: '02',
      accent: 'text-[#EA580C] bg-[#FFF7ED] border-[#FED7AA]',
      title: 'Bayar Digital atau Tunai',
      desc: 'Selesaikan transaksi via QRIS Instan, E-Wallet (GoPay/OVO/DANA), Virtual Account, atau di kasir.',
      icon: ShieldCheck,
    },
    {
      num: '03',
      accent: 'text-[#C81E1E] bg-[#FEF2F2] border-[#FECACA]',
      title: 'Konfirmasi & Kode Pesanan',
      desc: 'Pembayaran terverifikasi otomatis masuk ke antrean dapur outlet Wonogiri pilihan.',
      icon: QrCode,
    },
    {
      num: '04',
      accent: 'text-[#166534] bg-[#ECFDF5] border-[#BBF7D0]',
      title: 'Siap Disajikan di Kasir',
      desc: 'Tunjukkan bukti pesanan atau nomor antrean di kasir untuk pengambilan hangat tanpa antre.',
      icon: Store,
    },
  ];

  return (
    <section
      id="profil"
      aria-labelledby="profil-heading"
      className="py-14 sm:py-16 border-b border-[#E8DFD1] bg-[#FAF7F2]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Top Story & Culinary Standards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-4"
          >
            <p className="text-xs font-semibold text-[#166534]">
              Tentang Kami · Kabupaten Wonogiri
            </p>
            <h2
              id="profil-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E1915]"
            >
              Cerita{' '}
              <span className="font-editorial italic text-[#C81E1E]">
                Geprek Aja
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#5B5149] leading-relaxed">
              <strong>Geprek Aja</strong> adalah gerai kuliner spesialis ayam geprek krispi dan olahan ayam modern yang tumbuh di Kabupaten Wonogiri, Jawa Tengah. Kami memadukan renyahnya ayam goreng tepung berbumbu khas dengan sensasi pedas sambal ulek cobek yang bisa diatur sendiri mulai dari Level 0 hingga Level 5.
            </p>
            <p className="text-sm text-[#5B5149] leading-relaxed">
              Mulai dari sajian favorit <em>Ayam Geprek Mozza</em>, <em>Lombok Ijo</em>, <em>Pedas Nagih</em>, hingga pelengkap seperti <em>Ayam Karage</em>, <em>Dimsum Ayam</em>, dan <em>Ayam Keju</em>, seluruh menu disiapkan higienis untuk santap santai, keluarga, hingga pesanan nasi kotak acara.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#1E1915]">
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#166534]" aria-hidden="true" />
                <span>Pengolahan Bersih &amp; Higienis</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#C81E1E]" aria-hidden="true" />
                <span>Sambal Cobek Ulek Dadakan</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <QrCode className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
                <span>Pembayaran QRIS Instan</span>
              </span>
            </div>
          </motion.div>

          <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.32,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -2 }}
                  className={`bg-white border border-[#E8DFD1] ${pillar.borderHover} rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 sm:gap-4 transition-all shadow-[0_4px_14px_rgba(30,25,21,0.03)] hover:shadow-[0_10px_24px_rgba(30,25,21,0.06)]`}
                >
                  <div className={`p-2.5 rounded-xl border ${pillar.bgAccent} shrink-0`}>
                    <Icon className={`w-5 h-5 ${pillar.color}`} aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-bold text-[#1E1915]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5B5149] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 4-Step Ordering Guide */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white border border-[#E8DFD1] rounded-3xl p-6 sm:p-8 space-y-6 shadow-[0_8px_28px_rgba(30,25,21,0.04)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#EA580C]">
                Panduan Pemesanan Online
              </p>
              <h3 className="font-display text-xl font-extrabold text-[#1E1915] mt-0.5">
                Cara Pesan &amp; Bayar Digital QRIS
              </h3>
            </div>
            <p className="text-xs text-[#5B5149]">
              Estimasi penyajian 10–12 menit · Berlaku di seluruh cabang Wonogiri
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.28,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -2 }}
                  className="bg-[#FAF7F2] hover:bg-white border border-[#E8DFD1] hover:border-[#D97706] rounded-2xl p-4 space-y-2.5 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-1 rounded-lg border ${step.accent}`}
                    >
                      {step.num}
                    </span>
                    <Icon className="w-4 h-4 text-[#786B5E]" aria-hidden="true" />
                  </div>
                  <h4 className="font-display text-sm font-bold text-[#1E1915]">
                    {step.title}
                  </h4>
                  <p className="text-xs text-[#5B5149] leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

import React from 'react';
import { motion } from 'motion/react';
import {
  Clock,
  Headset,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { PLATFORM_LINKS } from '../data/menuData';

interface CustomerTrustSectionProps {
  onGoToContact: () => void;
  onGoToMenu: () => void;
}

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    color: 'text-[#166534]',
    bg: 'bg-[#ECFDF5] border-[#BBF7D0]',
    title: 'Kualitas Rasa & Kebersihan Terjaga',
    detail: 'Minyak goreng bersih berkala, pengolahan dapur rapi higienis, serta sambal cobek ulek tanpa bahan pengawet.',
  },
  {
    icon: Clock,
    color: 'text-[#EA580C]',
    bg: 'bg-[#FFF7ED] border-[#FED7AA]',
    title: 'Buka Setiap Hari 10:00 – 22:00',
    detail: 'Melayani makan siang, santap malam keluarga, hingga pesanan cepat ambil atau kurir lokal Wonogiri.',
  },
  {
    icon: PackageCheck,
    color: 'text-[#C81E1E]',
    bg: 'bg-[#FEF2F2] border-[#FECACA]',
    title: 'Terima Nasi Kotak & Rombongan',
    detail: 'Siap melayani pesanan acara sekolah, pengajian, arisan, hingga rapat instansi dengan harga paket hemat.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Ibu Ratna Sari',
    role: 'Ibu Rumah Tangga · Wonogiri Kota',
    order: 'Ayam Geprek Level 0 (Anak) & Geprek Mozza',
    quote:
      'Suka banget makan di cabang Sudirman karena ada kursi kayu khusus balita dan rasa Level 0-nya tetap gurih untuk anak-anak.',
  },
  {
    name: 'Bagas Prakoso',
    role: 'Mahasiswa · Selogiri',
    order: 'Paket Duo + Ayam Karage Krispi',
    quote:
      'Pesan lewat website lalu bayar QRIS cepat banget, tinggal tunjukkan kode di kasir langsung matang hangat tanpa antre lama.',
  },
  {
    name: 'Dewi Anggraini',
    role: 'Pegawai Kantor · Baturetno',
    order: 'Geprek Lombok Ijo & Es Teh Manis',
    quote:
      'Sambal lombok ijonya wangi daun jeruk, ruang makannya ber-AC bersih dan ada musholla nyaman jadi pas untuk istirahat siang.',
  },
];

export const CustomerTrustSection: React.FC<CustomerTrustSectionProps> = ({
  onGoToContact,
  onGoToMenu,
}) => {
  return (
    <section
      aria-labelledby="penting-heading"
      className="py-12 sm:py-16 bg-[#FAF7F2] border-t border-[#E8DFD1]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Highlights */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#C81E1E]">
                Komitmen Kualitas &amp; Layanan Pelanggan
              </p>
              <h2
                id="penting-heading"
                className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E1915] mt-1"
              >
                Kenapa Memilih{' '}
                <span className="font-editorial italic text-[#166534]">
                  Geprek Aja?
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={onGoToMenu}
              className="text-xs sm:text-sm font-semibold text-[#C81E1E] hover:underline self-start sm:self-auto cursor-pointer"
            >
              Lihat Daftar Harga Lengkap &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.28, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white border border-[#E8DFD1] hover:border-[#D97706] rounded-2xl p-5 space-y-2.5 shadow-[0_4px_16px_rgba(30,25,21,0.03)] hover:shadow-[0_12px_28px_rgba(30,25,21,0.07)] transition-all"
                >
                  <div className={`w-10 h-10 rounded-xl border ${item.bg} inline-flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${item.color}`} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#1E1915]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5B5149] leading-relaxed">
                    {item.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, idx) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.28, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-[#E8DFD1] hover:border-[#D97706] rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-[0_4px_16px_rgba(30,25,21,0.03)] transition-all"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-0.5 text-[#EA580C]" aria-label="Rating 5 dari 5 bintang">
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <Star key={starIdx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="text-xs sm:text-sm text-[#1E1915] leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="pt-3 border-t border-[#F5EFE6] text-xs">
                <span className="font-bold text-[#1E1915] block">{t.name}</span>
                <span className="text-[#5B5149] block">{t.role}</span>
                <span className="text-[#166534] font-medium block mt-0.5">
                  Menu favorit: {t.order}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Customer Service Quick Banner */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="bg-gradient-to-r from-white via-[#FFFDF9] to-[#ECFDF5]/60 border border-[#E8DFD1] rounded-3xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_8px_24px_rgba(30,25,21,0.04)]"
        >
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-[#ECFDF5] border border-[#BBF7D0] shrink-0">
              <Headset className="w-5 h-5 text-[#166534]" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold text-[#1E1915]">
                Ada Pertanyaan, Kritik, atau Saran untuk Kami?
              </h3>
              <p className="text-xs sm:text-sm text-[#5B5149] mt-0.5">
                Tim Customer Service Geprek Aja siap membantu tanya jawab menu, pesanan rombongan, hingga masukan pelayanan outlet.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onGoToContact}
              className="bg-[#1E1915] hover:bg-[#C81E1E] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              Buka Halaman Contact Us
            </button>
            <a
              href={`https://wa.me/${PLATFORM_LINKS.whatsappMain}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#166534] hover:bg-[#14532D] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat CS 0838-2184-6574</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

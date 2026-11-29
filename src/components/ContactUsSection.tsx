import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Headset,
  MapPin,
  MessageCircle,
  Send,
  Star,
} from 'lucide-react';
import { OUTLETS, PLATFORM_LINKS } from '../data/menuData';
import {
  buildCustomerServiceWaUrl,
  generateCsTicketCode,
  validateFeedbackPayload,
  type FeedbackCategory,
  type FeedbackSubmissionRecord,
} from '../utils/feedbackLogic';

const FEEDBACK_CATEGORIES: FeedbackCategory[] = [
  'Tanya Menu & Pesanan',
  'Kritik & Keluhan',
  'Saran & Masukan',
  'Pesan Nasi Kotak / Acara',
];

const FAQ_ITEMS = [
  {
    q: 'Apakah tersedia menu yang aman dan tidak pedas untuk anak-anak?',
    a: 'Ya, seluruh menu ayam geprek bisa dipilih Level 0 (Original tanpa cabai) dengan tambahan saus keju atau Ayam Karage Krispi serta Dimsum Ayam Kukus yang ramah untuk anak. Kami juga menyediakan kursi makan balita kayu di outlet.',
  },
  {
    q: 'Bagaimana cara menyampaikan kritik atau saran pelayanan cabang?',
    a: 'Anda dapat langsung mengisi formulir Kritik & Saran di halaman ini agar tercatat dengan kode tiket CS, atau chat langsung WhatsApp Customer Service di 0838-2184-6574.',
  },
  {
    q: 'Apakah bisa pesan nasi kotak atau rombongan acara sekolah & kantor?',
    a: 'Bisa. Pemesanan di atas 20 boks mendapat harga khusus paket hemat. Silakan pilih kategori "Pesan Nasi Kotak / Acara" atau hubungi tim CS H-1 acara.',
  },
  {
    q: 'Apakah outlet Geprek Aja Wonogiri memiliki musholla dan parkir?',
    a: 'Ketiga cabang resmi kami (Wonogiri Kota, Selogiri, dan Baturetno) menyediakan fasilitas ruang indoor ber-AC, Wi-Fi, area ramah anak, musholla bersih, dan parkir motor/mobil.',
  },
];

export const ContactUsSection: React.FC = () => {
  const [category, setCategory] = useState<FeedbackCategory>('Tanya Menu & Pesanan');
  const [outletName, setOutletName] = useState<string>(OUTLETS[0].name);
  const [rating, setRating] = useState<number>(5);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] =
    useState<FeedbackSubmissionRecord | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      category,
      outletName,
      rating,
      customerName,
      customerPhone,
      message,
    };
    const err = validateFeedbackPayload(payload);
    if (err) {
      setErrorMsg(err);
      return;
    }

    const record: FeedbackSubmissionRecord = {
      ...payload,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      message: message.trim(),
      ticketCode: generateCsTicketCode(new Date()),
      submittedAt: new Date().toISOString(),
    };

    setErrorMsg('');
    setSubmittedRecord(record);
    setMessage('');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-12 sm:py-16 bg-[#FAF7F2]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Top Heading */}
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-[#166534]">
            Layanan Pelanggan · Tanya Jawab, Kritik &amp; Saran
          </p>
          <h1
            id="contact-heading"
            className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E1915]"
          >
            Contact Us &amp;{' '}
            <span className="font-editorial italic text-[#C81E1E]">
              Customer Service
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#5B5149] leading-relaxed">
            Punya pertanyaan seputar menu, pesanan acara, fasilitas keluarga, atau ingin menyampaikan kritik dan saran untuk cabang Wonogiri? Sampaikan langsung kepada tim kami.
          </p>
        </div>

        {/* Main 2-Column Interactive CS Form + Official Channels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left: Form Tanya-Tanya & Kritik Saran */}
          <div className="lg:col-span-7 bg-white border border-[#E8DFD1] rounded-2xl p-5 sm:p-7 space-y-5">
            <div className="flex items-center justify-between gap-3 border-b border-[#F5EFE6] pb-4">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#1E1915]">
                  Kirim Pertanyaan, Kritik &amp; Saran
                </h2>
                <p className="text-xs text-[#5B5149] mt-0.5">
                  Setiap masukan akan ditinjau langsung oleh pengelola outlet Wonogiri.
                </p>
              </div>
              <Headset className="w-6 h-6 text-[#C81E1E] shrink-0" aria-hidden="true" />
            </div>

            {submittedRecord && (
              <div
                role="status"
                data-testid="cs-success-banner"
                className="bg-[#ECFDF5] border border-[#BBF7D0] rounded-xl p-4 space-y-3"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-[#166534] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-xs sm:text-sm space-y-1">
                    <p className="font-bold text-[#166534]">
                      Terima kasih, {submittedRecord.customerName}! Pesan Anda tercatat ({submittedRecord.ticketCode}).
                    </p>
                    <p className="text-[#14532D]">
                      Kategori: <strong>{submittedRecord.category}</strong> · {submittedRecord.outletName} · Rating {submittedRecord.rating}/5 Bintang.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={buildCustomerServiceWaUrl(
                      PLATFORM_LINKS.whatsappMain,
                      submittedRecord
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Teruskan ke WhatsApp CS (0838-2184-6574)</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="text-xs font-semibold text-[#166534] hover:underline px-2 py-2 cursor-pointer"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="bg-[#FEF2F2] border border-[#FECACA] text-[#C81E1E] text-xs font-medium px-3.5 py-2.5 rounded-xl"
              >
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <fieldset>
                <legend className="text-xs font-semibold text-[#1E1915] mb-2">
                  Pilih Topik Layanan
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {FEEDBACK_CATEGORIES.map((cat) => {
                    const active = category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        aria-pressed={active}
                        className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-[#C81E1E] bg-[#FEF2F2] text-[#C81E1E]'
                            : 'border-[#E8DFD1] bg-[#FAF7F2] text-[#5B5149] hover:border-[#D8CBB8]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="cs-name"
                    className="block text-xs font-semibold text-[#1E1915] mb-1"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="cs-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Rina Kurniawati"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cs-phone"
                    className="block text-xs font-semibold text-[#1E1915] mb-1"
                  >
                    Nomor WhatsApp
                  </label>
                  <input
                    id="cs-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="081234567890"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-end">
                <div>
                  <label
                    htmlFor="cs-outlet"
                    className="block text-xs font-semibold text-[#1E1915] mb-1"
                  >
                    Cabang Wonogiri Terkait
                  </label>
                  <select
                    id="cs-outlet"
                    value={outletName}
                    onChange={(e) => setOutletName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl bg-white focus:outline-none focus:border-[#1E1915]"
                  >
                    {OUTLETS.map((o) => (
                      <option key={o.id} value={o.name}>
                        {o.name}
                      </option>
                    ))}
                    <option value="Semua Cabang / Layanan Umum">
                      Semua Cabang / Layanan Umum
                    </option>
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#1E1915] mb-1.5">
                    Penilaian Pengalaman ({rating}/5)
                  </span>
                  <div className="flex items-center gap-1.5 h-[42px]">
                    {[1, 2, 3, 4, 5].map((starVal) => (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setRating(starVal)}
                        aria-label={`Beri ${starVal} bintang`}
                        className="p-1.5 rounded-lg border border-[#E8DFD1] hover:border-[#EA580C] cursor-pointer"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            starVal <= rating
                              ? 'text-[#EA580C] fill-current'
                              : 'text-[#D8CBB8]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="cs-message"
                  className="block text-xs font-semibold text-[#1E1915] mb-1"
                >
                  Pertanyaan, Kritik, atau Saran Anda
                </label>
                <textarea
                  id="cs-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan pertanyaan menu, masukan rasa sambal, kebersihan fasilitas, atau pesanan rombongan..."
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#C81E1E] hover:bg-[#991B1B] text-white font-semibold text-sm py-3 px-5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Kirim ke Customer Service Geprek Aja</span>
              </button>
            </form>
          </div>

          {/* Right: Direct Contact Info + Interactive FAQ */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-[#E8DFD1] rounded-2xl p-5 sm:p-6 space-y-4">
              <p className="text-xs font-semibold text-[#EA580C]">
                Saluran Resmi Bantuan Cepat
              </p>
              <h2 className="font-display text-lg font-bold text-[#1E1915]">
                Hubungi Customer Service
              </h2>

              <div className="space-y-3 text-xs sm:text-sm text-[#5B5149]">
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[#166534] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-[#1E1915] block">
                      WhatsApp Resmi CS &amp; Pengaduan
                    </span>
                    <span className="font-mono font-semibold text-[#166534]">
                      0838-2184-6574
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-[#1E1915] block">
                      Jam Respons Customer Service
                    </span>
                    <span>Setiap Hari · 09:00 – 22:00 WIB (Respon &lt; 10 menit)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-[#1E1915] block">
                      Kantor Pusat &amp; Dapur Utama
                    </span>
                    <span>Jl. Jend. Sudirman No. 48, Wonogiri Kota, Kab. Wonogiri</span>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${PLATFORM_LINKS.whatsappMain}?text=${encodeURIComponent(
                  'Halo Customer Service Geprek Aja Wonogiri! Saya ingin bertanya...'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#166534] hover:bg-[#14532D] text-white font-semibold text-sm py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Tanya Langsung via WhatsApp</span>
              </a>

              <div className="pt-3.5 border-t border-[#F5EFE6] space-y-2.5">
                <p className="text-xs font-semibold text-[#1E1915]">
                  Sosial Media Resmi Geprek Aja
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href="https://www.instagram.com/geprek_aja.id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] hover:border-[#C81E1E] transition-colors"
                  >
                    <svg
                      className="w-4 h-4 text-[#C81E1E] shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                    <div className="min-w-0">
                      <span className="block text-[11px] text-[#5B5149]">
                        Instagram
                      </span>
                      <span className="block text-xs font-bold text-[#C81E1E] truncate">
                        @geprek_aja.id
                      </span>
                    </div>
                  </a>

                  <a
                    href="https://www.tiktok.com/@geprek_aja"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-[#E8DFD1] bg-[#FAF7F2] hover:border-[#EA580C] transition-colors"
                  >
                    <svg
                      className="w-4 h-4 text-[#1E1915] shrink-0"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.16z" />
                    </svg>
                    <div className="min-w-0">
                      <span className="block text-[11px] text-[#5B5149]">
                        TikTok
                      </span>
                      <span className="block text-xs font-bold text-[#1E1915] truncate">
                        @geprek_aja
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive FAQ Accordion */}
            <div className="bg-white border border-[#E8DFD1] rounded-2xl p-5 sm:p-6 space-y-3">
              <h2 className="font-display text-base sm:text-lg font-bold text-[#1E1915]">
                Pertanyaan yang Sering Diajukan
              </h2>
              <div className="divide-y divide-[#F5EFE6]">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.q} className="py-2.5">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-start justify-between gap-3 text-left text-xs sm:text-sm font-semibold text-[#1E1915] cursor-pointer py-1"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#5B5149] shrink-0 mt-0.5 transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-1.5 text-xs text-[#5B5149] leading-relaxed">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

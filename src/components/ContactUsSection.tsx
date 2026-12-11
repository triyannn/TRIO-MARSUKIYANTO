import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Send,
  Star,
} from 'lucide-react';
import { OUTLETS, PLATFORM_LINKS } from '../data/menuData';
import {
  buildCustomerServiceWaUrl,
  generateCsTicketCode,
  resolveSelectedComplaints,
  SERVICE_COMPLAINT_GROUPS,
  validateFeedbackPayload,
  type FeedbackCategory,
  type FeedbackSubmissionRecord,
  type ServiceComplaintGroup,
} from '../utils/feedbackLogic';

const TOPIC_TABS: { value: FeedbackCategory; label: string }[] = [
  { value: 'Kritik & Keluhan', label: 'Komplain Resto' },
  { value: 'Tanya Menu & Pesanan', label: 'Tanya Menu' },
  { value: 'Saran & Masukan', label: 'Saran Layanan' },
  { value: 'Pesan Nasi Kotak / Acara', label: 'Nasi Kotak' },
];

const FAQ_ITEMS = [
  {
    q: 'Bagaimana tindak lanjut komplain pelayanan kasir atau kualitas ayam?',
    a: 'Pilih topik "Komplain Resto", pilih area servis lalu centang kendala yang dialami (bisa lebih dari satu). Tiket diteruskan ke Manager Cabang untuk penggantian menu atau evaluasi staf maksimal 1×24 jam.',
  },
  {
    q: 'Apakah tersedia menu yang aman dan tidak pedas untuk anak-anak?',
    a: 'Ya, semua ayam geprek bisa dipilih Level 0 tanpa cabai, serta tersedia Ayam Karage Krispi, Dimsum Ayam Kukus, dan kursi makan balita kayu di outlet.',
  },
  {
    q: 'Bagaimana cara memesan Nasi Kotak rombongan sekolah atau kantor?',
    a: 'Pemesanan mulai 50 box mendapat diskon 5% dan 100+ box diskon 10%. Pilih topik "Nasi Kotak" atau hubungi WhatsApp CS H-1 acara.',
  },
  {
    q: 'Apakah seluruh cabang Wonogiri memiliki musholla dan parkir?',
    a: 'Ketiga cabang resmi kami (Wonogiri Kota, Selogiri, dan Baturetno) menyediakan ruang indoor ber-AC, Wi-Fi, area ramah anak, musholla bersih, dan area parkir.',
  },
];

export const ContactUsSection: React.FC = () => {
  const [category, setCategory] = useState<FeedbackCategory>('Kritik & Keluhan');
  const [activeServiceId, setActiveServiceId] =
    useState<ServiceComplaintGroup['id']>('kasir');
  const [selectedComplaints, setSelectedComplaints] = useState<string[]>([]);
  const [outletName, setOutletName] = useState<string>(OUTLETS[0].name);
  const [rating, setRating] = useState<number>(5);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] =
    useState<FeedbackSubmissionRecord | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeServiceGroup =
    SERVICE_COMPLAINT_GROUPS.find((g) => g.id === activeServiceId) ??
    SERVICE_COMPLAINT_GROUPS[0];

  const toggleComplaint = (label: string) => {
    setSelectedComplaints((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      category,
      serviceIssues:
        category === 'Kritik & Keluhan' ? selectedComplaints : undefined,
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
    if (category === 'Kritik & Keluhan') {
      setSelectedComplaints([]);
    }
  };

  const submittedComplaints = submittedRecord
    ? resolveSelectedComplaints(submittedRecord)
    : [];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-10 sm:py-14 bg-[#FAF7F2]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Clean Editorial Header */}
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs font-semibold text-[#166534]">
            Layanan Pelanggan &amp; Pengaduan Outlet · Kabupaten Wonogiri
          </p>
          <h1
            id="contact-heading"
            className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E1915] text-balance"
          >
            Contact Us &amp;{' '}
            <span className="font-editorial italic text-[#C81E1E]">
              Customer Service
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#5B5149] leading-relaxed">
            Ajukan komplain layanan kasir atau kualitas hidangan dengan daftar centang per servis, tanyakan menu, hingga pesan nasi kotak acara langsung kepada pengelola cabang.
          </p>
        </div>

        {/* Main 2-Column Workspace: Clean Form + Calm Contact Rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Form Layanan & Pengaduan */}
          <div className="lg:col-span-7 bg-white border border-[#E8DFD1] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-[#F0E9DC] pb-4">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#1E1915]">
                Formulir Layanan &amp; Komplain Pelanggan
              </h2>
              <p className="text-xs text-[#5B5149] mt-1">
                Semua laporan tercatat dengan nomor tiket resmi dan ditinjau pengelola cabang.
              </p>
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
                      Terima kasih, {submittedRecord.customerName}. Tiket Anda tercatat ({submittedRecord.ticketCode}).
                    </p>
                    <p className="text-[#14532D]">
                      {submittedRecord.category} · {submittedRecord.outletName} · {submittedRecord.rating}/5 Bintang
                    </p>
                    {submittedComplaints.length > 0 && (
                      <p className="text-xs text-[#14532D]">
                        Poin dikeluhkan: {submittedComplaints.join('; ')}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildCustomerServiceWaUrl(
                      PLATFORM_LINKS.whatsappMain,
                      submittedRecord
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Kirim Tiket ke WhatsApp CS</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="text-xs font-semibold text-[#166534] hover:underline py-2 cursor-pointer"
                  >
                    Buat Laporan Baru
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

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Segmented Topic Switch */}
              <fieldset>
                <legend className="text-xs font-semibold text-[#1E1915] mb-2">
                  Pilih Topik Layanan
                </legend>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 bg-[#F5EFE6] rounded-xl">
                  {TOPIC_TABS.map((tab) => {
                    const active = category === tab.value;
                    return (
                      <button
                        key={tab.value}
                        type="button"
                        onClick={() => setCategory(tab.value)}
                        aria-pressed={active}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                          active
                            ? 'bg-white text-[#C81E1E] shadow-xs'
                            : 'text-[#5B5149] hover:text-[#1E1915]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Multi-Service Complaint Checklists */}
              {category === 'Kritik & Keluhan' && (
                <fieldset
                  data-testid="cs-complaint-checklist"
                  className="space-y-3 pt-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <legend className="text-xs font-semibold text-[#1E1915]">
                      Centang Keluhan Berdasarkan Bagian Servis (Boleh Lebih dari Satu)
                    </legend>
                    {selectedComplaints.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedComplaints([])}
                        className="text-xs font-semibold text-[#C81E1E] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        Reset Centang ({selectedComplaints.length})
                      </button>
                    )}
                  </div>

                  {/* Service Area Switch Tabs */}
                  <div
                    role="tablist"
                    aria-label="Kategori servis komplain resto"
                    className="flex flex-wrap gap-2"
                  >
                    {SERVICE_COMPLAINT_GROUPS.map((group) => {
                      const active = group.id === activeServiceId;
                      const groupCount = group.items.filter((it) =>
                        selectedComplaints.includes(it.label)
                      ).length;
                      return (
                        <button
                          key={group.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveServiceId(group.id)}
                          className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'border-[#C81E1E] bg-[#FEF2F2] text-[#C81E1E]'
                              : 'border-[#E8DFD1] bg-[#FAF7F2] text-[#5B5149] hover:border-[#1E1915] hover:text-[#1E1915]'
                          }`}
                        >
                          {group.shortLabel}
                          {groupCount > 0 ? ` (${groupCount})` : ''}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Service Distinct Checkboxes */}
                  <div className="space-y-2">
                    <p className="text-xs text-[#5B5149]">
                      <strong className="text-[#1E1915]">
                        {activeServiceGroup.serviceName}:
                      </strong>{' '}
                      {activeServiceGroup.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeServiceGroup.items.map((item) => {
                        const checked = selectedComplaints.includes(item.label);
                        return (
                          <label
                            key={item.id}
                            className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs leading-snug transition-colors cursor-pointer ${
                              checked
                                ? 'border-[#C81E1E] bg-[#FEF2F2] text-[#1E1915] font-semibold'
                                : 'border-[#E8DFD1] bg-[#FAF7F2] text-[#5B5149] hover:border-[#D8CBB8] hover:text-[#1E1915]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleComplaint(item.label)}
                              className="mt-0.5 w-4 h-4 accent-[#C81E1E] rounded shrink-0 cursor-pointer"
                            />
                            <span>{item.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {selectedComplaints.length > 0 && (
                    <p
                      data-testid="cs-selected-summary"
                      className="text-xs text-[#166534] font-medium pt-1"
                    >
                      Poin tercentang ({selectedComplaints.length}):{' '}
                      {selectedComplaints.join(' · ')}
                    </p>
                  )}
                </fieldset>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cs-name"
                    className="block text-xs font-semibold text-[#1E1915] mb-1.5"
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
                    className="block text-xs font-semibold text-[#1E1915] mb-1.5"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label
                    htmlFor="cs-outlet"
                    className="block text-xs font-semibold text-[#1E1915] mb-1.5"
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
                        className="p-2 rounded-lg border border-[#E8DFD1] hover:border-[#EA580C] cursor-pointer"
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
                  className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                >
                  {category === 'Kritik & Keluhan'
                    ? 'Ceritakan Keluhan Anda (Waktu Kejadian & Detailnya)'
                    : 'Pertanyaan atau Pesan Anda'}
                </label>
                <textarea
                  id="cs-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    category === 'Kritik & Keluhan'
                      ? 'Contoh: Tadi siang sekitar jam 13.00 kasir kurang sopan dan pesanan sambal tertukar...'
                      : 'Tuliskan pertanyaan menu, masukan fasilitas, atau detail pesanan rombongan...'
                  }
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#C81E1E] hover:bg-[#991B1B] text-white font-semibold text-sm py-3 px-5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>
                  {category === 'Kritik & Keluhan'
                    ? 'Kirim Komplain & Buat Tiket CS'
                    : 'Kirim ke Customer Service'}
                </span>
              </button>
            </form>
          </div>

          {/* Right: Single Calm Contact & Assurance Rail */}
          <aside className="lg:col-span-5 bg-white border border-[#E8DFD1] rounded-2xl p-6 sm:p-7 space-y-6">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#EA580C]">
                Bantuan Cepat &amp; Pengaduan
              </p>
              <h2 className="font-display text-lg font-bold text-[#1E1915]">
                Customer Service Resmi
              </h2>
            </div>

            <div className="divide-y divide-[#F0E9DC] text-xs sm:text-sm text-[#5B5149]">
              <div className="pb-3.5 flex items-start gap-3">
                <MessageCircle
                  className="w-4 h-4 text-[#166534] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-[#1E1915] block">
                    WhatsApp Resmi CS &amp; Komplain
                  </span>
                  <span className="font-mono font-semibold text-[#166534] tabular-nums">
                    0838-2184-6574
                  </span>
                </div>
              </div>

              <div className="py-3.5 flex items-start gap-3">
                <Clock
                  className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-[#1E1915] block">
                    Jam Respons Layanan
                  </span>
                  <span>Setiap Hari · 09:00 – 22:00 WIB</span>
                </div>
              </div>

              <div className="pt-3.5 flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-[#1E1915] block">
                    Outlet Pusat Wonogiri Kota
                  </span>
                  <span>Jl. Jend. Sudirman No. 48, Wonogiri</span>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/${PLATFORM_LINKS.whatsappMain}?text=${encodeURIComponent(
                'Halo Customer Service Geprek Aja Wonogiri! Saya ingin menyampaikan pertanyaan/keluhan...'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#166534] hover:bg-[#14532D] text-white font-semibold text-sm py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat Langsung via WhatsApp</span>
            </a>

            <div className="pt-5 border-t border-[#F0E9DC] space-y-2">
              <p className="text-xs font-semibold text-[#1E1915]">
                Garansi Kualitas &amp; Pelayanan
              </p>
              <p className="text-xs text-[#5B5149] leading-relaxed">
                Laporan sikap kasir tidak sopan atau makanan tidak layak konsumsi langsung diprioritaskan Manager Cabang untuk penggantian menu atau solusi terbaik maksimal 1×24 jam.
              </p>
            </div>

            <div className="pt-5 border-t border-[#F0E9DC] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#5B5149]">
                Sosial Media Resmi
              </span>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.instagram.com/geprek_aja.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C81E1E] hover:underline whitespace-nowrap"
                >
                  <svg
                    className="w-3.5 h-3.5 shrink-0"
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
                  <span>@geprek_aja.id</span>
                </a>
                <a
                  href="https://www.tiktok.com/@geprek_aja"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E1915] hover:text-[#EA580C] hover:underline whitespace-nowrap"
                >
                  <svg
                    className="w-3.5 h-3.5 shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.16z" />
                  </svg>
                  <span>@geprek_aja</span>
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Clean Spacious FAQ Row Below */}
        <div className="pt-8 border-t border-[#E8DFD1] space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#166534]">
                Informasi Singkat
              </p>
              <h2 className="font-display text-xl font-bold text-[#1E1915]">
                Pertanyaan yang Sering Diajukan
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className="border-b border-[#E8DFD1] py-3.5"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-start justify-between gap-3 text-left text-xs sm:text-sm font-semibold text-[#1E1915] cursor-pointer"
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
                    <p className="mt-2 text-xs text-[#5B5149] leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

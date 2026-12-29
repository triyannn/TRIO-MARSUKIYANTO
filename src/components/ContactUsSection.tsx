import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  PackageCheck,
  Send,
  Star,
} from 'lucide-react';
import { DISH_PHOTO_PATHS } from '../data/dishPhotos';
import mascotCsHelperImg from '../assets/images/mascot_cs_helper_transparent.png';
import {
  MENU_ITEMS,
  OUTLETS,
  PLATFORM_LINKS,
  type MenuCategory,
} from '../data/menuData';
import {
  buildCombinedCustomerServiceWaUrl,
  COMPLAINT_RESOLUTION_OPTIONS,
  CUSTOMER_NAME_INVALID_REGEX,
  CUSTOMER_PHONE_INVALID_REGEX,
  detectFilledCsTopics,
  generateCsTicketCode,
  isEmailInputComplete,
  SERVICE_COMPLAINT_GROUPS,
  validateCustomerEmail,
  validateCustomerName,
  validateCustomerPhone,
  type ComplaintResolutionOption,
  type FeedbackCategory,
  type MultiTopicCsRecord,
  type ServiceComplaintGroup,
} from '../utils/feedbackLogic';
import { formatRupiah } from '../utils/orderLogic';

const TOPIC_TABS: { value: FeedbackCategory; label: string; optionalHint: string }[] = [
  { value: 'Kritik & Keluhan', label: 'Komplain Resto', optionalHint: 'Opsional · Produk & Pelayanan' },
  { value: 'Tanya Menu & Pesanan', label: 'Tanya Menu', optionalHint: 'Opsional · Harga & Level' },
  { value: 'Saran & Masukan', label: 'Saran Layanan', optionalHint: 'Opsional · Fasilitas Outlet' },
  { value: 'Pesan Nasi Kotak / Acara', label: 'Nasi Kotak', optionalHint: 'Opsional · Catering & Acara' },
];

const PRODUCT_FILTER_TABS: { id: 'all' | MenuCategory; label: string }[] = [
  { id: 'all', label: 'Semua Menu' },
  { id: 'ayam', label: 'Ayam Geprek' },
  { id: 'paket', label: 'Menu Paket' },
  { id: 'olahan', label: 'Olahan' },
  { id: 'minuman', label: 'Minuman' },
];

const FAQ_ITEMS = [
  {
    q: 'Apakah saya boleh mengisi lebih dari satu tab topik layanan?',
    a: 'Ya! Seluruh 4 tab (Komplain Resto, Tanya Menu, Saran Layanan, Nasi Kotak) bersifat opsional dan tersimpan terpisah. Bila Anda mengisi 2, 3, atau seluruh tab sekaligus, semuanya terkirim digabung dalam satu pesan WhatsApp CS.',
  },
  {
    q: 'Apakah tersedia menu yang aman dan tidak pedas untuk anak-anak?',
    a: 'Ya, semua ayam geprek bisa dipilih Level 0 tanpa cabai, serta tersedia Ayam Karage Krispi, Dimsum Ayam Kukus, dan kursi makan balita kayu di outlet.',
  },
  {
    q: 'Bagaimana cara memesan Nasi Kotak rombongan sekolah atau kantor?',
    a: 'Pemesanan mulai 50 box mendapat diskon 5% dan 100+ box diskon 10%. Isi tab "Nasi Kotak" atau hubungi WhatsApp CS H-1 acara.',
  },
  {
    q: 'Berapa lama tindak lanjut komplain & penggantian pesanan?',
    a: 'Setiap tiket bernomor CS-MMDD-XXXX langsung tercatat di pesan WhatsApp ke Customer Service Wonogiri untuk solusi atau penggantian menu maksimal 1×24 jam.',
  },
];

function triggerWhatsAppLink(url: string) {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export const ContactUsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FeedbackCategory>('Kritik & Keluhan');

  // Shared customer identity
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [outletName, setOutletName] = useState<string>(OUTLETS[0].name);
  const [rating, setRating] = useState<number>(5);

  // Per-field live validation errors (red)
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [formError, setFormError] = useState('');

  // Tab 1: Komplain Resto (independent optional state)
  const [productCategoryFilter, setProductCategoryFilter] = useState<
    'all' | MenuCategory
  >('all');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [activeServiceId, setActiveServiceId] =
    useState<ServiceComplaintGroup['id']>('makanan');
  const [selectedComplaints, setSelectedComplaints] = useState<string[]>([]);
  const [resolutionRequest, setResolutionRequest] =
    useState<ComplaintResolutionOption>(COMPLAINT_RESOLUTION_OPTIONS[0]);
  const [orderRef, setOrderRef] = useState('');
  const [complaintNote, setComplaintNote] = useState('');

  // Tab 2, 3, 4 independent optional notes
  const [menuQuestionNote, setMenuQuestionNote] = useState('');
  const [suggestionNote, setSuggestionNote] = useState('');
  const [nasiKotakNote, setNasiKotakNote] = useState('');

  const [submittedRecord, setSubmittedRecord] =
    useState<MultiTopicCsRecord | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeServiceGroup =
    SERVICE_COMPLAINT_GROUPS.find((g) => g.id === activeServiceId) ??
    SERVICE_COMPLAINT_GROUPS[0];

  const visibleProducts =
    productCategoryFilter === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === productCategoryFilter);

  const currentPayload = {
    customerName: customerName.trim(),
    customerEmail: customerEmail.trim() || undefined,
    customerPhone: customerPhone.trim(),
    outletName,
    rating,
    complaintProducts: selectedProducts,
    complaintIssues: selectedComplaints,
    complaintResolution: resolutionRequest,
    complaintOrderRef: orderRef.trim() || undefined,
    complaintNote: complaintNote.trim() || undefined,
    menuQuestionNote: menuQuestionNote.trim() || undefined,
    suggestionNote: suggestionNote.trim() || undefined,
    nasiKotakNote: nasiKotakNote.trim() || undefined,
  };

  const filledTopics = detectFilledCsTopics(currentPayload);

  const toggleProduct = (productName: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productName)
        ? prev.filter((item) => item !== productName)
        : [...prev, productName]
    );
  };

  const toggleComplaint = (label: string) => {
    setSelectedComplaints((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (CUSTOMER_NAME_INVALID_REGEX.test(raw)) {
      setNameError('Nama lengkap hanya boleh berisi huruf dan simbol (tanpa angka).');
      setCustomerName(raw.replace(/\d+/g, ''));
      return;
    }
    setNameError('');
    setCustomerName(raw);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (CUSTOMER_PHONE_INVALID_REGEX.test(raw)) {
      setPhoneError('Nomor HP hanya boleh berisi angka (0–9).');
      setCustomerPhone(raw.replace(/\D+/g, ''));
      return;
    }
    setPhoneError('');
    setCustomerPhone(raw);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setCustomerEmail(raw);
    if (!raw.trim()) {
      setEmailError('');
      setEmailTouched(false);
    } else if (isEmailInputComplete(raw)) {
      setEmailTouched(true);
      const err = validateCustomerEmail(raw);
      setEmailError(err ?? '');
    } else if (emailTouched) {
      setEmailError('');
      setEmailTouched(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nErr = validateCustomerName(customerName);
    const pErr = validateCustomerPhone(customerPhone);
    const eErr = validateCustomerEmail(customerEmail);

    setNameError(nErr ?? '');
    setPhoneError(pErr ?? '');
    if (customerEmail.trim()) setEmailTouched(true);
    setEmailError(eErr ?? '');

    if (nErr || pErr || eErr) {
      setFormError('Periksa kembali identitas pelanggan yang ditandai merah.');
      return;
    }

    const detected = detectFilledCsTopics(currentPayload);
    if (detected.length === 0) {
      setFormError(
        'Isi minimal satu topik layanan (Komplain Resto, Tanya Menu, Saran Layanan, atau Nasi Kotak) sebelum mengirim.'
      );
      return;
    }

    const record: MultiTopicCsRecord = {
      ...currentPayload,
      ticketCode: generateCsTicketCode(new Date()),
      submittedAt: new Date().toISOString(),
      filledTopics: detected,
    };

    setFormError('');
    setSubmittedRecord(record);

    // Clear all optional topic fields after successful submission
    setSelectedComplaints([]);
    setSelectedProducts([]);
    setOrderRef('');
    setComplaintNote('');
    setMenuQuestionNote('');
    setSuggestionNote('');
    setNasiKotakNote('');

    const waUrl = buildCombinedCustomerServiceWaUrl(
      PLATFORM_LINKS.whatsappMain,
      record
    );
    triggerWhatsAppLink(waUrl);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-10 sm:py-14 bg-[#FAF7F2]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Clean Editorial Header */}
        <div className="max-w-3xl space-y-2.5">
          <p className="text-xs font-semibold text-[#166534]">
            Pusat Bantuan &amp; Komplain Pelanggan · Kabupaten Wonogiri
          </p>
          <h1
            id="contact-heading"
            className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E1915] text-balance"
          >
            Contact Us &amp;{' '}
            <span className="font-editorial italic text-[#C81E1E]">
              Komplain Pelanggan
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#5B5149] leading-relaxed">
            Khusus layanan pelanggan dan pengaduan. Setiap tab topik bersifat opsional — Anda dapat mengisi satu atau beberapa tab sekaligus, dan seluruh isian akan digabung dalam satu pesan WhatsApp ke CS resmi (0838-2184-6574).
          </p>
        </div>

        {/* Full-Width 100% Complaint & Customer Service Form */}
        <div className="w-full bg-white border border-[#E8DFD1] rounded-2xl p-6 sm:p-8 space-y-6 shadow-[0_6px_22px_rgba(30,25,21,0.03)]">
          <div className="border-b border-[#F0E9DC] pb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#1E1915]">
                Formulir Komplain &amp; Layanan Pelanggan
              </h2>
              <p className="text-xs text-[#5B5149] mt-1">
                Lengkapi identitas pelanggan, pilih topik layanan (boleh lintas tab &amp; opsional), lalu kirim semua isian sekaligus ke WhatsApp CS.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {filledTopics.length > 0 && (
                <span
                  data-testid="cs-filled-count"
                  className="font-mono text-xs font-bold text-[#166534] tabular-nums"
                >
                  {filledTopics.length} topik siap kirim
                </span>
              )}
              <span className="text-xs font-semibold text-[#C81E1E] whitespace-nowrap">
                Respon maks. 1×24 jam
              </span>
            </div>
          </div>

          {submittedRecord && (
            <div
              role="status"
              data-testid="cs-success-banner"
              className="bg-[#ECFDF5] border border-[#BBF7D0] rounded-xl p-4 sm:p-5 space-y-3"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-5 h-5 text-[#166534] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-xs sm:text-sm space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-bold text-[#166534]">
                      Tiket Siap Dikirim! Terima kasih, {submittedRecord.customerName} ({submittedRecord.ticketCode}).
                    </p>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white border border-[#86EFAC] text-[#166534]">
                      {submittedRecord.filledTopics.length} Topik Digabung
                    </span>
                  </div>
                  <p className="text-[#14532D]">
                    <strong>Topik:</strong> {submittedRecord.filledTopics.join(', ')} ·{' '}
                    <strong>Outlet:</strong> {submittedRecord.outletName} ·{' '}
                    <strong>Penilaian:</strong> {submittedRecord.rating}/5 Bintang
                  </p>
                  <p className="text-xs text-[#14532D]">
                    <strong>No. HP:</strong> {submittedRecord.customerPhone}
                    {submittedRecord.customerEmail
                      ? ` · Email: ${submittedRecord.customerEmail}`
                      : ''}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={buildCombinedCustomerServiceWaUrl(
                    PLATFORM_LINKS.whatsappMain,
                    submittedRecord
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="cs-open-wa-link"
                  className="inline-flex items-center gap-1.5 bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Buka WhatsApp CS (0838-2184-6574)</span>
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

          {formError && (
            <div
              role="alert"
              data-testid="cs-form-error"
              className="bg-[#FEF2F2] border border-[#FECACA] text-[#C81E1E] text-xs font-semibold px-3.5 py-2.5 rounded-xl"
            >
              {formError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Identitas Pelanggan (Nama, Email, No. HP) */}
            <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#E8DFD1]/80 pb-2.5">
                <h3 className="text-xs font-bold text-[#1E1915]">
                  Identitas Pelanggan
                </h3>
                <span className="text-[11px] text-[#5B5149]">
                  Wajib bertanda <span className="text-[#C81E1E] font-bold">*</span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                <div>
                  <label
                    htmlFor="cs-name"
                    className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                  >
                    Nama Lengkap <span className="text-[#C81E1E]">*</span>
                  </label>
                  <input
                    id="cs-name"
                    type="text"
                    value={customerName}
                    onChange={handleNameChange}
                    aria-invalid={Boolean(nameError)}
                    placeholder="Contoh: Rina Kurniawati"
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-none ${
                      nameError
                        ? 'border-red-600 focus:border-red-600 text-red-900'
                        : 'border-[#E8DFD1] focus:border-[#1E1915]'
                    }`}
                  />
                  {nameError && (
                    <p
                      role="alert"
                      data-testid="cs-name-error"
                      className="text-xs font-semibold text-red-600 mt-1.5"
                    >
                      {nameError}
                    </p>
                  )}
                  <p className="text-[11px] text-[#5B5149] mt-1">
                    Hanya huruf dan simbol (tanpa angka).
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="cs-email"
                    className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                  >
                    Email (Opsional)
                  </label>
                  <input
                    id="cs-email"
                    type="email"
                    value={customerEmail}
                    onChange={handleEmailChange}
                    onBlur={() => {
                      if (customerEmail.trim()) {
                        setEmailTouched(true);
                        setEmailError(validateCustomerEmail(customerEmail) ?? '');
                      }
                    }}
                    aria-invalid={Boolean(emailError)}
                    placeholder="Contoh: rina@gmail.com"
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-none ${
                      emailError
                        ? 'border-red-600 focus:border-red-600 text-red-900 bg-red-50/40'
                        : emailTouched && customerEmail.trim() && !emailError
                          ? 'border-[#166534] focus:border-[#166534] bg-[#ECFDF5]/40 text-[#14532D]'
                          : 'border-[#E8DFD1] focus:border-[#1E1915]'
                    }`}
                  />
                  {emailError ? (
                    <p
                      role="alert"
                      data-testid="cs-email-error"
                      className="text-xs font-semibold text-red-600 mt-1.5"
                    >
                      {emailError}
                    </p>
                  ) : emailTouched && customerEmail.trim() ? (
                    <p
                      data-testid="cs-email-valid"
                      className="text-xs font-semibold text-[#166534] mt-1.5 flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Domain email valid dan terdeteksi lengkap.</span>
                    </p>
                  ) : (
                    <p className="text-[11px] text-[#5B5149] mt-1">
                      Opsional; bila diisi harus lengkap (mis. @gmail.com). Yahoo tidak didukung.
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cs-phone"
                    className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                  >
                    No. HP / WhatsApp <span className="text-[#C81E1E]">*</span>
                  </label>
                  <input
                    id="cs-phone"
                    type="tel"
                    inputMode="numeric"
                    value={customerPhone}
                    onChange={handlePhoneChange}
                    aria-invalid={Boolean(phoneError)}
                    placeholder="081234567890"
                    className={`w-full px-3.5 py-2.5 text-sm font-mono bg-white border rounded-xl focus:outline-none ${
                      phoneError
                        ? 'border-red-600 focus:border-red-600 text-red-900'
                        : 'border-[#E8DFD1] focus:border-[#1E1915]'
                    }`}
                  />
                  {phoneError && (
                    <p
                      role="alert"
                      data-testid="cs-phone-error"
                      className="text-xs font-semibold text-red-600 mt-1.5"
                    >
                      {phoneError}
                    </p>
                  )}
                  <p className="text-[11px] text-[#5B5149] mt-1">
                    Hanya angka (0–9).
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end pt-1">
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
                  <div className="flex flex-wrap items-center gap-2.5 min-h-[42px]">
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((starVal) => (
                        <button
                          key={starVal}
                          type="button"
                          onClick={() => setRating(starVal)}
                          aria-label={`Beri ${starVal} bintang`}
                          className="p-2 bg-white rounded-lg border border-[#E8DFD1] hover:border-[#EA580C] transition-colors cursor-pointer"
                        >
                          <Star
                            className={`w-4 h-4 transition-colors ${
                              starVal <= rating
                                ? 'text-[#EA580C] fill-current'
                                : 'text-[#D8CBB8]'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-[#5B5149] whitespace-nowrap">
                      {rating === 5
                        ? 'Sangat Puas'
                        : rating === 4
                          ? 'Puas'
                          : rating === 3
                            ? 'Cukup'
                            : rating === 2
                              ? 'Kurang'
                              : 'Perlu Perbaikan'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Segmented Multi-Topic Tabs (ALL Optional, Data Preserved Across Tabs) */}
            <fieldset className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <legend className="text-xs font-bold text-[#1E1915]">
                  Pilih Topik Layanan (Opsional — Semua Tab yang Diisi Akan Ikut Terkirim)
                </legend>
                <span className="text-[11px] text-[#5B5149]">
                  Pindah tab tidak menghapus isian sebelumnya.
                </span>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-[#F5EFE6] rounded-xl">
                {TOPIC_TABS.map((tab) => {
                  const active = activeTab === tab.value;
                  const isFilled = filledTopics.includes(tab.value);
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      data-testid={`cs-tab-${tab.value}`}
                      onClick={() => setActiveTab(tab.value)}
                      aria-pressed={active}
                      className={`px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                        active
                          ? 'bg-white text-[#C81E1E] shadow-xs'
                          : 'text-[#5B5149] hover:text-[#1E1915]'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="block text-xs font-bold truncate">
                          {tab.label}
                        </span>
                        <span className="block text-[10px] text-[#5B5149] truncate">
                          {tab.optionalHint}
                        </span>
                      </div>
                      {isFilled && (
                        <span
                          aria-label={`${tab.label} sudah diisi`}
                          className="w-5 h-5 rounded-full bg-[#166534] text-white inline-flex items-center justify-center shrink-0"
                        >
                          <Check className="w-3 h-3" aria-hidden="true" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Tab Panel 1: Komplain Resto (Optional) */}
            <div hidden={activeTab !== 'Kritik & Keluhan'} className="space-y-5">
              {/* Step 1: Select Multiple Complained Products */}
              <fieldset
                data-testid="cs-product-picker"
                className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <PackageCheck
                      className="w-4 h-4 text-[#C81E1E] shrink-0"
                      aria-hidden="true"
                    />
                    <legend className="text-xs font-bold text-[#1E1915]">
                      1. Klik Produk yang Ingin Dikomplain (Opsional, Bisa Lebih dari Satu)
                    </legend>
                  </div>
                  {selectedProducts.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedProducts([])}
                      className="text-xs font-semibold text-[#C81E1E] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Hapus Pilihan ({selectedProducts.length})
                    </button>
                  )}
                </div>

                {/* Quick Menu Category Filter */}
                <div
                  role="tablist"
                  aria-label="Filter kategori produk komplain"
                  className="flex flex-wrap gap-1.5"
                >
                  {PRODUCT_FILTER_TABS.map((tab) => {
                    const active = productCategoryFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setProductCategoryFilter(tab.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#1E1915] text-white border-[#1E1915]'
                            : 'bg-white text-[#5B5149] border-[#E8DFD1] hover:border-[#1E1915]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Multi-Select Product Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-64 overflow-y-auto pr-1">
                  {visibleProducts.map((item) => {
                    const isSelected = selectedProducts.includes(item.name);
                    const photoSrc = DISH_PHOTO_PATHS[item.id];
                    return (
                      <label
                        key={item.id}
                        className={`flex items-center gap-2.5 p-2 rounded-xl border transition-colors cursor-pointer select-none ${
                          isSelected
                            ? 'border-[#C81E1E] bg-[#FEF2F2]'
                            : 'border-[#E8DFD1] bg-white hover:border-[#D8CBB8]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleProduct(item.name)}
                          aria-label={`Pilih produk ${item.name} untuk dikomplain`}
                          className="sr-only"
                        />
                        {photoSrc && (
                          <img
                            src={photoSrc}
                            alt={item.name}
                            loading="lazy"
                            className="w-11 h-11 rounded-lg object-cover shrink-0 border border-[#E8DFD1]"
                          />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-[#1E1915] truncate">
                            {item.name}
                          </p>
                          <p className="font-mono text-[11px] text-[#5B5149] tabular-nums">
                            {formatRupiah(item.price)}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'bg-[#C81E1E] border-[#C81E1E] text-white'
                              : 'bg-[#FAF7F2] border-[#D8CBB8] text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Step 2: Multi-Service Complaint Checklists */}
              <fieldset
                data-testid="cs-complaint-checklist"
                className="space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <legend className="text-xs font-bold text-[#1E1915]">
                    2. Pilih Bagian Keluhan (Opsional — Produk, Pelayanan &amp; Lainnya)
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

                <div className="space-y-2">
                  <p className="text-xs text-[#5B5149]">
                    <strong className="text-[#1E1915]">
                      {activeServiceGroup.serviceName}:
                    </strong>{' '}
                    {activeServiceGroup.description}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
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
              </fieldset>

              {/* Step 3: Expected Solution & Order Ref */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                <fieldset className="md:col-span-7 space-y-2">
                  <legend className="text-xs font-bold text-[#1E1915]">
                    3. Solusi yang Diharapkan (Opsional)
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {COMPLAINT_RESOLUTION_OPTIONS.map((opt) => {
                      const active = resolutionRequest === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setResolutionRequest(opt)}
                          aria-pressed={active}
                          className={`text-left px-3 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'border-[#166534] bg-[#ECFDF5] text-[#166534]'
                              : 'border-[#E8DFD1] bg-[#FAF7F2] text-[#5B5149] hover:border-[#1E1915]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="md:col-span-5">
                  <label
                    htmlFor="cs-order-ref"
                    className="block text-xs font-bold text-[#1E1915] mb-2"
                  >
                    No. Pesanan / Struk (Opsional)
                  </label>
                  <input
                    id="cs-order-ref"
                    type="text"
                    value={orderRef}
                    onChange={(e) => setOrderRef(e.target.value)}
                    placeholder="Cth: GPA-271215-1042"
                    className="w-full px-3.5 py-2.5 text-sm font-mono border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cs-complaint-note"
                  className="block text-xs font-semibold text-[#1E1915] mb-1.5"
                >
                  Detail Keluhan Komplain Resto (Opsional)
                </label>
                <textarea
                  id="cs-complaint-note"
                  rows={3}
                  value={complaintNote}
                  onChange={(e) => setComplaintNote(e.target.value)}
                  placeholder="Contoh: Pesanan Ayam Geprek Mozza siang tadi sambalnya tertukar level dan kemasan agak bocor..."
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
                />
              </div>
            </div>

            {/* Tab Panel 2: Tanya Menu (Optional) */}
            <div hidden={activeTab !== 'Tanya Menu & Pesanan'} className="space-y-3">
              <label
                htmlFor="cs-menu-note"
                className="block text-xs font-bold text-[#1E1915]"
              >
                Pertanyaan Seputar Menu, Level Pedas &amp; Harga (Opsional)
              </label>
              <textarea
                id="cs-menu-note"
                rows={4}
                value={menuQuestionNote}
                onChange={(e) => setMenuQuestionNote(e.target.value)}
                placeholder="Contoh: Apakah Paket Ramah Anak tersedia tanpa saus pedas? Berapa jam operasional saat libur?"
                className="w-full px-3.5 py-3 text-sm border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
              />
            </div>

            {/* Tab Panel 3: Saran Layanan (Optional) */}
            <div hidden={activeTab !== 'Saran & Masukan'} className="space-y-3">
              <label
                htmlFor="cs-suggestion-note"
                className="block text-xs font-bold text-[#1E1915]"
              >
                Saran &amp; Masukan untuk Outlet &amp; Pelayanan (Opsional)
              </label>
              <textarea
                id="cs-suggestion-note"
                rows={4}
                value={suggestionNote}
                onChange={(e) => setSuggestionNote(e.target.value)}
                placeholder="Contoh: Mohon ditambah pilihan sambal bawang goreng atau kursi balita tambahan di cabang Selogiri..."
                className="w-full px-3.5 py-3 text-sm border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
              />
            </div>

            {/* Tab Panel 4: Nasi Kotak (Optional) */}
            <div hidden={activeTab !== 'Pesan Nasi Kotak / Acara'} className="space-y-3">
              <label
                htmlFor="cs-nasikotak-note"
                className="block text-xs font-bold text-[#1E1915]"
              >
                Kebutuhan Nasi Kotak / Paket Bundling Acara (Opsional)
              </label>
              <textarea
                id="cs-nasikotak-note"
                rows={4}
                value={nasiKotakNote}
                onChange={(e) => setNasiKotakNote(e.target.value)}
                placeholder="Contoh: Butuh 80 box Geprek Mozza + Es Teh untuk acara kantor hari Sabtu jam 11.30 WIB..."
                className="w-full px-3.5 py-3 text-sm border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
              />
            </div>

            <button
              type="submit"
              data-testid="cs-submit-btn"
              className="w-full bg-[#C81E1E] hover:bg-[#991B1B] text-white font-semibold text-sm py-3.5 px-5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>
                {filledTopics.length > 1
                  ? `Kirim Semua ${filledTopics.length} Topik ke WhatsApp CS`
                  : filledTopics.length === 1 && filledTopics[0] !== 'Kritik & Keluhan'
                    ? `Kirim ${
                        TOPIC_TABS.find((t) => t.value === filledTopics[0])?.label ?? 'Pesan'
                      } ke WhatsApp CS`
                    : 'Kirim Laporan Komplain ke WhatsApp CS'}
              </span>
            </button>
          </form>
        </div>

        {/* Full-Width Calm Customer Service Info Strip Below Form */}
        <aside className="w-full bg-white border border-[#E8DFD1] rounded-2xl p-6 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F0E9DC] pb-4">
            <div className="flex items-center gap-3.5">
              <img
                src={mascotCsHelperImg}
                alt="Maskot Customer Service Geprek Aja dengan headset"
                width={64}
                height={64}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-14 h-14 sm:w-16 sm:h-16 object-contain shrink-0 drop-shadow-[0_4px_8px_rgba(30,25,21,0.10)] select-none"
              />
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#EA580C]">
                  Bantuan Cepat &amp; Pengaduan
                </p>
                <h2 className="font-display text-lg font-bold text-[#1E1915]">
                  Customer Service Resmi Geprek Aja
                </h2>
              </div>
            </div>

            <a
              href={`https://wa.me/${PLATFORM_LINKS.whatsappMain}?text=${encodeURIComponent(
                'Halo Customer Service Geprek Aja Wonogiri! Saya ingin menyampaikan pertanyaan/keluhan...'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#166534] hover:bg-[#14532D] text-white font-semibold text-xs sm:text-sm py-2.5 px-5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat Langsung via WhatsApp</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs sm:text-sm text-[#5B5149]">
            <div className="flex items-start gap-3">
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

            <div className="flex items-start gap-3">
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

            <div className="flex items-start gap-3">
              <MapPin
                className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <span className="font-semibold text-[#1E1915] block">
                  Outlet Pusat Wonogiri Kota
                </span>
                <span>Jl. Jend. Sudirman No. 88, Wonogiri</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Clean Spacious FAQ Row Below */}
        <div className="pt-4 border-t border-[#E8DFD1] space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#166534]">
              Informasi Singkat
            </p>
            <h2 className="font-display text-xl font-bold text-[#1E1915]">
              Pertanyaan yang Sering Diajukan
            </h2>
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

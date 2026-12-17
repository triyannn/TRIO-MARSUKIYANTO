import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  ImagePlus,
  Loader2,
  MapPin,
  MessageCircle,
  PackageCheck,
  Send,
  Star,
  Trash2,
} from 'lucide-react';
import { DISH_PHOTO_PATHS } from '../data/dishPhotos';
import {
  MENU_ITEMS,
  OUTLETS,
  PLATFORM_LINKS,
  type MenuCategory,
} from '../data/menuData';
import { composeComplaintEvidencePng } from '../utils/complaintMedia';
import {
  buildCustomerServiceWaUrl,
  COMPLAINT_RESOLUTION_OPTIONS,
  MAX_COMPLAINT_PHOTOS,
  resolveSelectedComplaints,
  SERVICE_COMPLAINT_GROUPS,
  validateComplaintPhotoFiles,
  validateFeedbackPayload,
  type ComplaintResolutionOption,
  type FeedbackCategory,
  type FeedbackSubmissionRecord,
  type ServiceComplaintGroup,
} from '../utils/feedbackLogic';
import { formatRupiah } from '../utils/orderLogic';

const TOPIC_TABS: { value: FeedbackCategory; label: string }[] = [
  { value: 'Kritik & Keluhan', label: 'Komplain Resto' },
  { value: 'Tanya Menu & Pesanan', label: 'Tanya Menu' },
  { value: 'Saran & Masukan', label: 'Saran Layanan' },
  { value: 'Pesan Nasi Kotak / Acara', label: 'Nasi Kotak' },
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
    q: 'Bagaimana alur ajukan komplain produk & pelayanan ala Shopee?',
    a: 'Klik satu atau beberapa produk bermasalah, pilih kategori keluhan (Produk, Pelayanan Kasir, Pesanan, atau Kebersihan & Lainnya), unggah foto bukti Anda sendiri, lalu pilih solusi Tukar Baru atau Refund.',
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
    q: 'Berapa lama tindak lanjut komplain & penggantian pesanan?',
    a: 'Setiap tiket bernomor CS-MMDD-XXXX langsung diteruskan ke Manager Cabang Wonogiri untuk solusi atau penggantian menu maksimal 1×24 jam.',
  },
];

interface CustomerUploadedPhoto {
  id: string;
  name: string;
  sizeKb: number;
  dataUrl: string;
  file: File;
}

interface SubmittedComplaintSnapshot extends FeedbackSubmissionRecord {
  photoPreviews: CustomerUploadedPhoto[];
  waSent: boolean;
  provider: string;
  targetNumberDisplay: string;
  dispatchDetail: string;
}

export const ContactUsSection: React.FC = () => {
  const [category, setCategory] = useState<FeedbackCategory>('Kritik & Keluhan');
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
  const [uploadedPhotos, setUploadedPhotos] = useState<CustomerUploadedPhoto[]>(
    []
  );
  const [photoError, setPhotoError] = useState('');
  const [outletName, setOutletName] = useState<string>(OUTLETS[0].name);
  const [rating, setRating] = useState<number>(5);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] =
    useState<SubmittedComplaintSnapshot | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const prebuiltEvidenceRef = useRef<{ blob: Blob; dataUrl: string } | null>(
    null
  );

  useEffect(() => {
    let cancelled = false;
    if (uploadedPhotos.length === 0) {
      prebuiltEvidenceRef.current = null;
      return;
    }
    composeComplaintEvidencePng({
      photos: uploadedPhotos.map((p) => ({ name: p.name, dataUrl: p.dataUrl })),
    })
      .then((res) => {
        if (!cancelled) {
          prebuiltEvidenceRef.current = res;
        }
      })
      .catch(() => {
        if (!cancelled) {
          prebuiltEvidenceRef.current = null;
        }
      });
    return () => {
      cancelled = true;
    };
  }, [uploadedPhotos]);

  const activeServiceGroup =
    SERVICE_COMPLAINT_GROUPS.find((g) => g.id === activeServiceId) ??
    SERVICE_COMPLAINT_GROUPS[0];

  const visibleProducts =
    productCategoryFilter === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === productCategoryFilter);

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

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files ? Array.from(e.target.files) : [];
    e.target.value = '';
    if (fileList.length === 0) return;

    const validationErr = validateComplaintPhotoFiles(
      fileList,
      uploadedPhotos.length
    );
    if (validationErr) {
      setPhotoError(validationErr);
      return;
    }

    setPhotoError('');
    try {
      const readPromises = fileList.map(
        (file, idx) =>
          new Promise<CustomerUploadedPhoto>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
              resolve({
                id: `${Date.now()}-${idx}-${file.name}`,
                name: file.name,
                sizeKb: Math.max(1, Math.round(file.size / 1024)),
                dataUrl: String(reader.result ?? ''),
                file,
              });
            };
            reader.onerror = () => reject(new Error('Gagal membaca file foto'));
            reader.readAsDataURL(file);
          })
      );
      const nextPhotos = await Promise.all(readPromises);
      setUploadedPhotos((prev) => [...prev, ...nextPhotos]);
    } catch {
      setPhotoError('Gagal memuat foto dari perangkat Anda. Coba ulangi.');
    }
  };

  const removePhoto = (photoId: string) => {
    setUploadedPhotos((prev) => prev.filter((p) => p.id !== photoId));
    setPhotoError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const isComplaint = category === 'Kritik & Keluhan';
    const payload = {
      category,
      serviceIssues: isComplaint ? selectedComplaints : undefined,
      complainedProducts: isComplaint ? selectedProducts : undefined,
      orderRef: isComplaint ? orderRef.trim() || undefined : undefined,
      resolutionRequest: isComplaint ? resolutionRequest : undefined,
      uploadedPhotoNames: isComplaint
        ? uploadedPhotos.map((p) => p.name)
        : undefined,
      outletName,
      rating,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      message: message.trim(),
    };
    const err = validateFeedbackPayload(payload);
    if (err) {
      setErrorMsg(err);
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const photosSnapshot = isComplaint ? [...uploadedPhotos] : [];
      const readyEvidence = isComplaint ? prebuiltEvidenceRef.current : null;

      const response = await fetch('/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          photos: photosSnapshot.map((p) => ({
            name: p.name,
            dataUrl: p.dataUrl,
          })),
          evidencePngDataUrl: readyEvidence?.dataUrl ?? undefined,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          'Server pengiriman otomatis belum aktif pada hosting statis ini. Jalankan server aplikasi untuk mengirim komplain & foto otomatis.'
        );
      }

      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
        ticketCode?: string;
        submittedAt?: string;
        delivery?: {
          waSent?: boolean;
          provider?: string;
          targetNumberDisplay?: string;
          detail?: string;
        };
      };

      if (!response.ok || !result.ok || !result.ticketCode) {
        throw new Error(
          result.error || 'Gagal mengirim komplain ke sistem CS Geprek Aja.'
        );
      }

      const record: SubmittedComplaintSnapshot = {
        ...payload,
        ticketCode: result.ticketCode,
        submittedAt: result.submittedAt || new Date().toISOString(),
        photoPreviews: photosSnapshot,
        waSent: Boolean(result.delivery?.waSent),
        provider: result.delivery?.provider || 'inbox_only',
        targetNumberDisplay:
          result.delivery?.targetNumberDisplay || '0838-2184-6574',
        dispatchDetail:
          result.delivery?.detail ||
          'Komplain & foto bukti berhasil terkirim langsung ke CS Geprek Aja.',
      };

      setSubmittedRecord(record);
      setMessage('');
      if (isComplaint) {
        setSelectedComplaints([]);
        setSelectedProducts([]);
        setOrderRef('');
        setUploadedPhotos([]);
      }
    } catch (submitErr: unknown) {
      setErrorMsg(
        submitErr instanceof Error
          ? submitErr.message
          : 'Terjadi kendala saat mengirim laporan. Silakan coba lagi.'
      );
    } finally {
      setIsSubmitting(false);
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
            Ajukan komplain produk, pelayanan kasir, pengemasan, maupun kendala lainnya secara terstruktur seperti aplikasi marketplace: klik produk yang bermasalah, centang detail keluhan, dan unggah foto bukti langsung dari galeri Anda.
          </p>
        </div>

        {/* Main 2-Column Workspace: Shopee-Style Complaint Form + Calm Contact Rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Form Layanan & Pengaduan */}
          <div className="lg:col-span-7 bg-white border border-[#E8DFD1] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-[#F0E9DC] pb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#1E1915]">
                  Formulir Komplain &amp; Layanan Pelanggan
                </h2>
                <p className="text-xs text-[#5B5149] mt-1">
                  Setiap laporan tercatat dengan nomor tiket resmi &amp; langsung ditinjau pengelola cabang.
                </p>
              </div>
              {category === 'Kritik & Keluhan' && (
                <span className="font-mono text-[11px] font-bold text-[#C81E1E] bg-[#FEF2F2] border border-[#FECACA] px-2.5 py-1 rounded-lg">
                  GARANSI RESPON 1×24 JAM
                </span>
              )}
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
                  <div className="text-xs sm:text-sm space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-bold text-[#166534]">
                        Terkirim! Terima kasih, {submittedRecord.customerName} ({submittedRecord.ticketCode}).
                      </p>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-white border border-[#86EFAC] text-[#166534]">
                        {submittedRecord.waSent
                          ? `Terkirim ke WhatsApp CS ${submittedRecord.targetNumberDisplay}`
                          : `Masuk Sistem CS ${submittedRecord.targetNumberDisplay} · Tanpa Login WA`}
                      </span>
                    </div>
                    <p className="text-[#14532D]">
                      {submittedRecord.category} · {submittedRecord.outletName} · {submittedRecord.rating}/5 Bintang
                      {submittedRecord.orderRef
                        ? ` · Ref: ${submittedRecord.orderRef}`
                        : ''}
                    </p>
                    <p
                      data-testid="cs-wa-dispatch-notice"
                      className="text-xs font-medium text-[#14532D] bg-white/85 border border-[#BBF7D0] rounded-lg px-2.5 py-2 leading-relaxed"
                    >
                      {submittedRecord.dispatchDetail}
                    </p>
                    {submittedRecord.complainedProducts &&
                      submittedRecord.complainedProducts.length > 0 && (
                        <p className="text-xs text-[#14532D]">
                          <strong>Produk dikomplain:</strong>{' '}
                          {submittedRecord.complainedProducts.join(', ')}
                        </p>
                      )}
                    {submittedComplaints.length > 0 && (
                      <p className="text-xs text-[#14532D]">
                        <strong>Poin keluhan:</strong>{' '}
                        {submittedComplaints.join('; ')}
                      </p>
                    )}
                    {submittedRecord.resolutionRequest && (
                      <p className="text-xs text-[#14532D]">
                        <strong>Solusi diharapkan:</strong>{' '}
                        {submittedRecord.resolutionRequest}
                      </p>
                    )}
                    {submittedRecord.photoPreviews.length > 0 && (
                      <div className="pt-1 space-y-2">
                        <p className="text-xs font-semibold text-[#166534]">
                          Foto bukti pelanggan berhasil dikirim ({submittedRecord.photoPreviews.length} foto):
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {submittedRecord.photoPreviews.map((photo) => (
                            <img
                              key={photo.id}
                              src={photo.dataUrl}
                              alt={`Bukti ${photo.name}`}
                              className="w-14 h-14 object-cover rounded-lg border border-[#86EFAC]"
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="inline-flex items-center gap-1.5 bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    Buat Laporan Baru
                  </button>
                  <a
                    href={buildCustomerServiceWaUrl(
                      PLATFORM_LINKS.whatsappMain,
                      submittedRecord
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166534] hover:underline py-2"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Buka WhatsApp Web (Opsional)</span>
                  </a>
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

            <form onSubmit={handleSubmit} className="space-y-6">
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

              {/* Shopee-Style Complaint Flow */}
              {category === 'Kritik & Keluhan' && (
                <div className="space-y-5 pt-1">
                  {/* Step 1: Select Multiple Complained Products */}
                  <fieldset
                    data-testid="cs-product-picker"
                    className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <PackageCheck
                          className="w-4 h-4 text-[#C81E1E] shrink-0"
                          aria-hidden="true"
                        />
                        <legend className="text-xs font-bold text-[#1E1915]">
                          1. Klik Produk yang Ingin Dikomplain (Bisa Pilih Lebih dari Satu)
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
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

                    {selectedProducts.length > 0 && (
                      <div
                        data-testid="cs-selected-products"
                        className="flex flex-wrap items-center gap-1.5 pt-1"
                      >
                        <span className="text-[11px] font-semibold text-[#166534]">
                          Produk dipilih ({selectedProducts.length}):
                        </span>
                        {selectedProducts.map((prod) => (
                          <button
                            key={prod}
                            type="button"
                            onClick={() => toggleProduct(prod)}
                            aria-label={`Batal pilih ${prod}`}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white border border-[#C81E1E] text-[#C81E1E] px-2 py-0.5 rounded-md cursor-pointer hover:bg-[#FEF2F2]"
                          >
                            <span>{prod}</span>
                            <span aria-hidden="true">×</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </fieldset>

                  {/* Step 2: Multi-Service Complaint Checklists */}
                  <fieldset
                    data-testid="cs-complaint-checklist"
                    className="space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <legend className="text-xs font-bold text-[#1E1915]">
                        2. Pilih Bagian Keluhan (Produk, Pelayanan &amp; Lainnya)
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

                  {/* Step 3: Expected Solution & Order Reference (Shopee-style) */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                    <fieldset className="sm:col-span-7 space-y-2">
                      <legend className="text-xs font-bold text-[#1E1915]">
                        3. Solusi yang Diharapkan
                      </legend>
                      <div className="grid grid-cols-1 gap-1.5">
                        {COMPLAINT_RESOLUTION_OPTIONS.map((opt) => {
                          const active = resolutionRequest === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setResolutionRequest(opt)}
                              aria-pressed={active}
                              className={`text-left px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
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

                    <div className="sm:col-span-5">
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
                        placeholder="Cth: GPA-261215-1042"
                        className="w-full px-3.5 py-2.5 text-sm font-mono border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
                      />
                      <p className="text-[11px] text-[#5B5149] mt-1.5 leading-snug">
                        Isi jika memesan via QRIS web atau nota kasir outlet.
                      </p>
                    </div>
                  </div>

                  {/* Step 4: Customer-Uploaded Evidence Photo Picker (Shopee-style) */}
                  <fieldset
                    data-testid="cs-photo-uploader"
                    className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Camera
                          className="w-4 h-4 text-[#EA580C] shrink-0"
                          aria-hidden="true"
                        />
                        <legend className="text-xs font-bold text-[#1E1915]">
                          4. Upload Foto Bukti dari Pelanggan (Maks. {MAX_COMPLAINT_PHOTOS} Foto)
                        </legend>
                      </div>
                      <span className="font-mono text-[11px] font-bold text-[#5B5149]">
                        {uploadedPhotos.length}/{MAX_COMPLAINT_PHOTOS} foto
                      </span>
                    </div>

                    <p className="text-xs text-[#5B5149] leading-relaxed">
                      Tambahkan foto kondisi produk, kemasan, atau struk langsung dari HP/komputer Anda. Saat tombol kirim ditekan, pesan keluhan dan foto bukti langsung dikirim otomatis ke CS Geprek Aja (0838-2184-6574) tanpa login WhatsApp atau menyimpan file.
                    </p>

                    <input
                      ref={fileInputRef}
                      id="cs-photo-upload"
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      multiple
                      onChange={handlePhotoSelect}
                      className="sr-only"
                    />

                    {photoError && (
                      <p
                        role="alert"
                        className="text-xs font-semibold text-[#C81E1E]"
                      >
                        {photoError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <label
                        htmlFor="cs-photo-upload"
                        className={`inline-flex flex-col items-center justify-center w-24 h-24 rounded-xl border-2 border-dashed transition-colors cursor-pointer text-center px-2 ${
                          uploadedPhotos.length >= MAX_COMPLAINT_PHOTOS
                            ? 'border-[#D8CBB8] text-[#9A8D7F] cursor-not-allowed'
                            : 'border-[#C81E1E] bg-white text-[#C81E1E] hover:bg-[#FEF2F2]'
                        }`}
                      >
                        <ImagePlus className="w-5 h-5 mb-1" aria-hidden="true" />
                        <span className="text-[11px] font-bold leading-tight">
                          Tambah Foto
                        </span>
                      </label>

                      {uploadedPhotos.map((photo) => (
                        <div
                          key={photo.id}
                          className="relative w-24 h-24 rounded-xl border border-[#E8DFD1] bg-white overflow-hidden group"
                        >
                          <img
                            src={photo.dataUrl}
                            alt={`Foto bukti ${photo.name}`}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removePhoto(photo.id)}
                            aria-label={`Hapus foto ${photo.name}`}
                            className="absolute top-1 right-1 w-6 h-6 rounded-full bg-[#1E1915]/85 hover:bg-[#C81E1E] text-white inline-flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <span className="absolute bottom-0 inset-x-0 bg-[#1E1915]/75 text-white text-[9px] font-mono px-1.5 py-0.5 truncate">
                            {photo.sizeKb} KB
                          </span>
                        </div>
                      ))}

                      {uploadedPhotos.length === 0 && (
                        <p className="text-xs text-[#786B5E]">
                          Format JPG, PNG, atau WEBP (maks. 5 MB per foto).
                        </p>
                      )}
                    </div>
                  </fieldset>
                </div>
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
                    ? 'Ceritakan Detail Keluhan Anda (Waktu Kejadian & Kondisi Produk/Pelayanan)'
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
                      ? 'Contoh: Pesanan Ayam Geprek Mozza siang tadi sambalnya tertukar level dan kemasan agak bocor...'
                      : 'Tuliskan pertanyaan menu, masukan fasilitas, atau detail pesanan rombongan...'
                  }
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#C81E1E] hover:bg-[#991B1B] disabled:opacity-65 text-white font-semibold text-sm py-3 px-5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  {isSubmitting
                    ? 'Mengirim Otomatis ke CS (0838-2184-6574)...'
                    : category === 'Kritik & Keluhan'
                    ? uploadedPhotos.length > 0
                      ? `Kirim Otomatis Komplain + ${uploadedPhotos.length} Foto ke CS`
                      : 'Kirim Otomatis Komplain ke CS'
                    : 'Kirim Otomatis ke Customer Service'}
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
                  <span>Jl. Jend. Sudirman No. 88, Wonogiri</span>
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
                Laporan produk tidak sesuai, kemasan bocor, atau sikap pelayanan kasir langsung diprioritaskan Manager Cabang untuk penggantian menu atau solusi terbaik maksimal 1×24 jam.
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

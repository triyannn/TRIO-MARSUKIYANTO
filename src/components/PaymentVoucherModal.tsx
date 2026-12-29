import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChefHat,
  Copy,
  CreditCard,
  Loader2,
  MessageCircle,
  Printer,
  QrCode,
  ShieldCheck,
  Store,
  Wallet,
  X,
} from 'lucide-react';
import { OUTLETS, RICE_OPTIONS, type RiceOptionId } from '../data/menuData';
import {
  CUSTOMER_NAME_INVALID_REGEX,
  CUSTOMER_PHONE_INVALID_REGEX,
  isEmailInputComplete,
  validateCustomerName,
  validateCustomerPhone,
  validateDeliveryAddress,
  validateRequiredCustomerEmail,
} from '../utils/feedbackLogic';
import {
  buildWhatsAppOrderUrl,
  calculateCartTotals,
  formatRupiah,
  generateVoucherCode,
  type CartItem,
  type FulfillmentType,
  type PaymentMethod,
  type VoucherRecord,
} from '../utils/orderLogic';
import { generatePaymentRef } from '../utils/qrisBuilder';
import { BarcodeSvg } from './BarcodeSvg';
import { QrisPaymentCard } from './QrisPaymentCard';

interface PaymentVoucherModalProps {
  open: boolean;
  items: CartItem[];
  fulfillment: FulfillmentType;
  selectedOutletId: string;
  riceOption: RiceOptionId;
  onChangeRiceOption: (riceId: RiceOptionId) => void;
  onClose: () => void;
  onVoucherCreated: (voucher: VoucherRecord) => void;
}

const EWALLET_PROVIDERS = [
  { id: 'gopay', label: 'GoPay', color: 'text-[#00AA13]' },
  { id: 'ovo', label: 'OVO', color: 'text-[#4C3494]' },
  { id: 'dana', label: 'DANA', color: 'text-[#118EEA]' },
  { id: 'shopeepay', label: 'ShopeePay', color: 'text-[#EE4D2D]' },
];

const VA_BANKS = [
  { id: 'bca', label: 'BCA Virtual Account', prefix: '88010' },
  { id: 'mandiri', label: 'Mandiri VA', prefix: '89508' },
  { id: 'bri', label: 'BRI BRIVA', prefix: '12880' },
  { id: 'bni', label: 'BNI VA', prefix: '88080' },
];

export const PaymentVoucherModal: React.FC<PaymentVoucherModalProps> = ({
  open,
  items,
  fulfillment,
  selectedOutletId,
  riceOption,
  onChangeRiceOption,
  onClose,
  onVoucherCreated,
}) => {
  const [step, setStep] = useState<'form' | 'gateway' | 'voucher'>('form');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [outletId, setOutletId] = useState(selectedOutletId);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('qris');
  const [ewalletApp, setEwalletApp] = useState('gopay');
  const [vaBank, setVaBank] = useState('bca');
  const [copiedVa, setCopiedVa] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [orderRef, setOrderRef] = useState(() => generatePaymentRef());
  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [addressError, setAddressError] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [createdVoucher, setCreatedVoucher] = useState<VoucherRecord | null>(
    null
  );

  useEffect(() => {
    setOutletId(selectedOutletId);
  }, [selectedOutletId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setStep('form');
        setErrorMsg('');
        setVerifying(false);
        setCreatedVoucher(null);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const { subtotal, serviceFee, riceUpgradeFee, total, itemCount } =
    calculateCartTotals(items, fulfillment, riceOption);
  const selectedRiceObj =
    RICE_OPTIONS.find((r) => r.id === riceOption) ?? RICE_OPTIONS[0];
  const activeOutlet =
    OUTLETS.find((o) => o.id === outletId) ?? OUTLETS[0];

  const activeBankObj = VA_BANKS.find((b) => b.id === vaBank) ?? VA_BANKS[0];
  const virtualAccountNumber = '083821846574';

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (CUSTOMER_NAME_INVALID_REGEX.test(raw)) {
      setNameError('Nama pemesan hanya boleh berisi huruf dan simbol (tanpa angka).');
      setCustomerName(raw.replace(/\d+/g, ''));
      return;
    }
    setCustomerName(raw);
    if (nameError) {
      setNameError(validateCustomerName(raw) ?? '');
    }
    if (errorMsg) setErrorMsg('');
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (CUSTOMER_PHONE_INVALID_REGEX.test(raw)) {
      setPhoneError('Nomor WhatsApp / telepon hanya boleh berisi angka (0–9).');
      setCustomerPhone(raw.replace(/\D+/g, '').slice(0, 15));
      return;
    }
    if (raw.length > 15) {
      setPhoneError('Nomor WhatsApp / telepon maksimal 15 digit angka.');
      setCustomerPhone(raw.slice(0, 15));
      return;
    }
    setCustomerPhone(raw);
    if (phoneError) {
      setPhoneError(validateCustomerPhone(raw) ?? '');
    }
    if (errorMsg) setErrorMsg('');
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setCustomerEmail(raw);
    if (!raw.trim()) {
      setEmailError('');
      setEmailTouched(false);
    } else if (isEmailInputComplete(raw)) {
      // Baru cek validasi setelah email/gmail terisi lengkap beserta domainnya
      setEmailTouched(true);
      setEmailError(validateRequiredCustomerEmail(raw) ?? '');
    } else if (emailTouched) {
      // Jika pengguna menghapus/mengedit ulang menjadi belum lengkap, tunggu hingga selesai lagi
      setEmailError('');
      setEmailTouched(false);
    }
    if (errorMsg) setErrorMsg('');
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const raw = e.target.value;
    setDeliveryAddress(raw);
    if (addressError) {
      setAddressError(validateDeliveryAddress(raw) ?? '');
    }
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      setErrorMsg('Keranjang masih kosong. Tambahkan menu terlebih dahulu.');
      return;
    }

    const nErr = validateCustomerName(customerName);
    const pErr = validateCustomerPhone(customerPhone);
    const eErr = validateRequiredCustomerEmail(customerEmail);
    const aErr =
      fulfillment === 'delivery'
        ? validateDeliveryAddress(deliveryAddress)
        : null;

    setNameError(nErr ?? '');
    setPhoneError(pErr ?? '');
    setEmailTouched(true);
    setEmailError(eErr ?? '');
    setAddressError(aErr ?? '');

    if (nErr || pErr || eErr || aErr) {
      setErrorMsg(
        'Mohon periksa kembali kolom yang ditandai merah sebelum melanjutkan pembayaran.'
      );
      return;
    }

    setErrorMsg('');
    setOrderRef(generatePaymentRef(new Date()));

    if (paymentMethod === 'kasir') {
      finalizeVoucher('BAYAR_DI_KASIR');
    } else {
      setStep('gateway');
    }
  };

  const finalizeVoucher = (status: 'LUNAS' | 'BAYAR_DI_KASIR') => {
    const voucher: VoucherRecord = {
      voucherCode: generateVoucherCode(new Date()),
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim(),
      deliveryAddress:
        fulfillment === 'delivery' ? deliveryAddress.trim() : undefined,
      outletId: activeOutlet.id,
      outletName: activeOutlet.name,
      fulfillment,
      riceOption: selectedRiceObj.id,
      riceOptionLabel: selectedRiceObj.name,
      riceUpgradeFee,
      paymentMethod,
      paymentStatus: status,
      items: [...items],
      subtotal,
      serviceFee,
      total,
      redeemed: false,
    };
    setCreatedVoucher(voucher);
    onVoucherCreated(voucher);
    setStep('voucher');
  };

  const handleVerifyGatewayPayment = () => {
    if (verifying) return;
    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      finalizeVoucher('LUNAS');
    }, 500);
  };

  const handleCopyVa = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(virtualAccountNumber);
      setCopiedVa(true);
      window.setTimeout(() => setCopiedVa(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  const resetAndClose = () => {
    setStep('form');
    setNameError('');
    setPhoneError('');
    setEmailError('');
    setEmailTouched(false);
    setAddressError('');
    setErrorMsg('');
    setVerifying(false);
    setCreatedVoucher(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1E1915]/55 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
    >
      <div className="bg-white w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl border border-[#E8DFD1] max-h-[92dvh] flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E8DFD1] flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#166534]">
              Kasir &amp; Pembayaran Resmi Geprek Aja
            </p>
            <h2
              id="payment-modal-title"
              className="font-display text-lg font-bold text-[#1E1915]"
            >
              {step === 'form' && 'Konfirmasi Pesanan & Metode Bayar'}
              {step === 'gateway' &&
                (paymentMethod === 'qris'
                  ? 'Scan QRIS Standar Nasional'
                  : paymentMethod === 'ewallet'
                    ? 'Pembayaran E-Wallet Instan'
                    : 'Transfer Virtual Account')}
              {step === 'voucher' && 'Pesanan Dikonfirmasi · Bukti Ambil Kasir'}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Tutup jendela pembayaran"
            className="w-10 h-10 inline-flex items-center justify-center rounded-xl text-[#5B5149] hover:bg-[#FAF7F2] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-5">
          {step === 'form' && (
            <form onSubmit={handleSubmitForm} noValidate className="space-y-4">
              {errorMsg && (
                <div
                  role="alert"
                  data-testid="checkout-form-error"
                  className="bg-[#FEF2F2] border border-[#FECACA] text-[#C81E1E] text-xs font-semibold px-3.5 py-2.5 rounded-xl flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Compact Real-Order Summary Strip */}
              <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl p-3.5 space-y-1.5 text-xs">
                <div className="flex items-center justify-between font-semibold text-[#1E1915]">
                  <span>Ringkasan ({itemCount} item · {selectedRiceObj.shortLabel})</span>
                  <span className="font-mono tabular-nums">
                    {formatRupiah(total)}
                  </span>
                </div>
                <p className="text-[#5B5149] truncate">
                  {items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                </p>
              </div>

              <fieldset>
                <legend className="text-sm font-semibold text-[#1E1915] mb-2">
                  Nasi Pendamping
                </legend>
                <div className="text-left p-2.5 rounded-xl border border-[#EA580C]/40 bg-[#FFF7ED] flex items-center gap-3">
                  <img
                    src={selectedRiceObj.imagePath}
                    alt={selectedRiceObj.name}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-lg object-cover shrink-0 border border-[#E8DFD1]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                      <span className="text-xs font-bold text-[#1E1915]">
                        {selectedRiceObj.name}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-[#166534] tabular-nums shrink-0">
                        Standar Gratis
                      </span>
                    </div>
                    <p className="text-[11px] text-[#5B5149] mt-0.5 leading-snug">
                      {selectedRiceObj.tagline}
                    </p>
                  </div>
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-sm font-semibold text-[#1E1915] mb-1"
                >
                  Nama Pemesan <span className="text-[#C81E1E]">*</span>
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  autoComplete="name"
                  value={customerName}
                  onChange={handleNameChange}
                  onBlur={() => {
                    if (customerName.trim()) {
                      setNameError(validateCustomerName(customerName) ?? '');
                    }
                  }}
                  aria-invalid={Boolean(nameError)}
                  aria-describedby={nameError ? 'checkout-name-error' : 'checkout-name-hint'}
                  placeholder="Contoh: Budi Santoso"
                  className={`w-full px-3.5 py-2.5 text-sm border rounded-xl focus:outline-none ${
                    nameError
                      ? 'border-red-600 focus:border-red-600 bg-red-50/40 text-red-900'
                      : 'border-[#E8DFD1] focus:border-[#1E1915]'
                  }`}
                />
                {nameError ? (
                  <p
                    id="checkout-name-error"
                    role="alert"
                    data-testid="checkout-name-error"
                    className="text-xs font-semibold text-red-600 mt-1.5 flex items-center gap-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{nameError}</span>
                  </p>
                ) : (
                  <p id="checkout-name-hint" className="text-[11px] text-[#5B5149] mt-1">
                    Hanya huruf dan simbol (tanpa angka).
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-sm font-semibold text-[#1E1915] mb-1"
                >
                  Nomor WhatsApp Aktif <span className="text-[#C81E1E]">*</span>
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={15}
                  value={customerPhone}
                  onChange={handlePhoneChange}
                  onBlur={() => {
                    if (customerPhone.trim()) {
                      setPhoneError(validateCustomerPhone(customerPhone) ?? '');
                    }
                  }}
                  aria-invalid={Boolean(phoneError)}
                  aria-describedby={phoneError ? 'checkout-phone-error' : 'checkout-phone-hint'}
                  placeholder="081234567890"
                  className={`w-full px-3.5 py-2.5 text-sm font-mono border rounded-xl focus:outline-none ${
                    phoneError
                      ? 'border-red-600 focus:border-red-600 bg-red-50/40 text-red-900'
                      : 'border-[#E8DFD1] focus:border-[#1E1915]'
                  }`}
                />
                {phoneError ? (
                  <p
                    id="checkout-phone-error"
                    role="alert"
                    data-testid="checkout-phone-error"
                    className="text-xs font-semibold text-red-600 mt-1.5 flex items-center gap-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{phoneError}</span>
                  </p>
                ) : (
                  <p id="checkout-phone-hint" className="text-[11px] text-[#5B5149] mt-1">
                    Hanya angka 0–9, diawali 0 atau 62 (9–15 digit).
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-sm font-semibold text-[#1E1915] mb-1"
                >
                  Alamat Email Aktif <span className="text-[#C81E1E]">*</span>
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  autoComplete="email"
                  value={customerEmail}
                  onChange={handleEmailChange}
                  onBlur={() => {
                    if (customerEmail.trim()) {
                      setEmailTouched(true);
                      setEmailError(validateRequiredCustomerEmail(customerEmail) ?? '');
                    }
                  }}
                  aria-invalid={Boolean(emailError)}
                  aria-describedby={emailError ? 'checkout-email-error' : 'checkout-email-hint'}
                  placeholder="Contoh: budi@gmail.com"
                  className={`w-full px-3.5 py-2.5 text-sm border rounded-xl focus:outline-none ${
                    emailError
                      ? 'border-red-600 focus:border-red-600 bg-red-50/40 text-red-900'
                      : emailTouched && customerEmail.trim() && !emailError
                        ? 'border-[#166534] focus:border-[#166534] bg-[#ECFDF5]/40 text-[#14532D]'
                        : 'border-[#E8DFD1] focus:border-[#1E1915]'
                  }`}
                />
                {emailError ? (
                  <p
                    id="checkout-email-error"
                    role="alert"
                    data-testid="checkout-email-error"
                    className="text-xs font-semibold text-red-600 mt-1.5 flex items-center gap-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{emailError}</span>
                  </p>
                ) : emailTouched && customerEmail.trim() ? (
                  <p
                    id="checkout-email-hint"
                    data-testid="checkout-email-valid"
                    className="text-xs font-semibold text-[#166534] mt-1.5 flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Domain email valid dan terdeteksi lengkap.</span>
                  </p>
                ) : (
                  <p id="checkout-email-hint" className="text-[11px] text-[#5B5149] mt-1">
                    Isi email lengkap beserta domain aktif (mis. @gmail.com). Domain Yahoo tidak didukung.
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-outlet"
                  className="block text-sm font-semibold text-[#1E1915] mb-1"
                >
                  Outlet Penukaran / Dapur
                </label>
                <select
                  id="checkout-outlet"
                  value={outletId}
                  onChange={(e) => setOutletId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl bg-white focus:outline-none focus:border-[#1E1915]"
                >
                  {OUTLETS.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name} ({o.district})
                    </option>
                  ))}
                </select>
              </div>

              {fulfillment === 'delivery' && (
                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-sm font-semibold text-[#1E1915] mb-1"
                  >
                    Alamat Lengkap Pengantaran <span className="text-[#C81E1E]">*</span>
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    value={deliveryAddress}
                    onChange={handleAddressChange}
                    onBlur={() => {
                      if (deliveryAddress.trim()) {
                        setAddressError(validateDeliveryAddress(deliveryAddress) ?? '');
                      }
                    }}
                    aria-invalid={Boolean(addressError)}
                    aria-describedby={addressError ? 'checkout-address-error' : undefined}
                    placeholder="Jalan, nomor rumah, dan patokan terdekat"
                    className={`w-full px-3.5 py-2.5 text-sm border rounded-xl focus:outline-none ${
                      addressError
                        ? 'border-red-600 focus:border-red-600 bg-red-50/40 text-red-900'
                        : 'border-[#E8DFD1] focus:border-[#1E1915]'
                    }`}
                  />
                  {addressError && (
                    <p
                      id="checkout-address-error"
                      role="alert"
                      data-testid="checkout-address-error"
                      className="text-xs font-semibold text-red-600 mt-1.5 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{addressError}</span>
                    </p>
                  )}
                </div>
              )}

              <fieldset>
                <legend className="text-sm font-semibold text-[#1E1915] mb-2">
                  Pilih Metode Pembayaran
                </legend>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    {
                      id: 'qris',
                      title: 'QRIS Instan (Standar Nasional · Semua E-Wallet & Bank)',
                      desc: 'Scan QR dinamis nominal otomatis + terbit Kode Pesanan Lunas',
                      icon: QrCode,
                    },
                    {
                      id: 'ewallet',
                      title: 'E-Wallet Langsung (GoPay / OVO / DANA / ShopeePay)',
                      desc: 'Kirim tagihan langsung ke aplikasi dompet digital Anda',
                      icon: Wallet,
                    },
                    {
                      id: 'va_bank',
                      title: 'Virtual Account (BCA / Mandiri / BRI / BNI)',
                      desc: 'Nomor VA otomatis terverifikasi sebelum dapur memasak',
                      icon: CreditCard,
                    },
                    {
                      id: 'kasir',
                      title: 'Bayar Tunai di Kasir Outlet',
                      desc: 'Buat kode booking barcode lalu bayar saat ambil di outlet',
                      icon: Store,
                    },
                  ].map((m) => {
                    const Icon = m.icon;
                    const active = paymentMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id as PaymentMethod)}
                        aria-pressed={active}
                        className={`w-full text-left px-3.5 py-3 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer ${
                          active
                            ? 'border-[#C81E1E] bg-[#FEF2F2]'
                            : 'border-[#E8DFD1] hover:border-[#D8CBB8]'
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 mt-0.5 shrink-0 ${
                            active ? 'text-[#C81E1E]' : 'text-[#5B5149]'
                          }`}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#1E1915]">
                            {m.title}
                          </div>
                          <div className="text-xs text-[#5B5149]">{m.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="pt-3 border-t border-[#E8DFD1] flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs text-[#5B5149] block">
                    Total Tagihan
                  </span>
                  <span className="font-mono text-lg font-bold text-[#1E1915] tabular-nums">
                    {formatRupiah(total)}
                  </span>
                </div>
                <button
                  type="submit"
                  className="bg-[#C81E1E] hover:bg-[#991B1B] text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors cursor-pointer"
                >
                  {paymentMethod === 'kasir'
                    ? 'Buat Kode Pesanan Kasir'
                    : 'Lanjut Bayar Digital'}
                </button>
              </div>
            </form>
          )}

          {step === 'gateway' && (
            <div className="space-y-4">
              {paymentMethod === 'qris' && (
                <QrisPaymentCard
                  outletName={activeOutlet.name}
                  amount={total}
                  orderRef={orderRef}
                />
              )}

              {paymentMethod === 'ewallet' && (
                <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl p-4 sm:p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[#5B5149]">
                        Tagihan E-Wallet · Ref {orderRef}
                      </p>
                      <p className="font-mono text-2xl font-bold text-[#1E1915] tabular-nums">
                        {formatRupiah(total)}
                      </p>
                    </div>
                    <Wallet className="w-7 h-7 text-[#EA580C]" aria-hidden="true" />
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#1E1915] mb-2">
                      Pilih Aplikasi E-Wallet
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {EWALLET_PROVIDERS.map((ew) => {
                        const selected = ewalletApp === ew.id;
                        return (
                          <button
                            key={ew.id}
                            type="button"
                            onClick={() => setEwalletApp(ew.id)}
                            aria-pressed={selected}
                            className={`px-3 py-2.5 rounded-xl border text-left text-sm font-bold transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#1E1915] bg-white shadow-xs'
                                : 'border-[#E8DFD1] bg-white/70 hover:bg-white'
                            } ${ew.color}`}
                          >
                            {ew.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-white border border-[#E8DFD1] rounded-xl p-3 text-xs text-[#5B5149] space-y-1">
                    <p className="font-semibold text-[#1E1915]">
                      Tujuan Transfer: 0838-2184-6574 (a.n. GEPREK AJA)
                    </p>
                    <p>
                      Kirim nominal {formatRupiah(total)} via {EWALLET_PROVIDERS.find((e) => e.id === ewalletApp)?.label} ke 0838-2184-6574 atau gunakan nomor akun Anda ({customerPhone}) lalu klik konfirmasi.
                    </p>
                  </div>
                </div>
              )}

              {paymentMethod === 'va_bank' && (
                <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl p-4 sm:p-5 space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[#1E1915] mb-2">
                      Pilih Bank Penerbit Virtual Account
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {VA_BANKS.map((bank) => {
                        const selected = vaBank === bank.id;
                        return (
                          <button
                            key={bank.id}
                            type="button"
                            onClick={() => setVaBank(bank.id)}
                            aria-pressed={selected}
                            className={`px-3 py-2 rounded-xl border text-left text-xs font-bold transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#1E1915] bg-white text-[#1E1915]'
                                : 'border-[#E8DFD1] bg-white/70 text-[#5B5149] hover:bg-white'
                            }`}
                          >
                            {bank.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-white border border-[#E8DFD1] rounded-xl p-3.5 space-y-2">
                    <span className="text-xs text-[#5B5149] block">
                      Nomor {activeBankObj.label} (a.n. GEPREK AJA)
                    </span>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        data-testid="va-account-number"
                        className="font-mono text-base sm:text-lg font-bold text-[#1E1915] tracking-wider tabular-nums break-all"
                      >
                        {virtualAccountNumber}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyVa}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E8DFD1] hover:border-[#1E1915] text-xs font-semibold text-[#1E1915] shrink-0 cursor-pointer"
                      >
                        {copiedVa ? (
                          <Check className="w-3.5 h-3.5 text-[#166534]" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-[#5B5149]" aria-hidden="true" />
                        )}
                        <span>{copiedVa ? 'Tersalin' : 'Salin VA'}</span>
                      </button>
                    </div>
                    <p className="text-[11px] text-[#166534] font-medium">
                      Nomor Virtual Account resmi seluruh bank (BCA / Mandiri / BRI / BNI) tetap menggunakan nomor 083821846574.
                    </p>
                    <div className="pt-2 border-t border-[#F5EFE6] flex justify-between text-xs">
                      <span className="text-[#5B5149]">Total Transfer</span>
                      <span className="font-mono font-bold text-[#1E1915] tabular-nums">
                        {formatRupiah(total)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col-reverse sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  disabled={verifying}
                  className="sm:w-1/3 border border-[#E8DFD1] hover:border-[#1E1915] text-[#1E1915] font-semibold text-sm py-3 px-4 rounded-xl cursor-pointer disabled:opacity-50"
                >
                  Ubah Metode
                </button>
                <button
                  type="button"
                  onClick={handleVerifyGatewayPayment}
                  disabled={verifying}
                  className="sm:w-2/3 bg-[#166534] hover:bg-[#14532D] text-white font-semibold text-sm py-3 px-4 rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                >
                  {verifying ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Memverifikasi Pembayaran...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                      <span>Konfirmasi Pembayaran &amp; Buat Kode Pesanan</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {step === 'voucher' && createdVoucher && (
            <div className="space-y-4">
              {/* Live Kitchen Order Status Progress */}
              <div className="bg-[#ECFDF5] border border-[#BBF7D0] rounded-xl px-4 py-3 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <ChefHat className="w-4 h-4 text-[#166534] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-[#166534]">
                      Pesanan Masuk ke Antrean Dapur ({activeOutlet.name})
                    </p>
                    <p className="text-[#14532D]">
                      Estimasi siap dalam ~{activeOutlet.prepMinutes} menit
                    </p>
                  </div>
                </div>
              </div>

              <div
                id="printable-voucher"
                className="border border-[#E8DFD1] rounded-2xl p-5 bg-[#FAF7F2] space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-base font-bold text-[#1E1915]">
                      Geprek Aja · Bukti Pesanan &amp; Kode Ambil
                    </p>
                    <p className="text-xs text-[#5B5149]">
                      {createdVoucher.outletName}
                    </p>
                  </div>
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                      createdVoucher.paymentStatus === 'LUNAS'
                        ? 'text-[#166534]'
                        : 'text-[#EA580C]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {createdVoucher.paymentStatus === 'LUNAS'
                        ? 'LUNAS · Siap Tukar'
                        : 'Bayar di Kasir'}
                    </span>
                  </div>
                </div>

                <BarcodeSvg value={createdVoucher.voucherCode} />

                <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-3 text-xs bg-white border border-[#E8DFD1] rounded-xl p-3">
                  <div className="min-w-0">
                    <span className="text-[#5B5149] block">Pemesan</span>
                    <span className="font-semibold text-[#1E1915] break-words">
                      {createdVoucher.customerName}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-[#5B5149] block">No. WhatsApp</span>
                    <span className="font-mono font-semibold text-[#1E1915] tabular-nums break-all">
                      {createdVoucher.customerPhone}
                    </span>
                  </div>
                  {createdVoucher.customerEmail && (
                    <div className="min-w-0 col-span-full pt-2 border-t border-[#F5EFE6]">
                      <span className="text-[#5B5149] block">Email</span>
                      <span className="font-semibold text-[#1E1915] break-all">
                        {createdVoucher.customerEmail}
                      </span>
                    </div>
                  )}
                  <div className="min-w-0 col-span-full pt-2 border-t border-[#F5EFE6]">
                    <span className="text-[#5B5149] block">Pilihan Nasi Pendamping</span>
                    <span className="font-semibold text-[#166534]">
                      {createdVoucher.riceOptionLabel}
                      {createdVoucher.riceUpgradeFee > 0
                        ? ` (+${formatRupiah(createdVoucher.riceUpgradeFee)})`
                        : ' (Standar · Gratis)'}
                    </span>
                  </div>
                </div>

                <div className="bg-white border border-[#E8DFD1] rounded-xl p-3 space-y-2">
                  <p className="text-xs font-semibold text-[#5B5149]">
                    Rincian Pesanan
                  </p>
                  <ul className="divide-y divide-[#F5EFE6] text-xs">
                    {createdVoucher.items.map((item) => (
                      <li
                        key={item.cartKey}
                        className="py-1.5 flex items-start justify-between gap-2"
                      >
                        <div>
                          <span className="font-semibold text-[#1E1915]">
                            {item.quantity}x {item.name}
                          </span>
                          <span className="block text-[#5B5149]">
                            {[item.spiceLabel, item.optionChoice, ...item.addOnNames]
                              .filter(Boolean)
                              .join(' · ')}
                          </span>
                        </div>
                        <span className="font-mono font-semibold text-[#1E1915] tabular-nums">
                          {formatRupiah(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {createdVoucher.riceUpgradeFee > 0 && (
                    <div className="pt-1.5 border-t border-[#F5EFE6] flex justify-between text-xs text-[#166534]">
                      <span>Pilihan Nasi: {createdVoucher.riceOptionLabel}</span>
                      <span className="font-mono font-semibold tabular-nums">
                        +{formatRupiah(createdVoucher.riceUpgradeFee)}
                      </span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-[#E8DFD1] flex justify-between text-sm font-bold text-[#1E1915]">
                    <span>Total Dibayar</span>
                    <span className="font-mono tabular-nums">
                      {formatRupiah(createdVoucher.total)}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#5B5149] text-center">
                  Tunjukkan kode pesanan ini kepada kasir {createdVoucher.outletName} untuk verifikasi dan pengambilan pesanan.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="border border-[#E8DFD1] hover:border-[#1E1915] bg-white text-[#1E1915] font-semibold text-sm py-2.5 px-4 rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>Cetak / Simpan PDF</span>
                </button>
                <a
                  href={buildWhatsAppOrderUrl({
                    phone: activeOutlet.whatsapp,
                    items: createdVoucher.items,
                    total: createdVoucher.total,
                    customerName: createdVoucher.customerName,
                    customerEmail: createdVoucher.customerEmail,
                    outletName: createdVoucher.outletName,
                    voucherCode: createdVoucher.voucherCode,
                    riceLabel: `${createdVoucher.riceOptionLabel}${createdVoucher.riceUpgradeFee > 0 ? ` (+${formatRupiah(createdVoucher.riceUpgradeFee)})` : ''}`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#166534] hover:bg-[#14532D] text-white font-semibold text-sm py-2.5 px-4 rounded-xl inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Kirim Bukti Pesanan ke WA</span>
                </a>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full bg-[#1E1915] hover:bg-[#3A3028] text-white font-semibold text-sm py-2.5 px-4 rounded-xl cursor-pointer"
              >
                Selesai &amp; Kembali ke Menu
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

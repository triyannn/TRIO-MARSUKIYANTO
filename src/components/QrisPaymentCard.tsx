import React, { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Download,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { formatRupiah } from '../utils/orderLogic';
import {
  REAL_QRIS_IMAGE_PATH,
  REAL_QRIS_MERCHANT,
  REAL_QRIS_NMID,
  REAL_QRIS_PAYMENT_PHONE,
  REAL_QRIS_PAYMENT_WA,
} from '../utils/qrisBuilder';

interface QrisPaymentCardProps {
  outletName: string;
  amount: number;
  orderRef: string;
  nmid?: string;
}

const SUPPORTED_WALLETS = [
  { name: 'GoPay', color: 'text-[#00AA13]' },
  { name: 'OVO', color: 'text-[#4C3494]' },
  { name: 'DANA', color: 'text-[#118EEA]' },
  { name: 'ShopeePay', color: 'text-[#EE4D2D]' },
  { name: 'BCA Mobile', color: 'text-[#005E9B]' },
  { name: 'Livin Mandiri', color: 'text-[#003D79]' },
  { name: 'BRImo', color: 'text-[#00529C]' },
];

export const QrisPaymentCard: React.FC<QrisPaymentCardProps> = ({
  outletName,
  amount,
  orderRef,
  nmid = REAL_QRIS_NMID,
}) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(15 * 60);
  const [copiedNominal, setCopiedNominal] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    setSecondsLeft(15 * 60);
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [orderRef]);

  const minutesStr = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secsStr = String(secondsLeft % 60).padStart(2, '0');

  const handleCopyNominal = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(String(Math.round(amount)));
      setCopiedNominal(true);
      window.setTimeout(() => setCopiedNominal(false), 1800);
    } catch {
      // Ignore clipboard permissions
    }
  };

  const handleCopyPhone = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText('083821846574');
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      // Ignore clipboard permissions
    }
  };

  const handleDownloadQr = () => {
    const link = document.createElement('a');
    link.href = REAL_QRIS_IMAGE_PATH;
    link.download = `QRIS-Resmi-GeprekAja-${orderRef}.jpeg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const waProofUrl = `https://wa.me/${REAL_QRIS_PAYMENT_WA}?text=${encodeURIComponent(
    `Halo Geprek Aja (${outletName}), saya sudah melakukan pembayaran QRIS.\nRef: ${orderRef}\nNominal: ${formatRupiah(amount)}\nBerikut bukti pembayarannya.`
  )}`;

  return (
    <div className="bg-white border border-[#D8CBB8] rounded-2xl overflow-hidden text-left shadow-xs">
      {/* Header Strip */}
      <div className="relative bg-white border-b border-[#E8DFD1] px-4 py-3 flex items-center justify-between gap-2 overflow-hidden">
        <div className="min-w-0">
          <p className="font-display text-sm font-extrabold text-[#1E1915] truncate">
            QRIS Resmi {REAL_QRIS_MERCHANT}
          </p>
          <p className="text-[11px] font-mono text-[#5B5149] truncate">
            NMID: {nmid} · Terminal A01 · {outletName}
          </p>
        </div>

        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#D91A2A] shrink-0">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="tabular-nums">
            {minutesStr}:{secsStr}
          </span>
        </span>
      </div>

      {/* Uploaded Authentic QRIS Standee Poster */}
      <div className="px-4 py-3.5 flex flex-col items-center bg-[#FAF7F2]/60">
        <div className="w-full max-w-[290px] bg-white rounded-2xl border border-[#D8CBB8] p-2 shadow-xs overflow-hidden">
          <img
            src={REAL_QRIS_IMAGE_PATH}
            alt={`QRIS Resmi ${REAL_QRIS_MERCHANT} NMID ${nmid} untuk pembayaran ke ${REAL_QRIS_PAYMENT_PHONE}`}
            referrerPolicy="no-referrer"
            className="w-full h-auto rounded-xl object-contain block"
          />
          <div className="mt-2 pt-2 border-t border-[#F5EFE6] px-1 flex items-center justify-between text-[10px] font-mono text-[#5B5149]">
            <span>REF: {orderRef}</span>
            <span className="font-semibold text-[#166534]">QRIS Asli Geprek Aja</span>
          </div>
        </div>

        {/* Payment Phone Number Destination (0838-2184-6574) */}
        <div className="mt-3 w-full bg-[#ECFDF5] border border-[#BBF7D0] rounded-xl px-3.5 py-2.5 space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#166534]">
            <span>Tujuan Pembayaran &amp; Konfirmasi</span>
            <span className="whitespace-nowrap">a.n. {REAL_QRIS_MERCHANT}</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-sm font-extrabold text-[#1E1915] tabular-nums whitespace-nowrap">
              <Phone className="w-3.5 h-3.5 text-[#166534] shrink-0" aria-hidden="true" />
              <span>{REAL_QRIS_PAYMENT_PHONE}</span>
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#BBF7D0] hover:border-[#166534] text-xs font-semibold text-[#166534] cursor-pointer whitespace-nowrap"
              >
                {copiedPhone ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copiedPhone ? 'Tersalin' : 'Salin No.'}</span>
              </button>
              <a
                href={waProofUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#166534] hover:bg-[#14532D] text-xs font-semibold text-white whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kirim Bukti</span>
              </a>
            </div>
          </div>
        </div>

        {/* Exact Nominal Display & Actions */}
        <div className="mt-2.5 w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <span className="block text-[11px] text-[#5B5149]">
              Total Tagihan QRIS
            </span>
            <span className="font-mono text-lg font-extrabold text-[#1E1915] tabular-nums whitespace-nowrap">
              {formatRupiah(amount)}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleCopyNominal}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#E8DFD1] hover:border-[#1E1915] text-xs font-semibold text-[#1E1915] cursor-pointer"
            >
              {copiedNominal ? (
                <Check className="w-3.5 h-3.5 text-[#166534]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#5B5149]" aria-hidden="true" />
              )}
              <span>{copiedNominal ? 'Tersalin' : 'Salin Nominal'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadQr}
              aria-label="Unduh gambar QRIS resmi"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#E8DFD1] hover:border-[#C81E1E] text-xs font-semibold text-[#C81E1E] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Simpan QRIS</span>
            </button>
          </div>
        </div>
      </div>

      {/* Supported Wallets & Banks Strip */}
      <div className="bg-[#FAF7F2] border-t border-[#E8DFD1] px-4 py-2.5 space-y-1.5">
        <div className="flex items-center justify-between text-[11px] text-[#5B5149]">
          <span className="inline-flex items-center gap-1 font-semibold text-[#166534]">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Satu QRIS Untuk Semua E-Wallet &amp; Mobile Banking</span>
          </span>
          <span>Bisa scan dari galeri</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold">
          {SUPPORTED_WALLETS.map((w) => (
            <span key={w.name} className={w.color}>
              {w.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

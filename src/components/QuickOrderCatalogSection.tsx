import React, { useMemo, useState } from 'react';
import { MessageCircle, ShoppingBag, Zap } from 'lucide-react';
import { MENU_ITEMS, PLATFORM_LINKS, SPICE_LEVELS } from '../data/menuData';
import { CUSTOMER_NAME_INVALID_REGEX } from '../utils/feedbackLogic';
import {
  buildCartKey,
  buildWhatsAppOrderUrl,
  calculateItemUnitPrice,
  formatRupiah,
  type CartItem,
} from '../utils/orderLogic';

interface QuickOrderCatalogSectionProps {
  onAddToCart: (item: CartItem) => void;
}

export const QuickOrderCatalogSection: React.FC<QuickOrderCatalogSectionProps> = ({
  onAddToCart,
}) => {
  const [selectedMenuId, setSelectedMenuId] = useState<string>(MENU_ITEMS[0].id);
  const [qty, setQty] = useState<number>(1);
  const [spiceLevel, setSpiceLevel] = useState<0 | 1 | 2 | 3 | 4 | 5>(2);
  const [customerName, setCustomerName] = useState<string>('');
  const [nameError, setNameError] = useState<string>('');
  const [note, setNote] = useState<string>('');

  const selectedItem = useMemo(
    () => MENU_ITEMS.find((m) => m.id === selectedMenuId) ?? MENU_ITEMS[0],
    [selectedMenuId]
  );

  const supportsSpice = Boolean(selectedItem.isSpicyCustomizable) && selectedItem.category !== 'minuman';
  const effectiveSpice: CartItem['spiceLevel'] = supportsSpice ? spiceLevel : null;
  const spiceObj = supportsSpice
    ? SPICE_LEVELS.find((s) => s.level === spiceLevel)
    : undefined;

  const unitPrice = calculateItemUnitPrice(selectedItem.price, effectiveSpice, []);
  const totalPrice = unitPrice * qty;

  const quickCartItem: CartItem = {
    cartKey: buildCartKey(
      selectedItem.id,
      effectiveSpice,
      selectedItem.defaultCutOptions?.[0] ?? selectedItem.drinkTempOptions?.[0] ?? '',
      [],
      note.trim()
    ),
    menuId: selectedItem.id,
    name: selectedItem.name,
    basePrice: selectedItem.price,
    unitPrice,
    quantity: qty,
    spiceLevel: effectiveSpice,
    spiceLabel: spiceObj ? `Level ${spiceObj.level} · ${spiceObj.name}` : null,
    optionChoice:
      selectedItem.defaultCutOptions?.[0] ?? selectedItem.drinkTempOptions?.[0] ?? '',
    addOnIds: [],
    addOnNames: [],
    note: note.trim(),
  };

  const waUrl = buildWhatsAppOrderUrl({
    phone: PLATFORM_LINKS.whatsappMain,
    items: [quickCartItem],
    total: totalPrice,
    customerName: customerName.trim() || undefined,
  });

  return (
    <section
      id="pesan-cepat-katalog"
      aria-labelledby="quick-order-heading"
      className="w-full bg-white border border-[#E8DFD1] rounded-3xl p-5 sm:p-8 space-y-5 shadow-[0_6px_22px_rgba(30,25,21,0.03)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#F5EFE6] pb-4">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C81E1E]">
            <Zap className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Pesan Cepat Katalog</span>
          </p>
          <h2
            id="quick-order-heading"
            className="font-display text-xl sm:text-2xl font-extrabold text-[#1E1915]"
          >
            Formulir{' '}
            <span className="font-editorial italic text-[#EA580C]">
              Pesan Cepat
            </span>{' '}
            Langsung dari Katalog
          </h2>
          <p className="text-xs sm:text-sm text-[#5B5149]">
            Pilih menu favorit, atur porsi &amp; level pedas, lalu masukkan ke keranjang atau kirim langsung ke WhatsApp cabang Wonogiri.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="sm:col-span-2 lg:col-span-2">
          <label
            htmlFor="qo-menu"
            className="block text-xs font-semibold text-[#1E1915] mb-1.5"
          >
            Pilih Menu Geprek Aja
          </label>
          <select
            id="qo-menu"
            value={selectedMenuId}
            onChange={(e) => setSelectedMenuId(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl bg-white focus:outline-none focus:border-[#1E1915]"
          >
            {MENU_ITEMS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} — {formatRupiah(item.price)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="qo-qty"
            className="block text-xs font-semibold text-[#1E1915] mb-1.5"
          >
            Jumlah Porsi
          </label>
          <input
            id="qo-qty"
            type="number"
            min={1}
            max={99}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Math.min(99, Number(e.target.value) || 1)))}
            className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
          />
        </div>

        <div>
          <label
            htmlFor="qo-spice"
            className="block text-xs font-semibold text-[#1E1915] mb-1.5"
          >
            Level Sambal
          </label>
          <select
            id="qo-spice"
            disabled={!supportsSpice}
            value={spiceLevel}
            onChange={(e) => setSpiceLevel(Number(e.target.value) as 0 | 1 | 2 | 3 | 4 | 5)}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl bg-white disabled:bg-[#F5EFE6] disabled:text-[#786B5E] focus:outline-none focus:border-[#1E1915]"
          >
            {SPICE_LEVELS.map((lvl) => (
              <option key={lvl.level} value={lvl.level}>
                Lv.{lvl.level} · {lvl.name}
                {lvl.priceDelta > 0 ? ` (+${formatRupiah(lvl.priceDelta)})` : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-1 lg:col-span-2">
          <label
            htmlFor="qo-name"
            className="block text-xs font-semibold text-[#1E1915] mb-1.5"
          >
            Nama Pemesan (Opsional)
          </label>
          <input
            id="qo-name"
            type="text"
            value={customerName}
            onChange={(e) => {
              const raw = e.target.value;
              if (CUSTOMER_NAME_INVALID_REGEX.test(raw)) {
                setNameError('Nama pemesan hanya boleh huruf dan simbol (tanpa angka).');
                setCustomerName(raw.replace(/\d+/g, ''));
                return;
              }
              setNameError('');
              setCustomerName(raw);
            }}
            aria-invalid={Boolean(nameError)}
            placeholder="Contoh: Mas Budi"
            className={`w-full px-3.5 py-2.5 text-sm border rounded-xl focus:outline-none ${
              nameError
                ? 'border-red-600 focus:border-red-600 bg-red-50/40 text-red-900'
                : 'border-[#E8DFD1] focus:border-[#1E1915]'
            }`}
          />
          {nameError && (
            <p role="alert" className="text-[11px] font-semibold text-red-600 mt-1">
              {nameError}
            </p>
          )}
        </div>

        <div className="sm:col-span-1 lg:col-span-2">
          <label
            htmlFor="qo-note"
            className="block text-xs font-semibold text-[#1E1915] mb-1.5"
          >
            Catatan Pesanan (Opsional)
          </label>
          <input
            id="qo-note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Contoh: Sambal dipisah, tanpa timun"
            className="w-full px-3.5 py-2.5 text-sm border border-[#E8DFD1] rounded-xl focus:outline-none focus:border-[#1E1915]"
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#F5EFE6]">
        <div>
          <span className="block text-xs text-[#5B5149]">Estimasi Total Pesan Cepat</span>
          <span className="font-mono text-xl font-extrabold text-[#C81E1E] tabular-nums">
            {formatRupiah(totalPrice)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onAddToCart(quickCartItem)}
            className="inline-flex items-center justify-center gap-2 bg-[#C81E1E] hover:bg-[#991B1B] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-xl transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Tambah ke Keranjang</span>
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#166534] hover:bg-[#14532D] text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-xl transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Pesan Cepat WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};

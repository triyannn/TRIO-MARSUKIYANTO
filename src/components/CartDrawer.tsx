import React, { useEffect } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  MENU_ITEMS,
  PLATFORM_LINKS,
  RICE_OPTIONS,
  type RiceOptionId,
} from '../data/menuData';
import {
  buildCartKey,
  buildWhatsAppOrderUrl,
  calculateCartTotals,
  formatRupiah,
  type CartItem,
  type FulfillmentType,
} from '../utils/orderLogic';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  fulfillment: FulfillmentType;
  riceOption: RiceOptionId;
  onChangeFulfillment: (f: FulfillmentType) => void;
  onChangeRiceOption: (r: RiceOptionId) => void;
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onQuickAddDrink: (item: CartItem) => void;
  onProceedCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  fulfillment,
  riceOption,
  onChangeFulfillment,
  onChangeRiceOption,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onQuickAddDrink,
  onProceedCheckout,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const { subtotal, serviceFee, riceUpgradeFee, total, itemCount } =
    calculateCartTotals(items, fulfillment, riceOption);
  const selectedRiceObj =
    RICE_OPTIONS.find((r) => r.id === riceOption) ?? RICE_OPTIONS[0];

  const companionDrinks = MENU_ITEMS.filter((m) => m.category === 'minuman');
  const drinkIds = new Set(companionDrinks.map((d) => d.id));
  const hasDrink = items.some((i) => drinkIds.has(i.menuId));

  const quickAdd = (menuId: string) => {
    const found = MENU_ITEMS.find((m) => m.id === menuId);
    if (!found) return;
    const defaultOpt = found.drinkTempOptions?.[0] ?? '';
    onQuickAddDrink({
      cartKey: buildCartKey(found.id, null, defaultOpt, [], ''),
      menuId: found.id,
      name: found.name,
      basePrice: found.price,
      unitPrice: found.price,
      quantity: 1,
      spiceLevel: null,
      spiceLabel: null,
      optionChoice: defaultOpt,
      addOnIds: [],
      addOnNames: [],
      note: '',
    });
  };

  const whatsappDirectUrl = buildWhatsAppOrderUrl({
    phone: PLATFORM_LINKS.whatsappMain,
    items,
    total,
    riceLabel: `${selectedRiceObj.name}${riceUpgradeFee > 0 ? ` (+${formatRupiah(riceUpgradeFee)})` : ''}`,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1E1915]/55"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="bg-white w-full max-w-md h-full flex flex-col border-l border-[#E8DFD1]">
        <div className="px-5 py-4 border-b border-[#E8DFD1] flex items-center justify-between">
          <div>
            <h2
              id="cart-drawer-title"
              className="font-display text-lg font-bold text-[#1E1915]"
            >
              Keranjang Pesanan
            </h2>
            <p className="text-xs text-[#5B5149]">
              {itemCount} item dipilih
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="w-10 h-10 inline-flex items-center justify-center rounded-xl text-[#5B5149] hover:bg-[#FAF7F2] hover:text-[#1E1915] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {items.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#FAF7F2] border border-[#E8DFD1] mx-auto flex items-center justify-center text-[#5B5149]">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-[#1E1915]">
                Keranjang Anda masih kosong
              </p>
              <p className="text-xs text-[#5B5149] max-w-xs mx-auto">
                Pilih Ayam Geprek Mozza, Lombok Ijo, Pedas Nagih, atau Paket Duo &amp; Hemat dari daftar menu.
              </p>
            </div>
          ) : (
            <>
              <fieldset>
                <legend className="text-xs font-semibold text-[#5B5149] mb-2">
                  Metode Pengambilan
                </legend>
                <div className="grid grid-cols-1 min-[340px]:grid-cols-3 gap-1.5 bg-[#F5EFE6] border border-[#E8DFD1] p-1 rounded-xl">
                  {[
                    { id: 'pickup', label: 'Ambil Sendiri' },
                    { id: 'dine_in', label: 'Makan di Sini' },
                    { id: 'delivery', label: 'Antar Kurir' },
                  ].map((opt) => {
                    const active = fulfillment === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          onChangeFulfillment(opt.id as FulfillmentType)
                        }
                        aria-pressed={active}
                        className={`py-2 px-1.5 sm:px-2 text-[11px] sm:text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                          active
                            ? 'bg-white text-[#1E1915] shadow-sm'
                            : 'text-[#5B5149] hover:text-[#1E1915]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-xs font-semibold text-[#5B5149] mb-2">
                  Pilihan Nasi Pendamping
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  {RICE_OPTIONS.map((rice) => {
                    const active = riceOption === rice.id;
                    return (
                      <button
                        key={rice.id}
                        type="button"
                        onClick={() => onChangeRiceOption(rice.id)}
                        aria-pressed={active}
                        className={`p-2 rounded-xl border text-left transition-colors flex items-center gap-2 cursor-pointer ${
                          active
                            ? 'border-[#166534] bg-[#ECFDF5]'
                            : 'border-[#E8DFD1] bg-white hover:border-[#1E1915]'
                        }`}
                      >
                        <img
                          src={rice.imagePath}
                          alt={rice.shortLabel}
                          className="w-10 h-10 rounded-lg object-cover shrink-0 border border-[#E8DFD1]"
                        />
                        <div className="min-w-0">
                          <span className="block text-xs font-bold text-[#1E1915] truncate">
                            {rice.shortLabel}
                          </span>
                          <span className="block font-mono text-[11px] text-[#5B5149] tabular-nums">
                            {rice.priceDelta > 0
                              ? `+${formatRupiah(rice.priceDelta)}`
                              : 'Gratis'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <ul className="divide-y divide-[#E8DFD1]">
                {items.map((item) => (
                  <li key={item.cartKey} className="py-3.5 first:pt-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#1E1915]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#5B5149] mt-0.5">
                          {[item.spiceLabel, item.optionChoice]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                        {item.addOnNames.length > 0 && (
                          <p className="text-xs text-[#5B5149] mt-0.5">
                            + {item.addOnNames.join(', ')}
                          </p>
                        )}
                        {item.note && (
                          <p className="text-xs text-[#786B5E] italic mt-0.5">
                            Catatan: {item.note}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label={`Hapus ${item.name}`}
                        className="p-1.5 text-[#8C7E70] hover:text-[#C81E1E] rounded cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#E8DFD1] rounded-xl">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, -1)}
                          aria-label={`Kurangi jumlah ${item.name}`}
                          className="w-9 h-9 inline-flex items-center justify-center text-[#1E1915] hover:bg-[#FAF7F2] rounded-l-xl cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums text-[#1E1915]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, 1)}
                          aria-label={`Tambah jumlah ${item.name}`}
                          className="w-9 h-9 inline-flex items-center justify-center text-[#1E1915] hover:bg-[#FAF7F2] rounded-r-xl cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#1E1915] tabular-nums">
                        {formatRupiah(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              {!hasDrink && (
                <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl p-3.5 space-y-2.5">
                  <p className="text-xs font-semibold text-[#1E1915]">
                    Lengkapi dengan Minuman Pendamping
                  </p>
                  <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
                    {companionDrinks.map((drink) => (
                      <button
                        key={drink.id}
                        type="button"
                        onClick={() => quickAdd(drink.id)}
                        className="text-left bg-white border border-[#E8DFD1] hover:border-[#1E1915] rounded-xl p-2.5 transition-colors cursor-pointer"
                      >
                        <div className="text-xs font-semibold text-[#1E1915]">
                          + {drink.name}
                        </div>
                        <div className="font-mono text-xs text-[#5B5149] tabular-nums mt-0.5">
                          {formatRupiah(drink.price)}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-5 border-t border-[#E8DFD1] bg-[#FAF7F2] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5B5149]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">
                  {formatRupiah(subtotal)}
                </span>
              </div>
              {riceUpgradeFee > 0 && (
                <div className="flex justify-between text-[#166534]">
                  <span>Upgrade Nasi Daun Jeruk</span>
                  <span className="font-mono tabular-nums">
                    +{formatRupiah(riceUpgradeFee)}
                  </span>
                </div>
              )}
              {serviceFee > 0 && (
                <div className="flex justify-between text-[#5B5149]">
                  <span>Ongkos Antar Kurir</span>
                  <span className="font-mono tabular-nums">
                    {formatRupiah(serviceFee)}
                  </span>
                </div>
              )}
              <div className="flex justify-between font-semibold text-[#1E1915] pt-1.5 border-t border-[#E8DFD1] text-base">
                <span>Total Pembayaran</span>
                <span className="font-mono tabular-nums">
                  {formatRupiah(total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedCheckout}
              className="w-full bg-[#C81E1E] hover:bg-[#991B1B] text-white font-semibold text-sm py-3 px-4 rounded-xl transition-colors cursor-pointer"
            >
              Lanjut ke Pembayaran Digital
            </button>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white border border-[#E8DFD1] hover:border-[#1E1915] text-[#1E1915] font-semibold text-sm py-2.5 px-4 rounded-xl transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#166534]" aria-hidden="true" />
              <span>Kirim Pesanan via WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

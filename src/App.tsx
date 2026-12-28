import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowRight,
  ExternalLink,
  Flame,
  Headset,
  MessageCircle,
  ShoppingBag,
  SlidersHorizontal,
  Tag,
} from 'lucide-react';
import {
  MENU_ITEMS,
  OUTLETS,
  PLATFORM_LINKS,
  SPICE_LEVELS,
  type MenuCategory,
  type MenuItem,
  type RiceOptionId,
} from './data/menuData';
import { getDishPhotoPath } from './data/dishPhotos';
import {
  formatRupiah,
  type CartItem,
  type FulfillmentType,
  type VoucherRecord,
} from './utils/orderLogic';
import { Header, type AppPage } from './components/Header';
import { BrandMascotHero } from './components/BrandMascotHero';
import { OfficialProfileSection } from './components/OfficialProfileSection';
import { HalalBadge } from './components/HalalBadge';
import { FacilitiesSection } from './components/FacilitiesSection';
import { CustomerTrustSection } from './components/CustomerTrustSection';
import { DishIllustration } from './components/DishIllustration';
import { HomeLocationPlugin } from './components/HomeLocationPlugin';
import { FloatingPromoDock } from './components/FloatingPromoDock';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';
import { PROMO_BUNDLES, promoBundleToCartItem, type NasiBoxPackage } from './utils/promoLogic';

const loadCustomizeModal = () => import('./components/CustomizeModal');
const loadCartDrawer = () => import('./components/CartDrawer');
const loadPaymentVoucherModal = () => import('./components/PaymentVoucherModal');
const loadGaleriPromoSection = () => import('./components/GaleriPromoSection');
const loadContactUsSection = () => import('./components/ContactUsSection');
const loadReservasiSection = () => import('./components/ReservasiSection');
const loadGroupOrderCatalogSection = () => import('./components/GroupOrderCatalogSection');

const CustomizeModal = lazy(() =>
  loadCustomizeModal().then((m) => ({ default: m.CustomizeModal }))
);
const CartDrawer = lazy(() =>
  loadCartDrawer().then((m) => ({ default: m.CartDrawer }))
);
const PaymentVoucherModal = lazy(() =>
  loadPaymentVoucherModal().then((m) => ({ default: m.PaymentVoucherModal }))
);
const GaleriPromoSection = lazy(() =>
  loadGaleriPromoSection().then((m) => ({ default: m.GaleriPromoSection }))
);
const ContactUsSection = lazy(() =>
  loadContactUsSection().then((m) => ({ default: m.ContactUsSection }))
);
const ReservasiSection = lazy(() =>
  loadReservasiSection().then((m) => ({ default: m.ReservasiSection }))
);
const GroupOrderCatalogSection = lazy(() =>
  loadGroupOrderCatalogSection().then((m) => ({ default: m.GroupOrderCatalogSection }))
);

const ORDERS_STORAGE_KEY = 'geprek_aja_orders_v1';
const CART_STORAGE_KEY = 'geprek_aja_cart_v2';

type FilterTab = 'all' | MenuCategory;

const VALID_PAGES: AppPage[] = ['beranda', 'menu', 'promo', 'reservasi', 'contact'];

function parseHashPage(): AppPage {
  if (typeof window === 'undefined') return 'beranda';
  const raw = window.location.hash.replace(/^#\/?/, '').trim() as AppPage;
  return VALID_PAGES.includes(raw) ? raw : 'beranda';
}

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>(() => parseHashPage());
  const [filter, setFilter] = useState<FilterTab>('all');
  const [previewSpiceLevel, setPreviewSpiceLevel] = useState<number>(2);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [fulfillment, setFulfillment] = useState<FulfillmentType>('pickup');
  const [riceOption, setRiceOption] = useState<RiceOptionId>('nasi-putih');
  const [selectedOutletId, setSelectedOutletId] = useState<string>(
    OUTLETS[0].id
  );
  const [selectedGroupPkgId, setSelectedGroupPkgId] =
    useState<NasiBoxPackage['id']>('box-hemat');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseHashPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  // Warm up secondary page chunks on idle so tab switches happen instantaneously
  useEffect(() => {
    const prefetchAll = () => {
      void loadGaleriPromoSection();
      void loadReservasiSection();
      void loadContactUsSection();
      void loadCustomizeModal();
      void loadCartDrawer();
      void loadPaymentVoucherModal();
      void loadGroupOrderCatalogSection();
    };
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(prefetchAll, { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(prefetchAll, 900);
    return () => window.clearTimeout(timer);
  }, []);

  const prefetchPage = useCallback((page: AppPage) => {
    if (page === 'promo') void loadGaleriPromoSection();
    else if (page === 'reservasi') void loadReservasiSection();
    else if (page === 'contact') void loadContactUsSection();
  }, []);

  const navigateTo = (page: AppPage, optionalFilter?: FilterTab) => {
    if (optionalFilter) {
      setFilter(optionalFilter);
    }
    setActivePage(page);
    if (typeof window !== 'undefined') {
      const targetHash = `#/${page}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const navigateToGroupOrderForm = (pkgId?: NasiBoxPackage['id']) => {
    if (pkgId) {
      setSelectedGroupPkgId(pkgId);
    }
    void loadGroupOrderCatalogSection();
    setActivePage('menu');
    if (typeof window !== 'undefined') {
      const targetHash = '#/menu';
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      window.setTimeout(() => {
        const el = document.getElementById('pesan-rombongan-katalog');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    }
  };

  const navigateToPromoSection = (target: 'top' | 'nasibox') => {
    if (target === 'nasibox') {
      navigateToGroupOrderForm();
      return;
    }
    void loadGaleriPromoSection();
    setActivePage('promo');
    if (typeof window !== 'undefined') {
      const targetHash = '#/promo';
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const isWholeChickenBannerVisible = filter === 'all' || filter === 'paket';

  const filteredMenu = useMemo(
    () =>
      MENU_ITEMS.filter((item) => {
        if (isWholeChickenBannerVisible && item.id === 'bundling-ayam-utuh') {
          return false;
        }
        return filter === 'all' || item.category === filter;
      }),
    [filter, isWholeChickenBannerVisible]
  );

  const featuredMenuPreview = useMemo(
    () =>
      MENU_ITEMS.filter((item) =>
        ['geprek-mozza', 'geprek-lombok-ijo', 'paket-duo'].includes(item.id)
      ),
    []
  );

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const activeSpiceInfo =
    SPICE_LEVELS.find((lvl) => lvl.level === previewSpiceLevel) ?? SPICE_LEVELS[2];

  const handleAddToCart = (newItem: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === newItem.cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === newItem.cartKey
            ? { ...i, quantity: i.quantity + newItem.quantity }
            : i
        );
      }
      return [...prev, newItem];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCart((prev) => {
      const next = prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0);
      if (next.length === 0) setRiceOption('nasi-putih');
      return next;
    });
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => {
      const next = prev.filter((item) => item.cartKey !== cartKey);
      if (next.length === 0) setRiceOption('nasi-putih');
      return next;
    });
  };

  const handleVoucherCreated = (orderRecord: VoucherRecord) => {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      const existing = raw ? (JSON.parse(raw) as VoucherRecord[]) : [];
      const updated = [orderRecord, ...existing].slice(0, 10);
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    setCart([]);
    setRiceOption('nasi-putih');
  };

  const renderMenuCard = (item: MenuItem, idx = 0) => (
    <article
      key={item.id}
      className="group bg-white border border-[#E8DFD1] hover:border-[#D97706] hover:-translate-y-0.5 rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_4px_16px_rgba(30,25,21,0.03)] hover:shadow-[0_12px_28px_rgba(30,25,21,0.08)] transition-[transform,border-color,box-shadow] duration-200 ease-out"
    >
      <div>
        <div className="aspect-[4/3] w-full border-b border-[#E8DFD1] bg-[#F5EFE6] relative overflow-hidden">
          <DishIllustration
            dishId={item.id}
            alt={item.name}
            priority={idx < 3}
            className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="p-4 sm:p-5 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs text-[#5B5149]">
            <span className="min-w-0">
              {item.categoryLabel} · {item.shortSpec}
            </span>
            {item.featuredTag && (
              <span className="font-semibold text-[#EA580C] shrink-0">
                {item.featuredTag}
              </span>
            )}
          </div>

          <h3 className="font-display text-lg font-extrabold text-[#1E1915] tracking-tight">
            {item.name}
          </h3>

          <p className="text-sm text-[#5B5149] leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 border-t border-[#F5EFE6] flex flex-wrap items-center justify-between gap-2.5">
        <span className="font-mono text-base font-bold text-[#1E1915] tabular-nums">
          {formatRupiah(item.price)}
        </span>

        <button
          type="button"
          onClick={() => setCustomizingItem(item)}
          className="inline-flex items-center gap-1.5 bg-[#1E1915] hover:bg-[#C81E1E] active:scale-[0.97] text-white text-xs font-semibold px-3.5 sm:px-4 py-2.5 rounded-xl transition-[transform,background-color] duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {item.isSpicyCustomizable ? 'Pilih Level & Pesan' : 'Pilih & Tambah'}
          </span>
        </button>
      </div>
    </article>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E1915]">
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}
        <Header
          activePage={activePage}
          cartCount={totalCartCount}
          onNavigate={(page) => navigateTo(page)}
          onPrefetchPage={prefetchPage}
          onOpenCart={() => setCartOpen(true)}
        />

        <main className="flex-1 pb-16 md:pb-0">
          <AnimatePresence mode="wait" initial={false}>
          {/* PAGE 1: BERANDA */}
          {activePage === 'beranda' && (
            <motion.div
              key="page-beranda"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              <section id="beranda" className="py-10 sm:py-14 bg-white border-b border-[#E8DFD1]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-between gap-6 py-2">
                      <div className="space-y-4">
                        <p className="text-xs font-semibold text-[#166534]">
                          Geprek Aja · Kabupaten Wonogiri
                        </p>
                        <h1
                          className="font-display font-extrabold tracking-tight text-[#1E1915] leading-[1.08]"
                          style={{
                            fontSize: 'clamp(1.85rem, 4.5vw, 3.45rem)',
                            textWrap: 'balance',
                          }}
                        >
                          Ayam Geprek{' '}
                          <span className="font-editorial italic font-bold text-[#C81E1E]">
                            Renyah
                          </span>{' '}
                          dengan Sambal Sesuai Levelmu.
                        </h1>
                        <p className="text-sm sm:text-base text-[#5B5149] leading-relaxed max-w-xl">
                          Nikmati Ayam Geprek Mozza, Lombok Ijo, Pedas Nagih, Sambal Matah, Saus Keju, Paket Duo &amp; Hemat, serta olahan Karage &amp; Dimsum Ayam. Pesan langsung, bayar digital QRIS, dan santap santai di outlet nyaman Kabupaten Wonogiri.
                        </p>

                        {/* Interactive Spice Level Quick Explorer */}
                        <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl p-3.5 space-y-2.5 max-w-xl">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="inline-flex items-center gap-1.5 font-bold text-[#1E1915]">
                              <Flame className="w-3.5 h-3.5 text-[#C81E1E]" aria-hidden="true" />
                              <span>Cek Level Pedas Pilihanmu:</span>
                            </span>
                            <span className="font-mono font-bold text-[#EA580C]">
                              {activeSpiceInfo.intensityTag}
                            </span>
                          </div>
                          <div
                            role="tablist"
                            aria-label="Pratinjau level pedas"
                            className="grid grid-cols-3 sm:grid-cols-6 gap-1.5"
                          >
                            {SPICE_LEVELS.map((lvl) => {
                              const selected = lvl.level === previewSpiceLevel;
                              const activeColor =
                                lvl.level <= 1
                                  ? 'bg-[#166534] text-white border-[#166534]'
                                  : lvl.level <= 3
                                    ? 'bg-[#EA580C] text-white border-[#EA580C]'
                                    : 'bg-[#C81E1E] text-white border-[#C81E1E]';
                              return (
                                <button
                                  key={lvl.level}
                                  type="button"
                                  role="tab"
                                  aria-selected={selected}
                                  onClick={() => setPreviewSpiceLevel(lvl.level)}
                                  className={`py-1.5 px-2 rounded-xl text-xs font-mono font-bold border transition-[transform,background-color,border-color,color] duration-150 ease-out cursor-pointer ${
                                    selected
                                      ? `${activeColor} shadow-xs scale-[1.03]`
                                      : 'bg-white text-[#5B5149] border-[#E8DFD1] hover:border-[#1E1915] hover:text-[#1E1915]'
                                  }`}
                                >
                                  Lv.{lvl.level}
                                </button>
                              );
                            })}
                          </div>
                          <AnimatePresence mode="wait" initial={false}>
                            <motion.p
                              key={activeSpiceInfo.level}
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.16 }}
                              className="text-xs text-[#5B5149]"
                            >
                              <strong className="text-[#1E1915]">{activeSpiceInfo.name}:</strong>{' '}
                              {activeSpiceInfo.description}
                            </motion.p>
                          </AnimatePresence>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                          <motion.button
                            type="button"
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => navigateTo('menu', 'all')}
                            className="inline-flex items-center justify-center gap-2 bg-[#C81E1E] hover:bg-[#991B1B] text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors cursor-pointer shadow-[0_8px_20px_rgba(200,30,30,0.20)]"
                          >
                            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Pesan Menu Sekarang</span>
                          </motion.button>
                          <motion.a
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            href={`https://wa.me/${PLATFORM_LINKS.whatsappMain}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 bg-[#166534] hover:bg-[#14532D] text-white font-semibold text-sm px-5 py-3.5 rounded-xl transition-colors shadow-[0_8px_20px_rgba(22,101,52,0.16)]"
                          >
                            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>WhatsApp 0838-2184-6574</span>
                          </motion.a>
                        </div>

                        <div className="pt-3 border-t border-[#E8DFD1] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5B5149]">
                          <span className="font-medium text-[#1E1915]">
                            Tersedia juga di:
                          </span>
                          <a
                            href={PLATFORM_LINKS.shopeeFood}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#EA580C] hover:underline whitespace-nowrap"
                          >
                            <span>ShopeeFood</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                          <a
                            href={PLATFORM_LINKS.grabFood}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#166534] hover:underline whitespace-nowrap"
                          >
                            <span>GrabFood</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={() => navigateTo('menu', 'paket')}
                            className="font-semibold text-[#C81E1E] hover:underline cursor-pointer whitespace-nowrap"
                          >
                            Lihat Paket Duo &amp; Hemat
                          </button>
                        </div>
                      </div>
                  </div>

                    <div className="lg:col-span-6">
                      <BrandMascotHero />
                    </div>
                  </div>
                </section>

                <OfficialProfileSection />

                <VideoShowcaseSection
                  onSelectDish={(item) => setCustomizingItem(item)}
                  onGoToMenu={() => navigateTo('menu', 'all')}
                />

                {/* Curated 3 Menu Teaser linking to Menu page */}
                <section className="py-12 sm:py-14 bg-[#FAF7F2] border-t border-[#E8DFD1]">
                  <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-[#EA580C]">
                          Pilihan Favorit Pelanggan
                        </p>
                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E1915] mt-1">
                          Menu{' '}
                          <span className="font-editorial italic text-[#C81E1E]">
                            Favorit
                          </span>{' '}
                          Pelanggan
                        </h2>
                      </div>

                      <motion.button
                        type="button"
                        whileHover={{ x: 2 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => navigateTo('menu', 'all')}
                        className="inline-flex items-center gap-2 bg-[#1E1915] hover:bg-[#C81E1E] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors self-start sm:self-auto cursor-pointer"
                      >
                        <span>Buka Semua {MENU_ITEMS.length} Menu</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </motion.button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {featuredMenuPreview.map((item, idx) => renderMenuCard(item, idx))}
                    </div>
                  </div>
                </section>

                <div className="cv-auto">
                  <FacilitiesSection
                    onNavigateContact={() => navigateTo('reservasi')}
                  />
                </div>

                <div className="cv-auto">
                  <CustomerTrustSection
                    onGoToContact={() => navigateTo('contact')}
                    onGoToMenu={() => navigateTo('menu', 'all')}
                  />
                </div>

                {/* Plugin Lokasi Ringkas di bagian bawah Beranda */}
                <div className="cv-auto">
                  <HomeLocationPlugin
                    selectedOutletId={selectedOutletId}
                    onSelectOutlet={setSelectedOutletId}
                    onOpenFullLocation={() => navigateTo('reservasi')}
                  />
                </div>
              </motion.div>
            )}

            {/* PAGE 2: MENU & PAKET */}
            {activePage === 'menu' && (
              <motion.section
                key="page-menu"
                id="menu"
                aria-labelledby="menu-heading"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="py-10 sm:py-14"
              >
                <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
                  <div id="paket" className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#C81E1E]">
                        {MENU_ITEMS.length} Hidangan Unik · Kustomisasi Level 0–5, Ala Carte &amp; Add-ons &amp; Minuman
                      </p>
                      <h1
                        id="menu-heading"
                        className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E1915] mt-1 leading-tight text-balance"
                      >
                        Pilih{' '}
                        <span className="font-editorial italic text-[#EA580C]">
                          Menu
                        </span>{' '}
                        &amp; Level Pedas
                      </h1>
                    </div>

                    <div
                      role="tablist"
                      aria-label="Filter kategori menu"
                      className="flex flex-wrap items-center gap-1 p-1 bg-[#F5EFE6] border border-[#E8DFD1] rounded-xl w-full lg:w-auto shrink-0"
                    >
                      {[
                        { id: 'all', label: 'Semua Menu' },
                        { id: 'ayam', label: 'Menu Geprek' },
                        { id: 'olahan', label: 'Ala Carte' },
                        { id: 'paket', label: 'Paket Rombongan' },
                        { id: 'minuman', label: 'Minuman' },
                      ].map((tab) => {
                        const active = filter === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setFilter(tab.id as FilterTab)}
                            className={`relative px-2.5 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              active
                                ? 'text-[#1E1915]'
                                : 'text-[#5B5149] hover:text-[#1E1915]'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="menu-filter-pill"
                                transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                                className="absolute inset-0 bg-white rounded-lg shadow-sm"
                              />
                            )}
                            <span className="relative z-10">{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tri-color Interactive Spice Level Meter */}
                  <div className="bg-white border border-[#E8DFD1] rounded-2xl px-4 py-3.5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#1E1915]">
                        <Flame className="w-4 h-4 text-[#C81E1E] shrink-0" aria-hidden="true" />
                        <span>Panduan Level Kepedasan (Klik untuk cek intensitas):</span>
                      </span>
                      <div className="inline-flex items-center gap-1.5" aria-live="polite">
                        <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                          {[1, 2, 3, 4, 5].map((idx) => (
                            <motion.span
                              key={idx}
                              animate={{
                                scale: idx <= previewSpiceLevel ? [1, 1.18, 1] : 0.85,
                                opacity: idx <= previewSpiceLevel ? 1 : 0.22,
                              }}
                              transition={{ duration: 0.22 }}
                              className="inline-flex"
                            >
                              <Flame
                                className={`w-3.5 h-3.5 ${
                                  previewSpiceLevel <= 1
                                    ? 'text-[#166534] fill-[#166534]'
                                    : previewSpiceLevel <= 3
                                      ? 'text-[#EA580C] fill-[#EA580C]'
                                      : 'text-[#C81E1E] fill-[#C81E1E]'
                                }`}
                              />
                            </motion.span>
                          ))}
                        </span>
                        <span className="font-mono font-bold text-[#1E1915] tabular-nums">
                          {activeSpiceInfo.intensityTag}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      {SPICE_LEVELS.map((lvl) => {
                        const selected = lvl.level === previewSpiceLevel;
                        const activeCls =
                          lvl.level <= 1
                            ? 'bg-[#166534] text-white border-[#166534]'
                            : lvl.level <= 3
                              ? 'bg-[#EA580C] text-white border-[#EA580C]'
                              : 'bg-[#C81E1E] text-white border-[#C81E1E]';
                        return (
                          <button
                            key={lvl.level}
                            type="button"
                            onClick={() => setPreviewSpiceLevel(lvl.level)}
                            aria-pressed={selected}
                            className={`px-2.5 py-1.5 rounded-lg border font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                              selected
                                ? activeCls
                                : 'bg-[#FAF7F2] text-[#5B5149] border-[#E8DFD1] hover:border-[#1E1915] hover:text-[#1E1915]'
                            }`}
                          >
                            <span className="font-mono">Lv.{lvl.level}</span>{' '}
                            <span>{lvl.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Promo Hemat Hari Ini on Menu Page */}
                  {isWholeChickenBannerVisible && (
                    <section
                      aria-labelledby="menu-promo-hemat-heading"
                      className="bg-gradient-to-br from-[#FFF7ED] via-white to-[#FEF2F2] border border-[#FED7AA] rounded-2xl p-4 sm:p-6 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C81E1E]">
                            <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Menu Promo Hemat Hari Ini</span>
                          </p>
                          <h2
                            id="menu-promo-hemat-heading"
                            className="font-display text-lg sm:text-xl font-extrabold text-[#1E1915] mt-0.5"
                          >
                            Paket Bundling Hemat{' '}
                            <span className="font-editorial italic text-[#EA580C]">
                              Langsung Pesan
                            </span>
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigateToPromoSection('top')}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C81E1E] hover:underline self-start sm:self-auto cursor-pointer whitespace-nowrap"
                        >
                          <span>Lihat Galeri &amp; Nasi Box</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                        {PROMO_BUNDLES.map((bundle) => (
                          <div
                            key={bundle.id}
                            className="h-full bg-white border border-[#E8DFD1] hover:border-[#EA580C] hover:-translate-y-0.5 rounded-xl p-4 flex flex-col justify-between gap-3 transition-[transform,border-color] duration-200 ease-out"
                          >
                            <div className="space-y-1 flex-1">
                              <p className="text-[11px] font-bold text-[#EA580C]">
                                {bundle.kicker}
                              </p>
                              <h3 className="font-display text-base font-extrabold text-[#1E1915]">
                                {bundle.title}
                              </h3>
                              <p className="text-xs text-[#5B5149] leading-relaxed">
                                {bundle.includesSummary}
                              </p>
                            </div>

                            <div className="pt-2.5 border-t border-[#F5EFE6] flex items-center justify-between gap-2">
                              <div>
                                <span className="block font-mono text-[11px] text-[#786B5E] line-through tabular-nums">
                                  {formatRupiah(bundle.normalPrice)}
                                </span>
                                <span className="font-mono text-sm font-bold text-[#C81E1E] tabular-nums">
                                  {formatRupiah(bundle.promoPrice)}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  handleAddToCart(promoBundleToCartItem(bundle))
                                }
                                className="inline-flex items-center gap-1.5 bg-[#C81E1E] hover:bg-[#991B1B] text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Ambil Promo</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {(() => {
                        const wholeChickenItem = MENU_ITEMS.find(
                          (m) => m.id === 'bundling-ayam-utuh'
                        );
                        if (!wholeChickenItem) return null;
                        const wholeChickenPhoto = getDishPhotoPath(
                          wholeChickenItem.id
                        );
                        return (
                          <div className="bg-white border border-[#EA580C]/45 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-[0_8px_22px_rgba(234,88,12,0.08)]">
                            <div className="md:col-span-5 aspect-[4/3] md:aspect-auto w-full overflow-hidden border-b md:border-b-0 md:border-r border-[#E8DFD1] bg-[#FAF7F2]">
                              {wholeChickenPhoto && (
                                <img
                                  src={wholeChickenPhoto}
                                  alt={wholeChickenItem.name}
                                  width={720}
                                  height={540}
                                  loading="lazy"
                                  decoding="async"
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              )}
                            </div>
                            <div className="md:col-span-7 p-4 sm:p-5 flex flex-col justify-between gap-3">
                              <div className="space-y-1.5">
                                <p className="text-[11px] font-bold text-[#C81E1E]">
                                  Favorit Rombongan · Hemat Rp 23.000 (~Rp 23.000/org)
                                </p>
                                <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#1E1915]">
                                  {wholeChickenItem.name}
                                </h3>
                                <p className="text-xs sm:text-sm text-[#5B5149] leading-relaxed">
                                  {wholeChickenItem.description}
                                </p>
                              </div>
                              <div className="pt-3 border-t border-[#F5EFE6] flex flex-wrap items-center justify-between gap-3">
                                <div>
                                  <span className="block font-mono text-xs text-[#786B5E] line-through tabular-nums">
                                    Rp 138.000
                                  </span>
                                  <span className="font-mono text-lg font-extrabold text-[#C81E1E] tabular-nums">
                                    {formatRupiah(wholeChickenItem.price)}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => setCustomizingItem(wholeChickenItem)}
                                  className="inline-flex items-center gap-2 bg-[#C81E1E] hover:bg-[#991B1B] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                                  <span>Pilih Level &amp; Minuman</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })()}
                    </section>
                  )}

                  {/* Uniform 3-Column Product Grid with Unique Visual per Dish */}
                  <div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    data-testid="menu-grid"
                  >
                    {filteredMenu.map((item, idx) => renderMenuCard(item, idx))}
                  </div>

                  {/* Group Order / Nasi Box Form moved from Galeri & Promo to Katalog (#/menu) */}
                  <Suspense fallback={null}>
                    <GroupOrderCatalogSection initialPackageId={selectedGroupPkgId} />
                  </Suspense>

                  {/* Integrated Delivery & Customer Service Quick Strip */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                    <div className="bg-white border border-[#E8DFD1] rounded-2xl p-5 flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-[#166534]">
                          Customer Service &amp; Rombongan
                        </p>
                        <h2 className="font-display text-base font-bold text-[#1E1915]">
                          Tanya &amp; Kritik Saran
                        </h2>
                        <p className="text-xs text-[#5B5149]">
                          Tanya menu anak, nasi kotak acara, atau sampaikan masukan ke tim CS Wonogiri.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigateTo('contact')}
                        className="shrink-0 p-2.5 rounded-xl border border-[#E8DFD1] hover:border-[#1E1915] text-[#1E1915] cursor-pointer"
                        aria-label="Buka halaman Contact Us dan Customer Service"
                      >
                        <Headset className="w-5 h-5 text-[#C81E1E]" aria-hidden="true" />
                      </button>
                    </div>

                    <a
                      href={PLATFORM_LINKS.shopeeFood}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white border border-[#E8DFD1] hover:border-[#EA580C] rounded-2xl p-5 flex items-start justify-between gap-4 transition-colors"
                    >
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-[#EA580C]">
                          Mitra Pengantaran
                        </p>
                        <h2 className="font-display text-base font-bold text-[#1E1915]">
                          Pesan di ShopeeFood
                        </h2>
                        <p className="text-xs text-[#5B5149]">
                          Akses menu lengkap Geprek Aja dengan promo pengiriman ShopeeFood.
                        </p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[#EA580C] shrink-0 mt-1" aria-hidden="true" />
                    </a>

                    <a
                      href={PLATFORM_LINKS.grabFood}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white border border-[#E8DFD1] hover:border-[#166534] rounded-2xl p-5 flex items-start justify-between gap-4 transition-colors"
                    >
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-[#166534]">
                          Mitra Pengantaran
                        </p>
                        <h2 className="font-display text-base font-bold text-[#1E1915]">
                          Pesan di GrabFood
                        </h2>
                        <p className="text-xs text-[#5B5149]">
                          Pengiriman cepat langsung dari cabang Wonogiri via GrabFood.
                        </p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[#166534] shrink-0 mt-1" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.section>
            )}

            {/* PAGE 3: GALERI & PROMO NASI BOX */}
            {activePage === 'promo' && (
              <motion.div
                key="page-promo"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              >
                <Suspense fallback={<div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-sm text-[#5B5149]">Memuat galeri &amp; promo...</div>}>
                  <GaleriPromoSection
                    onAddBundle={handleAddToCart}
                    onSelectDish={(item) => setCustomizingItem(item)}
                    onGoToMenu={() => navigateTo('menu', 'all')}
                    onGoToGroupOrderForm={(pkgId) => navigateToGroupOrderForm(pkgId)}
                  />
                </Suspense>
              </motion.div>
            )}

            {/* PAGE 5: RESERVASI MEJA & ACARA OUTLET */}
            {activePage === 'reservasi' && (
              <motion.div
                key="page-reservasi"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              >
                <Suspense fallback={<div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-sm text-[#5B5149]">Memuat halaman reservasi...</div>}>
                  <ReservasiSection
                    selectedOutletId={selectedOutletId}
                    onSelectOutlet={setSelectedOutletId}
                    onGoToMenu={() => navigateTo('menu', 'all')}
                  />
                </Suspense>
              </motion.div>
            )}

            {/* PAGE 6: CONTACT US & CUSTOMER SERVICE */}
            {activePage === 'contact' && (
              <motion.div
                key="page-contact"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              >
                <Suspense fallback={<div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-sm text-[#5B5149]">Memuat layanan pelanggan...</div>}>
                  <ContactUsSection />
                </Suspense>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="bg-white border-t border-[#E8DFD1] py-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5 text-xs text-[#5B5149]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 shrink-0">
                <img
                  src="/assets/aistudio/Logo_Ayam_Ceria_Geprek_Aja_1cb8013f.png"
                  alt="Logo Geprek Aja"
                  width={30}
                  height={30}
                  loading="lazy"
                  decoding="async"
                  className="w-7 h-7 object-contain shrink-0"
                />
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 whitespace-nowrap">
                  <span className="font-display text-sm font-extrabold text-[#1E1915]">
                    Geprek <span className="text-[#C81E1E]">Aja</span>
                  </span>
                  <span aria-hidden="true" className="text-[#D8CBB8]">·</span>
                  <span>Kabupaten Wonogiri</span>
                </div>
              </div>

              <nav
                aria-label="Navigasi footer"
                className="flex flex-wrap items-center gap-x-5 gap-y-2 font-medium"
              >
                <a
                  href="#/beranda"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('beranda');
                  }}
                  className="hover:text-[#166534] transition-colors whitespace-nowrap"
                >
                  Beranda
                </a>
                <a
                  href="#/menu"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('menu');
                  }}
                  className="hover:text-[#C81E1E] transition-colors whitespace-nowrap"
                >
                  Menu
                </a>
                <a
                  href="#/promo"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('promo');
                  }}
                  className="hover:text-[#EA580C] transition-colors whitespace-nowrap"
                >
                  Galeri &amp; Promo
                </a>
                <a
                  href="#/reservasi"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('reservasi');
                  }}
                  className="hover:text-[#166534] transition-colors whitespace-nowrap"
                >
                  Reservasi Meja
                </a>
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('contact');
                  }}
                  className="hover:text-[#C81E1E] transition-colors whitespace-nowrap"
                >
                  Contact Us
                </a>
              </nav>
            </div>

            <div className="pt-4 border-t border-[#F5EFE6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3.5">
                <HalalBadge />
                <p className="text-[#786B5E] whitespace-nowrap">
                  &copy; 2027 Geprek Aja Wonogiri. Hak cipta dilindungi.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={`https://wa.me/${PLATFORM_LINKS.whatsappMain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#166534] font-semibold transition-colors whitespace-nowrap"
                >
                  WhatsApp 0838-2184-6574
                </a>
                <a
                  href="https://www.instagram.com/geprek_aja.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#C81E1E] hover:text-[#991B1B] transition-colors whitespace-nowrap"
                >
                  <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1E1915] hover:text-[#EA580C] transition-colors whitespace-nowrap"
                >
                  <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.16z" />
                  </svg>
                  <span>@geprek_aja</span>
                </a>
              </div>
            </div>
          </div>
        </footer>

        {customizingItem && (
          <Suspense fallback={null}>
            <CustomizeModal
              item={customizingItem}
              onClose={() => setCustomizingItem(null)}
              onAddToCart={handleAddToCart}
            />
          </Suspense>
        )}

        {cartOpen && (
          <Suspense fallback={null}>
            <CartDrawer
              open={cartOpen}
              items={cart}
              fulfillment={fulfillment}
              riceOption={riceOption}
              onChangeFulfillment={setFulfillment}
              onChangeRiceOption={setRiceOption}
              onClose={() => setCartOpen(false)}
              onUpdateQty={handleUpdateQty}
              onRemoveItem={handleRemoveItem}
              onQuickAddDrink={handleAddToCart}
              onProceedCheckout={() => {
                setCartOpen(false);
                setCheckoutOpen(true);
              }}
            />
          </Suspense>
        )}

        <FloatingPromoDock
          visible={
            activePage !== 'promo' &&
            activePage !== 'contact' &&
            !cartOpen &&
            !checkoutOpen &&
            !customizingItem
          }
          onGoPromo={() => navigateToPromoSection('top')}
          onGoNasiBox={() => navigateToGroupOrderForm()}
        />

        {checkoutOpen && (
          <Suspense fallback={null}>
            <PaymentVoucherModal
              open={checkoutOpen}
              items={cart}
              fulfillment={fulfillment}
              selectedOutletId={selectedOutletId}
              riceOption={riceOption}
              onChangeRiceOption={setRiceOption}
              onClose={() => setCheckoutOpen(false)}
              onVoucherCreated={handleVoucherCreated}
            />
          </Suspense>
        )}
      </div>
    </MotionConfig>
  );
}

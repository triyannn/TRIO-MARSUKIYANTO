import { buildCartKey, formatRupiah, type CartItem } from './orderLogic';
import { PLATFORM_LINKS } from '../data/menuData';

export interface GaleriHighlight {
  id: string;
  kicker: string;
  title: string;
  description: string;
  imagePath: string;
  captionSpec: string;
}

export interface PromoBundle {
  id: string;
  linkedMenuId: string;
  kicker: string;
  title: string;
  includesSummary: string;
  normalPrice: number;
  promoPrice: number;
  defaultSpiceLevel: CartItem['spiceLevel'];
  defaultSpiceLabel: string | null;
  imagePath: string;
}

export interface NasiBoxPackage {
  id: 'box-hemat' | 'box-spesial' | 'box-komplit';
  name: string;
  basePrice: number;
  contents: string;
  includesDrinkByDefault: boolean;
}

export interface NasiBoxDrinkOption {
  id: 'none' | 'le-minerale' | 'lemon-tea' | 'es-jeruk';
  label: string;
  extraPricePerBox: number;
}

export interface NasiBoxEstimate {
  unitPrice: number;
  quantity: number;
  subtotal: number;
  discountRate: number;
  discountAmount: number;
  total: number;
}

export const GALERI_HIGHLIGHTS: GaleriHighlight[] = [
  {
    id: 'krispi-harian',
    kicker: 'Teknik Masak · Marinasi Rempah',
    title: 'Kulit Renyah & Daging Juicy',
    description:
      'Setiap potong ayam digoreng dalam minyak bersih bersuhu terkontrol sesaat sebelum digeprek agar kerenyahan bertahan lama.',
    imagePath: '/src/assets/images/galeri_dapur_krispi_1795591702434.jpg',
    captionSpec: 'Renyah di Luar, Lembut di Dalam',
  },
  {
    id: 'ulekan-cobek',
    kicker: 'Sambal Ulek · Cabai Pilihan',
    title: 'Diulek Langsung di Cobek Batu',
    description:
      'Cabai rawit merah, cabai hijau, bawang putih, dan minyak panas diracik mendadak sesuai level pedas pilihan Anda dari 0 hingga 5.',
    imagePath: '/src/assets/images/galeri_sambal_cobek_1795591701661.jpg',
    captionSpec: 'Level 0–5 · Tanpa Pengawet',
  },
  {
    id: 'nasi-box-acara',
    kicker: 'Pesanan Rombongan · Wonogiri',
    title: 'Kemasan Rapi untuk Segala Acara',
    description:
      'Kemasan kraft food-grade higienis lengkap dengan nasi hangat, lalapan pilihan, sambal terpisah, dan pilihan minuman dingin.',
    imagePath: '/src/assets/images/galeri_nasi_box_acara_1795591715531.jpg',
    captionSpec: 'Kapasitas 15–500 Box/Hari',
  },
];

export const PROMO_BUNDLES: PromoBundle[] = [
  {
    id: 'promo-siang-segar',
    linkedMenuId: 'geprek-pedas-nagih',
    kicker: 'Paket Makan Siang · Hemat Rp 4.000',
    title: 'Paket Pedas Nagih + Lemon Tea',
    includesSummary: '1 Ayam Geprek Pedas Nagih + Nasi Putih + Lemon Tea 450ml',
    normalPrice: 30000,
    promoPrice: 26000,
    defaultSpiceLevel: 2,
    defaultSpiceLabel: 'Level 2 · Pedas Sedang',
    imagePath: '/src/assets/images/menu_geprek_pedas_nagih_1795491822483.jpg',
  },
  {
    id: 'promo-mozza-jeruk',
    linkedMenuId: 'geprek-mozza',
    kicker: 'Favorit Pelanggan · Hemat Rp 4.000',
    title: 'Paket Mozza Torch + Es Jeruk',
    includesSummary: '1 Ayam Geprek Mozza Torch + Nasi Putih + Es Jeruk Peras',
    normalPrice: 34000,
    promoPrice: 30000,
    defaultSpiceLevel: 1,
    defaultSpiceLabel: 'Level 1 · Pedas Santai',
    imagePath: '/src/assets/images/menu_geprek_mozza_1795491821457.jpg',
  },
  {
    id: 'promo-keluarga-anak',
    linkedMenuId: 'ayam-karage',
    kicker: 'Menu Anak & Camilan · Hemat Rp 5.000',
    title: 'Paket Ramah Anak + Es Milo',
    includesSummary: 'Ayam Karage Tanpa Cabai + Dimsum Ayam (4 pcs) + Es Milo Cokelat',
    normalPrice: 41000,
    promoPrice: 36000,
    defaultSpiceLevel: 0,
    defaultSpiceLabel: 'Level 0 · Original Tanpa Cabai',
    imagePath: '/src/assets/images/menu_ayam_karage_1795491823652.jpg',
  },
];

export interface NasiBoxPackagingShowcase {
  id: 'wadah-bungkus' | 'menu-geprek-box' | 'tumpeng-bundling';
  label: string;
  title: string;
  description: string;
  imagePath: string;
}

export const NASI_BOX_PACKAGING_GALLERY: NasiBoxPackagingShowcase[] = [
  {
    id: 'wadah-bungkus',
    label: 'Kemasan Custom Berlogo Resmi',
    title: 'Box Kraft Cetak Geprek Aja & Alat Makan Higienis',
    description:
      'Kemasan eksklusif berlogo Geprek Aja berlabel 100% Halal & Food Grade lengkap dengan alat makan kayu rapi dan cup sambal terpisah.',
    imagePath: '/assets/aistudio/Gemini_Generated_Image_450a165914aed7ca_bdc3fcaa.jpeg',
  },
  {
    id: 'menu-geprek-box',
    label: 'Isi & Penyajian Estetik',
    title: 'Ayam Geprek Sambal Ulek & Nasi Bungkus Rapi',
    description:
      'Ayam geprek krispi, nasi putih hangat terbungkus kertas food-grade, tahu & lalapan segar dalam 1 kotak.',
    imagePath: '/src/assets/images/packaging_menu_geprekaja_1795956416526.jpg',
  },
  {
    id: 'tumpeng-bundling',
    label: 'Bundling Tumpeng & Box Rombongan',
    title: 'Paket Tumpeng Mini & Box Acara Lengkap',
    description:
      'Sajian tumpeng nasi kuning ayam geprek dengan sambal korek & lombok ijo plus tumpukan box rombongan dan es lemon tea siap antar.',
    imagePath: '/src/assets/images/nasi_box_tumpeng_acara_1798028250060.jpg',
  },
];

export const NASI_BOX_PACKAGES: NasiBoxPackage[] = [
  {
    id: 'box-hemat',
    name: 'Box Geprek Hemat',
    basePrice: 20000,
    contents: 'Ayam Geprek Pedas Nagih / Lombok Ijo + Nasi Hangat + Sambal Cup + Lalapan',
    includesDrinkByDefault: false,
  },
  {
    id: 'box-spesial',
    name: 'Box Geprek Mozza / Matah',
    basePrice: 25000,
    contents: 'Ayam Geprek Mozza atau Sambal Matah + Nasi Hangat + Tahu Krispi + Lalapan',
    includesDrinkByDefault: false,
  },
  {
    id: 'box-komplit',
    name: 'Box Komplit Acara + Minum',
    basePrice: 28000,
    contents: 'Ayam Geprek Pilihan + Nasi + Kulit/Tahu Geprek + Le Minerale 600ml / Es Teh',
    includesDrinkByDefault: true,
  },
];

export const NASI_BOX_DRINK_OPTIONS: NasiBoxDrinkOption[] = [
  { id: 'none', label: 'Tanpa Tambahan Minuman', extraPricePerBox: 0 },
  { id: 'le-minerale', label: 'Tambah Le Minerale 600ml (+Rp 4.000/box)', extraPricePerBox: 4000 },
  { id: 'lemon-tea', label: 'Tambah Lemon Tea (+Rp 6.000/box)', extraPricePerBox: 6000 },
  { id: 'es-jeruk', label: 'Tambah Es Jeruk (+Rp 6.000/box)', extraPricePerBox: 6000 },
];

export function promoBundleToCartItem(bundle: PromoBundle): CartItem {
  return {
    cartKey: buildCartKey(
      `promo:${bundle.id}`,
      bundle.defaultSpiceLevel,
      bundle.includesSummary,
      [],
      'Paket Promo Spesial'
    ),
    menuId: bundle.linkedMenuId,
    name: bundle.title,
    basePrice: bundle.normalPrice,
    unitPrice: bundle.promoPrice,
    quantity: 1,
    spiceLevel: bundle.defaultSpiceLevel,
    spiceLabel: bundle.defaultSpiceLabel,
    optionChoice: bundle.includesSummary,
    addOnIds: [],
    addOnNames: [],
    note: 'Paket Promo Spesial',
  };
}

export function calculateNasiBoxEstimate(
  packageId: NasiBoxPackage['id'],
  rawQuantity: number,
  drinkId: NasiBoxDrinkOption['id']
): NasiBoxEstimate {
  const pkg =
    NASI_BOX_PACKAGES.find((p) => p.id === packageId) ?? NASI_BOX_PACKAGES[0];
  const drink =
    NASI_BOX_DRINK_OPTIONS.find((d) => d.id === drinkId) ??
    NASI_BOX_DRINK_OPTIONS[0];

  const quantity = Math.max(10, Math.min(500, Math.round(rawQuantity || 10)));
  const extraDrink = pkg.includesDrinkByDefault ? 0 : drink.extraPricePerBox;
  const unitPrice = pkg.basePrice + extraDrink;
  const subtotal = unitPrice * quantity;

  let discountRate = 0;
  if (quantity >= 100) {
    discountRate = 0.1;
  } else if (quantity >= 50) {
    discountRate = 0.05;
  }

  const discountAmount = Math.round(subtotal * discountRate);
  const total = subtotal - discountAmount;

  return {
    unitPrice,
    quantity,
    subtotal,
    discountRate,
    discountAmount,
    total,
  };
}

export function buildNasiBoxWhatsAppUrl(params: {
  customerName: string;
  eventNote: string;
  outletName: string;
  packageName: string;
  drinkLabel: string;
  estimate: NasiBoxEstimate;
}): string {
  const lines = [
    '*PESANAN NASI BOX ACARA — GEPREK AJA WONOGIRI*',
    `Nama Pemesan: ${params.customerName.trim() || 'Pelanggan'}`,
    `Cabang Dapur: ${params.outletName}`,
    `Paket: ${params.packageName}`,
    `Minuman: ${params.drinkLabel}`,
    `Jumlah: ${params.estimate.quantity} box (${formatRupiah(params.estimate.unitPrice)}/box)`,
    params.estimate.discountAmount > 0
      ? `Diskon Rombongan (${Math.round(params.estimate.discountRate * 100)}%): -${formatRupiah(params.estimate.discountAmount)}`
      : '',
    `Estimasi Total: *${formatRupiah(params.estimate.total)}*`,
    params.eventNote.trim() ? `Catatan Acara / Tanggal: ${params.eventNote.trim()}` : '',
    '',
    'Mohon konfirmasi ketersediaan jadwal dapur. Terima kasih.',
  ].filter(Boolean);

  return `https://wa.me/${PLATFORM_LINKS.whatsappMain}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

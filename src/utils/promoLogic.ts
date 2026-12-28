import { buildCartKey, formatRupiah, type CartItem } from './orderLogic';
import { MENU_ITEMS, PLATFORM_LINKS } from '../data/menuData';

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
  shortLabel: string;
  basePrice: number;
  contents: string;
  includesDrinkByDefault: boolean;
  imagePath: string;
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

export type GroupAlaCarteCutId = 'alacarte-sayap' | 'alacarte-paha-bawah' | 'alacarte-paha-atas' | 'alacarte-dada';

export interface GroupAlaCarteCut {
  id: GroupAlaCarteCutId;
  label: string;
  unitPrice: number;
}

export type GroupAlaCarteQuantities = Record<GroupAlaCarteCutId, number>;

export interface GroupAlaCarteSummary {
  totalPieces: number;
  subtotal: number;
  lines: Array<{
    id: GroupAlaCarteCutId;
    label: string;
    quantity: number;
    unitPrice: number;
    lineSubtotal: number;
  }>;
}

export const EMPTY_GROUP_ALACARTE_QUANTITIES: GroupAlaCarteQuantities = {
  'alacarte-sayap': 0,
  'alacarte-paha-bawah': 0,
  'alacarte-paha-atas': 0,
  'alacarte-dada': 0,
};

function getMenuPrice(id: string, fallback: number): number {
  return MENU_ITEMS.find((m) => m.id === id)?.price ?? fallback;
}

export const GROUP_ALACARTE_CUTS: GroupAlaCarteCut[] = [
  { id: 'alacarte-sayap', label: 'Sayap', unitPrice: getMenuPrice('alacarte-sayap', 10000) },
  { id: 'alacarte-paha-bawah', label: 'Paha Bawah', unitPrice: getMenuPrice('alacarte-paha-bawah', 13000) },
  { id: 'alacarte-paha-atas', label: 'Paha Atas', unitPrice: getMenuPrice('alacarte-paha-atas', 15000) },
  { id: 'alacarte-dada', label: 'Dada', unitPrice: getMenuPrice('alacarte-dada', 16000) },
];

export function calculateGroupAlaCarteSubtotal(
  quantities: Partial<GroupAlaCarteQuantities>
): GroupAlaCarteSummary {
  const lines: GroupAlaCarteSummary['lines'] = [];
  let totalPieces = 0;
  let subtotal = 0;

  for (const cut of GROUP_ALACARTE_CUTS) {
    const raw = quantities[cut.id] ?? 0;
    const qty = Number.isFinite(raw) ? Math.max(0, Math.min(500, Math.floor(raw))) : 0;
    if (qty > 0) {
      const lineSubtotal = qty * cut.unitPrice;
      lines.push({
        id: cut.id,
        label: cut.label,
        quantity: qty,
        unitPrice: cut.unitPrice,
        lineSubtotal,
      });
      totalPieces += qty;
      subtotal += lineSubtotal;
    }
  }

  return { totalPieces, subtotal, lines };
}

export const GALERI_HIGHLIGHTS: GaleriHighlight[] = [
  {
    id: 'krispi-harian',
    kicker: 'Signature Geprek Aja · Sambal Korek',
    title: 'Ayam Geprek Krispi & Sambal Korek Segar',
    description:
      'Ayam goreng tepung keemasan yang digeprek hangat dengan sambal korek bawang merah-putih berkilau, nasi putih pulen, lalapan segar, dan es lemon tea.',
    imagePath: '/src/assets/images/galeri_geprek_korek_estetik_1798088024796.jpg',
    captionSpec: 'Renyah di Luar, Pedas Gurih Meresap',
  },
  {
    id: 'ulekan-cobek',
    kicker: 'Varian Favorit · Mozza & Lombok Ijo',
    title: 'Paduan Mozza Lumer & Lombok Ijo',
    description:
      'Nikmati dua ikon terlaris Geprek Aja: balutan keju mozzarella bakar yang gurih lembut dan sambal cabai hijau segar ulekan dadakan (Level 0–5).',
    imagePath: '/src/assets/images/galeri_geprek_mozza_ijo_estetik_1798088025721.jpg',
    captionSpec: 'Level 0–5 · Dibuat Fresh Saat Dipesan',
  },
  {
    id: 'nasi-box-acara',
    kicker: 'Sajian Piring Estetik · Dine-In Hangat',
    title: 'Ayam Geprek Sambal Ulek di Piring Keramik',
    description:
      'Setiap sajian dine-in ditata rapi di piring keramik hangat lengkap nasi putih pulen bawang goreng, tahu krispi, lalapan segar, dan es lemon tea dingin.',
    imagePath: '/src/assets/images/galeri_geprek_piring_estetik_1798122436147.jpg',
    captionSpec: 'Siap Santap di Tempat · Juga Tersedia Box Acara',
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
  id: 'wadah-bungkus' | 'menu-geprek-box' | 'bundling-party-box';
  label: string;
  title: string;
  description: string;
  imagePath: string;
}

export interface EventBundlingCombo {
  id: string;
  linkedMenuId: string;
  name: string;
  paxCount: number;
  occasion: string;
  normalPrice: number;
  bundlePrice: number;
  includes: string[];
  highlightNote: string;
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
    title: 'Ayam Geprek Sambal Ulek & Nasi Putih Rapi',
    description:
      'Ayam geprek krispi, nasi putih hangat terbungkus kertas food-grade, tahu & lalapan segar dalam 1 kotak.',
    imagePath: '/src/assets/images/packaging_menu_geprekaja_1795956416526.jpg',
  },
  {
    id: 'bundling-party-box',
    label: 'Bundling Sharing & Event Rombongan',
    title: 'Combo Ramean, Snack Platter & Minuman Segar',
    description:
      'Konsep paket bundling praktis ala resto cepat saji: ayam geprek pilihan, nasi putih hangat, snack sharing, sambal terpisah, dan es teh atau es jeruk.',
    imagePath: '/src/assets/images/bundling_party_combo_berempat_1798086702255.jpg',
  },
];

export const EVENT_BUNDLING_COMBOS: EventBundlingCombo[] = [
  {
    id: 'bundling-ayam-utuh-4-5',
    linkedMenuId: 'bundling-ayam-utuh',
    name: 'Bundling Ayam Utuh 1 Ekor (4–5 Orang)',
    paxCount: 5,
    occasion: 'Makan Keluarga & Rombongan Kecil',
    normalPrice: 138000,
    bundlePrice: 115000,
    includes: [
      '1 Ekor Ayam Geprek Utuh Krispi (bisa utuh / potong 8)',
      '4 Nasi Putih Hangat Bungkus Rapi',
      'Sambal Ulek Cobek Terpisah (Level 0–5) & Lalapan Segar',
      '4 Minuman Pilihan (Es Teh Manis / Le Minerale 600ml)',
    ],
    highlightNote: 'Paling favorit untuk makan bareng 4–5 orang — bebas pilih Es Teh atau Le Minerale.',
    imagePath: '/src/assets/images/bundling_ayam_utuh_estetik_plated_1798123384186.jpg',
  },
  {
    id: 'combo-ramean-4',
    linkedMenuId: 'geprek-pedas-nagih',
    name: 'Combo Ramean 4 Orang',
    paxCount: 4,
    occasion: 'Nongkrong & Makan Keluarga Kecil',
    normalPrice: 114000,
    bundlePrice: 96000,
    includes: [
      '4 Ayam Geprek Pilihan (mix Lv. 0–5)',
      '4 Nasi Putih Hangat Bungkus Rapi',
      '1 Tray Kulit, Karage & Tahu Krispi Sharing',
      '4 Cup Sambal Terpisah (Korek / Ijo / Matah)',
      '4 Es Teh Manis atau Lemon Tea Dingin',
    ],
    highlightNote: 'Paling pas buat patungan berempat.',
    imagePath: '/src/assets/images/bundling_party_combo_berempat_1798086702255.jpg',
  },
  {
    id: 'combo-bukber-6',
    linkedMenuId: 'geprek-mozza',
    name: 'Combo Bukber & Kumpul 6 Orang',
    paxCount: 6,
    occasion: 'Bukber, Rapat Tim & Arisan',
    normalPrice: 178000,
    bundlePrice: 149000,
    includes: [
      '6 Ayam Geprek Mix (Original, Mozza, Matah)',
      '6 Nasi Putih Hangat dalam Box Higienis',
      '1 Porsi Dimsum Ayam (6 pcs) + 1 Karage Sharing',
      '6 Cup Sambal Terpisah (bebas atur level)',
      '6 Es Teh Manis, Lemon Tea, atau Es Jeruk',
    ],
    highlightNote: 'Lengkap lauk utama plus camilan meja.',
    imagePath: '/src/assets/images/bundling_event_bucket_acara_1798086702762.jpg',
  },
  {
    id: 'party-box-10',
    linkedMenuId: 'paket-spesial',
    name: 'Party Box Kantor & Kelas 10 Orang',
    paxCount: 10,
    occasion: 'Makan Siang Kantor, Kelas & Ulang Tahun',
    normalPrice: 285000,
    bundlePrice: 239000,
    includes: [
      '10 Box Ayam Geprek Pilihan (bebas mix varian)',
      '10 Nasi Putih Hangat + Lalapan Segar',
      '2 Porsi Ayam Karage + 2 Kulit Krispi Sharing',
      'Gratis 2 Cup Sambal Ekstra (Lv. 1–5)',
      '10 Le Minerale 600ml atau Es Teh Dingin',
    ],
    highlightNote: 'Siap dibagikan rapi untuk 1 tim atau 1 kelas.',
    imagePath: '/src/assets/images/galeri_geprek_box_estetik_1798088026916.jpg',
  },
  {
    id: 'event-mega-20',
    linkedMenuId: 'paket-hemat',
    name: 'Event Mega Combo 20 Orang',
    paxCount: 20,
    occasion: 'Gathering, Seminar, Pengajian & Komunitas',
    normalPrice: 560000,
    bundlePrice: 465000,
    includes: [
      '20 Box Ayam Geprek Mix (bisa request tanpa cabai)',
      '20 Nasi Putih Hangat + Tahu Krispi di Tiap Box',
      '4 Snack Sharing Platter (Karage, Dimsum, Kulit)',
      'Gratis Alat Makan Kayu, Tisu & Sambal Terpisah',
      '20 Minuman Segar (Lemon Tea / Es Jeruk / Air)',
    ],
    highlightNote: 'Harga paling hemat per orang untuk acara besar.',
    imagePath: '/src/assets/images/packaging_menu_geprekaja_1795956416526.jpg',
  },
];

export const NASI_BOX_PACKAGES: NasiBoxPackage[] = [
  {
    id: 'box-hemat',
    name: 'Box Geprek Hemat',
    shortLabel: 'Box Hemat',
    basePrice: 20000,
    contents: 'Ayam Geprek Pedas Nagih / Lombok Ijo + Nasi Putih + Sambal Cup + Lalapan',
    includesDrinkByDefault: false,
    imagePath: '/src/assets/images/galeri_geprek_korek_estetik_1798088024796.jpg',
  },
  {
    id: 'box-spesial',
    name: 'Box Geprek Mozza / Matah',
    shortLabel: 'Box Mozza',
    basePrice: 25000,
    contents: 'Ayam Geprek Mozza atau Sambal Matah + Nasi Putih + Tahu Krispi + Lalapan',
    includesDrinkByDefault: false,
    imagePath: '/src/assets/images/galeri_geprek_mozza_ijo_estetik_1798088025721.jpg',
  },
  {
    id: 'box-komplit',
    name: 'Box Komplit Acara + Minum',
    shortLabel: 'Box Komplit',
    basePrice: 28000,
    contents: 'Ayam Geprek Pilihan + Nasi Putih + Kulit/Tahu Geprek + Le Minerale 600ml / Es Teh',
    includesDrinkByDefault: true,
    imagePath: '/src/assets/images/galeri_geprek_box_estetik_1798088026916.jpg',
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

export function eventBundleToCartItem(combo: EventBundlingCombo): CartItem {
  const summary = `${combo.paxCount} porsi · Mix sambal Lv. 0–5 & snack sharing`;
  return {
    cartKey: buildCartKey(
      `event-bundle:${combo.id}`,
      2,
      summary,
      [],
      'Paket Bundling Event'
    ),
    menuId: combo.linkedMenuId,
    name: combo.name,
    basePrice: combo.normalPrice,
    unitPrice: combo.bundlePrice,
    quantity: 1,
    spiceLevel: 2,
    spiceLabel: 'Mix Level 0–5 (Sambal Terpisah)',
    optionChoice: summary,
    addOnIds: [],
    addOnNames: [],
    note: 'Paket Bundling Event Rombongan',
  };
}

export function buildEventBundleWhatsAppUrl(combo: EventBundlingCombo): string {
  const savings = combo.normalPrice - combo.bundlePrice;
  const perPax = Math.round(combo.bundlePrice / combo.paxCount);
  const lines = [
    '*PESAN PAKET BUNDLING EVENT — GEPREK AJA WONOGIRI*',
    `Paket: ${combo.name} (${combo.paxCount} orang)`,
    `Harga Bundling: *${formatRupiah(combo.bundlePrice)}* (hemat ${formatRupiah(savings)} · ~${formatRupiah(perPax)}/orang)`,
    'Isi Paket:',
    ...combo.includes.map((item) => `- ${item}`),
    '',
    'Mohon konfirmasi jadwal penyiapan & pilihan level pedas. Terima kasih.',
  ];
  return `https://wa.me/${PLATFORM_LINKS.whatsappMain}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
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
  alaCarte?: GroupAlaCarteSummary;
}): string {
  const hasAlaCarte = Boolean(params.alaCarte && params.alaCarte.totalPieces > 0);
  const grandTotal = params.estimate.total + (hasAlaCarte ? params.alaCarte!.subtotal : 0);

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
    hasAlaCarte ? `Subtotal Nasi Box: ${formatRupiah(params.estimate.total)}` : '',
    hasAlaCarte ? '' : '',
    hasAlaCarte
      ? `Tambahan Ala Carte (Tanpa Nasi · ${params.alaCarte!.totalPieces} pcs):`
      : '',
    ...(hasAlaCarte
      ? params.alaCarte!.lines.map(
          (item) => `- ${item.quantity}x ${item.label} — ${formatRupiah(item.lineSubtotal)}`
        )
      : []),
    hasAlaCarte
      ? `Subtotal Ala Carte: ${formatRupiah(params.alaCarte!.subtotal)}`
      : '',
    `Estimasi Total: *${formatRupiah(grandTotal)}*`,
    params.eventNote.trim() ? `Catatan Acara / Tanggal: ${params.eventNote.trim()}` : '',
    '',
    'Mohon konfirmasi ketersediaan jadwal dapur. Terima kasih.',
  ].filter(Boolean);

  return `https://wa.me/${PLATFORM_LINKS.whatsappMain}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

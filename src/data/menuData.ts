export type MenuCategory = 'ayam' | 'paket' | 'olahan' | 'minuman';

export type RiceOptionId = 'nasi-putih';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  categoryLabel: string;
  price: number;
  shortSpec: string;
  description: string;
  featuredTag?: string;
  isSpicyCustomizable?: boolean;
  defaultCutOptions?: string[];
  drinkTempOptions?: string[];
}

export interface SpiceLevelOption {
  level: 0 | 1 | 2 | 3 | 4 | 5;
  name: string;
  intensityTag: string;
  description: string;
  priceDelta: number;
}

export interface ChickenAddOn {
  id: string;
  name: string;
  price: number;
}

export interface RiceOption {
  id: RiceOptionId;
  name: string;
  shortLabel: string;
  tagline: string;
  priceDelta: number;
  priceLabel: string;
  description: string;
  imagePath: string;
  toppings: string[];
}

export interface OutletLocation {
  id: string;
  name: string;
  district: string;
  address: string;
  hours: string;
  prepMinutes: number;
  landmarks: string[];
  amenities: string[];
  googleMapsUrl: string;
  shopeeFoodUrl: string;
  grabFoodUrl: string;
  whatsapp: string;
  mapCoords: { x: number; y: number };
}

export const PLATFORM_LINKS = {
  whatsappMain: '6283821846574',
  shopeeFood: 'https://shopee.co.id/m/shopeefood',
  grabFood: 'https://food.grab.com/id/id/',
} as const;

export const SPICE_LEVELS: SpiceLevelOption[] = [
  {
    level: 0,
    name: 'Original Gurih',
    intensityTag: 'Tidak Pedas',
    description: 'Tanpa sambal sama sekali — aman untuk anak-anak dan penyuka rasa gurih renyah.',
    priceDelta: 0,
  },
  {
    level: 1,
    name: 'Pedas Santai',
    intensityTag: 'Pedas Ringan',
    description: 'Sentuhan sambal tipis untuk aroma bawang putih dan pedas ringan bersahabat.',
    priceDelta: 0,
  },
  {
    level: 2,
    name: 'Pedas Sedang',
    intensityTag: 'Pas Harian',
    description: 'Takaran pedas seimbang favorit makan siang yang nikmat tanpa terlalu menyengat.',
    priceDelta: 0,
  },
  {
    level: 3,
    name: 'Pedas Nagih',
    intensityTag: 'Pedas Mantap',
    description: 'Racikan standar andalan Geprek Aja dengan sensasi pedas gurih yang menggugah selera.',
    priceDelta: 0,
  },
  {
    level: 4,
    name: 'Pedas Ekstra',
    intensityTag: 'Sangat Pedas',
    description: 'Cobekan sambal ulek ekstra pekat bagi pencinta pedas berani.',
    priceDelta: 0,
  },
  {
    level: 5,
    name: 'Pedas Dower',
    intensityTag: 'Super Pedas +Sambal',
    description: 'Porsi sambal ulek melimpah berlimpah bawang untuk tantangan pedas maksimal.',
    priceDelta: 2000,
  },
];

export const CHICKEN_ADDONS: ChickenAddOn[] = [
  { id: 'ayam-karage-mini', name: 'Ekstra Ayam Karage (4 pcs)', price: 12000 },
  { id: 'dimsum-ayam-2', name: 'Ekstra Dimsum Ayam (2 pcs)', price: 9000 },
  { id: 'kulit-tahu-ekstra', name: 'Ekstra Kulit & Tahu Krispi', price: 8000 },
  { id: 'keju-mozza-torch', name: 'Ekstra Keju Mozzarella Torch', price: 6000 },
  { id: 'kentang-goreng', name: 'Ekstra Kentang Goreng Krispi', price: 12000 },
  { id: 'mix-platter', name: 'Ekstra Mix Platter (Kentang, Karage & Dimsum)', price: 22000 },
];

export const RICE_OPTIONS: RiceOption[] = [
  {
    id: 'nasi-putih',
    name: 'Nasi Putih Pulen Hangat',
    shortLabel: 'Nasi Putih',
    tagline: 'Pulen Hangat · Gratis Semua Paket',
    priceDelta: 0,
    priceLabel: 'Standar Rp 0',
    description:
      'Seluruh pesanan ayam geprek maupun paket di Geprek Aja disajikan dengan nasi putih pulen hangat dari beras pilihan lokal, lengkap dengan taburan bawang goreng dan lalapan mentimun-kemangi segar.',
    imagePath: '/src/assets/images/nasi_putih_geprek_1795870096253.jpg',
    toppings: [
      'Nasi putih pulen porsi kenyang hangat',
      'Taburan bawang merah goreng renyah',
      'Lalapan irisan mentimun & daun kemangi segar',
    ],
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Kategori Ayam Geprek (7)
  {
    id: 'geprek-mozza',
    name: 'Ayam Geprek Mozza',
    category: 'ayam',
    categoryLabel: 'Ayam Geprek',
    price: 26000,
    shortSpec: 'Ayam Krispi + Keju Mozza Torch + Nasi',
    description:
      'Ayam geprek tepung renyah disiram sambal ulek cobek dan selimut lelehan keju mozzarella panggang torch yang gurih. Sudah include nasi putih hangat.',
    featuredTag: 'Terlaris',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah', 'Sayap'],
  },
  {
    id: 'geprek-lombok-ijo',
    name: 'Ayam Geprek Lombok Ijo',
    category: 'ayam',
    categoryLabel: 'Ayam Geprek',
    price: 23000,
    shortSpec: 'Sambal Cabai Hijau Segar + Nasi',
    description:
      'Ayam krispi hangat digeprek bersama sambal cabai hijau tumbuk kasar, bawang merah, dan aroma daun jeruk. Sudah include nasi putih hangat.',
    featuredTag: 'Wangi Segar',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah', 'Sayap'],
  },
  {
    id: 'geprek-pedas-nagih',
    name: 'Ayam Geprek Pedas Nagih',
    category: 'ayam',
    categoryLabel: 'Ayam Geprek',
    price: 22000,
    shortSpec: 'Sambal Bawang Cobek Khas + Nasi',
    description:
      'Menu andalan ayam geprek goreng dadakan dengan sambal bawang ulek panas yang pedasnya nempel di tiap suapan. Sudah include nasi putih hangat.',
    featuredTag: 'Signature',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah', 'Sayap'],
  },
  {
    id: 'geprek-sambal-matah',
    name: 'Ayam Geprek Sambal Matah',
    category: 'ayam',
    categoryLabel: 'Ayam Geprek',
    price: 24000,
    shortSpec: 'Irisan Serai, Bawang & Jeruk Limau + Nasi',
    description:
      'Ayam geprek renyah dipadukan irisan segar bawang merah, serai, daun jeruk, dan perasan jeruk limau wangi. Sudah include nasi putih hangat.',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah', 'Sayap'],
  },
  {
    id: 'geprek-ayam-keju',
    name: 'Geprek Saus Keju',
    category: 'ayam',
    categoryLabel: 'Ayam Geprek',
    price: 25000,
    shortSpec: 'Saus Keju Creamy & Gurih + Nasi',
    description:
      'Ayam krispi geprek yang dilumuri saus keju kental gurih creamy — favorit pelajar dan pecinta paduan pedas-gurih. Sudah include nasi putih hangat.',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah', 'Sayap'],
  },
  {
    id: 'geprek-sambal-korek',
    name: 'Ayam Geprek Sambal Korek',
    category: 'ayam',
    categoryLabel: 'Ayam Geprek',
    price: 22000,
    shortSpec: 'Sambal Korek Siram Minyak Panas + Nasi',
    description:
      'Racikan klasik cabai rawit dan bawang putih mentah yang disiram minyak panas mendidih di atas ayam krispi hangat. Sudah include nasi putih hangat.',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah', 'Sayap'],
  },
  {
    id: 'geprek-bakar-madu',
    name: 'Ayam Geprek Bakar Madu',
    category: 'ayam',
    categoryLabel: 'Ayam Geprek',
    price: 26000,
    shortSpec: 'Bakar Madu Karamel & Sambal + Nasi',
    description:
      'Ayam geprek olesan madu dan kecap manis yang dibakar karamel, memadukan rasa manis-smoky dengan sambal ulek. Sudah include nasi putih hangat.',
    featuredTag: 'Baru',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah'],
  },

  // Kategori Menu Paket (6)
  {
    id: 'bundling-ayam-utuh',
    name: 'Bundling Ayam Utuh 1 Ekor (4–5 Orang)',
    category: 'paket',
    categoryLabel: 'Menu Paket',
    price: 115000,
    shortSpec: '1 Ekor Ayam Utuh + 4 Nasi Putih + 4 Es Teh / Le Minerale',
    description:
      'Paket sharing ramean berisi 1 ekor ayam geprek krispi utuh bumbu pedas gurih (bisa utuh atau dipotong 8), 4 nasi putih hangat bungkus rapi, sambal ulek segar terpisah, lalapan mentimun, dan 4 minuman pilihan Es Teh Manis atau Le Minerale 600ml.',
    featuredTag: 'Favorit Rombongan',
    isSpicyCustomizable: true,
    defaultCutOptions: [
      'Ayam Utuh + Es Teh Manis',
      'Ayam Utuh + Le Minerale',
      'Ayam Utuh + Mix (2 Es Teh + 2 Le Minerale)',
      'Potong 8 + Mix Minuman',
    ],
  },
  {
    id: 'paket-duo',
    name: 'Paket Duo Berdua',
    category: 'paket',
    categoryLabel: 'Menu Paket',
    price: 52000,
    shortSpec: '2 Ayam Geprek + 2 Nasi + 2 Es Teh',
    description:
      'Paket makan berdua lebih hemat berisi 2 porsi Ayam Geprek pilihan, 2 nasi hangat, lalapan segar, dan 2 Es Teh Manis.',
    featuredTag: 'Hemat Berdua',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada + Paha', '2 Dada', '2 Paha Atas'],
  },
  {
    id: 'paket-hemat',
    name: 'Paket Hemat Pribadi',
    category: 'paket',
    categoryLabel: 'Menu Paket',
    price: 25000,
    shortSpec: '1 Ayam Geprek + Nasi + Es Teh',
    description:
      'Pilihan makan siang praktis satu porsi Ayam Geprek Pedas Nagih lengkap dengan nasi pulen hangat dan Es Teh Manis.',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah', 'Sayap'],
  },
  {
    id: 'paket-spesial',
    name: 'Paket Spesial Komplit',
    category: 'paket',
    categoryLabel: 'Menu Paket',
    price: 32000,
    shortSpec: 'Geprek + Telur + Tahu + Es Teh',
    description:
      'Porsi kenyang maksimal berisi Ayam Geprek pilihan, nasi hangat, telur dadar krispi, tahu krispi, lalapan, dan Es Teh Manis.',
    featuredTag: 'Porsi Puas',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah'],
  },
  {
    id: 'paket-dower',
    name: 'Paket Dower Ekstra Sambal',
    category: 'paket',
    categoryLabel: 'Menu Paket',
    price: 29000,
    shortSpec: 'Ayam Geprek + Sambal Double + Es Jeruk',
    description:
      'Paket pemadam pedas berisi Ayam Geprek sambal ulek porsi ganda, nasi pulen hangat, serta Es Jeruk peras segar.',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah'],
  },
  {
    id: 'paket-pelajar',
    name: 'Paket Pelajar & Mahasiswa',
    category: 'paket',
    categoryLabel: 'Menu Paket',
    price: 15000,
    shortSpec: 'Sayap Geprek + Nasi + Es Teh (Khusus KTM/Kartu Pelajar)',
    description:
      'Harga khusus ramah kantong dengan potongan Sayap krispi hangat, nasi pulen, dan Es Teh cukup tunjukkan Kartu Tanda Pelajar atau KTM.',
    featuredTag: 'Harga Pelajar',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Sayap', 'Paha Bawah'],
  },

  // Kategori Ala Carte & Add-ons (13: 4 Potongan Ayam Tanpa Nasi + 9 Olahan & Add-ons)
  {
    id: 'alacarte-sayap',
    name: 'Sayap Ayam Krispi (Ala Carte)',
    category: 'olahan',
    categoryLabel: 'Ala Carte & Add-ons',
    price: 10000,
    shortSpec: '1 Potong Sayap · Tanpa Nasi',
    description:
      'Satu potong sayap ayam goreng tepung renyah hangat tanpa nasi. Cocok sebagai lauk tambahan atau camilan dengan pilihan original krispi atau sambal ulek level 0–5.',
    featuredTag: 'Tanpa Nasi',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Original Krispi', 'Sambal Geprek Pisah', 'Geprek Campur'],
  },
  {
    id: 'alacarte-paha-bawah',
    name: 'Paha Bawah Krispi (Ala Carte)',
    category: 'olahan',
    categoryLabel: 'Ala Carte & Add-ons',
    price: 13000,
    shortSpec: '1 Potong Paha Bawah · Tanpa Nasi',
    description:
      'Satu potong paha bawah (drumstick) ayam goreng tepung krispi juicy tanpa nasi. Pas untuk tambahan lauk bersama paket favoritmu atau cocol sambal bawang.',
    featuredTag: 'Tanpa Nasi',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Original Krispi', 'Sambal Geprek Pisah', 'Geprek Campur'],
  },
  {
    id: 'alacarte-paha-atas',
    name: 'Paha Atas Krispi (Ala Carte)',
    category: 'olahan',
    categoryLabel: 'Ala Carte & Add-ons',
    price: 15000,
    shortSpec: '1 Potong Paha Atas · Tanpa Nasi',
    description:
      'Satu potong paha atas ayam goreng tepung krispi berdaging empuk dan juicy tanpa nasi. Pilihan lauk satuan favorit dengan opsi sambal ulek terpisah atau digeprek.',
    featuredTag: 'Tanpa Nasi',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Original Krispi', 'Sambal Geprek Pisah', 'Geprek Campur'],
  },
  {
    id: 'alacarte-dada',
    name: 'Dada Ayam Krispi (Ala Carte)',
    category: 'olahan',
    categoryLabel: 'Ala Carte & Add-ons',
    price: 16000,
    shortSpec: '1 Potong Dada · Tanpa Nasi',
    description:
      'Satu potong dada ayam goreng tepung krispi tebal berdaging padat tanpa nasi. Cocok bagi penggemar porsi daging lebih puas tanpa tambahan nasi.',
    featuredTag: 'Tanpa Nasi',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Original Krispi', 'Sambal Geprek Pisah', 'Geprek Campur'],
  },
  {
    id: 'ayam-karage',
    name: 'Ayam Karage Krispi',
    category: 'olahan',
    categoryLabel: 'Ala Carte & Add-ons',
    price: 16000,
    shortSpec: '8 Potong Fillet Paha Tanpa Tulang',
    description:
      'Potongan daging ayam tanpa tulang berbumbu bawang putih dan jahe, digoreng renyah keemasan — favorit anak dan camilan.',
    featuredTag: 'Ramah Anak',
    isSpicyCustomizable: false,
    defaultCutOptions: ['Original Gurih', 'Cocol Sambal Pisah', 'Saus Keju'],
  },
  {
    id: 'chicken-katsu-geprek',
    name: 'Chicken Katsu Geprek',
    category: 'olahan',
    categoryLabel: 'Ala Carte & Add-ons',
    price: 24000,
    shortSpec: 'Fillet Dada Balut Tepung Roti Panko',
    description:
      'Fillet dada ayam tebal berlapis tepung roti panko renyah, disajikan dengan pilihan sambal ulek atau saus teriyaki.',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Fillet Dada Krispi'],
  },
  {
    id: 'dimsum-ayam',
    name: 'Dimsum Ayam Kukus',
    category: 'olahan',
    categoryLabel: 'Ala Carte & Add-ons',
    price: 15000,
    shortSpec: '4 Pcs Dimsum + Chili Oil / Saus',
    description:
      'Dimsum ayam udang kukus hangat bertekstur lembut dengan isian padat dan pendamping chili oil atau saus manis.',
    isSpicyCustomizable: false,
    defaultCutOptions: ['Chili Oil Pisah', 'Saus Tomat Manis (Anak)'],
  },
  {
    id: 'ayam-keju-bites',
    name: 'Ayam Keju Bites',
    category: 'olahan',
    categoryLabel: 'Ala Carte & Add-ons',
    price: 17000,
    shortSpec: 'Popcorn Ayam + Taburan Keju',
    description:
      'Bola-bola fillet ayam renyah seukuran gigitan dengan taburan bumbu keju gurih — cocok untuk ngemil sambil nongkrong.',
    isSpicyCustomizable: false,
    defaultCutOptions: ['Tabur Keju Gurih', 'Barbeque Manis'],
  },
  {
    id: 'kulit-tahu-krispi',
    name: 'Kulit & Tahu Krispi',
    category: 'olahan',
    categoryLabel: 'Ala Carte & Add-ons',
    price: 12000,
    shortSpec: 'Kulit Ayam Renyah + Tahu Pong',
    description:
      'Paduan kulit ayam goreng kering super renyah dan tahu pong krispi lengkap dengan cocolan sambal bawang terpisah.',
    isSpicyCustomizable: false,
    defaultCutOptions: ['Sambal Bawang Pisah', 'Original Tanpa Sambal'],
  },
  {
    id: 'telur-dadar-geprek',
    name: 'Telur Dadar Geprek',
    category: 'olahan',
    categoryLabel: 'Ala Carte & Add-ons',
    price: 13000,
    shortSpec: 'Telur Dadar Keriting Renyah',
    description:
      'Telur dadar lebar goreng pinggir keriting renyah digeprek di atas cobek sambal sesuai selera level pedasmu.',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dengan Nasi Putih', 'Lauk Saja'],
  },
  {
    id: 'mie-goreng-geprek',
    name: 'Mie Goreng Geprek',
    category: 'olahan',
    categoryLabel: 'Ala Carte & Add-ons',
    price: 18000,
    shortSpec: 'Mie Goreng Spesial + Ayam Suwir Krispi',
    description:
      'Mie goreng kenyal tumis bumbu gurih dilengkapi topping ayam krispi suwir, telur ceplok, dan sambal ulek pilihan.',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Mie Goreng Original', 'Mie Pedas Nyemek'],
  },
  {
    id: 'kentang-goreng',
    name: 'Kentang Goreng Krispi',
    category: 'olahan',
    categoryLabel: 'Ala Carte & Add-ons',
    price: 14000,
    shortSpec: 'French Fries Renyah + Saus Sambal & Keju',
    description:
      'Kentang goreng shoestring keemasan dengan taburan bumbu gurih ringan, lengkap dengan cocolan saus sambal dan saus keju creamy.',
    featuredTag: 'Favorit Add-on',
    isSpicyCustomizable: false,
    defaultCutOptions: ['Original Gurih', 'Tabur Keju', 'Cocol Saus Pedas'],
  },
  {
    id: 'mix-platter',
    name: 'Mix Platter Sharing',
    category: 'olahan',
    categoryLabel: 'Ala Carte & Add-ons',
    price: 28000,
    shortSpec: 'Kentang + Karage + Dimsum + Kulit & Tahu Krispi',
    description:
      'Satu papan camilan lengkap untuk dinikmati bersama: kentang goreng, ayam karage, dimsum kukus, kulit ayam krispi, tahu krispi, plus 3 saus cocol.',
    featuredTag: 'Pas Sharing',
    isSpicyCustomizable: false,
    defaultCutOptions: ['Original + 3 Saus Mix', 'Sambal Geprek Pisah'],
  },

  // Kategori Minuman (8)
  {
    id: 'es-teh-manis',
    name: 'Es Teh Manis',
    category: 'minuman',
    categoryLabel: 'Minuman',
    price: 6000,
    shortSpec: 'Cup Jumbo 500ml Teh Melati',
    description:
      'Seduhan daun teh melati wangi dengan gula tebu murni dan es batu kristal yang menyegarkan tenggorokan.',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Es Normal', 'Sedikit Es', 'Hangat / Tanpa Es'],
  },
  {
    id: 'le-minerale',
    name: 'Le Minerale 600ml',
    category: 'minuman',
    categoryLabel: 'Minuman',
    price: 5000,
    shortSpec: 'Botol Kemasan Segel 600ml',
    description:
      'Air mineral pegunungan dalam kemasan botol 600ml tersegel higienis — tersedia pilihan dingin maupun suhu ruang.',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Dingin', 'Suhu Ruang'],
  },
  {
    id: 'lemon-tea',
    name: 'Lemon Tea Segar',
    category: 'minuman',
    categoryLabel: 'Minuman',
    price: 8000,
    shortSpec: 'Teh + Perasan Lemon 450ml',
    description:
      'Perpaduan teh dingin wangi dengan perasan jeruk lemon segar untuk menyeimbangkan rasa gurih pedas ayam geprek.',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Es Normal', 'Sedikit Es', 'Hangat'],
  },
  {
    id: 'es-jeruk',
    name: 'Es Jeruk Peras',
    category: 'minuman',
    categoryLabel: 'Minuman',
    price: 8000,
    shortSpec: 'Perasan Jeruk Pontianak Murni',
    description:
      'Minuman jeruk peras manis asam alami kaya vitamin C, penawar pedas paling ampuh setelah menyantap sambal ulek.',
    featuredTag: 'Penawar Pedas',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Es Normal', 'Sedikit Es', 'Hangat'],
  },
  {
    id: 'es-milo',
    name: 'Es Milo Cokelat',
    category: 'minuman',
    categoryLabel: 'Minuman',
    price: 10000,
    shortSpec: 'Cokelat Malt Kental Favorit Anak',
    description:
      'Minuman cokelat malt kental manis dan dingin — minuman paling disukai anak-anak dan pelajar.',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Es Normal', 'Sedikit Es'],
  },
  {
    id: 'es-teh-tarik',
    name: 'Es Teh Tarik Susu',
    category: 'minuman',
    categoryLabel: 'Minuman',
    price: 10000,
    shortSpec: 'Teh Susu Creamy Berbusa Halus',
    description:
      'Racikan teh pekat dan susu kental manis creamy dengan buih lembut untuk meredakan sensasi pedas sambal cobek.',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Es Normal', 'Sedikit Es'],
  },
  {
    id: 'es-kopi-gula-aren',
    name: 'Es Kopi Susu Mbok Sri',
    category: 'minuman',
    categoryLabel: 'Minuman',
    price: 13000,
    shortSpec: 'Kopi Espresso + Susu & Gula Aren',
    description:
      'Es kopi susu kekinian racikan Mbok Sri dengan gula aren asli, creamy dan pas menemani waktu kerja atau kuliah.',
    featuredTag: 'Favorit',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Es Normal', 'Less Sugar'],
  },
  {
    id: 'es-seger-mbok-sri',
    name: 'Es Seger Mbok Sri',
    category: 'minuman',
    categoryLabel: 'Minuman',
    price: 12000,
    shortSpec: 'Selasih, Coco Jelly & Sirup Frambozen',
    description:
      'Minuman signature dingin warna cerah berisi jeli kelapa lembut, biji selasih, dan perasan jeruk nipis segar.',
    featuredTag: 'Signature',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Es Normal', 'Sedikit Es'],
  },
];

export const OUTLETS: OutletLocation[] = [
  {
    id: 'wonogiri-kota',
    name: 'Outlet Wonogiri Kota (Pusat)',
    district: 'Kec. Wonogiri Kota, Kab. Wonogiri',
    address: 'Jl. Jend. Sudirman No. 88 (Depan Alun-Alun Giri Krida Bakti), Wonogiri',
    hours: 'Setiap Hari · 10:00 – 22:00 WIB',
    prepMinutes: 10,
    landmarks: ['Alun-Alun Wonogiri', 'SMAN 1 Wonogiri', 'Pasar Kota Wonogiri'],
    amenities: ['Indoor AC Nyaman', 'Kursi Makan Balita', 'Musholla Bersih', 'Wi-Fi & Parkir Luas'],
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Alun-Alun+Giri+Krida+Bakti+Wonogiri',
    shopeeFoodUrl: 'https://shopee.co.id/m/shopeefood',
    grabFoodUrl: 'https://food.grab.com/id/id/',
    whatsapp: '6283821846574',
    mapCoords: { x: 305, y: 170 },
  },
  {
    id: 'selogiri',
    name: 'Outlet Selogiri Wonogiri',
    district: 'Kec. Selogiri, Kab. Wonogiri',
    address: 'Jl. Raya Solo–Wonogiri KM 5 (Dekat Terminal Giri Adipura), Selogiri',
    hours: 'Setiap Hari · 10:00 – 22:00 WIB',
    prepMinutes: 11,
    landmarks: ['Terminal Giri Adipura', 'RSUD dr. Soediran Mangun Sumarso', 'Pertigaan Krisak'],
    amenities: ['Sofa Booth Keluarga', 'Kursi Anak', 'Musholla & Toilet', 'Area Rombongan Bus'],
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Terminal+Giri+Adipura+Selogiri+Wonogiri',
    shopeeFoodUrl: 'https://shopee.co.id/m/shopeefood',
    grabFoodUrl: 'https://food.grab.com/id/id/',
    whatsapp: '6283821846574',
    mapCoords: { x: 210, y: 115 },
  },
  {
    id: 'baturetno',
    name: 'Outlet Baturetno Wonogiri',
    district: 'Kec. Baturetno, Kab. Wonogiri',
    address: 'Jl. Raya Baturetno–Pacitan No. 24 (Dekat Pasar Baturetno), Wonogiri Selatan',
    hours: 'Setiap Hari · 10:00 – 21:30 WIB',
    prepMinutes: 12,
    landmarks: ['Pasar Baturetno', 'Alun-Alun Baturetno', 'Terminal Baturetno'],
    amenities: ['Ruang Keluarga Luas', 'High Chair Anak', 'Musholla Nyaman', 'Parkir Motor & Mobil'],
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Pasar+Baturetno+Wonogiri',
    shopeeFoodUrl: 'https://shopee.co.id/m/shopeefood',
    grabFoodUrl: 'https://food.grab.com/id/id/',
    whatsapp: '6283821846574',
    mapCoords: { x: 465, y: 255 },
  },
];

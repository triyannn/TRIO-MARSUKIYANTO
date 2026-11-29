export type MenuCategory = 'ayam' | 'paket' | 'olahan' | 'minuman';

export interface SpiceLevelOption {
  level: 0 | 1 | 2 | 3 | 4 | 5;
  name: string;
  intensityTag: string;
  description: string;
  priceDelta: number;
}

export interface AddOnOption {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  categoryLabel: string;
  price: number;
  description: string;
  shortSpec: string;
  isSpicyCustomizable: boolean;
  defaultCutOptions?: string[];
  drinkTempOptions?: string[];
  featuredTag?: string;
}

export interface OutletLocation {
  id: string;
  name: string;
  district: string;
  address: string;
  hours: string;
  phone: string;
  whatsapp: string;
  googleMapsUrl: string;
  shopeeFoodUrl: string;
  grabFoodUrl: string;
  prepMinutes: number;
  amenities: string[];
  landmarks: string[];
  mapCoords: { x: number; y: number };
}

export const SPICE_LEVELS: SpiceLevelOption[] = [
  {
    level: 0,
    name: 'Original',
    intensityTag: 'Tanpa Pedas',
    description: 'Gurih renyah tanpa sambal ulek',
    priceDelta: 0,
  },
  {
    level: 1,
    name: 'Pedas Santai',
    intensityTag: 'Pedas Ringan',
    description: 'Hangat ringan cocok untuk pemula',
    priceDelta: 0,
  },
  {
    level: 2,
    name: 'Pedas Sedang',
    intensityTag: 'Pedas Pas',
    description: 'Seimbang antara gurih dan pedas',
    priceDelta: 0,
  },
  {
    level: 3,
    name: 'Pedas Nagih',
    intensityTag: 'Pedas Mantap',
    description: 'Racikan standar favorit pelanggan',
    priceDelta: 0,
  },
  {
    level: 4,
    name: 'Pedas Ekstra',
    intensityTag: 'Pedas Tinggi',
    description: 'Ulekan rawit merah lebih terasa dan menggigit',
    priceDelta: 0,
  },
  {
    level: 5,
    name: 'Pedas Maksimal',
    intensityTag: 'Level Puncak',
    description: 'Racikan sambal paling pedas maksimal khas Geprek Aja',
    priceDelta: 2000,
  },
];

export const CHICKEN_ADDONS: AddOnOption[] = [
  { id: 'nasi-putih', name: 'Tambah Nasi Putih Hangat', price: 5000 },
  { id: 'ekstra-mozza', name: 'Ekstra Keju Mozza Torch', price: 7000 },
  { id: 'ekstra-saus-keju', name: 'Ekstra Saus Keju Lumer', price: 6000 },
  { id: 'ayam-karage-mini', name: 'Add-on Ayam Karage Mini (4 pcs)', price: 12000 },
  { id: 'dimsum-ayam-2', name: 'Add-on Dimsum Ayam (2 pcs)', price: 9000 },
  { id: 'ekstra-sambal', name: 'Ekstra Sambal Ulek Cup', price: 4000 },
];

export type RiceOptionId = 'nasi-putih' | 'nasi-daun-jeruk';

export interface RiceOption {
  id: RiceOptionId;
  name: string;
  shortLabel: string;
  priceDelta: number;
  priceLabel: string;
  tagline: string;
  description: string;
  toppings: string[];
  imagePath: string;
}

export const RICE_OPTIONS: RiceOption[] = [
  {
    id: 'nasi-putih',
    name: 'Nasi Putih Pulen Hangat',
    shortLabel: 'Nasi Putih',
    priceDelta: 0,
    priceLabel: 'Standar · Gratis',
    tagline: 'Beras pulen hangat + bawang goreng renyah & timun segar',
    description:
      'Nasi putih pulen yang selalu disajikan hangat mengepul, dilengkapi taburan bawang merah goreng renyah dan irisan timun lalapan segar.',
    toppings: [
      'Beras Putih Pulen Hangat',
      'Taburan Bawang Merah Goreng Renyah',
      'Irisan Timun Lalapan Segar',
    ],
    imagePath: '/src/assets/images/nasi_putih_geprek_1795870096253.jpg',
  },
  {
    id: 'nasi-daun-jeruk',
    name: 'Nasi Daun Jeruk Wangi',
    shortLabel: 'Nasi Daun Jeruk',
    priceDelta: 3000,
    priceLabel: '+Rp 3.000',
    tagline: 'Tumis bawang putih + irisan daun jeruk purut & bawang goreng',
    description:
      'Nasi gurih aromatik yang dimasak dengan tumisan bawang putih dan margarin gurih, diaduk bersama irisan halus daun jeruk purut segar dan bawang goreng krispi.',
    toppings: [
      'Irisan Halus Daun Jeruk Purut Segar',
      'Tumisan Bawang Putih & Margarin Gurih',
      'Taburan Bawang Merah Goreng Krispi',
    ],
    imagePath: '/src/assets/images/nasi_daun_jeruk_1795870096403.jpg',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'geprek-mozza',
    name: 'Ayam Geprek Mozza',
    category: 'ayam',
    categoryLabel: 'Ayam Geprek',
    price: 26000,
    description:
      'Ayam geprek tepung renyah disiram sambal ulek segar lalu ditutup lelehan keju mozzarella yang di-torch.',
    shortSpec: 'Keju Mozza Torch · Level 0–5',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah'],
    featuredTag: 'Terlaris',
  },
  {
    id: 'geprek-lombok-ijo',
    name: 'Geprek Lombok Ijo',
    category: 'ayam',
    categoryLabel: 'Ayam Geprek',
    price: 23000,
    description:
      'Paduan ayam krispi dengan sambal cabai hijau besar, rawit hijau, bawang merah, dan aroma daun jeruk purut.',
    shortSpec: 'Sambal Hijau Segar · Level 0–5',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah'],
  },
  {
    id: 'geprek-pedas-nagih',
    name: 'Geprek Pedas Nagih',
    category: 'ayam',
    categoryLabel: 'Ayam Geprek',
    price: 22000,
    description:
      'Menu andalan dengan ulekan cabai rawit merah, bawang putih goreng, dan taburan bawang renyah khas Geprek Aja.',
    shortSpec: 'Sambal Bawang Merah · Level 0–5',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah'],
    featuredTag: 'Favorit',
  },
  {
    id: 'geprek-sambal-matah',
    name: 'Geprek Sambal Matah',
    category: 'ayam',
    categoryLabel: 'Ayam Geprek',
    price: 24000,
    description:
      'Ayam geprek gurih dengan siraman sambal matah irisan bawang merah, serai wangi, daun jeruk, dan minyak kelapa hangat.',
    shortSpec: 'Sambal Matah Segar · Level 0–5',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah'],
  },
  {
    id: 'geprek-ayam-keju',
    name: 'Geprek Saus Keju',
    category: 'ayam',
    categoryLabel: 'Ayam Geprek',
    price: 25000,
    description:
      'Ayam geprek renyah berpadu saus keju cheddar lumer dan sambal bawang ulek yang creamy sekaligus pedas.',
    shortSpec: 'Saus Keju Creamy · Level 0–5',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah'],
  },
  {
    id: 'geprek-sambal-korek',
    name: 'Geprek Sambal Korek',
    category: 'ayam',
    categoryLabel: 'Ayam Geprek',
    price: 22000,
    description:
      'Ayam geprek krispi disiram sambal korek bawang putih ulek kasar dengan siraman minyak goreng panas yang wangi gurih.',
    shortSpec: 'Sambal Korek Panas · Level 0–5',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah'],
    featuredTag: 'Baru',
  },
  {
    id: 'geprek-bakar-madu',
    name: 'Geprek Bakar Madu',
    category: 'ayam',
    categoryLabel: 'Ayam Geprek',
    price: 26000,
    description:
      'Ayam geprek renyah berbalut glaze madu karamel bakar yang gurih manis berpadu sambal ulek cobek sesuai level pilihan.',
    shortSpec: 'Glaze Madu Bakar · Level 0–5',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Dada', 'Paha Atas', 'Paha Bawah'],
    featuredTag: 'Spesial',
  },
  {
    id: 'paket-duo',
    name: 'Paket Duo',
    category: 'paket',
    categoryLabel: 'Menu Paket',
    price: 52000,
    description:
      'Hemat berdua: 2 porsi Ayam Geprek pilihan (Mozza/Lombok Ijo/Pedas Nagih), 2 Nasi Putih hangat, lalapan, dan 2 Es Teh Manis.',
    shortSpec: '2 Ayam + 2 Nasi + 2 Es Teh',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Campur (Dada & Paha)', 'Semua Dada', 'Semua Paha'],
    featuredTag: 'Hemat Berdua',
  },
  {
    id: 'paket-hemat',
    name: 'Paket Hemat',
    category: 'paket',
    categoryLabel: 'Menu Paket',
    price: 25000,
    description:
      'Kombo lengkap untuk makan siang praktis: 1 Ayam Geprek Pedas Nagih atau Lombok Ijo, 1 Nasi Putih, lalapan, dan 1 Es Teh Manis.',
    shortSpec: '1 Ayam + Nasi + Es Teh Manis',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Paha Atas', 'Dada', 'Paha Bawah'],
    featuredTag: 'Best Value',
  },
  {
    id: 'paket-spesial',
    name: 'Paket Spesial',
    category: 'paket',
    categoryLabel: 'Menu Paket',
    price: 32000,
    description:
      'Kombo porsi puas: 1 Ayam Geprek pilihan, Nasi Putih hangat, Telur Dadar krispi, Kulit Goreng renyah, lalapan, dan 1 Es Teh Manis.',
    shortSpec: 'Ayam + Nasi + Telur & Kulit + Minum',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Paha Atas', 'Dada', 'Paha Bawah'],
    featuredTag: 'Komplit',
  },
  {
    id: 'paket-dower',
    name: 'Paket Dower',
    category: 'paket',
    categoryLabel: 'Menu Paket',
    price: 29000,
    description:
      'Menu favorit pencinta pedas: 1 Ayam Geprek dengan ekstra siraman sambal dower pedas gurih, Nasi Putih, Tahu Geprek, lalapan, dan Es Teh Manis.',
    shortSpec: 'Ekstra Sambal + Nasi + Tahu + Minum',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Paha Atas', 'Dada', 'Paha Bawah'],
    featuredTag: 'Pecinta Pedas',
  },
  {
    id: 'paket-pelajar',
    name: 'Paket Pelajar & Mahasiswa',
    category: 'paket',
    categoryLabel: 'Menu Paket',
    price: 15000,
    description:
      'Porsi khusus pelajar & mahasiswa: Ayam Geprek Sayap renyah + Nasi Putih hangat + sambal pilihan. Wajib menunjukkan Kartu Tanda Pelajar atau KTM Mahasiswa di kasir.',
    shortSpec: 'Sayap + Nasi · Tunjukkan Kartu Pelajar/KTM',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Sayap (Wajib Tunjukkan Kartu Pelajar/KTM)'],
    featuredTag: 'Promo Pelajar',
  },
  {
    id: 'ayam-karage',
    name: 'Ayam Karage Krispi',
    category: 'olahan',
    categoryLabel: 'Olahan & Add-ons',
    price: 16000,
    description:
      'Potongan paha ayam fillet tanpa tulang dimarinasi jahe bawang, digoreng renyah keemasan dengan pilihan cocolan sambal atau saus keju.',
    shortSpec: '6 pcs Fillet · Pilihan Level 0–5',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Saus Sambal Ulek', 'Saus Keju', 'Original Mayo'],
    featuredTag: 'Add-on Populer',
  },
  {
    id: 'chicken-katsu-geprek',
    name: 'Chicken Katsu Geprek',
    category: 'olahan',
    categoryLabel: 'Olahan & Add-ons',
    price: 24000,
    description:
      'Fillet dada ayam tanpa tulang berbalut tepung roti panko keemasan yang renyah, digeprek dengan sambal ulek cobek atau siraman saus keju.',
    shortSpec: 'Fillet Katsu Panko · Level 0–5',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Fillet Katsu Sambal Geprek', 'Katsu + Saus Keju'],
    featuredTag: 'Olahan Baru',
  },
  {
    id: 'dimsum-ayam',
    name: 'Dimsum Ayam Kukus',
    category: 'olahan',
    categoryLabel: 'Olahan & Add-ons',
    price: 15000,
    description:
      '4 buah dimsum daging paha ayam cincang lembut dengan topping wortel parut dan cocolan saus chili oil atau sambal pedas manis.',
    shortSpec: '4 pcs Kukus · Chili Oil / Manis',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Saus Chili Oil', 'Saus Asam Manis'],
  },
  {
    id: 'ayam-keju-bites',
    name: 'Ayam Keju Bites',
    category: 'olahan',
    categoryLabel: 'Olahan & Add-ons',
    price: 17000,
    description:
      'Camilan ayam dadu krispi berlapis bumbu gurih dengan siraman saus keju lumer dan taburan bubuk cabai.',
    shortSpec: 'Porsi Sharing · Saus Keju Lumer',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Saus Keju Original', 'Keju + Tabur Cabai'],
  },
  {
    id: 'kulit-tahu-krispi',
    name: 'Kulit Krispi & Tahu Geprek',
    category: 'olahan',
    categoryLabel: 'Olahan & Add-ons',
    price: 12000,
    description:
      'Kombinasi kulit ayam goreng garing dan tahu putih krispi digeprek bersama sambal ulek segar.',
    shortSpec: 'Pelengkap Renyah · Level 0–5',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Kulit + Tahu', 'Full Kulit Krispi', 'Full Tahu Geprek'],
  },
  {
    id: 'telur-dadar-geprek',
    name: 'Telur Dadar Geprek',
    category: 'olahan',
    categoryLabel: 'Olahan & Add-ons',
    price: 13000,
    description:
      'Telur dadar tebal dengan pinggiran keriting renyah yang digeprek bersama ulekan sambal segar Level 0–5, taburan bawang goreng, dan lalapan timun kemangi.',
    shortSpec: 'Dadar Krispi Renda · Level 0–5',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Original Krispi', 'Isi Daun Bawang', 'Ekstra Rawit Ulek'],
    featuredTag: 'Hemat',
  },
  {
    id: 'mie-goreng-geprek',
    name: 'Mie Goreng Geprek',
    category: 'olahan',
    categoryLabel: 'Olahan & Add-ons',
    price: 18000,
    description:
      'Mie goreng bumbu gurih lengkap dengan potongan ayam geprek krispi, siraman sambal ulek cobek sesuai level, telur mata sapi, sawi hijau, dan bawang goreng.',
    shortSpec: 'Mie Goreng + Ayam Krispi · Level 0–5',
    isSpicyCustomizable: true,
    defaultCutOptions: ['Mie + Ayam Geprek', 'Mie + Telur Ceplok + Ayam'],
    featuredTag: 'Favorit',
  },
  {
    id: 'es-teh-manis',
    name: 'Es Teh Manis',
    category: 'minuman',
    categoryLabel: 'Minuman Pendamping',
    price: 6000,
    description:
      'Seduhan teh melati pilihan dengan gula murni dan es batu kristal untuk meredakan sensasi pedas di setiap suapan.',
    shortSpec: 'Gelas 450ml · Gula Asli',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Es Normal', 'Sedikit Es', 'Tanpa Es (Hangat)'],
  },
  {
    id: 'le-minerale',
    name: 'Le Minerale',
    category: 'minuman',
    categoryLabel: 'Minuman Pendamping',
    price: 5000,
    description:
      'Air mineral kemasan Le Minerale 600ml dari sumber pegunungan pilihan dengan kesegaran mineral alami, tersedia dingin dari showcase maupun suhu ruang.',
    shortSpec: 'Botol 600ml · Dingin / Suhu Ruang',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Dingin', 'Suhu Ruang'],
  },
  {
    id: 'lemon-tea',
    name: 'Lemon Tea',
    category: 'minuman',
    categoryLabel: 'Minuman Pendamping',
    price: 8000,
    description:
      'Perpaduan seduhan teh hitam aromatik dan perasan jeruk lemon segar dengan irisan lemon asli yang menyegarkan tenggorokan setelah menyantap sambal pedas.',
    shortSpec: 'Teh Lemon Segar · 450ml',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Es Dingin', 'Sedikit Es', 'Hangat'],
    featuredTag: 'Segar',
  },
  {
    id: 'es-jeruk',
    name: 'Es Jeruk',
    category: 'minuman',
    categoryLabel: 'Minuman Pendamping',
    price: 8000,
    description:
      'Perasan buah jeruk manis segar pilihan yang dipadukan dengan sirup gula tebu murni dan es batu kristal dingin tanpa pemanis buatan.',
    shortSpec: 'Jeruk Peras Asli · 450ml',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Es Normal', 'Sedikit Es', 'Jeruk Hangat'],
    featuredTag: 'Vitamin C',
  },
  {
    id: 'es-milo',
    name: 'Es Milo Cokelat',
    category: 'minuman',
    categoryLabel: 'Minuman Pendamping',
    price: 10000,
    description:
      'Minuman cokelat malt Milo creamy berpadu susu segar dingin yang kaya rasa, favorit anak-anak dan penyeimbang sempurna untuk ayam geprek pedas.',
    shortSpec: 'Cokelat Malt Susu · 450ml',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Es Normal', 'Sedikit Es'],
  },
  {
    id: 'es-teh-tarik',
    name: 'Es Teh Tarik',
    category: 'minuman',
    categoryLabel: 'Minuman Pendamping',
    price: 10000,
    description:
      'Racikan teh pekat khas dengan susu kental manis yang ditarik hingga menghasilkan buih lembut creamy dan aroma karamel yang nikmat.',
    shortSpec: 'Teh Susu Creamy · 450ml',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Es Normal', 'Sedikit Es', 'Hangat'],
  },
  {
    id: 'es-kopi-gula-aren',
    name: 'Es Kopi Gula Aren',
    category: 'minuman',
    categoryLabel: 'Minuman Pendamping',
    price: 13000,
    description:
      'Seduhan kopi robusta pilihan berpadu susu segar creamy dan gula aren cair asli yang manis legit karamel, cocok dinikmati bersama menu geprek.',
    shortSpec: 'Kopi Susu Gula Aren · 350ml',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Es Normal', 'Sedikit Es', 'Panas / Hangat'],
    featuredTag: 'Kopi Andalan',
  },
  {
    id: 'es-seger-mbok-sri',
    name: 'Es Seger Mbok Sri',
    category: 'minuman',
    categoryLabel: 'Minuman Pendamping',
    price: 12000,
    description:
      'Minuman penyegar racikan Mbok Sri: perpaduan sirup melon segar, serutan timun renyah, biji selasih, nata de coco, perasan jeruk nipis, dan es kristal.',
    shortSpec: 'Timun Selasih Nata · 450ml',
    isSpicyCustomizable: false,
    drinkTempOptions: ['Es Normal', 'Sedikit Es', 'Ekstra Selasih'],
    featuredTag: 'Racikan Mbok Sri',
  },
];

export const OUTLETS: OutletLocation[] = [
  {
    id: 'wonogiri-kota',
    name: 'Outlet Wonogiri Kota (Pusat)',
    district: 'Kabupaten Wonogiri',
    address:
      'Jl. Jenderal Sudirman No. 88, Wonokarto, Kec. Wonogiri, Kab. Wonogiri, Jawa Tengah 57612',
    hours: '10:00 – 22:00 WIB',
    phone: '0838-2184-6574',
    whatsapp: '6283821846574',
    googleMapsUrl:
      'https://maps.google.com/?q=Jalan+Jenderal+Sudirman+Wonogiri+Jawa+Tengah',
    shopeeFoodUrl: 'https://shopee.co.id/m/shopeefood',
    grabFoodUrl: 'https://food.grab.com/id/id/',
    prepMinutes: 10,
    amenities: ['Dine-in Luas', 'Parkir Motor & Mobil', 'Meja Keluarga & Kursi Anak'],
    landmarks: ['200m dari Alun-Alun Giri Krida Bakti', 'Dekat Pasar Kota Wonogiri'],
    mapCoords: { x: 300, y: 165 },
  },
  {
    id: 'selogiri',
    name: 'Outlet Selogiri Wonogiri',
    district: 'Kec. Selogiri, Kab. Wonogiri',
    address:
      'Jl. Raya Solo–Wonogiri Km. 5, Kaliancar, Kec. Selogiri, Kab. Wonogiri, Jawa Tengah 57652',
    hours: '10:00 – 22:00 WIB',
    phone: '0838-2184-6574',
    whatsapp: '6283821846574',
    googleMapsUrl:
      'https://maps.google.com/?q=Selogiri+Kabupaten+Wonogiri+Jawa+Tengah',
    shopeeFoodUrl: 'https://shopee.co.id/m/shopeefood',
    grabFoodUrl: 'https://food.grab.com/id/id/',
    prepMinutes: 10,
    amenities: ['Area Singgah Nyaman', 'Wi-Fi Pelanggan', 'Layanan Takeaway Cepat'],
    landmarks: ['Dekat Terminal Giri Adipura', 'Jalur Utama Solo–Wonogiri'],
    mapCoords: { x: 185, y: 105 },
  },
  {
    id: 'baturetno',
    name: 'Outlet Baturetno Wonogiri',
    district: 'Kec. Baturetno, Kab. Wonogiri',
    address:
      'Jl. Raya Baturetno–Pacitan No. 24, Kec. Baturetno, Kab. Wonogiri, Jawa Tengah 57673',
    hours: '10:00 – 21:30 WIB',
    phone: '0838-2184-6574',
    whatsapp: '6283821846574',
    googleMapsUrl:
      'https://maps.google.com/?q=Baturetno+Kabupaten+Wonogiri+Jawa+Tengah',
    shopeeFoodUrl: 'https://shopee.co.id/m/shopeefood',
    grabFoodUrl: 'https://food.grab.com/id/id/',
    prepMinutes: 12,
    amenities: ['Meja Keluarga', 'Parkir Mudah', 'Menerima Pesanan Rombongan'],
    landmarks: ['300m dari Pasar Baturetno', 'Arah Wisata Waduk & Pacitan'],
    mapCoords: { x: 465, y: 255 },
  },
];

export const PLATFORM_LINKS = {
  shopeeFood: 'https://shopee.co.id/m/shopeefood',
  grabFood: 'https://food.grab.com/id/id/',
  whatsappMain: '6283821846574',
};

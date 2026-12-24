import type { ReservationAreaOption } from '../utils/reservationLogic';

export interface OutletFacility {
  id: string;
  title: string;
  subtitle: string;
  badgeLabel: string;
  badgeBg: string;
  accentColor: string;
  description: string;
  imagePath: string;
  highlights: string[];
}

export type RoomTourCategory = 'semua' | 'ruang-makan' | 'keluarga-acara' | 'fasilitas';

export interface RoomTourSpot {
  id: string;
  orderLabel: string;
  category: Exclude<RoomTourCategory, 'semua'>;
  title: string;
  subtitle: string;
  badgeLabel: string;
  badgeBg: string;
  accentColor: string;
  capacityLabel: string;
  zoneLabel: string;
  recommendedAreaId: ReservationAreaOption;
  description: string;
  imagePath: string;
  highlights: string[];
}

export const OUTLET_FACILITIES: OutletFacility[] = [
  {
    id: 'area-makan-anak',
    title: 'Area Keluarga & Kursi Makan Balita',
    subtitle: 'Ramah Anak · High Chair Kayu Bersih',
    badgeLabel: 'Ramah Keluarga',
    badgeBg: 'bg-[#EA580C]',
    accentColor: 'text-[#EA580C]',
    description:
      'Dilengkapi kursi makan bayi/balita yang aman dibersihkan berkala, sudut meja bebas sudut tajam, serta menu Level 0 tanpa cabai yang disukai anak-anak.',
    imagePath: '/src/assets/images/facility_kids_area_real_1795679227374.jpg',
    highlights: [
      'Tersedia high chair kayu khusus balita',
      'Pilihan Ayam Karage & Level 0 aman untuk anak',
      'Jarak antar meja lega untuk stroller keluarga',
    ],
  },
  {
    id: 'ruang-indoor-ac',
    title: 'Ruang Makan Indoor Ber-AC & Sofa Booth',
    subtitle: 'Kenyamanan Harian & Rombongan · Free Wi-Fi',
    badgeLabel: 'Indoor AC',
    badgeBg: 'bg-[#166534]',
    accentColor: 'text-[#166534]',
    description:
      'Ruangan sejuk ber-AC dengan sofa booth nyaman dan meja panjang yang mudah digabung untuk makan siang kantor, bukber, atau berkumpul bersama teman.',
    imagePath: '/src/assets/images/facility_indoor_ac_real_1795679229774.jpg',
    highlights: [
      'AC dingin nyaman di seluruh cabang Wonogiri',
      'Meja fleksibel hingga 60 tamu rombongan',
      'Colokan listrik & Wi-Fi kencang gratis',
    ],
  },
  {
    id: 'musholla-parkir',
    title: 'Musholla Nyaman, Wastafel & Parkir Luas',
    subtitle: 'Fasilitas Ibadah & Kebersihan Outlet',
    badgeLabel: 'Musholla & Parkir',
    badgeBg: 'bg-[#C81E1E]',
    accentColor: 'text-[#C81E1E]',
    description:
      'Outlet menyediakan musholla khusus yang bersih lengkap dengan tempat wudhu terpisah, wastafel cuci tangan sebelum menyantap geprek, serta area parkir tertata.',
    imagePath: '/src/assets/images/facility_musholla_real_1795679229435.jpg',
    highlights: [
      'Musholla bersih dilengkapi sajadah & mukena terawat',
      'Wastafel sabun cuci tangan di area ruang makan',
      'Parkir aman untuk motor dan mobil keluarga',
    ],
  },
];

export const ROOM_TOUR_SPOTS: RoomTourSpot[] = [
  {
    id: 'fasad-pintu-masuk',
    orderLabel: '01',
    category: 'fasilitas',
    title: 'Tampak Depan & Kasir Ambil Pesanan',
    subtitle: 'Akses Mudah Pinggir Jalan · Pembayaran QRIS & Kasir',
    badgeLabel: 'Fasad & Kasir',
    badgeBg: 'bg-[#1E1915]',
    accentColor: 'text-[#1E1915]',
    capacityLabel: 'Antrean Cepat',
    zoneLabel: 'Pintu Utama',
    recommendedAreaId: 'Sofa Booth AC Indoor',
    description:
      'Fasad kayu modern yang hangat dengan pencahayaan nyaman dan counter pengambilan pesanan di bagian depan sehingga pelanggan takeaway maupun dine-in mudah dilayani.',
    imagePath: '/src/assets/images/hero_outlet_resto_1795866357604.jpg',
    highlights: [
      'Papan nama Geprek Aja jelas terlihat dari jalan utama',
      'Counter cepat untuk ambil pesanan web & kode QRIS',
      'Akses langsung ke ruang makan kaca indoor ber-AC',
    ],
  },
  {
    id: 'area-makan-anak',
    orderLabel: '02',
    category: 'keluarga-acara',
    title: 'Area Keluarga & Kursi Makan Balita',
    subtitle: 'Ramah Anak · High Chair Kayu Bersih',
    badgeLabel: 'Ramah Keluarga',
    badgeBg: 'bg-[#EA580C]',
    accentColor: 'text-[#EA580C]',
    capacityLabel: '2 – 12 Tamu',
    zoneLabel: 'Zona Keluarga',
    recommendedAreaId: 'Area Keluarga + Kursi Anak (High Chair)',
    description:
      'Dilengkapi kursi makan bayi/balita yang aman dibersihkan berkala, sudut meja rapi, rak buku mini, serta pilihan menu Level 0 tanpa cabai favorit anak-anak.',
    imagePath: '/src/assets/images/facility_kids_area_real_1795679227374.jpg',
    highlights: [
      'Tersedia high chair kayu khusus balita',
      'Pilihan Ayam Karage & Level 0 aman untuk anak',
      'Jarak antar meja lega untuk stroller keluarga',
    ],
  },
  {
    id: 'ruang-indoor-ac',
    orderLabel: '03',
    category: 'ruang-makan',
    title: 'Ruang Makan Indoor Ber-AC & Sofa Booth',
    subtitle: 'Nyaman untuk Makan Siang & Kerja Santai · Free Wi-Fi',
    badgeLabel: 'Indoor AC',
    badgeBg: 'bg-[#166534]',
    accentColor: 'text-[#166534]',
    capacityLabel: '2 – 16 Tamu',
    zoneLabel: 'Indoor Utama',
    recommendedAreaId: 'Sofa Booth AC Indoor',
    description:
      'Ruangan sejuk ber-AC dengan sofa booth empuk dan pencahayaan hangat. Cocok untuk makan siang kantor, santai berdua, atau mengerjakan tugas sambil menikmati kopi.',
    imagePath: '/src/assets/images/facility_indoor_ac_real_1795679229774.jpg',
    highlights: [
      'AC dingin merata di seluruh area indoor',
      'Sofa booth empuk dekat stopkontak listrik',
      'Wi-Fi gratis stabil untuk pelanggan dine-in',
    ],
  },
  {
    id: 'area-rombongan-vip',
    orderLabel: '04',
    category: 'keluarga-acara',
    title: 'Area Rombongan, Bukber & Acara',
    subtitle: 'Meja Panjang Gabungan · Kapasitas Besar & Terang',
    badgeLabel: 'Rombongan',
    badgeBg: 'bg-[#C81E1E]',
    accentColor: 'text-[#C81E1E]',
    capacityLabel: '12 – 60 Tamu',
    zoneLabel: 'Hall Rombongan',
    recommendedAreaId: 'Area Rombongan / Bukber / Arisan',
    description:
      'Zona meja panjang berjajar dengan jendela kaca luas menghadap pemandangan hijau, sangat cocok untuk acara arisan, pengajian, ulang tahun, bukber, dan makan siang instansi.',
    imagePath: '/src/assets/images/room_tour_rombongan_vip_1798072908248.jpg',
    highlights: [
      'Susunan meja kayu fleksibel hingga 60 tamu',
      'Sofa panjang di sepanjang dinding + kursi rotan nyaman',
      'Bisa pre-order menu agar seluruh sajian datang serentak',
    ],
  },
  {
    id: 'teras-parkir-luas',
    orderLabel: '05',
    category: 'ruang-makan',
    title: 'Teras Semi-Outdoor & Parkir Luas',
    subtitle: 'Udara Segar Teduh · Parkir Motor & Mobil Tertata',
    badgeLabel: 'Teras & Parkir',
    badgeBg: 'bg-[#166534]',
    accentColor: 'text-[#166534]',
    capacityLabel: '4 – 20 Tamu',
    zoneLabel: 'Area Teras',
    recommendedAreaId: 'Sofa Booth AC Indoor',
    description:
      'Nikmati suasana santai di teras beratap pergola kayu yang asri dikelilingi tanaman hijau, bersebelahan langsung dengan halaman parkir lega untuk sepeda motor maupun mobil keluarga.',
    imagePath: '/src/assets/images/room_tour_teras_parkir_1798072913448.jpg',
    highlights: [
      'Pergola kayu teduh dengan sirkulasi udara sejuk',
      'Area parkir berpaving rapi untuk motor & mobil',
      'Cocok untuk nongkrong sore bersama teman',
    ],
  },
  {
    id: 'musholla-parkir',
    orderLabel: '06',
    category: 'fasilitas',
    title: 'Musholla Bersih & Wastafel Cuci Tangan',
    subtitle: 'Fasilitas Ibadah Terawat & Higienis',
    badgeLabel: 'Musholla',
    badgeBg: 'bg-[#C81E1E]',
    accentColor: 'text-[#C81E1E]',
    capacityLabel: 'Terpisah & Tenang',
    zoneLabel: 'Dekat Musholla',
    recommendedAreaId: 'Dekat Musholla & Akses Mudah',
    description:
      'Outlet menyediakan musholla khusus yang bersih dan tenang lengkap dengan tempat wudhu terpisah serta wastafel cuci tangan sebelum dan sesudah menyantap ayam geprek.',
    imagePath: '/src/assets/images/facility_musholla_real_1795679229435.jpg',
    highlights: [
      'Musholla bersih dilengkapi sajadah & mukena terawat',
      'Wastafel sabun cuci tangan mudah dijangkau dari meja',
      'Lokasi tenang ramah lansia & keluarga besar',
    ],
  },
];

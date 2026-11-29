export interface OutletFacility {
  id: string;
  badgeLabel: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  imagePath: string;
  accentColor: string;
  badgeBg: string;
}

export const OUTLET_FACILITIES: OutletFacility[] = [
  {
    id: 'area-makan-anak',
    badgeLabel: '01 · Ramah Anak',
    title: 'Area Makan Anak & Keluarga',
    subtitle: 'Kursi Balita Kayu · Sudut Edukasi',
    description:
      'Dilengkapi kursi makan anak (high chair) kayu kokoh, meja keluarga sudut tumpul aman, serta rak buku cerita agar buah hati betah dan nyaman saat bersantap.',
    highlights: [
      'Kursi High Chair Kayu Aman',
      'Tersedia Menu Level 0 Tidak Pedas',
      'Rak Buku Cerita & Mainan Edukatif',
    ],
    imagePath: '/src/assets/images/facility_kids_area_real_1795679227374.jpg',
    accentColor: 'text-[#EA580C]',
    badgeBg: 'bg-[#EA580C]',
  },
  {
    id: 'ruang-indoor-ac',
    badgeLabel: '02 · Nyaman & Lega',
    title: 'Ruang Makan AC, Wi-Fi & Parkir',
    subtitle: 'Sofa Booth Keluarga · Akses Mudah',
    description:
      'Ruang dine-in ber-AC yang sejuk dan terang dengan sofa empuk, Wi-Fi gratis, stopkontak meja, serta halaman parkir motor & mobil luas tepat di depan gerai.',
    highlights: [
      'Ruang Indoor AC & Wi-Fi Gratis',
      'Sofa Booth untuk Rombongan',
      'Parkir Motor & Mobil Luas',
    ],
    imagePath: '/src/assets/images/facility_indoor_ac_real_1795679229774.jpg',
    accentColor: 'text-[#166534]',
    badgeBg: 'bg-[#166534]',
  },
  {
    id: 'musholla-nyaman',
    badgeLabel: '03 · Bersih & Halal',
    title: 'Musholla Bersih & Dapur Higienis',
    subtitle: 'Tempat Wudhu · Standar Pangan Halal',
    description:
      'Ruang ibadah tenang lengkap dengan sajadah, mukena bersih, dan area wudhu terpisah, berpadu dapur terbuka berkaca higienis yang selalu menjaga kehalalan bahan.',
    highlights: [
      'Sajadah, Mukena & Wudhu Terpisah',
      'Dapur Terbuka Berkaca Higienis',
      'Standar Kebersihan & Bahan Terjaga',
    ],
    imagePath: '/src/assets/images/facility_musholla_real_1795679229435.jpg',
    accentColor: 'text-[#C81E1E]',
    badgeBg: 'bg-[#C81E1E]',
  },
];

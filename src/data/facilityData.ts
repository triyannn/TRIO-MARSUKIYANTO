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

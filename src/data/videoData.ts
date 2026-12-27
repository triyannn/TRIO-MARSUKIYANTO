export interface ShowcaseVideoAsset {
  id: string;
  kicker: string;
  headingLead: string;
  headingHighlight: string;
  title: string;
  subtitle: string;
  videoSrc: string;
  posterSrc: string;
  width: number;
  height: number;
  featuredMenuIds: string[];
}

export const HD_SHOWCASE_VIDEO: ShowcaseVideoAsset = {
  id: 'iklan-profil-geprek-aja',
  kicker: 'Video Iklan & Profil Resmi HD 720p · Durasi 02:12',
  headingLead: 'Kenal Lebih Dekat:',
  headingHighlight: 'Menu, Logo & Visi Misi',
  title: 'Video Iklan Produk, Harga, Filosofi Logo, Visi Misi & Layanan Ramah Geprek Aja Wonogiri',
  subtitle:
    'Tampilan rapi & hangat bergaya editorial dengan narasi suara alami dan petikan gitar akustik santai: filosofi logo Ayam Ceria, visi & misi resmi, layanan ramah 10–12 menit, menu lengkap & harga, hingga paket keluarga.',
  videoSrc: '/assets/videos/geprek-aja-iklan-profil.mp4',
  posterSrc: '/assets/videos/geprek-aja-iklan-profil-poster.jpg',
  width: 1280,
  height: 720,
  featuredMenuIds: ['geprek-mozza', 'geprek-lombok-ijo', 'geprek-pedas-nagih'],
};

export const GALERI_SHOWCASE_VIDEO: ShowcaseVideoAsset = {
  id: 'galeri-olahan-hd',
  kicker: 'Video Galeri Kedua HD 720p · Olahan & Paket Keluarga',
  headingLead: 'Sajian Katsu, Karage &',
  headingHighlight: 'Dimsum Hangat',
  title: 'Video Galeri Olahan Chicken Katsu, Ayam Karage & Dimsum Ayam',
  subtitle:
    'Cuplikan tekstur garing Chicken Katsu tepung panko, Ayam Karage tanpa tulang favorit anak-anak, hingga Dimsum Ayam kukus hangat untuk pendamping makan.',
  videoSrc: '/assets/aistudio/gemini_generated_video_6ef446c1_0310892f.mp4',
  posterSrc: '/assets/videos/geprek-galeri-hd-poster.jpg',
  width: 1280,
  height: 720,
  featuredMenuIds: ['chicken-katsu-geprek', 'ayam-karage', 'dimsum-ayam'],
};

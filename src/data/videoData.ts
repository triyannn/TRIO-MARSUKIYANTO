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
  id: 'sajian-geprek-hd',
  kicker: 'Video Dapur HD 720p · Geprek Aja Wonogiri',
  headingLead: 'Racikan Ayam Geprek &',
  headingHighlight: 'Cobek Panas Seketika',
  title: 'Video Sajian Ayam Geprek Panas & Sambal Ulek Geprek Aja',
  subtitle:
    'Lihat langsung proses penyajian ayam krispi baru diangkat dari penggorengan, digeprek dengan sambal ulek segar, lalu disiram lelehan keju mozza panggang.',
  videoSrc: '/assets/aistudio/gemini_generated_video_06863728_84d746f5.mp4',
  posterSrc: '/assets/videos/geprek-sajian-hd-poster.jpg',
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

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
  id: 'geprek-aja-hd-showcase',
  kicker: 'Cuplikan Dapur Geprek Aja · Kualitas HD Jernih',
  headingLead: 'Saksikan Kelezatan Ayam Geprek &',
  headingHighlight: 'Varian Sambal Pilihan',
  title: 'Sajian Ayam Geprek Mozza, Sambal Matah & Bakar Madu',
  subtitle:
    'Dari lelehan keju mozzarella yang di-torch, siraman saus keju lumer, segarnya sambal matah, lombok ijo & korek, hingga glaze bakar madu karamel.',
  videoSrc: '/assets/aistudio/gemini_generated_video_06863728_84d746f5.mp4',
  posterSrc: '/assets/videos/geprek-sajian-hd-poster.jpg',
  width: 1280,
  height: 720,
  featuredMenuIds: ['geprek-mozza', 'geprek-sambal-matah', 'geprek-bakar-madu'],
};

export const GALERI_SHOWCASE_VIDEO: ShowcaseVideoAsset = {
  id: 'geprek-aja-galeri-hd',
  kicker: 'Video Sajian Olahan & Pelengkap · Kualitas HD Jernih',
  headingLead: 'Nikmati Ayam Keju Bites, Katsu &',
  headingHighlight: 'Dimsum Hangat',
  title: 'Ragam Olahan Katsu, Karage, Dimsum & Pelengkap Geprek',
  subtitle:
    'Ayam Keju Bites bersaus lumer, Kulit & Tahu Krispi, Telur Dadar Geprek, Ayam Karage, Chicken Katsu Panko, hingga Dimsum Kukus hangat di satu meja.',
  videoSrc: '/assets/aistudio/gemini_generated_video_6ef446c1_0310892f.mp4',
  posterSrc: '/assets/videos/geprek-galeri-hd-poster.jpg',
  width: 1280,
  height: 720,
  featuredMenuIds: ['chicken-katsu-geprek', 'ayam-karage', 'dimsum-ayam'],
};

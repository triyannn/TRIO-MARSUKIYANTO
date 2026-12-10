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
  headingLead: 'Saksikan Renyahnya Ayam Geprek &',
  headingHighlight: 'Lelehan Mozza',
  title: 'Sajian Ayam Geprek Mozza & Lombok Ijo',
  subtitle:
    'Keju mozzarella yang di-torch hingga meleleh berpadu dengan siraman sambal lombok ijo segar di atas ayam geprek krispi.',
  videoSrc: '/assets/aistudio/gemini_generated_video_26e4951d_12a1cf8c.mp4',
  posterSrc: '/assets/videos/geprek-sajian-hd-poster.jpg',
  width: 1280,
  height: 720,
  featuredMenuIds: ['geprek-mozza', 'geprek-lombok-ijo'],
};

export const GALERI_SHOWCASE_VIDEO: ShowcaseVideoAsset = {
  id: 'geprek-aja-galeri-hd',
  kicker: 'Video Pilihan Menu Dapur · Kualitas HD Jernih',
  headingLead: 'Kelezatan Sambal Matah, Korek &',
  headingHighlight: 'Saus Keju',
  title: 'Geprek Sambal Matah, Saus Keju & Sambal Korek',
  subtitle:
    'Dari irisan segar sambal matah, pedas gurih sambal korek bawang putih goreng, hingga lelehan saus keju creamy yang melimpah.',
  videoSrc: '/assets/aistudio/gemini_generated_video_3df72765_2c78a6d2.mp4',
  posterSrc: '/assets/videos/geprek-galeri-hd-poster.jpg',
  width: 1280,
  height: 720,
  featuredMenuIds: ['geprek-sambal-matah', 'geprek-ayam-keju', 'geprek-sambal-korek'],
};

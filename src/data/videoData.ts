export interface ShowcaseVideoAsset {
  id: string;
  title: string;
  subtitle: string;
  videoSrc: string;
  posterSrc: string;
  width: number;
  height: number;
  featuredMenuIds: ['geprek-mozza', 'geprek-lombok-ijo'];
}

export const HD_SHOWCASE_VIDEO: ShowcaseVideoAsset = {
  id: 'geprek-aja-hd-showcase',
  title: 'Sajian Ayam Geprek Mozza & Lombok Ijo',
  subtitle:
    'Keju mozzarella yang di-torch hingga meleleh berpadu dengan siraman sambal lombok ijo segar di atas ayam geprek krispi.',
  videoSrc: '/assets/aistudio/gemini_generated_video_26e4951d_12a1cf8c.mp4',
  posterSrc: '/assets/videos/geprek-sajian-hd-poster.jpg',
  width: 1280,
  height: 720,
  featuredMenuIds: ['geprek-mozza', 'geprek-lombok-ijo'],
};

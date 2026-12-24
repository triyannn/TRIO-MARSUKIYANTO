import fs from 'node:fs';
import path from 'node:path';
import { MENU_ITEMS } from '../src/data/menuData';
import { DISH_PHOTO_PATHS } from '../src/data/dishPhotos';
import {
  buildManualBookHtml,
  type ManualBookAssets,
  type MenuGalleryPhoto,
} from '../src/utils/manualBookBuilder';

function toDataUri(relPath: string): string {
  const cleanRel = relPath.startsWith('/') ? relPath.slice(1) : relPath;
  const abs = path.resolve(process.cwd(), cleanRel);
  if (!fs.existsSync(abs)) {
    throw new Error(`Missing manual book asset: ${cleanRel}`);
  }
  const ext = path.extname(abs).toLowerCase();
  const mime =
    ext === '.png'
      ? 'image/png'
      : ext === '.webp'
        ? 'image/webp'
        : 'image/jpeg';
  const buf = fs.readFileSync(abs);
  return `data:${mime};base64,${buf.toString('base64')}`;
}

const CATEGORY_LABELS: Record<string, string> = {
  ayam: 'Ayam Geprek',
  paket: 'Menu Paket',
  olahan: 'Olahan & Add-ons',
  minuman: 'Minuman',
};

function main() {
  const menuGalleryPhotos: MenuGalleryPhoto[] = MENU_ITEMS.map((item) => {
    const photoPath = DISH_PHOTO_PATHS[item.id];
    if (!photoPath) {
      throw new Error(`Missing dish photo mapping for menu item: ${item.id}`);
    }
    return {
      id: item.id,
      name: item.name,
      category: CATEGORY_LABELS[item.category] ?? item.category,
      price: item.price,
      dataUri: toDataUri(photoPath),
    };
  });

  const assets: ManualBookAssets = {
    logoDataUri: toDataUri('public/assets/aistudio/Logo_Ayam_Geprek_Aja_Ceria_0003a42c.png'),
    ushLogoDataUri: toDataUri('public/assets/aistudio/images_b66f4171.png'),
    shotBerandaDataUri: toDataUri('.playwright-cli/book-shots/01-beranda.png'),
    shotBerandaVideoDataUri: toDataUri('.playwright-cli/book-shots/02-beranda-video.png'),
    shotMenuDataUri: toDataUri('.playwright-cli/book-shots/03-menu.png'),
    shotQuickOrderDataUri: toDataUri('.playwright-cli/book-shots/04-quick-order.png'),
    shotQrisDataUri: toDataUri('.playwright-cli/book-shots/05-qris.png'),
    shotPromoVideoDataUri: toDataUri('.playwright-cli/book-shots/06-promo-video.png'),
    shotNasiBoxGalleryDataUri: toDataUri('.playwright-cli/book-shots/07-nasibox-gallery.png'),
    shotNasiBoxFormDataUri: toDataUri('.playwright-cli/book-shots/08-nasibox-form.png'),
    shotReservasiRoomTourDataUri: toDataUri('.playwright-cli/book-shots/09-reservasi-roomtour.png'),
    shotReservasiFormDataUri: toDataUri('.playwright-cli/book-shots/10-reservasi-form.png'),
    shotContactDataUri: toDataUri('.playwright-cli/book-shots/11-contact.png'),
    coverTabletDataUri: toDataUri('.playwright-cli/book-shots/cover-tablet.png'),
    coverMobileDataUri: toDataUri('.playwright-cli/book-shots/cover-mobile.png'),
    catAyamDataUri: toDataUri('src/assets/images/menu_geprek_mozza_1795491821457.jpg'),
    catPaketDataUri: toDataUri('src/assets/images/menu_paket_duo_1795491824760.jpg'),
    catOlahanDataUri: toDataUri('src/assets/images/menu_ayam_karage_1795491823652.jpg'),
    catMinumanDataUri: toDataUri('src/assets/images/menu_es_teh_manis_1795491825217.jpg'),
    catNasiBoxDataUri: toDataUri('src/assets/images/galeri_nasi_box_acara_1795591715531.jpg'),
    nasiPutihDataUri: toDataUri('src/assets/images/nasi_putih_geprek_1795870096253.jpg'),
    nasiDaunJerukDataUri: toDataUri('src/assets/images/nasi_daun_jeruk_1795870096403.jpg'),
    menuGalleryPhotos,
  };

  const html = buildManualBookHtml(assets);
  const outDir = path.resolve(process.cwd(), '.playwright-cli');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'manual-book-source.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(
    `Generated ${outPath} (${Math.round(html.length / 1024)} KB) with ${menuGalleryPhotos.length} menu photos + 2 rice photos.`
  );
}

main();

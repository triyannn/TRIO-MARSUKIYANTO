import fs from 'node:fs';
import path from 'node:path';
import { MENU_ITEMS } from '../../src/data/menuData';
import { DISH_PHOTO_PATHS } from '../../src/data/dishPhotos';
import {
  buildManualBookHtml,
  type ManualBookAssets,
  type MenuGalleryPhoto,
} from '../../src/utils/manualBookBuilder';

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
        : ext === '.svg'
          ? 'image/svg+xml'
          : 'image/jpeg';
  const buf = fs.readFileSync(abs);
  return `data:${mime};base64,${buf.toString('base64')}`;
}

const CATEGORY_LABELS: Record<string, string> = {
  ayam: 'Menu Geprek',
  paket: 'Paket Rombongan',
  olahan: 'Ala Carte & Add-ons',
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
    mascotWavingDataUri: toDataUri('src/assets/images/geprek_mascot_waving_1795680129000.jpg'),
    standingMascotDataUri: toDataUri('src/assets/images/mascot_standing_transparent.png'),
    shotHeaderDataUri: toDataUri('.playwright-cli/book-shots/00-header.png'),
    shotBerandaDataUri: toDataUri('.playwright-cli/book-shots/01-beranda.png'),
    shotBerandaVideoDataUri: toDataUri('.playwright-cli/book-shots/01-beranda.png'),
    shotMenuDataUri: toDataUri('.playwright-cli/book-shots/03-menu.png'),
    shotQuickOrderDataUri: toDataUri('.playwright-cli/book-shots/04-group-order.png'),
    shotCheckoutEmailDataUri: toDataUri('.playwright-cli/book-shots/05-checkout-email.png'),
    shotQrisDataUri: toDataUri('.playwright-cli/book-shots/06-qris.png'),
    shotPromoVideoDataUri: toDataUri('.playwright-cli/book-shots/07-promo.png'),
    shotNasiBoxGalleryDataUri: toDataUri('.playwright-cli/book-shots/07-promo.png'),
    shotNasiBoxFormDataUri: toDataUri('.playwright-cli/book-shots/07-promo.png'),
    shotReservasiRoomTourDataUri: toDataUri('.playwright-cli/book-shots/09-reservasi-form.png'),
    shotReservasiFormDataUri: toDataUri('.playwright-cli/book-shots/09-reservasi-form.png'),
    shotContactDataUri: toDataUri('.playwright-cli/book-shots/10-contact.png'),
    shotFooterDataUri: toDataUri('.playwright-cli/book-shots/11-footer.png'),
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
    categoryShowcasePhotos: {
      geprek: [
        { label: 'Geprek Mozza', price: 'Rp24.000', dataUri: toDataUri('src/assets/images/menu_geprek_mozza_1795491821457.jpg') },
        { label: 'Geprek Lombok Ijo', price: 'Rp23.000', dataUri: toDataUri('src/assets/images/menu_geprek_lombok_ijo_1795491822574.jpg') },
        { label: 'Geprek Sambal Matah', price: 'Rp24.000', dataUri: toDataUri('src/assets/images/menu_geprek_sambal_matah_1795491821969.jpg') },
      ],
      alaCarteCuts: [
        { label: 'Sayap Krispi', price: 'Rp10.000', dataUri: toDataUri('src/assets/images/alacarte_sayap_krispi_1798452406074.jpg') },
        { label: 'Paha Bawah', price: 'Rp13.000', dataUri: toDataUri('src/assets/images/alacarte_paha_bawah_1798452409689.jpg') },
        { label: 'Paha Atas', price: 'Rp15.000', dataUri: toDataUri('src/assets/images/alacarte_paha_atas_1798452410511.jpg') },
        { label: 'Dada Krispi', price: 'Rp16.000', dataUri: toDataUri('src/assets/images/alacarte_dada_krispi_1798452406165.jpg') },
      ],
      olahan: [
        { label: 'Ayam Karage', price: 'Rp16.000', dataUri: toDataUri('src/assets/images/menu_ayam_karage_1795491823652.jpg') },
        { label: 'Dimsum Ayam', price: 'Rp15.000', dataUri: toDataUri('src/assets/images/menu_dimsum_ayam_plated_1798122434604.jpg') },
        { label: 'Mix Platter', price: 'Rp28.000', dataUri: toDataUri('src/assets/images/menu_mix_platter_plated_1798122434188.jpg') },
      ],
      paket: [
        { label: 'Paket Pelajar', price: 'Rp15.000', dataUri: toDataUri('src/assets/images/menu_paket_pelajar_1795867405461.jpg') },
        { label: 'Paket Duo', price: 'Rp52.000', dataUri: toDataUri('src/assets/images/menu_paket_duo_1795491824760.jpg') },
        { label: 'Ayam Utuh 1 Ekor', price: 'Rp115.000', dataUri: toDataUri('src/assets/images/bundling_ayam_utuh_estetik_plated_1798123384186.jpg') },
      ],
      minuman: [
        { label: 'Es Teh Manis', price: 'Rp6.000', dataUri: toDataUri('src/assets/images/menu_es_teh_manis_1795491825217.jpg') },
        { label: 'Es Seger Mbok Sri', price: 'Rp12.000', dataUri: toDataUri('src/assets/images/menu_es_seger_mbok_sri_1795870694763.jpg') },
        { label: 'Kopi Susu Mbok Sri', price: 'Rp13.000', dataUri: toDataUri('src/assets/images/menu_es_kopi_susu_mbok_sri_1795870693952.jpg') },
      ],
      nasiBox: [
        { label: 'Nasi Box Acara', price: 'Mulai Rp20.000', dataUri: toDataUri('src/assets/images/galeri_nasi_box_acara_1795591715531.jpg') },
        { label: 'Box Kraft Resmi', price: '10–500 Kotak', dataUri: toDataUri('src/assets/images/packaging_menu_geprekaja_1795956416526.jpg') },
      ],
    },
  };

  const html = buildManualBookHtml(assets);
  const outDir = path.resolve(process.cwd(), '.playwright-cli');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'manual-book-source.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(
    `Generated ${outPath} (${Math.round(html.length / 1024)} KB) — 20 pages, category photos included, all-menu grid removed.`
  );
}

main();

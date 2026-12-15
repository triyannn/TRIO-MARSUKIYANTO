import fs from 'node:fs';
import path from 'node:path';
import { buildManualBookHtml, type ManualBookAssets } from '../src/utils/manualBookBuilder';

function toDataUri(relPath: string): string {
  const abs = path.resolve(process.cwd(), relPath);
  if (!fs.existsSync(abs)) {
    throw new Error(`Missing manual book asset: ${relPath}`);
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

function main() {
  const assets: ManualBookAssets = {
    logoDataUri: toDataUri('public/assets/aistudio/Logo_Ayam_Geprek_Aja_Ceria_0003a42c.png'),
    ushLogoDataUri: toDataUri('public/assets/aistudio/images_b66f4171.png'),
    prefaceMascotDataUri: toDataUri('src/assets/images/geprek_mascot_waving_1795680129000.jpg'),
    goalMozzaDataUri: toDataUri('src/assets/images/menu_geprek_mozza_1795491821457.jpg'),
    marketPelajarDataUri: toDataUri('src/assets/images/menu_paket_pelajar_1795867405461.jpg'),
    sysKitchenDataUri: toDataUri('src/assets/images/facility_open_kitchen_1795493537463.jpg'),
    pricePaketHematDataUri: toDataUri('src/assets/images/menu_paket_hemat_1795491823226.jpg'),
    prodKatsuDataUri: toDataUri('src/assets/images/menu_chicken_katsu_geprek_1795867406073.jpg'),
    prodEsSegerDataUri: toDataUri('src/assets/images/menu_es_seger_mbok_sri_1795870694763.jpg'),
    shotBerandaHeroDataUri: toDataUri('.playwright-cli/book-shots/01a-beranda-hero.png'),
    shotBerandaVideoDataUri: toDataUri('.playwright-cli/book-shots/01b-beranda-video.png'),
    shotMenuDataUri: toDataUri('.playwright-cli/book-shots/02-menu.png'),
    menuBakarMaduDataUri: toDataUri('src/assets/images/menu_geprek_bakar_madu_1795867403325.jpg'),
    shotCheckoutQrisDataUri: toDataUri('.playwright-cli/book-shots/03-checkout-qris.png'),
    ricePutihDataUri: toDataUri('src/assets/images/nasi_putih_geprek_1795870096253.jpg'),
    riceDaunJerukDataUri: toDataUri('src/assets/images/nasi_daun_jeruk_1795870096403.jpg'),
    shotPromoVideoDataUri: toDataUri('.playwright-cli/book-shots/04a-promo-video.png'),
    shotNasiBoxDataUri: toDataUri('.playwright-cli/book-shots/05-nasibox-kalkulator.png'),
    boxWadahDataUri: toDataUri('src/assets/images/packaging_wadah_geprekaja_1795956417147.jpg'),
    shotReservasiDataUri: toDataUri('.playwright-cli/book-shots/06-reservasi.png'),
    facKidsAreaDataUri: toDataUri('src/assets/images/facility_kids_area_real_1795679227374.jpg'),
    facIndoorAcDataUri: toDataUri('src/assets/images/facility_indoor_ac_real_1795679229774.jpg'),
    shotLokasiDataUri: toDataUri('.playwright-cli/book-shots/07-lokasi.png'),
    facMushollaDataUri: toDataUri('src/assets/images/facility_musholla_real_1795679229435.jpg'),
    shotContactDataUri: toDataUri('.playwright-cli/book-shots/08-contact.png'),
    closingMieGeprekDataUri: toDataUri('src/assets/images/menu_mie_goreng_geprek_1795954976097.jpg'),
  };

  const html = buildManualBookHtml(assets);
  const outDir = path.resolve(process.cwd(), '.playwright-cli');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'manual-book-source.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Generated ${outPath} (${Math.round(html.length / 1024)} KB)`);
}

main();

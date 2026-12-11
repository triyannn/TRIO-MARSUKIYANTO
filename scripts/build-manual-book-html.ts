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
    logoDataUri: toDataUri('public/assets/aistudio/Logo_Ayam_Ceria_Geprek_Aja_1cb8013f.png'),
    coverCulinaryDataUri: toDataUri('src/assets/images/galeri_sambal_cobek_1795591701661.jpg'),
    dishBakarMaduDataUri: toDataUri('src/assets/images/menu_geprek_bakar_madu_1795867403325.jpg'),
    dishPaketPelajarDataUri: toDataUri('src/assets/images/menu_paket_pelajar_1795867405461.jpg'),
    dishPaketDowerDataUri: toDataUri('src/assets/images/menu_paket_dower_1795867405923.jpg'),
    dishChickenKatsuDataUri: toDataUri('src/assets/images/menu_chicken_katsu_geprek_1795867406073.jpg'),
    dishTelurDadarDataUri: toDataUri('src/assets/images/menu_telur_dadar_geprek_1795954975155.jpg'),
    dishEsSegerDataUri: toDataUri('src/assets/images/menu_es_seger_mbok_sri_1795870694763.jpg'),
    ricePutihDataUri: toDataUri('src/assets/images/nasi_putih_geprek_1795870096253.jpg'),
    riceDaunJerukDataUri: toDataUri('src/assets/images/nasi_daun_jeruk_1795870096403.jpg'),
    facKidsAreaDataUri: toDataUri('src/assets/images/facility_kids_area_real_1795679227374.jpg'),
    facIndoorAcDataUri: toDataUri('src/assets/images/facility_indoor_ac_real_1795679229774.jpg'),
    facMushollaDataUri: toDataUri('src/assets/images/facility_musholla_real_1795679229435.jpg'),
    facOpenKitchenDataUri: toDataUri('src/assets/images/facility_open_kitchen_1795493537463.jpg'),
    closingDapurKrispiDataUri: toDataUri('src/assets/images/galeri_dapur_krispi_1795591702434.jpg'),
    shotBerandaDataUri: toDataUri('.playwright-cli/book-shots/01-beranda.png'),
    shotMenuDataUri: toDataUri('.playwright-cli/book-shots/02-menu.png'),
    shotCheckoutQrisDataUri: toDataUri('.playwright-cli/book-shots/03-checkout-qris.png'),
    shotPromoGaleriDataUri: toDataUri('.playwright-cli/book-shots/04-promo-galeri.png'),
    shotNasiBoxDataUri: toDataUri('.playwright-cli/book-shots/05-nasibox-kalkulator.png'),
    shotReservasiDataUri: toDataUri('.playwright-cli/book-shots/06-reservasi.png'),
    shotLokasiDataUri: toDataUri('.playwright-cli/book-shots/07-lokasi.png'),
    shotContactDataUri: toDataUri('.playwright-cli/book-shots/08-contact.png'),
  };

  const html = buildManualBookHtml(assets);
  const outDir = path.resolve(process.cwd(), '.playwright-cli');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'manual-book-source.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Generated ${outPath} (${Math.round(html.length / 1024)} KB)`);
}

main();

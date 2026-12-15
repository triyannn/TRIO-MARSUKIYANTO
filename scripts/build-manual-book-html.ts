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
    coverOutletDataUri: toDataUri('src/assets/images/hero_outlet_resto_1795866357604.jpg'),
    coverPaketHematDataUri: toDataUri('src/assets/images/menu_paket_hemat_1795491823226.jpg'),
    coverMozzaDataUri: toDataUri('src/assets/images/menu_geprek_mozza_1795491821457.jpg'),
    prefaceMascotDataUri: toDataUri('src/assets/images/geprek_mascot_waving_1795680129000.jpg'),
    tocLombokIjoDataUri: toDataUri('src/assets/images/menu_geprek_lombok_ijo_1795491822574.jpg'),
    tocPedasNagihDataUri: toDataUri('src/assets/images/menu_geprek_pedas_nagih_1795491822483.jpg'),
    tocPaketDuoDataUri: toDataUri('src/assets/images/menu_paket_duo_1795491824760.jpg'),
    shotBerandaHeroDataUri: toDataUri('.playwright-cli/book-shots/01a-beranda-hero.png'),
    shotBerandaVideoDataUri: toDataUri('.playwright-cli/book-shots/01b-beranda-video.png'),
    shotMenuDataUri: toDataUri('.playwright-cli/book-shots/02-menu.png'),
    dishBakarMaduDataUri: toDataUri('src/assets/images/menu_geprek_bakar_madu_1795867403325.jpg'),
    dishPaketPelajarDataUri: toDataUri('src/assets/images/menu_paket_pelajar_1795867405461.jpg'),
    dishPaketDowerDataUri: toDataUri('src/assets/images/menu_paket_dower_1795867405923.jpg'),
    dishChickenKatsuDataUri: toDataUri('src/assets/images/menu_chicken_katsu_geprek_1795867406073.jpg'),
    dishTelurDadarDataUri: toDataUri('src/assets/images/menu_telur_dadar_geprek_1795954975155.jpg'),
    dishEsSegerDataUri: toDataUri('src/assets/images/menu_es_seger_mbok_sri_1795870694763.jpg'),
    shotCheckoutQrisDataUri: toDataUri('.playwright-cli/book-shots/03-checkout-qris.png'),
    ricePutihDataUri: toDataUri('src/assets/images/nasi_putih_geprek_1795870096253.jpg'),
    riceDaunJerukDataUri: toDataUri('src/assets/images/nasi_daun_jeruk_1795870096403.jpg'),
    shotPromoVideoDataUri: toDataUri('.playwright-cli/book-shots/04a-promo-video.png'),
    promoMatahDataUri: toDataUri('src/assets/images/menu_geprek_sambal_matah_1795491821969.jpg'),
    promoKejuDataUri: toDataUri('src/assets/images/menu_geprek_saus_keju_1795491823779.jpg'),
    promoKorekDataUri: toDataUri('src/assets/images/menu_geprek_sambal_korek_1795867404098.jpg'),
    shotNasiBoxDataUri: toDataUri('.playwright-cli/book-shots/05-nasibox-kalkulator.png'),
    boxWadahDataUri: toDataUri('src/assets/images/packaging_wadah_geprekaja_1795956417147.jpg'),
    boxAcaraDataUri: toDataUri('src/assets/images/galeri_nasi_box_acara_1795591715531.jpg'),
    shotReservasiDataUri: toDataUri('.playwright-cli/book-shots/06-reservasi.png'),
    facKidsAreaDataUri: toDataUri('src/assets/images/facility_kids_area_real_1795679227374.jpg'),
    facIndoorAcDataUri: toDataUri('src/assets/images/facility_indoor_ac_real_1795679229774.jpg'),
    facMushollaDataUri: toDataUri('src/assets/images/facility_musholla_real_1795679229435.jpg'),
    facOpenKitchenDataUri: toDataUri('src/assets/images/facility_open_kitchen_1795493537463.jpg'),
    shotLokasiDataUri: toDataUri('.playwright-cli/book-shots/07-lokasi.png'),
    shotContactDataUri: toDataUri('.playwright-cli/book-shots/08-contact.png'),
    offlinePackagingMenuDataUri: toDataUri('src/assets/images/packaging_menu_geprekaja_1795956416526.jpg'),
    offlinePaketSpesialDataUri: toDataUri('src/assets/images/menu_paket_spesial_1795867404224.jpg'),
    techKarageDataUri: toDataUri('src/assets/images/menu_ayam_karage_1795491823652.jpg'),
    techDimsumDataUri: toDataUri('src/assets/images/menu_dimsum_ayam_1795491823912.jpg'),
    techKopiSusuDataUri: toDataUri('src/assets/images/menu_es_kopi_susu_mbok_sri_1795870693952.jpg'),
    closingDapurKrispiDataUri: toDataUri('src/assets/images/galeri_dapur_krispi_1795591702434.jpg'),
    closingMieGeprekDataUri: toDataUri('src/assets/images/menu_mie_goreng_geprek_1795954976097.jpg'),
    closingTehTarikDataUri: toDataUri('src/assets/images/menu_es_teh_tarik_1795578692338.jpg'),
  };

  const html = buildManualBookHtml(assets);
  const outDir = path.resolve(process.cwd(), '.playwright-cli');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'manual-book-source.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Generated ${outPath} (${Math.round(html.length / 1024)} KB)`);
}

main();

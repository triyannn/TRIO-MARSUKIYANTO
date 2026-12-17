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
    shotBerandaDataUri: toDataUri('.playwright-cli/book-shots/01-beranda.png'),
    shotMenuDataUri: toDataUri('.playwright-cli/book-shots/02-menu.png'),
    shotQrisDataUri: toDataUri('.playwright-cli/book-shots/03-checkout-qris.png'),
    shotPromoDataUri: toDataUri('.playwright-cli/book-shots/04-promo.png'),
    shotNasiBoxDataUri: toDataUri('.playwright-cli/book-shots/05-nasibox.png'),
    shotReservasiDataUri: toDataUri('.playwright-cli/book-shots/06-reservasi.png'),
    shotLokasiDataUri: toDataUri('.playwright-cli/book-shots/07-lokasi.png'),
    shotContactDataUri: toDataUri('.playwright-cli/book-shots/08-contact.png'),
    coverTabletDataUri: toDataUri('.playwright-cli/book-shots/cover-tablet.png'),
    coverMobileDataUri: toDataUri('.playwright-cli/book-shots/cover-mobile.png'),
    catAyamDataUri: toDataUri('src/assets/images/menu_geprek_mozza_1795491821457.jpg'),
    catPaketDataUri: toDataUri('src/assets/images/menu_paket_duo_1795491824760.jpg'),
    catOlahanDataUri: toDataUri('src/assets/images/menu_ayam_karage_1795491823652.jpg'),
    catMinumanDataUri: toDataUri('src/assets/images/menu_es_teh_manis_1795491825217.jpg'),
    catNasiBoxDataUri: toDataUri('src/assets/images/galeri_nasi_box_acara_1795591715531.jpg'),
  };

  const html = buildManualBookHtml(assets);
  const outDir = path.resolve(process.cwd(), '.playwright-cli');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'manual-book-source.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Generated ${outPath} (${Math.round(html.length / 1024)} KB)`);
}

main();

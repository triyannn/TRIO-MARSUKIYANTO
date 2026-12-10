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
    outletPhotoDataUri: toDataUri('src/assets/images/hero_outlet_resto_1795866357604.jpg'),
    packWadahDataUri: toDataUri('src/assets/images/packaging_wadah_geprekaja_1795956417147.jpg'),
    packMenuDataUri: toDataUri('src/assets/images/packaging_menu_geprekaja_1795956416526.jpg'),
    shotBerandaDataUri: toDataUri('.playwright-cli/book-shots/01-beranda.png'),
    shotMenuDataUri: toDataUri('.playwright-cli/book-shots/02-menu.png'),
    shotCheckoutQrisDataUri: toDataUri('.playwright-cli/book-shots/03-checkout-qris.png'),
    shotPromoNasiBoxDataUri: toDataUri('.playwright-cli/book-shots/04-promo-nasibox.png'),
    shotReservasiDataUri: toDataUri('.playwright-cli/book-shots/05-reservasi.png'),
    shotLokasiDataUri: toDataUri('.playwright-cli/book-shots/06-lokasi.png'),
    shotContactDataUri: toDataUri('.playwright-cli/book-shots/07-contact.png'),
  };

  const html = buildManualBookHtml(assets);
  const outDir = path.resolve(process.cwd(), 'public/downloads');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'manual-book-source.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Generated ${outPath} (${Math.round(html.length / 1024)} KB)`);
}

main();

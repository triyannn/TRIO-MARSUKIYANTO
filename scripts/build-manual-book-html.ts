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
  };

  const html = buildManualBookHtml(assets);
  const outDir = path.resolve(process.cwd(), '.playwright-cli');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'manual-book-source.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Generated ${outPath} (${Math.round(html.length / 1024)} KB)`);
}

main();

import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';
import { MENU_ITEMS } from '../src/data/menuData';
import { DISH_PHOTO_PATHS } from '../src/data/dishPhotos';
import { buildGitHubStaticFiles } from '../src/utils/githubExport';

async function main() {
  const rootDir = process.cwd();
  const outDir = path.join(rootDir, 'public', 'downloads');
  fs.mkdirSync(outDir, { recursive: true });

  // Remove legacy WordPress ZIP if present
  const oldWpZipPath = path.join(outDir, 'geprek-aja-wp-theme.zip');
  if (fs.existsSync(oldWpZipPath)) {
    fs.unlinkSync(oldWpZipPath);
  }

  const mascotPath = path.join(
    rootDir,
    'public',
    'assets',
    'aistudio',
    'Logo_Ayam_Ceria_Geprek_Aja_1cb8013f.png'
  );
  const mascotBytes = fs.existsSync(mascotPath)
    ? fs.readFileSync(mascotPath)
    : null;

  const ghZip = new JSZip();
  const ghFiles = buildGitHubStaticFiles();
  for (const file of ghFiles) {
    ghZip.file(file.path, file.content);
  }
  if (mascotBytes) {
    ghZip.file('geprek-aja-github/assets/img/logo-ayam-geprek-aja.png', mascotBytes);
  }

  // Copy all 13 photorealistic dish JPGs into the exported GitHub package
  let photoCount = 0;
  for (const item of MENU_ITEMS) {
    const relPhoto = DISH_PHOTO_PATHS[item.id];
    if (!relPhoto) continue;
    const absPhoto = path.join(rootDir, relPhoto.replace(/^\/+/, ''));
    if (fs.existsSync(absPhoto)) {
      ghZip.file(`geprek-aja-github/assets/img/menu-${item.id}.jpg`, fs.readFileSync(absPhoto));
      photoCount += 1;
    }
  }

  const ghBuf = await ghZip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });
  const ghZipPath = path.join(outDir, 'geprek-aja-github-multipage.zip');
  fs.writeFileSync(ghZipPath, ghBuf);

  console.log(`Generated GitHub ZIP (${photoCount} dish JPGs bundled):\n- ${ghZipPath} (${ghBuf.length} bytes)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

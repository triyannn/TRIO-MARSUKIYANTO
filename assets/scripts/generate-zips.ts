import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';
import { MENU_ITEMS } from '../../src/data/menuData';
import { DISH_PHOTO_PATHS } from '../../src/data/dishPhotos';
import {
  buildGitHubStaticFiles,
  GITHUB_MENU_VIDEOS,
} from '../../src/utils/githubExport';

async function main() {
  const rootDir = process.cwd();
  const outDir = path.join(rootDir, 'public', 'downloads');
  fs.mkdirSync(outDir, { recursive: true });

  // Remove legacy WordPress ZIP if present
  const oldWpZipPath = path.join(outDir, 'geprek-aja-wp-theme.zip');
  if (fs.existsSync(oldWpZipPath)) {
    fs.unlinkSync(oldWpZipPath);
  }

  const faviconPath = path.join(rootDir, 'public', 'favicon.ico');
  const mascotPath = path.join(
    rootDir,
    'public',
    'assets',
    'aistudio',
    'Logo_Ayam_Ceria_Geprek_Aja_1cb8013f.png'
  );

  const ghZip = new JSZip();
  const ghFiles = buildGitHubStaticFiles();

  // 1. assets/icon/
  if (fs.existsSync(faviconPath)) {
    ghZip.file('geprek-aja-github/assets/icon/favicon.ico', fs.readFileSync(faviconPath));
  }

  // 2. assets/logo/
  if (fs.existsSync(mascotPath)) {
    ghZip.file(
      'geprek-aja-github/assets/logo/logo-ayam-geprek-aja.png',
      fs.readFileSync(mascotPath)
    );
  }

  // 3. assets/menu/ — Copy all photorealistic dish JPGs
  let photoCount = 0;
  for (const item of MENU_ITEMS) {
    const relPhoto = DISH_PHOTO_PATHS[item.id];
    if (!relPhoto) continue;
    const absPhoto = path.join(rootDir, relPhoto.replace(/^\/+/, ''));
    if (fs.existsSync(absPhoto)) {
      ghZip.file(
        `geprek-aja-github/assets/menu/menu-${item.id}.jpg`,
        fs.readFileSync(absPhoto)
      );
      photoCount += 1;
    }
  }

  // Copy all dish SVGs
  let svgCount = 0;
  for (const file of ghFiles) {
    if (file.path.startsWith('geprek-aja-github/assets/menu/')) {
      ghZip.file(file.path, file.content);
      svgCount += 1;
    }
  }

  // Copy all 4 compressed MP4 videos into assets/menu/
  let videoCount = 0;
  for (const video of GITHUB_MENU_VIDEOS) {
    const absVideo = path.join(rootDir, 'public', video.publicPath.replace(/^\/+/, ''));
    if (fs.existsSync(absVideo)) {
      ghZip.file(
        `geprek-aja-github/assets/menu/${video.fileName}`,
        fs.readFileSync(absVideo)
      );
      videoCount += 1;
    }
  }

  // 4. assets/style/{css,js}/ -> pages/ -> package/ -> index.html -> README.md
  for (const file of ghFiles) {
    if (!file.path.startsWith('geprek-aja-github/assets/menu/')) {
      ghZip.file(file.path, file.content);
    }
  }

  const ghBuf = await ghZip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });
  const ghZipPath = path.join(outDir, 'geprek-aja-github-multipage.zip');
  fs.writeFileSync(ghZipPath, ghBuf);

  console.log(
    `Generated GitHub ZIP (${photoCount} dish JPGs, ${svgCount} dish SVGs, ${videoCount} videos bundled):\n- ${ghZipPath} (${ghBuf.length} bytes)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

export interface EvidenceCellRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface EvidenceCollageLayout {
  width: number;
  height: number;
  headerHeight: number;
  cells: EvidenceCellRect[];
}

export function calculateEvidenceCollageLayout(
  photoCount: number
): EvidenceCollageLayout {
  const count = Math.max(1, Math.min(5, Math.floor(photoCount)));
  const width = 1200;
  const headerHeight = 96;
  const pad = 28;
  const gap = 20;

  if (count === 1) {
    const cellW = width - pad * 2;
    const cellH = 820;
    return {
      width,
      height: headerHeight + pad * 2 + cellH,
      headerHeight,
      cells: [{ x: pad, y: headerHeight + pad, w: cellW, h: cellH }],
    };
  }

  const cols = 2;
  const rows = Math.ceil(count / cols);
  const cellW = Math.floor((width - pad * 2 - gap) / 2);
  const cellH = rows >= 3 ? 380 : 460;
  const cells: EvidenceCellRect[] = [];

  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / cols);
    const col = i % cols;
    const isLastOdd = count % 2 === 1 && i === count - 1;
    if (isLastOdd) {
      cells.push({
        x: pad,
        y: headerHeight + pad + row * (cellH + gap),
        w: width - pad * 2,
        h: cellH,
      });
    } else {
      cells.push({
        x: pad + col * (cellW + gap),
        y: headerHeight + pad + row * (cellH + gap),
        w: cellW,
        h: cellH,
      });
    }
  }

  const height = headerHeight + pad * 2 + rows * cellH + (rows - 1) * gap;
  return { width, height, headerHeight, cells };
}

function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Gagal memuat gambar bukti'));
    img.src = src;
  });
}

export async function composeComplaintEvidencePng(params: {
  ticketLabel?: string;
  photos: ReadonlyArray<{ name: string; dataUrl: string }>;
}): Promise<{ blob: Blob; dataUrl: string } | null> {
  if (typeof document === 'undefined' || params.photos.length === 0) {
    return null;
  }

  const targetPhotos = params.photos.slice(0, 5);
  const loadedImages = await Promise.all(
    targetPhotos.map((p) => loadHtmlImage(p.dataUrl))
  );

  const layout = calculateEvidenceCollageLayout(loadedImages.length);
  const canvas = document.createElement('canvas');
  canvas.width = layout.width;
  canvas.height = layout.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Warm cream background
  ctx.fillStyle = '#FAF7F2';
  ctx.fillRect(0, 0, layout.width, layout.height);

  // Header strip
  ctx.fillStyle = '#991B1B';
  ctx.fillRect(0, 0, layout.width, layout.headerHeight);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText('BUKTI FOTO KOMPLAIN · GEPREK AJA WONOGIRI', 32, 46);
  ctx.fillStyle = '#FDE68A';
  ctx.font = '600 20px sans-serif';
  const subtitle = params.ticketLabel
    ? `${params.ticketLabel} · ${loadedImages.length} Foto Bukti Pelanggan`
    : `${loadedImages.length} Foto Bukti Pelanggan`;
  ctx.fillText(subtitle, 32, 78);

  // Draw each uploaded photo cleanly (contain inside rounded frame so zero parts are cut off)
  loadedImages.forEach((img, idx) => {
    const cell = layout.cells[idx];
    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E8DFD1';
    ctx.lineWidth = 3;
    ctx.fillRect(cell.x, cell.y, cell.w, cell.h);
    ctx.strokeRect(cell.x, cell.y, cell.w, cell.h);

    const innerPad = 12;
    const availW = cell.w - innerPad * 2;
    const availH = cell.h - innerPad * 2;
    const scale = Math.min(availW / img.width, availH / img.height);
    const drawW = Math.round(img.width * scale);
    const drawH = Math.round(img.height * scale);
    const drawX = cell.x + innerPad + Math.round((availW - drawW) / 2);
    const drawY = cell.y + innerPad + Math.round((availH - drawH) / 2);
    ctx.drawImage(img, drawX, drawY, drawW, drawH);

    // Number badge
    ctx.fillStyle = '#C81E1E';
    ctx.fillRect(cell.x + 12, cell.y + 12, 92, 34);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(`Foto #${idx + 1}`, cell.x + 24, cell.y + 35);
    ctx.restore();
  });

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((result) => resolve(result), 'image/png')
  );
  if (!blob) return null;

  return { blob, dataUrl };
}

export async function copyPngBlobToClipboard(blob: Blob): Promise<boolean> {
  if (
    typeof navigator === 'undefined' ||
    !navigator.clipboard ||
    typeof navigator.clipboard.write !== 'function' ||
    typeof ClipboardItem === 'undefined'
  ) {
    return false;
  }

  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    return true;
  } catch {
    return false;
  }
}

export function canBrowserShareFiles(files: File[]): boolean {
  if (
    typeof navigator === 'undefined' ||
    typeof navigator.share !== 'function' ||
    typeof navigator.canShare !== 'function' ||
    files.length === 0
  ) {
    return false;
  }
  try {
    return navigator.canShare({ files });
  } catch {
    return false;
  }
}

import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';
import { MENU_ITEMS, OUTLETS } from '../src/data/menuData';
import { MANUAL_BOOK_AUTHOR } from '../src/utils/manualBookBuilder';
import { NASI_BOX_PACKAGES } from '../src/utils/promoLogic';

// Page geometry: A4 (210mm x 297mm)
const PAGE_W = 11906; // twips
const PAGE_H = 16838; // twips
const MARGIN_X = 1273; // ~22.45mm -> content width = 9360 twips
const MARGIN_TOP = 900; // ~15.9mm
const MARGIN_BOTTOM = 860; // ~15.2mm
const CONTENT_W = PAGE_W - MARGIN_X * 2; // 9360 twips

// Brand palette (matches Geprek Aja Manual Book)
const C = {
  crimson: 'B91C1C',
  crimsonDark: '8B1515',
  crimsonTint: 'FDF5F4',
  ink: '1E1915',
  body: '2D2620',
  muted: '5C5147',
  border: 'DFD2C3',
  borderLight: 'ECE3D8',
  cream: 'FAF7F2',
  green: '166534',
  greenTint: 'F2FAF5',
  white: 'FFFFFF',
  amber: 'C2410C',
  amberTint: 'FFF7ED',
  navy: '1B2B4B',
};

function escXml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function fmtRp(n: number): string {
  return `Rp ${n.toLocaleString('id-ID')}`;
}

interface RunOpts {
  bold?: boolean;
  italic?: boolean;
  color?: string;
  size?: number; // half-points (e.g., 20 = 10pt)
  font?: string;
  underline?: boolean;
  letterSpacing?: number; // twips
}

function r(text: string, opts: RunOpts = {}): string {
  const font = opts.font ?? 'Calibri';
  const sz = opts.size ?? 19; // 9.5pt default
  const color = opts.color ?? C.body;
  const rPrParts: string[] = [
    `<w:rFonts w:ascii="${font}" w:hAnsi="${font}" w:cs="${font}" w:eastAsia="${font}"/>`,
  ];
  if (opts.bold) {
    rPrParts.push('<w:b/>', '<w:bCs/>');
  }
  if (opts.italic) {
    rPrParts.push('<w:i/>', '<w:iCs/>');
  }
  rPrParts.push(`<w:color w:val="${color}"/>`);
  if (opts.letterSpacing) {
    rPrParts.push(`<w:spacing w:val="${opts.letterSpacing}"/>`);
  }
  rPrParts.push(`<w:sz w:val="${sz}"/>`, `<w:szCs w:val="${sz}"/>`);
  if (opts.underline) {
    rPrParts.push('<w:u w:val="single"/>');
  }
  const needsPreserve = /^\s|\s$|\s{2,}/.test(text);
  const tTag = needsPreserve
    ? `<w:t xml:space="preserve">${escXml(text)}</w:t>`
    : `<w:t>${escXml(text)}</w:t>`;
  return `<w:r><w:rPr>${rPrParts.join('')}</w:rPr>${tTag}</w:r>`;
}

interface ParaOpts {
  align?: 'left' | 'center' | 'right' | 'both';
  spaceBefore?: number;
  spaceAfter?: number;
  line?: number; // 240 = single spacing, 276 = 1.15, 312 = 1.3
  lineRule?: 'auto' | 'exact' | 'atLeast';
  keepNext?: boolean;
  keepLines?: boolean;
  pageBreakBefore?: boolean;
  indentLeft?: number;
  indentHanging?: number;
  shd?: string;
  bdrBottom?: { color: string; sz: number; space?: number };
  bdrTop?: { color: string; sz: number; space?: number };
  bdrLeft?: { color: string; sz: number; space?: number };
  bdrBox?: { color: string; sz: number; space?: number };
}

function p(runs: string | string[], opts: ParaOpts = {}): string {
  const pPr: string[] = [];
  if (opts.keepNext) pPr.push('<w:keepNext/>');
  if (opts.keepLines) pPr.push('<w:keepLines/>');
  if (opts.pageBreakBefore) pPr.push('<w:pageBreakBefore/>');

  const bdrs: string[] = [];
  if (opts.bdrBox) {
    const sp = opts.bdrBox.space ?? 4;
    bdrs.push(
      `<w:top w:val="single" w:sz="${opts.bdrBox.sz}" w:space="${sp}" w:color="${opts.bdrBox.color}"/>`,
      `<w:left w:val="single" w:sz="${opts.bdrBox.sz}" w:space="${sp}" w:color="${opts.bdrBox.color}"/>`,
      `<w:bottom w:val="single" w:sz="${opts.bdrBox.sz}" w:space="${sp}" w:color="${opts.bdrBox.color}"/>`,
      `<w:right w:val="single" w:sz="${opts.bdrBox.sz}" w:space="${sp}" w:color="${opts.bdrBox.color}"/>`
    );
  } else {
    if (opts.bdrTop) {
      bdrs.push(
        `<w:top w:val="single" w:sz="${opts.bdrTop.sz}" w:space="${opts.bdrTop.space ?? 4}" w:color="${opts.bdrTop.color}"/>`
      );
    }
    if (opts.bdrLeft) {
      bdrs.push(
        `<w:left w:val="single" w:sz="${opts.bdrLeft.sz}" w:space="${opts.bdrLeft.space ?? 8}" w:color="${opts.bdrLeft.color}"/>`
      );
    }
    if (opts.bdrBottom) {
      bdrs.push(
        `<w:bottom w:val="single" w:sz="${opts.bdrBottom.sz}" w:space="${opts.bdrBottom.space ?? 3}" w:color="${opts.bdrBottom.color}"/>`
      );
    }
  }
  if (bdrs.length) {
    pPr.push(`<w:pBdr>${bdrs.join('')}</w:pBdr>`);
  }
  if (opts.shd) {
    pPr.push(`<w:shd w:val="clear" w:color="auto" w:fill="${opts.shd}"/>`);
  }
  const spBefore = opts.spaceBefore ?? 0;
  const spAfter = opts.spaceAfter ?? 0;
  const line = opts.line ?? 276;
  const lineRule = opts.lineRule ?? 'auto';
  pPr.push(
    `<w:spacing w:before="${spBefore}" w:after="${spAfter}" w:line="${line}" w:lineRule="${lineRule}"/>`
  );
  if (opts.indentLeft || opts.indentHanging) {
    const indAttrs: string[] = [];
    if (opts.indentLeft) indAttrs.push(`w:left="${opts.indentLeft}"`);
    if (opts.indentHanging) indAttrs.push(`w:hanging="${opts.indentHanging}"`);
    pPr.push(`<w:ind ${indAttrs.join(' ')}/>`);
  }
  if (opts.align) {
    pPr.push(`<w:jc w:val="${opts.align}"/>`);
  }

  const content = Array.isArray(runs) ? runs.join('') : runs;
  return `<w:p>${pPr.length ? `<w:pPr>${pPr.join('')}</w:pPr>` : ''}${content}</w:p>`;
}

function emptyLine(spaceAfter = 60, line = 100): string {
  return p('', { spaceBefore: 0, spaceAfter, line, lineRule: 'exact' });
}

function pageBreak(): string {
  return `<w:p><w:r><w:br w:type="page"/></w:r></w:p>`;
}

function bulletItem(lead: string, text: string, opts: { bulletColor?: string; spaceAfter?: number; size?: number } = {}): string {
  const sz = opts.size ?? 18;
  return p(
    [
      r('▪  ', { bold: true, color: opts.bulletColor ?? C.crimson, size: sz }),
      ...(lead ? [r(`${lead}: `, { bold: true, color: C.ink, size: sz })] : []),
      r(text, { color: C.body, size: sz }),
    ],
    {
      indentLeft: 260,
      indentHanging: 170,
      spaceAfter: opts.spaceAfter ?? 48,
      line: 264,
      align: 'both',
    }
  );
}

function sectionHeading(num: string, title: string, subtitleEn: string, spaceBefore = 180): string {
  return p(
    [
      r(`${num}.  `, { bold: true, color: C.crimson, size: 24 }),
      r(`${title} `, { bold: true, color: C.ink, size: 23 }),
      r(`(${subtitleEn})`, { bold: true, color: C.crimson, size: 20 }),
    ],
    {
      keepNext: true,
      spaceBefore,
      spaceAfter: 90,
      line: 260,
      bdrBottom: { color: C.crimson, sz: 10, space: 3 },
    }
  );
}

function inlineImage(relId: string, docPrId: number, name: string, widthMm: number, heightMm: number): string {
  const cx = Math.round(widthMm * 36000);
  const cy = Math.round(heightMm * 36000);
  return `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"><wp:extent cx="${cx}" cy="${cy}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:docPr id="${docPrId}" name="${escXml(name)}"/><wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${docPrId}" name="${escXml(name)}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${relId}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
}

interface CellSpec {
  content: string; // raw <w:p> XML string(s)
  width: number;
  fill?: string;
  vAlign?: 'top' | 'center' | 'bottom';
  marTop?: number;
  marBottom?: number;
  marLeft?: number;
  marRight?: number;
  borders?: {
    top?: { color: string; sz: number; val?: string };
    bottom?: { color: string; sz: number; val?: string };
    left?: { color: string; sz: number; val?: string };
    right?: { color: string; sz: number; val?: string };
  };
  gridSpan?: number;
}

function tc(spec: CellSpec): string {
  const tcPr: string[] = [`<w:tcW w:w="${spec.width}" w:type="dxa"/>`];
  if (spec.gridSpan && spec.gridSpan > 1) {
    tcPr.push(`<w:gridSpan w:val="${spec.gridSpan}"/>`);
  }
  if (spec.borders) {
    const b: string[] = [];
    for (const side of ['top', 'left', 'bottom', 'right'] as const) {
      const s = spec.borders[side];
      if (s) {
        const val = s.val ?? 'single';
        b.push(`<w:${side} w:val="${val}" w:sz="${s.sz}" w:space="0" w:color="${s.color}"/>`);
      }
    }
    if (b.length) tcPr.push(`<w:tcBorders>${b.join('')}</w:tcBorders>`);
  }
  if (spec.fill) {
    tcPr.push(`<w:shd w:val="clear" w:color="auto" w:fill="${spec.fill}"/>`);
  }
  tcPr.push(
    `<w:tcMar>` +
      `<w:top w:w="${spec.marTop ?? 80}" w:type="dxa"/>` +
      `<w:left w:w="${spec.marLeft ?? 120}" w:type="dxa"/>` +
      `<w:bottom w:w="${spec.marBottom ?? 80}" w:type="dxa"/>` +
      `<w:right w:w="${spec.marRight ?? 120}" w:type="dxa"/>` +
    `</w:tcMar>`
  );
  tcPr.push(`<w:vAlign w:val="${spec.vAlign ?? 'center'}"/>`);
  return `<w:tc><w:tcPr>${tcPr.join('')}</w:tcPr>${spec.content}</w:tc>`;
}

function table(
  colWidths: number[],
  rows: { cells: string[]; isHeader?: boolean; cantSplit?: boolean }[],
  opts: {
    borderColor?: string;
    borderSz?: number;
    noBorders?: boolean;
    insideHOnly?: boolean;
    width?: number;
    align?: 'left' | 'center' | 'right';
  } = {}
): string {
  const totalW = opts.width ?? colWidths.reduce((a, b) => a + b, 0);
  const bColor = opts.borderColor ?? C.border;
  const bSz = opts.borderSz ?? 4;

  let bordersXml: string;
  if (opts.noBorders) {
    bordersXml =
      `<w:tblBorders>` +
        `<w:top w:val="none" w:sz="0" w:space="0" w:color="auto"/>` +
        `<w:left w:val="none" w:sz="0" w:space="0" w:color="auto"/>` +
        `<w:bottom w:val="none" w:sz="0" w:space="0" w:color="auto"/>` +
        `<w:right w:val="none" w:sz="0" w:space="0" w:color="auto"/>` +
        `<w:insideH w:val="none" w:sz="0" w:space="0" w:color="auto"/>` +
        `<w:insideV w:val="none" w:sz="0" w:space="0" w:color="auto"/>` +
      `</w:tblBorders>`;
  } else if (opts.insideHOnly) {
    bordersXml =
      `<w:tblBorders>` +
        `<w:top w:val="single" w:sz="${bSz}" w:space="0" w:color="${bColor}"/>` +
        `<w:left w:val="none" w:sz="0" w:space="0" w:color="auto"/>` +
        `<w:bottom w:val="single" w:sz="${bSz + 2}" w:space="0" w:color="${bColor}"/>` +
        `<w:right w:val="none" w:sz="0" w:space="0" w:color="auto"/>` +
        `<w:insideH w:val="single" w:sz="${bSz}" w:space="0" w:color="${C.borderLight}"/>` +
        `<w:insideV w:val="none" w:sz="0" w:space="0" w:color="auto"/>` +
      `</w:tblBorders>`;
  } else {
    bordersXml =
      `<w:tblBorders>` +
        `<w:top w:val="single" w:sz="${bSz}" w:space="0" w:color="${bColor}"/>` +
        `<w:left w:val="single" w:sz="${bSz}" w:space="0" w:color="${bColor}"/>` +
        `<w:bottom w:val="single" w:sz="${bSz}" w:space="0" w:color="${bColor}"/>` +
        `<w:right w:val="single" w:sz="${bSz}" w:space="0" w:color="${bColor}"/>` +
        `<w:insideH w:val="single" w:sz="${bSz}" w:space="0" w:color="${bColor}"/>` +
        `<w:insideV w:val="single" w:sz="${bSz}" w:space="0" w:color="${bColor}"/>` +
      `</w:tblBorders>`;
  }

  const gridCols = colWidths.map((w) => `<w:gridCol w:w="${w}"/>`).join('');
  const trs = rows
    .map((row) => {
      const trPrParts: string[] = [];
      if (row.cantSplit !== false) trPrParts.push('<w:cantSplit/>');
      if (row.isHeader) trPrParts.push('<w:tblHeader/>');
      const trPr = trPrParts.length ? `<w:trPr>${trPrParts.join('')}</w:trPr>` : '';
      return `<w:tr>${trPr}${row.cells.join('')}</w:tr>`;
    })
    .join('');

  return (
    `<w:tbl>` +
      `<w:tblPr>` +
        `<w:tblW w:w="${totalW}" w:type="dxa"/>` +
        `<w:jc w:val="${opts.align ?? 'center'}"/>` +
        bordersXml +
        `<w:tblLayout w:type="fixed"/>` +
        `<w:tblCellMar>` +
          `<w:top w:w="70" w:type="dxa"/>` +
          `<w:left w:w="110" w:type="dxa"/>` +
          `<w:bottom w:w="70" w:type="dxa"/>` +
          `<w:right w:w="110" w:type="dxa"/>` +
        `</w:tblCellMar>` +
        `<w:tblLook w:val="04A0" w:firstRow="1" w:lastRow="0" w:firstColumn="0" w:lastColumn="0" w:noHBand="0" w:noVBand="1"/>` +
      `</w:tblPr>` +
      `<w:tblGrid>${gridCols}</w:tblGrid>` +
      trs +
    `</w:tbl>`
  );
}

function categoryRange(category: 'ayam' | 'paket' | 'olahan' | 'minuman') {
  const items = MENU_ITEMS.filter((m) => m.category === category);
  const prices = items.map((m) => m.price);
  return {
    count: items.length,
    min: Math.min(...prices),
    max: Math.max(...prices),
    samples: items.slice(0, 3).map((m) => m.name).join(', '),
  };
}

function buildDocumentXml(): string {
  const ayam = categoryRange('ayam');
  const paket = categoryRange('paket');
  const olahan = categoryRange('olahan');
  const minuman = categoryRange('minuman');
  const boxPrices = NASI_BOX_PACKAGES.map((b) => b.basePrice);
  const boxMin = Math.min(...boxPrices);
  const boxMax = Math.max(...boxPrices);

  // ==================== PAGE 1 ====================
  // Top crimson stripe
  const topStripe = table(
    [3900, 3120, 2340],
    [
      {
        cells: [
          tc({ content: p('', { line: 45, lineRule: 'exact' }), width: 3900, fill: C.crimson, marTop: 0, marBottom: 0, marLeft: 0, marRight: 0 }),
          tc({ content: p('', { line: 45, lineRule: 'exact' }), width: 3120, fill: C.amber, marTop: 0, marBottom: 0, marLeft: 0, marRight: 0 }),
          tc({ content: p('', { line: 45, lineRule: 'exact' }), width: 2340, fill: C.navy, marTop: 0, marBottom: 0, marLeft: 0, marRight: 0 }),
        ],
      },
    ],
    { noBorders: true }
  );

  // Masthead with both real PNG logos
  const masthead = table(
    [1360, 6640, 1360],
    [
      {
        cells: [
          tc({
            content: p(inlineImage('rIdLogoGeprek', 1, 'Logo Geprek Aja', 18.5, 18.5), { align: 'left', line: 240 }),
            width: 1360,
            marTop: 120,
            marBottom: 100,
            marLeft: 20,
            marRight: 40,
            borders: { bottom: { color: C.border, sz: 6 } },
          }),
          tc({
            content:
              p(r('PROJECT DESCRIPTION · DOKUMEN PROYEK WEBSITE KULINER', { bold: true, color: C.crimson, size: 15, letterSpacing: 22 }), {
                align: 'center',
                spaceAfter: 30,
                line: 220,
              }) +
              p(r('GEPREK AJA', { bold: true, color: C.ink, size: 42, letterSpacing: 16 }), {
                align: 'center',
                spaceAfter: 24,
                line: 240,
              }) +
              p(r('Ayam Geprek & Sambal Ulek Segar · 3 Cabang Resmi Wonogiri', { italic: true, color: C.muted, size: 18 }), {
                align: 'center',
                line: 230,
              }),
            width: 6640,
            marTop: 90,
            marBottom: 90,
            borders: { bottom: { color: C.border, sz: 6 } },
          }),
          tc({
            content: p(inlineImage('rIdLogoUsh', 2, 'Logo Universitas Sugeng Hartono', 17.5, 17.5), { align: 'right', line: 240 }),
            width: 1360,
            marTop: 120,
            marBottom: 100,
            marLeft: 40,
            marRight: 20,
            borders: { bottom: { color: C.border, sz: 6 } },
          }),
        ],
      },
    ],
    { noBorders: true }
  );

  // Author Identity Strip
  const identityCard = table(
    [2200, 2480, 2200, 2480],
    [
      {
        cells: [
          tc({
            content:
              p(r('PENYUSUN', { bold: true, color: C.crimson, size: 13, letterSpacing: 14 }), { spaceAfter: 18, line: 200 }) +
              p(r(MANUAL_BOOK_AUTHOR.name, { bold: true, color: C.ink, size: 18 }), { line: 220 }),
            width: 2200,
            fill: C.cream,
            marTop: 80,
            marBottom: 80,
            marLeft: 130,
            marRight: 80,
            borders: { left: { color: C.crimson, sz: 18 }, top: { color: C.borderLight, sz: 4 }, bottom: { color: C.borderLight, sz: 4 }, right: { color: C.borderLight, sz: 4 } },
          }),
          tc({
            content:
              p(r('NIM', { bold: true, color: C.muted, size: 13, letterSpacing: 14 }), { spaceAfter: 18, line: 200 }) +
              p(r(MANUAL_BOOK_AUTHOR.nim, { bold: true, color: C.ink, size: 18, font: 'Consolas' }), { line: 220 }),
            width: 2480,
            fill: C.cream,
            marTop: 80,
            marBottom: 80,
            marLeft: 120,
            marRight: 80,
            borders: { top: { color: C.borderLight, sz: 4 }, bottom: { color: C.borderLight, sz: 4 }, right: { color: C.borderLight, sz: 4 } },
          }),
          tc({
            content:
              p(r('PERGURUAN TINGGI', { bold: true, color: C.muted, size: 13, letterSpacing: 12 }), { spaceAfter: 18, line: 200 }) +
              p(r('Universitas Sugeng Hartono', { bold: true, color: C.ink, size: 17 }), { line: 220 }),
            width: 2200,
            fill: C.cream,
            marTop: 80,
            marBottom: 80,
            marLeft: 120,
            marRight: 80,
            borders: { top: { color: C.borderLight, sz: 4 }, bottom: { color: C.borderLight, sz: 4 }, right: { color: C.borderLight, sz: 4 } },
          }),
          tc({
            content:
              p(r('PROGRAM STUDI / TAHUN', { bold: true, color: C.muted, size: 13, letterSpacing: 10 }), { spaceAfter: 18, line: 200 }) +
              p(r('Digital Business · 2027', { bold: true, color: C.ink, size: 17 }), { line: 220 }),
            width: 2480,
            fill: C.cream,
            marTop: 80,
            marBottom: 80,
            marLeft: 120,
            marRight: 100,
            borders: { top: { color: C.borderLight, sz: 4 }, bottom: { color: C.borderLight, sz: 4 }, right: { color: C.borderLight, sz: 4 } },
          }),
        ],
      },
    ],
    { noBorders: true }
  );

  // PROJECT DESCRIPTION Box
  const projectDescBox = table(
    [CONTENT_W],
    [
      {
        cells: [
          tc({
            content:
              p(r('PROJECT DESCRIPTION', { bold: true, color: C.crimson, size: 22, letterSpacing: 14 }), {
                spaceAfter: 65,
                line: 240,
              }) +
              p(
                [
                  r('Geprek Aja', { bold: true, color: C.ink, size: 19 }),
                  r(' adalah bisnis kuliner modern asal Wonogiri yang menyajikan ', { size: 19 }),
                  r('Ayam Geprek & Sambal Ulek Cobek Segar', { bold: true, italic: true, color: C.ink, size: 19 }),
                  r(' dengan tiga cabang resmi (Wonogiri Kota, Selogiri, dan Baturetno). Dengan konsep sajian hangat yang cepat, pedas dapat disesuaikan (Level 0–5), serta ruang makan keluarga yang nyaman dan ramah anak, Geprek Aja menjadi pilihan favorit bagi pelajar, pekerja, keluarga, hingga panitia acara. Proyek website ini dikembangkan untuk memperkenalkan bisnis secara digital, menampilkan katalog menu beserta rentang harga transparan, serta memudahkan pelanggan memesan menu, menghitung anggaran katering Nasi Box, mereservasi meja, menemukan lokasi cabang, dan menyampaikan keluhan layanan secara praktis melalui website.', { size: 19 }),
                ],
                { align: 'both', spaceAfter: 0, line: 288 }
              ),
            width: CONTENT_W,
            fill: C.crimsonTint,
            marTop: 120,
            marBottom: 120,
            marLeft: 200,
            marRight: 180,
            borders: {
              left: { color: C.crimson, sz: 24 },
              top: { color: C.borderLight, sz: 4 },
              bottom: { color: C.borderLight, sz: 4 },
              right: { color: C.borderLight, sz: 4 },
            },
          }),
        ],
      },
    ],
    { noBorders: true }
  );

  // Quick KPI strip
  const kpiStrip = table(
    [2340, 2340, 2340, 2340],
    [
      {
        cells: [
          tc({
            content:
              p(r('27 Menu', { bold: true, color: C.crimson, size: 24 }), { align: 'center', spaceAfter: 12, line: 240 }) +
              p(r('4 Kategori + 3 Paket Box', { color: C.muted, size: 14 }), { align: 'center', line: 200 }),
            width: 2340,
            fill: C.white,
            borders: { top: { color: C.crimson, sz: 12 }, bottom: { color: C.borderLight, sz: 4 }, left: { color: C.borderLight, sz: 4 }, right: { color: C.borderLight, sz: 4 } },
          }),
          tc({
            content:
              p(r('3 Cabang', { bold: true, color: C.green, size: 24 }), { align: 'center', spaceAfter: 12, line: 240 }) +
              p(r('Wonogiri Kota · Selogiri · Baturetno', { color: C.muted, size: 14 }), { align: 'center', line: 200 }),
            width: 2340,
            fill: C.white,
            borders: { top: { color: C.green, sz: 12 }, bottom: { color: C.borderLight, sz: 4 }, left: { color: C.borderLight, sz: 4 }, right: { color: C.borderLight, sz: 4 } },
          }),
          tc({
            content:
              p(r('Level 0–5', { bold: true, color: C.amber, size: 24 }), { align: 'center', spaceAfter: 12, line: 240 }) +
              p(r('Original s.d. Pedas Dower', { color: C.muted, size: 14 }), { align: 'center', line: 200 }),
            width: 2340,
            fill: C.white,
            borders: { top: { color: C.amber, sz: 12 }, bottom: { color: C.borderLight, sz: 4 }, left: { color: C.borderLight, sz: 4 }, right: { color: C.borderLight, sz: 4 } },
          }),
          tc({
            content:
              p(r('4 Metode', { bold: true, color: C.navy, size: 24 }), { align: 'center', spaceAfter: 12, line: 240 }) +
              p(r('QRIS, E-Wallet, VA & Tunai', { color: C.muted, size: 14 }), { align: 'center', line: 200 }),
            width: 2340,
            fill: C.white,
            borders: { top: { color: C.navy, sz: 12 }, bottom: { color: C.borderLight, sz: 4 }, left: { color: C.borderLight, sz: 4 }, right: { color: C.borderLight, sz: 4 } },
          }),
        ],
      },
    ],
    { noBorders: true }
  );

  // 1. Pasar (Target Market)
  const targetMarketTable = table(
    [2340, 2340, 2340, 2340],
    [
      {
        cells: [
          tc({
            content:
              p(r('PELAJAR & MAHASISWA', { bold: true, color: C.crimson, size: 14 }), { spaceAfter: 14, line: 200 }) +
              p(r('Usia: 15–23 tahun', { bold: true, color: C.crimsonDark, size: 13.5, font: 'Consolas' }), { spaceAfter: 24, line: 190 }) +
              p(r('Harga ramah kantong dengan Paket Pelajar Rp 15.000 (KTM/Kartu Pelajar), Wi-Fi gratis, dan pembayaran non-tunai praktis.', { color: C.body, size: 15.5 }), { line: 230 }),
            width: 2340,
            fill: C.crimsonTint,
            vAlign: 'top',
            marTop: 75, marBottom: 75, marLeft: 100, marRight: 90,
            borders: { top: { color: C.crimson, sz: 10 }, left: { color: C.borderLight, sz: 4 }, bottom: { color: C.borderLight, sz: 4 }, right: { color: C.borderLight, sz: 4 } },
          }),
          tc({
            content:
              p(r('KELUARGA & ANAK', { bold: true, color: C.green, size: 14 }), { spaceAfter: 14, line: 200 }) +
              p(r('Usia: 5–12 & 26–45 th', { bold: true, color: C.green, size: 13.5, font: 'Consolas' }), { spaceAfter: 24, line: 190 }) +
              p(r('Menyediakan menu Level 0 tanpa cabai, Ayam Karage tanpa tulang, Dimsum, kursi makan balita (high chair), dan reservasi meja.', { color: C.body, size: 15.5 }), { line: 230 }),
            width: 2340,
            fill: C.greenTint,
            vAlign: 'top',
            marTop: 75, marBottom: 75, marLeft: 100, marRight: 90,
            borders: { top: { color: C.green, sz: 10 }, left: { color: C.borderLight, sz: 4 }, bottom: { color: C.borderLight, sz: 4 }, right: { color: C.borderLight, sz: 4 } },
          }),
          tc({
            content:
              p(r('PEKERJA & UMKM', { bold: true, color: C.amber, size: 14 }), { spaceAfter: 14, line: 200 }) +
              p(r('Usia: 22–50 tahun', { bold: true, color: C.amber, size: 13.5, font: 'Consolas' }), { spaceAfter: 24, line: 190 }) +
              p(r('Melayani pesan-ambil cepat (takeaway web 10–12 menit) saat jam makan siang serta pilihan Nasi Daun Jeruk Wangi.', { color: C.body, size: 15.5 }), { line: 230 }),
            width: 2340,
            fill: C.amberTint,
            vAlign: 'top',
            marTop: 75, marBottom: 75, marLeft: 100, marRight: 90,
            borders: { top: { color: C.amber, sz: 10 }, left: { color: C.borderLight, sz: 4 }, bottom: { color: C.borderLight, sz: 4 }, right: { color: C.borderLight, sz: 4 } },
          }),
          tc({
            content:
              p(r('PANITIA & INSTANSI', { bold: true, color: C.navy, size: 14 }), { spaceAfter: 14, line: 200 }) +
              p(r('Usia: 20–55+ tahun', { bold: true, color: C.navy, size: 13.5, font: 'Consolas' }), { spaceAfter: 24, line: 190 }) +
              p(r('Katering Nasi Box 10–500 kotak untuk rapat, pengajian, atau acara sekolah lengkap diskon otomatis dan booking rombongan.', { color: C.body, size: 15.5 }), { line: 230 }),
            width: 2340,
            fill: 'F3F6FB',
            vAlign: 'top',
            marTop: 75, marBottom: 75, marLeft: 100, marRight: 90,
            borders: { top: { color: C.navy, sz: 10 }, left: { color: C.borderLight, sz: 4 }, bottom: { color: C.borderLight, sz: 4 }, right: { color: C.borderLight, sz: 4 } },
          }),
        ],
      },
    ],
    { noBorders: true }
  );

  // 2. Harga (Pricing) — concise category range table matching reference style
  const pricingTable = table(
    [2500, 1200, 3260, 2400],
    [
      {
        isHeader: true,
        cells: [
          tc({ content: p(r('Kategori Produk', { bold: true, color: C.white, size: 17 }), { line: 220 }), width: 2500, fill: C.ink }),
          tc({ content: p(r('Jumlah', { bold: true, color: C.white, size: 17 }), { align: 'center', line: 220 }), width: 1200, fill: C.ink }),
          tc({ content: p(r('Contoh Menu Perwakilan', { bold: true, color: C.white, size: 17 }), { line: 220 }), width: 3260, fill: C.ink }),
          tc({ content: p(r('Rentang Harga', { bold: true, color: C.white, size: 17 }), { align: 'right', line: 220 }), width: 2400, fill: C.ink }),
        ],
      },
      ...[
        {
          cat: 'Minuman',
          cnt: `${minuman.count} produk`,
          desc: 'Le Minerale 600ml, Es Teh Manis, Lemon Tea, Es Jeruk, Es Kopi Susu Mbok Sri',
          price: `${fmtRp(minuman.min)} – ${fmtRp(minuman.max)}`,
        },
        {
          cat: 'Olahan & Add-ons',
          cnt: `${olahan.count} produk`,
          desc: 'Kulit & Tahu Krispi, Dimsum Ayam, Ayam Karage, Chicken Katsu, Mie Goreng Geprek',
          price: `${fmtRp(olahan.min)} – ${fmtRp(olahan.max)}`,
        },
        {
          cat: 'Menu Paket',
          cnt: `${paket.count} produk`,
          desc: 'Paket Pelajar & Mahasiswa, Paket Hemat Pribadi, Paket Dower, Paket Duo Berdua',
          price: `${fmtRp(paket.min)} – ${fmtRp(paket.max)}`,
        },
        {
          cat: 'Ayam Geprek',
          cnt: `${ayam.count} produk`,
          desc: 'Pedas Nagih, Sambal Korek, Lombok Ijo, Sambal Matah, Geprek Mozza & Bakar Madu',
          price: `${fmtRp(ayam.min)} – ${fmtRp(ayam.max)}`,
        },
        {
          cat: 'Nasi Kotak Acara',
          cnt: `${NASI_BOX_PACKAGES.length} paket`,
          desc: 'Box Geprek Hemat, Box Mozza/Matah, Box Komplit Acara + Minum (10–500 box)',
          price: `${fmtRp(boxMin)} – ${fmtRp(boxMax)}/box`,
        },
      ].map((row, idx) => {
        const bg = idx % 2 === 1 ? C.cream : C.white;
        return {
          cells: [
            tc({ content: p(r(row.cat, { bold: true, color: C.ink, size: 17 }), { line: 220 }), width: 2500, fill: bg }),
            tc({ content: p(r(row.cnt, { color: C.muted, size: 16 }), { align: 'center', line: 220 }), width: 1200, fill: bg }),
            tc({ content: p(r(row.desc, { color: C.body, size: 16 }), { line: 225 }), width: 3260, fill: bg }),
            tc({ content: p(r(row.price, { bold: true, color: C.crimsonDark, size: 17 }), { align: 'right', line: 220 }), width: 2400, fill: bg }),
          ],
        };
      }),
    ],
    { insideHOnly: true, borderColor: C.border }
  );

  // ==================== PAGE 2 ====================
  const productsServicesTable = table(
    [2550, 6810],
    [
      {
        isHeader: true,
        cells: [
          tc({ content: p(r('Kelompok Sajian / Layanan', { bold: true, color: C.white, size: 17 }), { line: 220 }), width: 2550, fill: C.ink }),
          tc({ content: p(r('Rincian Produk & Fasilitas', { bold: true, color: C.white, size: 17 }), { line: 220 }), width: 6810, fill: C.ink }),
        ],
      },
      ...[
        {
          label: 'Ayam Geprek (7 Menu)',
          detail: 'Ayam krispi goreng dadakan berpadu sambal ulek cobek segar (Pedas Nagih, Lombok Ijo, Sambal Matah, Sambal Korek, Saus Keju, Bakar Madu, dan Mozza Torch) dengan pilihan potongan Dada, Paha Atas, Paha Bawah, atau Sayap.',
        },
        {
          label: 'Menu Paket (5 Menu)',
          detail: 'Paket lengkap hemat untuk pelajar hingga keluarga: Paket Pelajar & Mahasiswa (syarat KTM/Kartu Pelajar), Paket Hemat Pribadi, Paket Dower Ekstra Sambal, Paket Spesial Komplit, dan Paket Duo Berdua.',
        },
        {
          label: 'Olahan & Add-ons (7 Menu)',
          detail: 'Pilihan ramah anak tanpa tulang dan pelengkap: Ayam Karage Krispi, Chicken Katsu Geprek, Dimsum Ayam Kukus, Ayam Keju Bites, Kulit & Tahu Krispi, Telur Dadar Geprek, serta Mie Goreng Geprek.',
        },
        {
          label: 'Minuman (8 Menu)',
          detail: 'Pelepas dahaga dingin & hangat: Le Minerale 600ml, Es Teh Manis, Lemon Tea Segar, Es Jeruk Peras, Es Milo Cokelat, Es Teh Tarik Susu, Es Kopi Susu Mbok Sri, dan Es Seger Mbok Sri.',
        },
        {
          label: 'Kustomisasi & Ekstra',
          detail: 'Tingkat kepedasan Level 0 (Original tanpa cabai) sampai Level 5 (Pedas Dower), pilihan Nasi Putih Pulen atau Nasi Daun Jeruk Wangi, serta add-on ekstra karage, dimsum, kulit-tahu krispi, dan keju mozzarella torch.',
        },
        {
          label: 'Layanan & Fasilitas Outlet',
          detail: 'Makan di tempat (dine-in) ruang indoor ber-AC, sofa booth, Wi-Fi gratis, kursi makan balita (high chair), musholla bersih & parkir luas, pesan-ambil kilat (takeaway web 10–12 menit), katering Nasi Box Acara (10–500 kotak), reservasi meja online (1–60 tamu, bebas DP <10 orang), serta layanan komplain teks WhatsApp CS.',
        },
      ].map((item, idx) => {
        const bg = idx % 2 === 1 ? C.cream : C.white;
        return {
          cells: [
            tc({ content: p(r(item.label, { bold: true, color: C.ink, size: 17 }), { line: 225 }), width: 2550, fill: bg, vAlign: 'top' }),
            tc({ content: p(r(item.detail, { color: C.body, size: 16.5 }), { line: 245, align: 'both' }), width: 6810, fill: bg, vAlign: 'top' }),
          ],
        };
      }),
    ],
    { insideHOnly: true, borderColor: C.border }
  );

  // 3 Outlets table
  const outletsTable = table(
    [2600, 4460, 2300],
    [
      {
        isHeader: true,
        cells: [
          tc({ content: p(r('Nama Cabang Resmi', { bold: true, color: C.white, size: 16 }), { line: 215 }), width: 2600, fill: C.green }),
          tc({ content: p(r('Alamat Lokasi', { bold: true, color: C.white, size: 16 }), { line: 215 }), width: 4460, fill: C.green }),
          tc({ content: p(r('Jam Operasional', { bold: true, color: C.white, size: 16 }), { align: 'center', line: 215 }), width: 2300, fill: C.green }),
        ],
      },
      ...OUTLETS.map((o, idx) => {
        const bg = idx % 2 === 1 ? C.greenTint : C.white;
        return {
          cells: [
            tc({ content: p(r(o.name, { bold: true, color: C.ink, size: 16 }), { line: 220 }), width: 2600, fill: bg }),
            tc({ content: p(r(o.address, { color: C.body, size: 15.5 }), { line: 225 }), width: 4460, fill: bg }),
            tc({ content: p(r(o.hours.replace('Setiap Hari · ', ''), { bold: true, color: C.green, size: 15.5 }), { align: 'center', line: 220 }), width: 2300, fill: bg }),
          ],
        };
      }),
    ],
    { insideHOnly: true, borderColor: C.border }
  );

  // 4. System Type — 5 routes table
  const systemRoutesTable = table(
    [1860, 2100, 5400],
    [
      {
        isHeader: true,
        cells: [
          tc({ content: p(r('Halaman / Rute', { bold: true, color: C.white, size: 16 }), { line: 215 }), width: 1860, fill: C.navy }),
          tc({ content: p(r('Modul Utama', { bold: true, color: C.white, size: 16 }), { line: 215 }), width: 2100, fill: C.navy }),
          tc({ content: p(r('Fungsi bagi Pengguna & Bisnis', { bold: true, color: C.white, size: 16 }), { line: 215 }), width: 5400, fill: C.navy }),
        ],
      },
      ...[
        { route: '#/beranda', mod: 'Beranda (Home)', desc: 'Profil utama Geprek Aja, navigasi cepat, keunggulan outlet, galeri fasilitas keluarga, dan sorotan menu unggulan.' },
        { route: '#/menu', mod: 'Katalog & Pesan Cepat', desc: 'Filter 4 kategori 27 menu, level pedas 0–5, potongan ayam, opsi nasi, add-on, form Pesan Cepat, keranjang belanja, promo bundling, dan modal checkout QRIS.' },
        { route: '#/promo', mod: 'Galeri, Video & Nasi Box', desc: '2 video HD sajian kuliner, galeri dapur, paket bundling/tumpeng acara, dan kalkulator estimasi katering Nasi Box (10–500 kotak) diskon otomatis.' },
        { route: '#/reservasi', mod: 'Room Tour & Reservasi', desc: 'Cuplikan suasana outlet (Room Tour) sebelum formulir pemesanan meja dine-in & acara (1–60 tamu) lengkap kursi anak, bebas DP <10 orang, dan kode RSV-*.' },
        { route: '#/contact', mod: 'Contact Us & CS Opsional', desc: 'Pusat layanan pelanggan berbasis form opsional 4 topik (Komplain Resto, Tanya Menu, Saran Layanan, Nasi Kotak) dengan validasi identitas & kirim gabungan ke WhatsApp CS.' },
      ].map((rt, idx) => {
        const bg = idx % 2 === 1 ? 'F4F6FA' : C.white;
        return {
          cells: [
            tc({ content: p(r(rt.route, { bold: true, color: C.navy, size: 15.5, font: 'Consolas' }), { line: 220 }), width: 1860, fill: bg }),
            tc({ content: p(r(rt.mod, { bold: true, color: C.ink, size: 16 }), { line: 220 }), width: 2100, fill: bg }),
            tc({ content: p(r(rt.desc, { color: C.body, size: 15.5 }), { line: 230, align: 'both' }), width: 5400, fill: bg }),
          ],
        };
      }),
    ],
    { insideHOnly: true, borderColor: C.border }
  );

  // ==================== PAGE 3 ====================
  // 5. Payment Method table
  const paymentTable = table(
    [2550, 3910, 2900],
    [
      {
        isHeader: true,
        cells: [
          tc({ content: p(r('Metode Pembayaran', { bold: true, color: C.white, size: 17 }), { line: 220 }), width: 2550, fill: C.ink }),
          tc({ content: p(r('Mekanisme pada Website', { bold: true, color: C.white, size: 17 }), { line: 220 }), width: 3910, fill: C.ink }),
          tc({ content: p(r('Bukti & Konfirmasi', { bold: true, color: C.white, size: 17 }), { line: 220 }), width: 2900, fill: C.ink }),
        ],
      },
      ...[
        {
          m: 'QRIS Dinamis EMVCo',
          mech: 'Membuat kode QR standar nasional Indonesia secara otomatis sesuai nominal akhir pesanan beserta ongkos kirim.',
          proof: 'Batas bayar 15 menit, tombol Unduh QRIS & konfirmasi WhatsApp.',
        },
        {
          m: 'E-Wallet Terpadu',
          mech: 'Mendukung transfer via GoPay, OVO, DANA, dan ShopeePay ke nomor merchant resmi 0838-2184-6574.',
          proof: 'Salin nomor merchant 1 klik & kirim bukti bayar ke WhatsApp.',
        },
        {
          m: 'Virtual Account Bank',
          mech: 'Penerbitan nomor Virtual Account otomatis untuk pembayaran melalui BCA, BRI, Mandiri, maupun BNI.',
          proof: 'Pencatatan kode bayar jelas tanpa antre konfirmasi manual.',
        },
        {
          m: 'Bayar Tunai di Kasir',
          mech: 'Disediakan bagi pelanggan takeaway/dine-in yang memilih melunasi pesanan langsung saat tiba di outlet.',
          proof: 'Tiket voucher GPA-YYMMDD-XXXX lengkap barcode Code-39.',
        },
      ].map((pm, idx) => {
        const bg = idx % 2 === 1 ? C.cream : C.white;
        return {
          cells: [
            tc({ content: p(r(pm.m, { bold: true, color: C.ink, size: 17 }), { line: 225 }), width: 2550, fill: bg }),
            tc({ content: p(r(pm.mech, { color: C.body, size: 16.5 }), { line: 235 }), width: 3910, fill: bg }),
            tc({ content: p(r(pm.proof, { color: C.muted, size: 16 }), { line: 235 }), width: 2900, fill: bg }),
          ],
        };
      }),
    ],
    { insideHOnly: true, borderColor: C.border }
  );

  // 6. Project Goals table
  const goalsTable = table(
    [760, 2900, 5700],
    [
      {
        isHeader: true,
        cells: [
          tc({ content: p(r('No', { bold: true, color: C.white, size: 17 }), { align: 'center', line: 220 }), width: 760, fill: C.crimson }),
          tc({ content: p(r('Tujuan Proyek', { bold: true, color: C.white, size: 17 }), { line: 220 }), width: 2900, fill: C.crimson }),
          tc({ content: p(r('Manfaat & Dampak yang Diharapkan', { bold: true, color: C.white, size: 17 }), { line: 220 }), width: 5700, fill: C.crimson }),
        ],
      },
      ...[
        { no: '01', goal: 'Media Informasi & Branding Digital', desc: 'Memperkenalkan identitas bisnis Geprek Aja, profil 3 cabang Wonogiri, fasilitas keluarga, serta 27 sajian menu secara modern dan mudah diakses dari ponsel maupun desktop.' },
        { no: '02', goal: 'Kemudahan Akses Menu & Transparansi Harga', desc: 'Memungkinkan pelanggan meninjau rentang harga per kategori, foto produk, pilihan nasi, dan level pedas 0–5 secara jelas sebelum melakukan pembelian.' },
        { no: '03', goal: 'Efisiensi Pemesanan & Pembayaran', desc: 'Memangkas antrean kasir dan kesalahan catat melalui pemesanan web terstruktur serta pembayaran cepat QRIS Dinamis, E-Wallet, Virtual Account, maupun kode voucher tunai.' },
        { no: '04', goal: 'Perluasan Pasar Acara & Reservasi', desc: 'Mempermudah panitia rapat, pengajian, atau sekolah menghitung anggaran Nasi Box (diskon otomatis 5%–10%) dan keluarga melakukan booking meja online H-1.' },
        { no: '05', goal: 'Peningkatan Mutu Layanan Pelanggan', desc: 'Menyediakan kanal komplain teks resmi bertiket CS-* terhubung langsung ke WhatsApp Customer Service (0838-2184-6574) agar setiap keluhan tertangani maksimal 1×24 jam.' },
      ].map((g, idx) => {
        const bg = idx % 2 === 1 ? C.crimsonTint : C.white;
        return {
          cells: [
            tc({ content: p(r(g.no, { bold: true, color: C.crimson, size: 17, font: 'Consolas' }), { align: 'center', line: 225 }), width: 760, fill: bg, vAlign: 'top' }),
            tc({ content: p(r(g.goal, { bold: true, color: C.ink, size: 16.5 }), { line: 230 }), width: 2900, fill: bg, vAlign: 'top' }),
            tc({ content: p(r(g.desc, { color: C.body, size: 16.5 }), { line: 240, align: 'both' }), width: 5700, fill: bg, vAlign: 'top' }),
          ],
        };
      }),
    ],
    { insideHOnly: true, borderColor: C.border }
  );

  // Official References Card
  const refsBox = table(
    [2550, 6810],
    [
      {
        cells: [
          tc({
            content: p(r('TAUTAN REFERENSI RESMI PROYEK', { bold: true, color: C.white, size: 15, letterSpacing: 16 }), { line: 215 }),
            width: CONTENT_W,
            fill: C.ink,
            gridSpan: 2,
            marTop: 75,
            marBottom: 75,
            marLeft: 140,
          }),
        ],
      },
      ...[
        { lbl: 'Website Live (Vercel)', val: MANUAL_BOOK_AUTHOR.vercelUrl, isLink: true },
        { lbl: 'Repository Kode (GitHub)', val: MANUAL_BOOK_AUTHOR.githubUrl, isLink: true },
        { lbl: 'Arsip Manual Book (Drive)', val: MANUAL_BOOK_AUTHOR.googleDriveUrl, isLink: true },
        { lbl: 'Referensi (Geprek Bensu)', val: MANUAL_BOOK_AUTHOR.geprekBensuUrl, isLink: true },
        { lbl: 'WhatsApp & Sosial Media', val: `WhatsApp Resmi ${MANUAL_BOOK_AUTHOR.whatsappDisplay}  ·  Instagram ${MANUAL_BOOK_AUTHOR.instagram}  ·  TikTok ${MANUAL_BOOK_AUTHOR.tiktok}`, isLink: false },
      ].map((rf, idx) => {
        const bg = idx % 2 === 1 ? C.cream : C.white;
        return {
          cells: [
            tc({ content: p(r(rf.lbl, { bold: true, color: C.ink, size: 16 }), { line: 220 }), width: 2550, fill: bg, marTop: 65, marBottom: 65, marLeft: 140 }),
            tc({
              content: p(
                r(rf.val, {
                  color: rf.isLink ? '1D4ED8' : C.body,
                  underline: rf.isLink,
                  font: rf.isLink ? 'Consolas' : 'Calibri',
                  size: rf.isLink ? 14.5 : 15.5,
                }),
                { line: 220 }
              ),
              width: 6810,
              fill: bg,
              marTop: 65,
              marBottom: 65,
              marLeft: 120,
            }),
          ],
        };
      }),
    ],
    { insideHOnly: true, borderColor: C.border }
  );

  // Author signature card
  const signatureBlock = table(
    [5260, 4100],
    [
      {
        cells: [
          tc({
            content:
              p(r('PROGRAM STUDI & FAKULTAS', { bold: true, color: C.muted, size: 13, letterSpacing: 12 }), { spaceAfter: 25, line: 200 }) +
              p(r(MANUAL_BOOK_AUTHOR.prodiFakultas, { bold: true, color: C.ink, size: 15.5 }), { spaceAfter: 18, line: 225 }) +
              p(r(`${MANUAL_BOOK_AUTHOR.university} · ${MANUAL_BOOK_AUTHOR.copyright}`, { italic: true, color: C.muted, size: 14.5 }), { line: 215 }),
            width: 5260,
            fill: C.cream,
            marTop: 100, marBottom: 100, marLeft: 150, marRight: 100,
            borders: { left: { color: C.crimson, sz: 18 }, top: { color: C.borderLight, sz: 4 }, bottom: { color: C.borderLight, sz: 4 } },
          }),
          tc({
            content:
              p(r('Wonogiri, 2027', { color: C.muted, size: 15 }), { align: 'right', spaceAfter: 18, line: 200 }) +
              p(r('Disusun oleh,', { italic: true, color: C.muted, size: 15 }), { align: 'right', spaceAfter: 240, line: 200 }) +
              p(r(MANUAL_BOOK_AUTHOR.name, { bold: true, color: C.ink, size: 17.5, underline: true }), { align: 'right', spaceAfter: 14, line: 215 }) +
              p(r(`NIM ${MANUAL_BOOK_AUTHOR.nim}`, { bold: true, color: C.crimson, size: 15.5, font: 'Consolas' }), { align: 'right', line: 205 }),
            width: 4100,
            fill: C.cream,
            marTop: 100, marBottom: 100, marLeft: 100, marRight: 160,
            borders: { top: { color: C.borderLight, sz: 4 }, bottom: { color: C.borderLight, sz: 4 }, right: { color: C.borderLight, sz: 4 } },
          }),
        ],
      },
    ],
    { noBorders: true }
  );

  // Assemble full document body across 3 clean A4 pages
  const body = [
    // === PAGE 1 ===
    topStripe,
    emptyLine(50, 70),
    masthead,
    emptyLine(95, 90),
    identityCard,
    emptyLine(115, 110),
    projectDescBox,
    emptyLine(100, 100),
    kpiStrip,

    sectionHeading('1', 'Pasar', 'Target Market', 175),
    p(
      r(
        'Target pasar Geprek Aja mencakup masyarakat Kabupaten Wonogiri dan sekitarnya dengan kebutuhan kuliner harian maupun acara rombongan yang mengutamakan rasa autentik, harga terjangkau, kecepatan layanan, serta kenyamanan tempat:',
        { size: 18, color: C.body }
      ),
      { align: 'both', spaceAfter: 90, line: 268 }
    ),
    targetMarketTable,

    sectionHeading('2', 'Harga', 'Pricing', 180),
    p(
      r(
        'Menggunakan strategi harga terjangkau berbasis nilai (value-based pricing) dengan variasi sesuai kategori produk dan paket bundling hemat agar tetap ramah bagi pelajar maupun keluarga. Harga menu reguler berkisar antara Rp 5.000 hingga Rp 52.000:',
        { size: 18, color: C.body }
      ),
      { align: 'both', spaceAfter: 90, line: 268 }
    ),
    pricingTable,
    emptyLine(60, 60),
    p(
      [
        r('Catatan Tambahan Harga: ', { bold: true, color: C.crimson, size: 16 }),
        r('Sambal Level 0–4 gratis (Rp 0), Level 5 Pedas Dower ', { color: C.muted, size: 16 }),
        r('+Rp 2.000', { bold: true, color: C.ink, size: 16 }),
        r(' · Nasi Putih Pulen standar (Rp 0), upgrade Nasi Daun Jeruk Wangi ', { color: C.muted, size: 16 }),
        r('+Rp 3.000', { bold: true, color: C.ink, size: 16 }),
        r(' · Diskon otomatis Nasi Kotak Acara ', { color: C.muted, size: 16 }),
        r('5% (≥50 box)', { bold: true, color: C.green, size: 16 }),
        r(' dan ', { color: C.muted, size: 16 }),
        r('10% (≥100 box)', { bold: true, color: C.green, size: 16 }),
        r('.', { color: C.muted, size: 16 }),
      ],
      {
        shd: C.cream,
        bdrLeft: { color: C.amber, sz: 12, space: 8 },
        indentLeft: 100,
        spaceBefore: 35,
        spaceAfter: 0,
        line: 245,
      }
    ),

    // === PAGE 2 ===
    pageBreak(),
    sectionHeading('3', 'Produk dan Layanan', 'Products & Services', 80),
    p(
      r(
        'Geprek Aja menghadirkan kombinasi menu makanan dan minuman khas ayam geprek kekinian yang dapat dikustomisasi sesuai selera pelanggan, didukung fasilitas makan keluarga yang nyaman serta layanan katering rombongan:',
        { size: 18, color: C.body }
      ),
      { align: 'both', spaceAfter: 90, line: 268 }
    ),
    productsServicesTable,

    p(r('Jaringan 3 Cabang Resmi Geprek Aja Wonogiri', { bold: true, color: C.green, size: 18 }), {
      keepNext: true,
      spaceBefore: 150,
      spaceAfter: 60,
      line: 230,
    }),
    outletsTable,

    sectionHeading('4', 'Jenis Sistem', 'System Type', 210),
    p(
      [
        r('Aplikasi web ', { size: 18, color: C.body }),
        r('Geprek Aja', { bold: true, color: C.ink, size: 18 }),
        r(' dibangun sebagai ', { size: 18, color: C.body }),
        r('Website E-Commerce Pemesanan Kuliner, Kalkulator Katering Nasi Box, Reservasi Meja & Layanan Pelanggan (Customer Care)', { bold: true, color: C.ink, size: 18 }),
        r(' berbasis ', { size: 18, color: C.body }),
        r('Single Page Application (SPA)', { italic: true, color: C.ink, size: 18 }),
        r(' menggunakan React 19, TypeScript, Tailwind CSS, dan Vite. Seluruh perhitungan harga keranjang, diskon katering otomatis, penyusunan string QRIS Dinamis EMVCo, hingga format pesan WhatsApp diproses secara cepat dan akurat di sisi pengguna lalu dihosting melalui Vercel.', { size: 18, color: C.body }),
      ],
      { align: 'both', spaceAfter: 95, line: 268 }
    ),
    systemRoutesTable,

    emptyLine(75, 70),
    p(r('Keunggulan Teknis & Operasional Sistem', { bold: true, color: C.navy, size: 17 }), {
      keepNext: true,
      spaceBefore: 40,
      spaceAfter: 45,
      line: 230,
    }),
    bulletItem('Responsif Multi-Perangkat', 'Tampilan menyesuaikan otomatis di layar desktop, tablet, dan smartphone sehingga pelanggan mudah memesan di mana saja.', { bulletColor: C.navy, size: 16.5 }),
    bulletItem('Kalkulasi Deterministik & Teruji', 'Seluruh logika harga, level pedas, CRC-16 QRIS, kode voucher, reservasi, dan tiket komplain telah terverifikasi dengan unit test otomatis.', { bulletColor: C.navy, size: 16.5 }),
    bulletItem('Terintegrasi WhatsApp & Peta', 'Setiap pesanan, booking meja, estimasi Nasi Box, dan laporan komplain langsung membentuk pesan terstruktur menuju WhatsApp resmi 0838-2184-6574.', { bulletColor: C.navy, size: 16.5 }),
    bulletItem('Opsi Akses Online & Offline', 'Tersedia dalam bentuk website publik aktif di Vercel sekaligus paket HTML offline multi-halaman untuk kebutuhan presentasi maupun arsip.', { bulletColor: C.navy, size: 16.5, spaceAfter: 0 }),

    // === PAGE 3 ===
    pageBreak(),
    sectionHeading('5', 'Metode Pembayaran', 'Payment Method', 80),
    p(
      r(
        'Untuk mempercepat transaksi dan memudahkan seluruh segmen pelanggan (pelajar, keluarga, maupun panitia acara), website Geprek Aja menyediakan empat pilihan metode pembayaran yang praktis dan transparan:',
        { size: 18, color: C.body }
      ),
      { align: 'both', spaceAfter: 90, line: 268 }
    ),
    paymentTable,

    sectionHeading('6', 'Tujuan Proyek', 'Project Goals', 210),
    p(
      r(
        'Pengembangan website Geprek Aja bertujuan mendukung transformasi digital operasional kuliner, memperluas jangkauan pemasaran di Kabupaten Wonogiri, serta memberikan pengalaman pelanggan yang lebih cepat, transparan, dan nyaman:',
        { size: 18, color: C.body }
      ),
      { align: 'both', spaceAfter: 90, line: 268 }
    ),
    goalsTable,

    emptyLine(140, 120),
    refsBox,

    emptyLine(160, 140),
    p(r('RINGKASAN PENUTUP', { bold: true, color: C.crimson, size: 15, letterSpacing: 16 }), {
      keepNext: true,
      spaceAfter: 45,
      line: 220,
    }),
    p(
      r(
        'Dengan hadirnya website resmi Geprek Aja, diharapkan proses pengenalan produk, pemesanan harian, perhitungan katering Nasi Box acara, reservasi meja keluarga, navigasi lokasi cabang, serta penanganan keluhan pelanggan dapat berjalan lebih tertib, efisien, dan meningkatkan kepercayaan konsumen di seluruh cabang Wonogiri.',
        { size: 17.5, color: C.body }
      ),
      { align: 'both', spaceAfter: 165, line: 270 }
    ),

    signatureBlock,
  ];

  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" ` +
    `xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ` +
    `xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" ` +
    `xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" ` +
    `xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">` +
      `<w:body>` +
        body.join('') +
        `<w:sectPr>` +
          `<w:headerReference w:type="default" r:id="rIdHeader1"/>` +
          `<w:footerReference w:type="default" r:id="rIdFooter1"/>` +
          `<w:headerReference w:type="first" r:id="rIdHeader2"/>` +
          `<w:footerReference w:type="first" r:id="rIdFooter2"/>` +
          `<w:pgSz w:w="${PAGE_W}" w:h="${PAGE_H}"/>` +
          `<w:pgMar w:top="${MARGIN_TOP}" w:right="${MARGIN_X}" w:bottom="${MARGIN_BOTTOM}" w:left="${MARGIN_X}" w:header="420" w:footer="420" w:gutter="0"/>` +
          `<w:titlePg/>` +
          `<w:docGrid w:linePitch="360"/>` +
        `</w:sectPr>` +
      `</w:body>` +
    `</w:document>`
  );
}

function buildHeaderDefault(): string {
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<w:hdr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">` +
      table(
        [5800, 3560],
        [
          {
            cells: [
              tc({
                content: p(
                  [
                    r('PROJECT DESCRIPTION · ', { bold: true, color: C.crimson, size: 14, letterSpacing: 14 }),
                    r('WEBSITE KULINER GEPREK AJA', { bold: true, color: C.muted, size: 14, letterSpacing: 10 }),
                  ],
                  { line: 200 }
                ),
                width: 5800,
                marTop: 20, marBottom: 55, marLeft: 0, marRight: 0,
                borders: { bottom: { color: C.crimson, sz: 6 } },
              }),
              tc({
                content: p(
                  r(`${MANUAL_BOOK_AUTHOR.name} · ${MANUAL_BOOK_AUTHOR.nim}`, { bold: true, color: C.muted, size: 13.5, font: 'Consolas' }),
                  { align: 'right', line: 200 }
                ),
                width: 3560,
                marTop: 20, marBottom: 55, marLeft: 0, marRight: 0,
                borders: { bottom: { color: C.amber, sz: 6 } },
              }),
            ],
          },
        ],
        { noBorders: true }
      ) +
    `</w:hdr>`
  );
}

function buildHeaderFirst(): string {
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<w:hdr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">` +
      p('', { line: 40, lineRule: 'exact' }) +
    `</w:hdr>`
  );
}

function fieldRun(fieldName: 'PAGE' | 'NUMPAGES'): string {
  return (
    `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="${C.crimson}"/><w:sz w:val="15"/><w:szCs w:val="15"/></w:rPr><w:fldChar w:fldCharType="begin"/></w:r>` +
    `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="${C.crimson}"/><w:sz w:val="15"/><w:szCs w:val="15"/></w:rPr><w:instrText xml:space="preserve"> ${fieldName} </w:instrText></w:r>` +
    `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="${C.crimson}"/><w:sz w:val="15"/><w:szCs w:val="15"/></w:rPr><w:fldChar w:fldCharType="separate"/></w:r>` +
    `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="${C.crimson}"/><w:sz w:val="15"/><w:szCs w:val="15"/></w:rPr><w:t>1</w:t></w:r>` +
    `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="${C.crimson}"/><w:sz w:val="15"/><w:szCs w:val="15"/></w:rPr><w:fldChar w:fldCharType="end"/></w:r>`
  );
}

function buildFooter(isFirst: boolean): string {
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">` +
      table(
        [3600, 2160, 3600],
        [
          {
            cells: [
              tc({
                content: p(r('Geprek Aja · Wonogiri', { color: C.muted, size: 14.5 }), { line: 200 }),
                width: 3600,
                marTop: 55, marBottom: 15, marLeft: 0, marRight: 0,
                borders: { top: { color: C.border, sz: 4 } },
              }),
              tc({
                content: p(
                  isFirst
                    ? r('Halaman 1', { bold: true, color: C.crimson, size: 14.5 })
                    : [
                        r('Halaman ', { color: C.muted, size: 14.5 }),
                        fieldRun('PAGE'),
                        r(' dari ', { color: C.muted, size: 14.5 }),
                        fieldRun('NUMPAGES'),
                      ],
                  { align: 'center', line: 200 }
                ),
                width: 2160,
                marTop: 55, marBottom: 15, marLeft: 0, marRight: 0,
                borders: { top: { color: C.border, sz: 4 } },
              }),
              tc({
                content: p(r('Universitas Sugeng Hartono · 2027', { color: C.muted, size: 14.5 }), { align: 'right', line: 200 }),
                width: 3600,
                marTop: 55, marBottom: 15, marLeft: 0, marRight: 0,
                borders: { top: { color: C.border, sz: 4 } },
              }),
            ],
          },
        ],
        { noBorders: true }
      ) +
    `</w:ftr>`
  );
}

function buildStylesXml(): string {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Calibri"/>
        <w:sz w:val="19"/>
        <w:szCs w:val="19"/>
        <w:lang w:val="id-ID" w:eastAsia="en-US" w:bidi="ar-SA"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr>
        <w:spacing w:after="0" w:line="264" w:lineRule="auto"/>
      </w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:qFormat/>
  </w:style>
</w:styles>`;
}

function buildSettingsXml(): string {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:settings xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:zoom w:percent="100"/>
  <w:displayBackgroundShape/>
  <w:defaultTabStop w:val="720"/>
  <w:characterSpacingControl w:val="doNotCompress"/>
  <w:compat>
    <w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/>
  </w:compat>
</w:settings>`;
}

function buildFontTableXml(): string {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:fonts xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:font w:name="Calibri">
    <w:charset w:val="00"/>
    <w:family w:val="swiss"/>
    <w:pitch w:val="variable"/>
  </w:font>
  <w:font w:name="Consolas">
    <w:charset w:val="00"/>
    <w:family w:val="modern"/>
    <w:pitch w:val="fixed"/>
  </w:font>
</w:fonts>`;
}

function buildContentTypesXml(): string {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/>
  <Override PartName="/word/fontTable.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml"/>
  <Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/>
  <Override PartName="/word/header2.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/>
  <Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>
  <Override PartName="/word/footer2.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>`;
}

function buildRootRelsXml(): string {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`;
}

function buildDocumentRelsXml(): string {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
  <Relationship Id="rIdSettings" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/>
  <Relationship Id="rIdFontTable" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/fontTable" Target="fontTable.xml"/>
  <Relationship Id="rIdHeader1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/>
  <Relationship Id="rIdHeader2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header2.xml"/>
  <Relationship Id="rIdFooter1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>
  <Relationship Id="rIdFooter2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer2.xml"/>
  <Relationship Id="rIdLogoGeprek" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/geprek-logo.png"/>
  <Relationship Id="rIdLogoUsh" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/ush-logo.png"/>
</Relationships>`;
}

function buildCorePropsXml(): string {
  const iso = new Date().toISOString();
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:title>Project Description — Website Kuliner Geprek Aja</dc:title>
  <dc:subject>Deskripsi Proyek Bisnis dan Aplikasi Web Geprek Aja</dc:subject>
  <dc:creator>${escXml(`${MANUAL_BOOK_AUTHOR.name} (${MANUAL_BOOK_AUTHOR.nim})`)}</dc:creator>
  <cp:keywords>Geprek Aja, Project Description, Universitas Sugeng Hartono, Digital Business</cp:keywords>
  <dc:description>Dokumen Project Description Website Kuliner Geprek Aja disusun oleh TRIO MARSUKIYANTO (062502035).</dc:description>
  <cp:lastModifiedBy>${escXml(MANUAL_BOOK_AUTHOR.name)}</cp:lastModifiedBy>
  <dcterms:created xsi:type="dcterms:W3CDTF">${iso}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">${iso}</dcterms:modified>
</cp:coreProperties>`;
}

function buildAppPropsXml(): string {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">
  <Application>Microsoft Office Word</Application>
  <DocSecurity>0</DocSecurity>
  <Pages>3</Pages>
  <Company>${escXml(MANUAL_BOOK_AUTHOR.university)}</Company>
</Properties>`;
}

async function main() {
  const logoGeprek = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/Logo_Ayam_Geprek_Aja_Ceria_0003a42c.png')
  );
  const logoUsh = fs.readFileSync(
    path.resolve(process.cwd(), 'public/assets/aistudio/images_b66f4171.png')
  );

  const zip = new JSZip();
  zip.file('[Content_Types].xml', buildContentTypesXml());
  zip.file('_rels/.rels', buildRootRelsXml());
  zip.file('docProps/core.xml', buildCorePropsXml());
  zip.file('docProps/app.xml', buildAppPropsXml());
  zip.file('word/_rels/document.xml.rels', buildDocumentRelsXml());
  zip.file('word/styles.xml', buildStylesXml());
  zip.file('word/settings.xml', buildSettingsXml());
  zip.file('word/fontTable.xml', buildFontTableXml());
  zip.file('word/header1.xml', buildHeaderDefault());
  zip.file('word/header2.xml', buildHeaderFirst());
  zip.file('word/footer1.xml', buildFooter(false));
  zip.file('word/footer2.xml', buildFooter(true));
  zip.file('word/document.xml', buildDocumentXml());
  zip.file('word/media/geprek-logo.png', logoGeprek);
  zip.file('word/media/ush-logo.png', logoUsh);

  const outDir = path.resolve(process.cwd(), 'dokumentasi', 'dokumen-word');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'Project-Description-Geprek-Aja-Trio-Marsukiyanto.docx');
  const buf = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
  fs.writeFileSync(outPath, buf);

  console.log(`Generated ${outPath} (${(buf.length / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

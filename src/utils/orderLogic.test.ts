import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCartKey,
  buildWhatsAppOrderUrl,
  calculateCartTotals,
  calculateItemUnitPrice,
  encodeCode39Barcode,
  formatRupiah,
  generateVoucherCode,
  type CartItem,
} from './orderLogic';
import {
  buildGitHubStaticFiles,
  generateGitHubSourceZipBlob,
} from './githubExport';
import { getDishSvgMarkup } from './dishSvgArt';
import {
  buildQrisPayload,
  computeCrc16Ccitt,
  generatePaymentRef,
} from './qrisBuilder';
import {
  buildCombinedCustomerServiceWaMessage,
  buildComplaintEvidenceFilename,
  buildCustomerServiceWaMessage,
  buildCustomerServiceWaUrl,
  COMPLAINT_RESOLUTION_OPTIONS,
  detectFilledCsTopics,
  generateCsTicketCode,
  isEmailInputComplete,
  MAX_COMPLAINT_PHOTOS,
  SERVICE_COMPLAINT_GROUPS,
  SERVICE_ISSUE_OPTIONS,
  validateComplaintPhotoFiles,
  validateCustomerEmail,
  validateCustomerName,
  validateCustomerPhone,
  validateDeliveryAddress,
  validateFeedbackPayload,
  validateRequiredCustomerEmail,
} from './feedbackLogic';
import { calculateEvidenceCollageLayout } from './complaintMedia';
import { DISH_PHOTO_PATHS } from '../data/dishPhotos';
import { OUTLET_FACILITIES, ROOM_TOUR_SPOTS } from '../data/facilityData';
import {
  MENU_ITEMS,
  OUTLETS,
  PLATFORM_LINKS,
  RICE_OPTIONS,
  SPICE_LEVELS,
} from '../data/menuData';
import {
  buildEventBundleWhatsAppUrl,
  buildNasiBoxWhatsAppUrl,
  calculateGroupAlaCarteSubtotal,
  calculateNasiBoxEstimate,
  EVENT_BUNDLING_COMBOS,
  eventBundleToCartItem,
  GALERI_HIGHLIGHTS,
  GROUP_ALACARTE_CUTS,
  NASI_BOX_PACKAGING_GALLERY,
  NASI_BOX_PACKAGES,
  PROMO_BUNDLES,
  promoBundleToCartItem,
} from './promoLogic';
import { buildOfflinePages } from './offlineHtmlBuilder';
import {
  buildReservationWaUrl,
  generateReservationCode,
  validateReservationPayload,
} from './reservationLogic';
import {
  buildManualBookHtml,
  MANUAL_BOOK_AUTHOR,
  MANUAL_BOOK_CHAPTERS,
} from './manualBookBuilder';
import {
  GALERI_SHOWCASE_VIDEO,
  HD_SHOWCASE_VIDEO,
} from '../data/videoData';
import crypto from 'node:crypto';
import {
  decodeAndValidateImageDataUrl,
  hashPasscode,
  inspectGatewayConfig,
  normalizeWaDigits,
  resolveConfinedPath,
  sanitizeAsciiHeaderToken,
  signAdminSessionToken,
  validateExternalWebhookUrl,
  verifyAdminSessionToken,
  verifyPasscodeHash,
} from '../../server/complaintService';

test('formatRupiah formats Indonesian currency accurately', () => {
  assert.equal(formatRupiah(26000), 'Rp 26.000');
  assert.equal(formatRupiah(52000), 'Rp 52.000');
  assert.equal(formatRupiah(0), 'Rp 0');
});

test('calculateItemUnitPrice applies spice level 5 delta and chicken add-ons', () => {
  assert.equal(calculateItemUnitPrice(26000, 3, []), 26000);
  assert.equal(calculateItemUnitPrice(26000, 4, []), 26000);
  assert.equal(calculateItemUnitPrice(26000, 5, []), 28000);
  assert.equal(
    calculateItemUnitPrice(23000, 2, ['ayam-karage-mini', 'dimsum-ayam-2']),
    23000 + 12000 + 9000
  );
  assert.equal(calculateItemUnitPrice(6000, null, []), 6000);
});

test('menu contains all required Geprek varieties, combos (incl. Paket Spesial/Dower/Pelajar), olahan ayam, drinks, Wonogiri outlets, and Level 0-5 without cabai counts', () => {
  const ids = MENU_ITEMS.map((m) => m.id);
  for (const requiredId of [
    'geprek-mozza',
    'geprek-lombok-ijo',
    'geprek-pedas-nagih',
    'geprek-sambal-matah',
    'geprek-ayam-keju',
    'geprek-sambal-korek',
    'geprek-bakar-madu',
    'paket-duo',
    'paket-hemat',
    'paket-spesial',
    'paket-dower',
    'paket-pelajar',
    'ayam-karage',
    'chicken-katsu-geprek',
    'telur-dadar-geprek',
    'mie-goreng-geprek',
    'dimsum-ayam',
    'ayam-keju-bites',
    'kulit-tahu-krispi',
    'es-teh-manis',
    'le-minerale',
    'lemon-tea',
    'es-jeruk',
    'es-milo',
    'es-teh-tarik',
    'es-kopi-gula-aren',
    'es-seger-mbok-sri',
  ]) {
    assert.ok(ids.includes(requiredId), `Missing menu item: ${requiredId}`);
  }

  const paketPelajar = MENU_ITEMS.find((m) => m.id === 'paket-pelajar');
  assert.ok(paketPelajar);
  assert.match(paketPelajar.description, /Sayap/i);
  assert.match(paketPelajar.description, /Kartu Tanda Pelajar|KTM/i);

  assert.deepEqual(
    SPICE_LEVELS.map((s) => s.level),
    [0, 1, 2, 3, 4, 5]
  );
  assert.equal('chiliCount' in SPICE_LEVELS[0], false);

  assert.equal(ids.includes('air-mineral'), false);
  assert.equal(ids.includes('kopi-hitam-mbok-sri'), false);
  assert.equal(MENU_ITEMS.filter((m) => m.category === 'minuman').length, 8);
  assert.equal(MENU_ITEMS.length, 34);
  for (const alaCarteId of [
    'alacarte-sayap',
    'alacarte-paha-bawah',
    'alacarte-paha-atas',
    'alacarte-dada',
  ]) {
    const item = MENU_ITEMS.find((m) => m.id === alaCarteId);
    assert.ok(item, `Missing ala carte item: ${alaCarteId}`);
    assert.equal(item.category, 'olahan');
    assert.match(item.shortSpec, /Tanpa Nasi/i);
  }
  assert.ok(ids.includes('bundling-ayam-utuh'));
  assert.ok(ids.includes('kentang-goreng'));
  assert.ok(ids.includes('mix-platter'));
  assert.equal(PLATFORM_LINKS.whatsappMain, '6283821846574');
  assert.ok(OUTLETS.every((o) => o.district.includes('Wonogiri')));
});

test('calculateCartTotals computes subtotal, delivery fee, and item count', () => {
  const sampleItems: CartItem[] = [
    {
      cartKey: buildCartKey('geprek-mozza', 3, 'Dada', [], ''),
      menuId: 'geprek-mozza',
      name: 'Ayam Geprek Mozza',
      basePrice: 26000,
      unitPrice: 26000,
      quantity: 2,
      spiceLevel: 3,
      spiceLabel: 'Level 3 · Pedas Nagih',
      optionChoice: 'Dada',
      addOnIds: [],
      addOnNames: [],
      note: '',
    },
    {
      cartKey: buildCartKey('es-teh-manis', null, 'Es Normal', [], ''),
      menuId: 'es-teh-manis',
      name: 'Es Teh Manis',
      basePrice: 6000,
      unitPrice: 6000,
      quantity: 1,
      spiceLevel: null,
      spiceLabel: null,
      optionChoice: 'Es Normal',
      addOnIds: [],
      addOnNames: [],
      note: '',
    },
  ];

  const pickupTotals = calculateCartTotals(sampleItems, 'pickup');
  assert.equal(pickupTotals.subtotal, 58000);
  assert.equal(pickupTotals.serviceFee, 0);
  assert.equal(pickupTotals.total, 58000);
  assert.equal(pickupTotals.itemCount, 3);

  const deliveryTotals = calculateCartTotals(sampleItems, 'delivery');
  assert.equal(deliveryTotals.serviceFee, 8000);
  assert.equal(deliveryTotals.riceUpgradeFee, 0);
  assert.equal(deliveryTotals.total, 66000);

  const nasiPutihTotals = calculateCartTotals(
    sampleItems,
    'pickup',
    'nasi-putih'
  );
  assert.equal(nasiPutihTotals.riceUpgradeFee, 0);
  assert.equal(nasiPutihTotals.total, 58000);
  assert.equal(RICE_OPTIONS.length, 1);
  assert.equal(RICE_OPTIONS[0].id, 'nasi-putih');
  assert.ok(RICE_OPTIONS[0].toppings.length >= 3);
});

test('generateVoucherCode produces deterministic GPA-YYMMDD-XXXX format', () => {
  const fixedDate = new Date(2026, 10, 19);
  assert.equal(generateVoucherCode(fixedDate, 42), 'GPA-261119-0042');
});

test('encodeCode39Barcode produces valid positive-width bars', () => {
  const encoded = encodeCode39Barcode('GPA-261119-0042');
  assert.ok(encoded.bars.length > 20);
  assert.ok(encoded.totalWidth > 100);
});

test('buildWhatsAppOrderUrl encodes order details cleanly for 083821846574', () => {
  const url = buildWhatsAppOrderUrl({
    phone: PLATFORM_LINKS.whatsappMain,
    customerName: 'Siti',
    customerEmail: 'siti@contoh.id',
    outletName: 'Outlet Wonogiri Kota (Pusat)',
    voucherCode: 'GPA-261119-0042',
    riceLabel: 'Nasi Putih Pulen Hangat (Standar Gratis)',
    total: 26000,
    items: [
      {
        cartKey: 'k1',
        menuId: 'geprek-mozza',
        name: 'Ayam Geprek Mozza',
        basePrice: 26000,
        unitPrice: 26000,
        quantity: 1,
        spiceLevel: 3,
        spiceLabel: 'Level 3 · Pedas Nagih',
        optionChoice: 'Dada',
        addOnIds: [],
        addOnNames: [],
        note: '',
      },
    ],
  });

  assert.ok(url.startsWith('https://wa.me/6283821846574?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /GPA-261119-0042/);
  assert.match(decoded, /Email: siti@contoh\.id/);
  assert.match(decoded, /Wonogiri/);
  assert.match(decoded, /Nasi Putih Pulen Hangat/);
});

test('buildGitHubStaticFiles produces exact assets/{icon,logo,menu,style/{css,js}}, pages/, package/ structure with root index.html & README.md', async () => {
  const ghFiles = buildGitHubStaticFiles();
  const ghPaths = ghFiles.map((f) => f.path);
  for (const requiredGh of [
    'geprek-aja-github/index.html',
    'geprek-aja-github/README.md',
    'geprek-aja-github/assets/style/css/geprek-style.css',
    'geprek-aja-github/assets/style/js/geprek-order.js',
    'geprek-aja-github/package/package.json',
    'geprek-aja-github/package/vite.config.ts',
    'geprek-aja-github/package/vercel.json',
    'geprek-aja-github/package/tsconfig.json',
    'geprek-aja-github/package/menu-data.json',
    'geprek-aja-github/package/spice-levels.json',
    'geprek-aja-github/package/addons.json',
    'geprek-aja-github/package/outlets.json',
    'geprek-aja-github/pages/menu.html',
    'geprek-aja-github/pages/mitra.html',
    'geprek-aja-github/pages/voucher.html',
  ]) {
    assert.ok(ghPaths.includes(requiredGh), `Missing GH file: ${requiredGh}`);
  }
  assert.equal(ghPaths.some((p) => p.includes('lokasi.html')), false);
  assert.equal(ghPaths.some((p) => p.includes('/packages/')), false);
  assert.equal(ghPaths.some((p) => p.includes('/assets/css/')), false);
  assert.equal(ghPaths.some((p) => p.includes('/assets/js/')), false);
  assert.equal(ghPaths.some((p) => p.includes('/assets/img/')), false);

  for (const file of ghFiles) {
    assert.equal(
      /wordpress/i.test(file.path) || /wordpress/i.test(file.content),
      false,
      `Unexpected WordPress reference in ${file.path}`
    );
  }

  const indexHtml = ghFiles.find((f) => f.path === 'geprek-aja-github/index.html');
  assert.ok(indexHtml && indexHtml.content.includes('href="assets/icon/favicon.ico"'));
  assert.ok(indexHtml && indexHtml.content.includes('href="assets/style/css/geprek-style.css"'));
  assert.ok(indexHtml && indexHtml.content.includes('src="assets/logo/logo-ayam-geprek-aja.png"'));
  assert.ok(indexHtml && indexHtml.content.includes('src="assets/style/js/geprek-order.js"'));
  assert.ok(indexHtml && indexHtml.content.includes('assets/menu/geprek-aja-iklan-profil.mp4'));
  assert.ok(indexHtml && indexHtml.content.includes('href="pages/menu.html"'));
  assert.ok(indexHtml && indexHtml.content.includes('href="pages/mitra.html"'));
  assert.ok(indexHtml && indexHtml.content.includes('href="pages/voucher.html"'));
  assert.equal(indexHtml?.content.includes('lokasi.html'), false);
  assert.ok(indexHtml && indexHtml.content.includes('Bricolage+Grotesque'));
  assert.ok(indexHtml && indexHtml.content.includes('2027'));

  const cssFile = ghFiles.find((f) => f.path === 'geprek-aja-github/assets/style/css/geprek-style.css');
  assert.ok(cssFile && cssFile.content.includes('--ga-bg: #FAF7F2'));
  assert.ok(cssFile && cssFile.content.includes("'Bricolage Grotesque'"));

  const jsFile = ghFiles.find((f) => f.path === 'geprek-aja-github/assets/style/js/geprek-order.js');
  assert.ok(jsFile && jsFile.content.includes('encodeBarcodeSvg'));
  assert.ok(jsFile && jsFile.content.includes("basePrefix + 'assets/menu/'"));
  assert.ok(jsFile && jsFile.content.includes('0838-2184-6574'));

  // Verify every menu item has its own SVG file under assets/menu/ and strictly unique artwork
  const uniqueSvgs = new Set<string>();
  for (const item of MENU_ITEMS) {
    assert.ok(
      ghPaths.includes(`geprek-aja-github/assets/menu/menu-${item.id}.svg`),
      `Missing dish SVG for ${item.id}`
    );
    const svg = getDishSvgMarkup(item.id);
    assert.ok(svg.startsWith('<svg') && svg.includes('</svg>'));
    uniqueSvgs.add(svg);
  }
  assert.equal(uniqueSvgs.size, MENU_ITEMS.length);

  // Assert exact folder & file ordering matching reference screenshot
  const orderedMilestones = [
    `geprek-aja-github/assets/menu/menu-${MENU_ITEMS[0].id}.svg`,
    'geprek-aja-github/assets/style/css/geprek-style.css',
    'geprek-aja-github/assets/style/js/geprek-order.js',
    'geprek-aja-github/pages/menu.html',
    'geprek-aja-github/pages/mitra.html',
    'geprek-aja-github/pages/voucher.html',
    'geprek-aja-github/package/package.json',
    'geprek-aja-github/package/vite.config.ts',
    'geprek-aja-github/package/vercel.json',
    'geprek-aja-github/package/tsconfig.json',
    'geprek-aja-github/package/menu-data.json',
    'geprek-aja-github/package/spice-levels.json',
    'geprek-aja-github/package/addons.json',
    'geprek-aja-github/package/outlets.json',
    'geprek-aja-github/index.html',
    'geprek-aja-github/README.md',
  ];
  const milestoneIndices = orderedMilestones.map((p) => ghPaths.indexOf(p));
  for (let i = 1; i < milestoneIndices.length; i += 1) {
    assert.ok(
      milestoneIndices[i - 1] < milestoneIndices[i],
      `Expected ${orderedMilestones[i - 1]} before ${orderedMilestones[i]}`
    );
  }

  const zipBlob = await generateGitHubSourceZipBlob();
  assert.ok(zipBlob.size > 15000);
});

test('every MENU_ITEM has a distinct real food JPG photo path in DISH_PHOTO_PATHS', () => {
  const uniquePhotos = new Set<string>();
  for (const item of MENU_ITEMS) {
    const path = DISH_PHOTO_PATHS[item.id];
    assert.ok(path && path.endsWith('.jpg'), `Missing .jpg photo for ${item.id}`);
    uniquePhotos.add(path);
  }
  assert.equal(uniquePhotos.size, MENU_ITEMS.length);
  assert.ok(DISH_PHOTO_PATHS.hero?.endsWith('.jpg'));
});

test('EMVCo QRIS builder produces standard Indonesian dynamic QRIS with valid CRC-16/CCITT-FALSE', () => {
  assert.equal(computeCrc16Ccitt('123456789'), '29B1');

  const payload = buildQrisPayload({
    amount: 58000,
    orderRef: 'TRX-120001-4321',
  });

  assert.ok(payload.startsWith('000201010212'));
  assert.ok(payload.includes('ID.CO.QRIS.WWW'));
  assert.ok(payload.includes('ID1026565859703'));
  assert.ok(payload.includes('52045812'));
  assert.ok(payload.includes('5303360'));
  assert.ok(payload.includes('540558000'));
  assert.ok(payload.includes('5802ID'));
  assert.ok(payload.includes('GEPREK AJA'));
  assert.ok(payload.includes('WONOGIRI'));

  const bodyWithTag63 = payload.slice(0, -4);
  const checksum = payload.slice(-4);
  assert.ok(bodyWithTag63.endsWith('6304'));
  assert.equal(computeCrc16Ccitt(bodyWithTag63), checksum);

  const ref = generatePaymentRef(new Date(2026, 10, 23, 14, 5, 9));
  assert.match(ref, /^TRX-140509-\d{4}$/);
});

test('OUTLET_FACILITIES includes kids dining area and 3 curated unique facility JPG images', () => {
  assert.equal(OUTLET_FACILITIES.length, 3);
  assert.ok(OUTLET_FACILITIES.some((f) => f.id === 'area-makan-anak'));
  const imgPaths = new Set(OUTLET_FACILITIES.map((f) => f.imagePath));
  assert.equal(imgPaths.size, 3);
  for (const fac of OUTLET_FACILITIES) {
    assert.ok(fac.imagePath.endsWith('.jpg'), `Facility image must be .jpg: ${fac.id}`);
  }

  assert.equal(ROOM_TOUR_SPOTS.length, 6);
  const tourImgPaths = new Set(ROOM_TOUR_SPOTS.map((s) => s.imagePath));
  assert.equal(tourImgPaths.size, 6);
  for (const spot of ROOM_TOUR_SPOTS) {
    assert.ok(spot.imagePath.endsWith('.jpg'), `Room tour image must be .jpg: ${spot.id}`);
    assert.ok(spot.highlights.length >= 3);
    assert.ok(spot.capacityLabel.length > 0);
  }
});

test('feedbackLogic validates multi-service Contact Us complaint checkboxes and builds WhatsApp CS URLs cleanly', () => {
  assert.equal(SERVICE_COMPLAINT_GROUPS.length, 4);
  const allComplaintLabels = SERVICE_COMPLAINT_GROUPS.flatMap((g) =>
    g.items.map((i) => i.label)
  );
  assert.ok(allComplaintLabels.some((l) => /Kasir tidak sopan/i.test(l)));
  assert.ok(allComplaintLabels.some((l) => /Ayam tidak layak konsumsi/i.test(l)));
  assert.ok(SERVICE_ISSUE_OPTIONS.length >= 5);

  const errShortMsg = validateFeedbackPayload({
    category: 'Kritik & Keluhan',
    serviceIssues: ['Kasir tidak sopan / nada bicara ketus'],
    outletName: 'Outlet Wonogiri Kota (Pusat)',
    rating: 4,
    customerName: 'Rina',
    customerPhone: '081234567890',
    message: 'Pendek',
  });
  assert.ok(errShortMsg && errShortMsg.includes('minimal 8 karakter'));

  const errMissingIssue = validateFeedbackPayload({
    category: 'Kritik & Keluhan',
    serviceIssues: [],
    outletName: 'Outlet Wonogiri Kota (Pusat)',
    rating: 2,
    customerName: 'Rina',
    customerPhone: '081234567890',
    message: 'Ayam yang diterima dingin dan berbau.',
  });
  assert.ok(errMissingIssue && errMissingIssue.includes('centang'));

  const complaintWaUrl = buildCustomerServiceWaUrl(PLATFORM_LINKS.whatsappMain, {
    category: 'Kritik & Keluhan',
    complainedProducts: ['Ayam Geprek Mozza', 'Es Teh Manis'],
    orderRef: 'TRX-2211-0098',
    resolutionRequest: COMPLAINT_RESOLUTION_OPTIONS[0],
    uploadedPhotoNames: ['foto-ayam-kurang-matang.jpg', 'struk-kasir.png'],
    serviceIssues: [
      'Kasir tidak sopan / nada bicara ketus',
      'Ayam tidak layak konsumsi (berbau, basi, atau kurang matang)',
    ],
    outletName: 'Outlet Wonogiri Kota (Pusat)',
    rating: 2,
    customerName: 'Budi',
    customerPhone: '081234567890',
    message: 'Kasir bicara ketus dan ayam goreng bagian paha masih kurang matang.',
    ticketCode: 'CS-1209-0011',
    submittedAt: '2026-12-09T10:00:00.000Z',
  });
  const decodedComplaint = decodeURIComponent(complaintWaUrl);
  assert.match(decodedComplaint, /2 poin/);
  assert.match(decodedComplaint, /2 menu/);
  assert.match(decodedComplaint, /Ayam Geprek Mozza/);
  assert.match(decodedComplaint, /TRX-2211-0098/);
  assert.match(decodedComplaint, /Ganti Produk Baru/);
  assert.match(decodedComplaint, /2 foto/);
  assert.match(decodedComplaint, /foto-ayam-kurang-matang\.jpg/);
  assert.match(decodedComplaint, /Kasir tidak sopan/);
  assert.match(decodedComplaint, /Ayam tidak layak konsumsi/);

  assert.equal(
    validateFeedbackPayload({
      category: 'Kritik & Keluhan',
      serviceIssues: [],
      complainedProducts: ['Ayam Geprek Mozza'],
      outletName: 'Outlet Wonogiri Kota (Pusat)',
      rating: 3,
      customerName: 'Sari',
      customerPhone: '081234567890',
      message: 'Keju mozza pada menu pesanan kali ini belum meleleh merata.',
    }),
    null
  );

  assert.equal(
    validateComplaintPhotoFiles(
      [{ name: 'bukti1.jpg', type: 'image/jpeg', size: 1024 * 500 }],
      0
    ),
    null
  );
  const errBadFile = validateComplaintPhotoFiles(
    [{ name: 'dokumen.pdf', type: 'application/pdf', size: 1024 }],
    0
  );
  assert.ok(errBadFile && errBadFile.includes('bukan gambar'));
  const errTooMany = validateComplaintPhotoFiles(
    [{ name: 'extra.png', type: 'image/png', size: 1024 }],
    MAX_COMPLAINT_PHOTOS
  );
  assert.ok(errTooMany && errTooMany.includes(String(MAX_COMPLAINT_PHOTOS)));

  const validPayload = {
    category: 'Saran & Masukan' as const,
    outletName: 'Outlet Selogiri Wonogiri',
    rating: 5,
    customerName: 'Rina Kurniawati',
    customerPhone: '081234567890',
    message: 'Kursi anak sangat membantu keluarga kami saat makan siang.',
  };
  assert.equal(validateFeedbackPayload(validPayload), null);

  const ticketCode = generateCsTicketCode(new Date(2026, 10, 23), 77);
  assert.equal(ticketCode, 'CS-1123-0077');

  const waUrl = buildCustomerServiceWaUrl(PLATFORM_LINKS.whatsappMain, {
    ...validPayload,
    ticketCode,
    submittedAt: '2026-11-23T10:00:00.000Z',
  });
  assert.ok(waUrl.startsWith('https://wa.me/6283821846574?text='));
  const decoded = decodeURIComponent(waUrl.split('?text=')[1]);
  assert.match(decoded, /CS-1123-0077/);
  assert.match(decoded, /Saran & Masukan/);

  assert.equal(
    buildComplaintEvidenceFilename('CS-1217-9012'),
    'Bukti-Komplain-CS-1217-9012.png'
  );
  const msgWithPhotos = buildCustomerServiceWaMessage({
    category: 'Kritik & Keluhan',
    complainedProducts: ['Ayam Geprek Mozza'],
    serviceIssues: ['Ayam tidak layak konsumsi (berbau, basi, atau kurang matang)'],
    resolutionRequest: 'Ganti Produk Baru / Masak Ulang',
    uploadedPhotoNames: ['foto-ayam.jpg', 'foto-struk.png'],
    outletName: 'Outlet Wonogiri Kota (Pusat)',
    rating: 2,
    customerName: 'Budi Santoso',
    customerPhone: '081234567890',
    message: 'Ayam terlihat kurang matang saat dibuka di rumah.',
    ticketCode: 'CS-1217-9012',
    submittedAt: '2026-12-17T04:00:00.000Z',
  });
  assert.match(msgWithPhotos, /Lampiran Foto Bukti Pelanggan \(2 foto\): foto-ayam\.jpg, foto-struk\.png/);
  assert.match(msgWithPhotos, /Ayam Geprek Mozza/);

  for (const count of [1, 2, 3, 5]) {
    const layout = calculateEvidenceCollageLayout(count);
    assert.equal(layout.cells.length, count);
    assert.equal(layout.width, 1200);
    assert.ok(layout.height > layout.headerHeight);
    for (const c of layout.cells) {
      assert.ok(c.x >= 0 && c.y >= layout.headerHeight && c.w > 200 && c.h > 200);
    }
  }
});

test('promoLogic provides gallery highlights, promo cart bundles, and tiered Nasi Box calculator', () => {
  assert.equal(GALERI_HIGHLIGHTS.length, 3);
  const galleryImgs = new Set(GALERI_HIGHLIGHTS.map((g) => g.imagePath));
  assert.equal(galleryImgs.size, 3);
  for (const g of GALERI_HIGHLIGHTS) {
    assert.ok(g.imagePath.endsWith('.jpg'));
  }

  assert.equal(NASI_BOX_PACKAGING_GALLERY.length, 3);
  assert.ok(NASI_BOX_PACKAGING_GALLERY.every((p) => /\.(jpe?g|png|webp)$/i.test(p.imagePath)));
  assert.equal(
    /tumpeng|nasi kuning/i.test(JSON.stringify(NASI_BOX_PACKAGING_GALLERY)),
    false
  );
  assert.equal(
    /tumpeng|nasi kuning/i.test(JSON.stringify(NASI_BOX_PACKAGES)),
    false
  );
  assert.equal(new Set(NASI_BOX_PACKAGES.map((p) => p.imagePath)).size, 3);
  for (const pkg of NASI_BOX_PACKAGES) {
    assert.ok(pkg.imagePath.endsWith('.jpg'));
    assert.ok(pkg.shortLabel.trim().length > 0);
  }

  // McD-style event bundling combos (Ayam Utuh 1 Ekor + 4, 6, 10, 20 orang)
  assert.equal(EVENT_BUNDLING_COMBOS.length, 5);
  const comboImgs = new Set(EVENT_BUNDLING_COMBOS.map((c) => c.imagePath));
  assert.equal(comboImgs.size, 5);
  for (const combo of EVENT_BUNDLING_COMBOS) {
    assert.ok(combo.bundlePrice < combo.normalPrice);
    assert.ok(combo.paxCount >= 4);
    assert.ok(combo.includes.length >= 4);
    assert.equal(/tumpeng|nasi kuning/i.test(JSON.stringify(combo)), false);
  }
  const comboCart = eventBundleToCartItem(EVENT_BUNDLING_COMBOS[0]);
  assert.equal(comboCart.unitPrice, EVENT_BUNDLING_COMBOS[0].bundlePrice);
  const comboWa = buildEventBundleWhatsAppUrl(EVENT_BUNDLING_COMBOS[0]);
  assert.ok(comboWa.startsWith('https://wa.me/6283821846574?text='));
  assert.match(decodeURIComponent(comboWa), /PAKET BUNDLING EVENT/);

  assert.equal(PROMO_BUNDLES.length, 3);
  const firstCartBundle = promoBundleToCartItem(PROMO_BUNDLES[0]);
  assert.equal(firstCartBundle.unitPrice, PROMO_BUNDLES[0].promoPrice);
  assert.ok(firstCartBundle.unitPrice < PROMO_BUNDLES[0].normalPrice);

  // Under 50 boxes -> no discount
  const est30 = calculateNasiBoxEstimate('box-hemat', 30, 'le-minerale');
  assert.equal(est30.unitPrice, 24000);
  assert.equal(est30.subtotal, 720000);
  assert.equal(est30.discountAmount, 0);
  assert.equal(est30.total, 720000);

  // 50+ boxes -> 5% discount
  const est50 = calculateNasiBoxEstimate('box-hemat', 50, 'none');
  assert.equal(est50.discountRate, 0.05);
  assert.equal(est50.discountAmount, 50000);
  assert.equal(est50.total, 950000);

  // 100+ boxes -> 10% discount and box-komplit ignores extra drink price
  const est100 = calculateNasiBoxEstimate('box-komplit', 100, 'lemon-tea');
  assert.equal(est100.unitPrice, 28000);
  assert.equal(est100.discountRate, 0.1);
  assert.equal(est100.total, 2520000);

  const boxWa = buildNasiBoxWhatsAppUrl({
    customerName: 'Ibu Rina',
    eventNote: 'Sabtu 11.30 WIB',
    outletName: 'Outlet Wonogiri Kota (Pusat)',
    packageName: 'Box Geprek Hemat',
    drinkLabel: 'Tambah Le Minerale 600ml',
    estimate: est50,
  });
  assert.ok(boxWa.startsWith('https://wa.me/6283821846574?text='));
  assert.match(decodeURIComponent(boxWa), /NASI BOX ACARA/);

  // Group order optional ala carte cuts (Sayap, Paha Bawah, Paha Atas, Dada)
  assert.equal(GROUP_ALACARTE_CUTS.length, 4);
  const alaSummary = calculateGroupAlaCarteSubtotal({
    'alacarte-sayap': 5,
    'alacarte-paha-bawah': 2,
    'alacarte-paha-atas': 3,
    'alacarte-dada': 1,
  });
  assert.equal(alaSummary.totalPieces, 11);
  assert.equal(alaSummary.subtotal, 5 * 10000 + 2 * 13000 + 3 * 15000 + 1 * 16000);
  const boxWithAlaWa = decodeURIComponent(
    buildNasiBoxWhatsAppUrl({
      customerName: 'Pak Hendra',
      eventNote: 'Minggu 10.00 WIB',
      outletName: 'Outlet Wonogiri Kota (Pusat)',
      packageName: 'Box Geprek Hemat',
      drinkLabel: 'Tanpa Tambahan Minuman',
      estimate: est50,
      alaCarte: alaSummary,
    })
  );
  assert.match(boxWithAlaWa, /Tambahan Ala Carte \(Tanpa Nasi · 11 pcs\)/);
  assert.match(boxWithAlaWa, /5x Sayap/);
  assert.match(boxWithAlaWa, /2x Paha Bawah/);
  assert.match(boxWithAlaWa, /3x Paha Atas/);
  assert.match(boxWithAlaWa, /1x Dada/);
  assert.match(boxWithAlaWa, /Rp 1\.087\.000/);
});

test('buildOfflinePages produces 5 self-contained offline index.html pages without lokasi', () => {
  const pages = buildOfflinePages({
    logo: 'data:image/png;base64,AAA',
    mascotWaving: 'data:image/jpeg;base64,BBB',
    heroOutlet: 'data:image/jpeg;base64,DDD',
    qrisReal: 'data:image/jpeg;base64,EEE',
    'menu:geprek-mozza': 'data:image/jpeg;base64,CCC',
  });

  assert.equal(pages.length, 5);
  assert.deepEqual(
    pages.map((p) => p.relativePath),
    [
      'beranda/index.html',
      'menu/index.html',
      'promo/index.html',
      'reservasi/index.html',
      'contact/index.html',
    ]
  );

  for (const page of pages) {
    assert.ok(page.html.includes('<!doctype html>'));
    assert.ok(page.html.includes('<style>'));
    assert.ok(page.html.includes('<script>'));
    assert.equal(page.html.includes('<link rel="stylesheet"'), false);
    assert.equal(page.html.includes('<script src='), false);
    assert.ok(page.html.includes('../beranda/index.html'));
    assert.ok(page.html.includes('../menu/index.html'));
    assert.ok(page.html.includes('../promo/index.html'));
    assert.ok(page.html.includes('../reservasi/index.html'));
    assert.equal(page.html.includes('../lokasi/index.html'), false);
    assert.ok(page.html.includes('../contact/index.html'));
    assert.equal(page.html.includes('../pesanan/index.html'), false);
    assert.equal(page.html.includes('Cek Pesanan'), false);
    assert.equal(/Dapur Resmi Wonogiri/i.test(page.html), false);
    assert.equal(/Ayam Segar Harian/i.test(page.html), false);
    assert.ok(page.html.includes('2027'));
  }

  const berandaPage = pages.find((p) => p.pageId === 'beranda')!;
  assert.ok(berandaPage.html.includes('data:image/jpeg;base64,DDD'));
  assert.ok(berandaPage.html.includes('Outlet Resto Geprek Aja'));
  assert.equal(berandaPage.html.includes('Isian &amp; Topping yang Didapat'), false);
  assert.ok(berandaPage.html.includes('ga-rice-option'));
  assert.ok(berandaPage.html.includes('@geprek_aja.id'));
  assert.ok(berandaPage.html.includes('@geprek_aja'));

  const menuPage = pages.find((p) => p.pageId === 'menu')!;
  assert.ok(menuPage.html.includes('Le Minerale'));
  assert.ok(menuPage.html.includes('Lemon Tea'));
  assert.ok(menuPage.html.includes('Es Jeruk'));
  assert.ok(menuPage.html.includes('Es Kopi Gula Aren'));
  assert.equal(menuPage.html.includes('Kopi Hitam Mbok Sri'), false);
  assert.ok(menuPage.html.includes('Es Seger Mbok Sri'));
  assert.ok(menuPage.html.includes('Telur Dadar Geprek'));
  assert.ok(menuPage.html.includes('Mie Goreng Geprek'));
  assert.ok(menuPage.html.includes('Menu Promo Hemat Hari Ini'));
  assert.ok(menuPage.html.includes('Paket Pelajar'));
  assert.ok(menuPage.html.includes('Paket Spesial'));
  assert.ok(menuPage.html.includes('Paket Dower'));
  assert.ok(menuPage.html.includes('Chicken Katsu Geprek'));
  assert.ok(menuPage.html.includes('Nasi Putih Pulen Hangat'));
  assert.equal(/nasi daun jeruk/i.test(menuPage.html), false);
  assert.ok(menuPage.html.includes('Isian &amp; Topping yang Didapat'));
  assert.ok(menuPage.html.includes('ga-rice-option'));
  assert.ok(menuPage.html.includes('Lv.5'));
  assert.equal(/\d+\s*Cabai/i.test(menuPage.html), false);
  assert.ok(menuPage.html.includes('ID1026565859703'));
  assert.ok(menuPage.html.includes('0838-2184-6574'));
  assert.ok(menuPage.html.includes('data:image/jpeg;base64,EEE'));
  assert.ok(menuPage.html.includes('buildQris'));
  assert.ok(menuPage.html.includes('barcodeSvg'));

  const promoPage = pages.find((p) => p.pageId === 'promo')!;
  assert.ok(promoPage.html.includes('nasibox-heading'));
  assert.ok(promoPage.html.includes('Box Kraft Cetak Geprek Aja'));
  assert.ok(promoPage.html.includes('Ayam Geprek Sambal Ulek &amp; Nasi Putih Rapi'));
  assert.equal(/tumpeng|nasi kuning/i.test(promoPage.html), false);
  assert.equal(promoPage.html.includes('id="ga-dock-card"'), false);

  const reservasiPage = pages.find((p) => p.pageId === 'reservasi')!;
  assert.ok(reservasiPage.html.includes('Reservasi'));
  assert.ok(reservasiPage.html.includes('id="ga-rsv-form"'));

  const contactPage = pages.find((p) => p.pageId === 'contact')!;
  assert.ok(contactPage.html.includes('id="ga-cs-form"'));
  assert.ok(contactPage.html.includes('class="ga-cs-check"'));
  assert.ok(contactPage.html.includes('Kasir tidak sopan / nada bicara ketus'));
  assert.ok(contactPage.html.includes('Ayam tidak layak konsumsi'));
  assert.ok(contactPage.html.includes('@geprek_aja.id'));
  assert.ok(contactPage.html.includes('@geprek_aja'));
});

test('reservationLogic validates table bookings and builds WhatsApp URL cleanly', () => {
  const errPastDate = validateReservationPayload(
    {
      outletId: 'wonogiri-kota',
      outletName: 'Outlet Wonogiri Kota (Pusat)',
      customerName: 'Ibu Rina',
      customerPhone: '081234567890',
      date: '2026-11-01',
      timeSlot: '12:30 WIB',
      guests: 6,
      areaPreference: 'Area Keluarga + Kursi Anak (High Chair)',
      notes: '',
    },
    '2026-11-29'
  );
  assert.ok(errPastDate && errPastDate.includes('lebih awal'));

  const valid = {
    outletId: 'wonogiri-kota',
    outletName: 'Outlet Wonogiri Kota (Pusat)',
    customerName: 'Ibu Rina',
    customerPhone: '081234567890',
    date: '2026-11-30',
    timeSlot: '12:30 WIB',
    guests: 6,
    areaPreference: 'Area Keluarga + Kursi Anak (High Chair)' as const,
    notes: 'Siapkan 1 high chair',
  };
  assert.equal(validateReservationPayload(valid, '2026-11-29'), null);

  const code = generateReservationCode(new Date(2026, 10, 29), 88);
  assert.equal(code, 'RSV-1129-0088');

  const waUrl = buildReservationWaUrl(PLATFORM_LINKS.whatsappMain, {
    ...valid,
    bookingCode: code,
    createdAt: '2026-11-29T10:00:00.000Z',
  });
  assert.ok(waUrl.startsWith('https://wa.me/6283821846574?text='));
  const decoded = decodeURIComponent(waUrl.split('?text=')[1]);
  assert.match(decoded, /RSV-1129-0088/);
  assert.match(decoded, /Reservasi Meja/);
  assert.match(decoded, /6 orang/);
});

test('manualBookBuilder builds a 20-page book with https://geprek-aja.vercel.app/, both authors, 2027 copyright, segmentation tables, no Jenis Sistem/Arsitektur, dedicated Header & Footer pages, category showcase photos, vertical legends, and zero bottom summary boxes', () => {
  assert.equal(MANUAL_BOOK_AUTHOR.name, 'TRIO MARSUKIYANTO');
  assert.equal(MANUAL_BOOK_AUTHOR.coAuthor, "Fauzia Dhiyaa' Farros, S.Kom., M.Kom.");
  assert.equal(
    MANUAL_BOOK_AUTHOR.authorsFull,
    "Trio Marsukiyanto, Fauzia Dhiyaa' Farros, S.Kom., M.Kom."
  );
  assert.equal(MANUAL_BOOK_AUTHOR.nim, '062502035');
  assert.equal(MANUAL_BOOK_AUTHOR.university, 'UNIVERSITAS SUGENG HARTONO');
  assert.equal(
    MANUAL_BOOK_AUTHOR.prodiFakultas,
    'DIGITAL BUSINESS FAKULTAS HUKUM BISNIS DAN TEKNOLOGI'
  );
  assert.equal(MANUAL_BOOK_AUTHOR.vercelUrl, 'https://geprek-aja.vercel.app/');
  assert.match(MANUAL_BOOK_AUTHOR.copyright, /2027/);
  assert.match(MANUAL_BOOK_AUTHOR.copyright, /Trio Marsukiyanto/);
  assert.match(MANUAL_BOOK_AUTHOR.copyright, /Fauzia Dhiyaa' Farros, S\.Kom\., M\.Kom\./);
  assert.equal(MANUAL_BOOK_CHAPTERS.length, 20);
  assert.equal(MANUAL_BOOK_CHAPTERS[1].title, 'Identitas Penulis & Program Studi');
  assert.equal(MANUAL_BOOK_CHAPTERS[2].title, 'Daftar Isi Buku Panduan');
  assert.match(MANUAL_BOOK_CHAPTERS[3].title, /Tabel Segmentasi/i);
  assert.match(MANUAL_BOOK_CHAPTERS[4].title, /Kategori Menu & Rentang Harga/);
  assert.match(MANUAL_BOOK_CHAPTERS[5].title, /Kategori Menu & Rentang Harga/);
  assert.doesNotMatch(MANUAL_BOOK_CHAPTERS[6].title, /Jenis Sistem|Arsitektur/i);
  assert.match(MANUAL_BOOK_CHAPTERS[8].title, /Header/i);
  assert.match(MANUAL_BOOK_CHAPTERS[17].title, /Footer/i);
  assert.doesNotMatch(MANUAL_BOOK_CHAPTERS[18].title, /Geprek Bensu/i);

  const menuGalleryPhotos = MENU_ITEMS.map((item) => ({
    id: item.id,
    name: item.name,
    category: item.category,
    price: item.price,
    dataUri: `data:image/jpeg;base64,PHOTO_${item.id}`,
  }));

  const html = buildManualBookHtml({
    logoDataUri: 'data:image/png;base64,LOGO_GEPREK_AJA',
    ushLogoDataUri: 'data:image/png;base64,LOGO_USH',
    mascotWavingDataUri: 'data:image/jpeg;base64,MASCOT_WAVING',
    standingMascotDataUri: 'data:image/png;base64,MASCOT_STANDING',
    shotHeaderDataUri: 'data:image/png;base64,SHOT_HEADER',
    shotBerandaDataUri: 'data:image/png;base64,SHOT_BERANDA',
    shotBerandaVideoDataUri: 'data:image/png;base64,SHOT_BERANDA',
    shotMenuDataUri: 'data:image/png;base64,SHOT_MENU',
    shotQuickOrderDataUri: 'data:image/png;base64,SHOT_QUICK_ORDER',
    shotCheckoutEmailDataUri: 'data:image/png;base64,SHOT_CHECKOUT_EMAIL',
    shotQrisDataUri: 'data:image/png;base64,SHOT_QRIS',
    shotPromoVideoDataUri: 'data:image/png;base64,SHOT_PROMO',
    shotNasiBoxGalleryDataUri: 'data:image/png;base64,SHOT_PROMO',
    shotNasiBoxFormDataUri: 'data:image/png;base64,SHOT_PROMO',
    shotReservasiRoomTourDataUri: 'data:image/png;base64,SHOT_RESERVASI_FORM',
    shotReservasiFormDataUri: 'data:image/png;base64,SHOT_RESERVASI_FORM',
    shotContactDataUri: 'data:image/png;base64,SHOT_CONTACT',
    shotFooterDataUri: 'data:image/png;base64,SHOT_FOOTER',
    coverTabletDataUri: 'data:image/png;base64,COVER_TABLET',
    coverMobileDataUri: 'data:image/png;base64,COVER_MOBILE',
    catAyamDataUri: 'data:image/jpeg;base64,CAT_AYAM',
    catPaketDataUri: 'data:image/jpeg;base64,CAT_PAKET',
    catOlahanDataUri: 'data:image/jpeg;base64,CAT_OLAHAN',
    catMinumanDataUri: 'data:image/jpeg;base64,CAT_MINUMAN',
    catNasiBoxDataUri: 'data:image/jpeg;base64,CAT_NASIBOX',
    nasiPutihDataUri: 'data:image/jpeg;base64,NASI_PUTIH',
    nasiDaunJerukDataUri: 'data:image/jpeg;base64,NASI_DAUN_JERUK',
    menuGalleryPhotos,
    categoryShowcasePhotos: {
      geprek: [{ label: 'Geprek Mozza', price: 'Rp24.000', dataUri: 'data:image/jpeg;base64,SHOW_GEPREK' }],
      alaCarteCuts: [{ label: 'Sayap Krispi', price: 'Rp10.000', dataUri: 'data:image/jpeg;base64,SHOW_SAYAP' }],
      olahan: [{ label: 'Ayam Karage', price: 'Rp16.000', dataUri: 'data:image/jpeg;base64,SHOW_KARAGE' }],
      paket: [{ label: 'Paket Duo', price: 'Rp52.000', dataUri: 'data:image/jpeg;base64,SHOW_PAKET' }],
      minuman: [{ label: 'Es Teh Manis', price: 'Rp6.000', dataUri: 'data:image/jpeg;base64,SHOW_MINUMAN' }],
      nasiBox: [{ label: 'Nasi Box Acara', price: 'Mulai Rp20.000', dataUri: 'data:image/jpeg;base64,SHOW_NASIBOX' }],
    },
  });

  assert.match(html, /MANUAL<br \/>BOOK/);
  assert.match(html, /Geprek Aja/);
  assert.match(html, /IDENTITAS PENULIS/);
  assert.ok(html.indexOf('IDENTITAS PENULIS') < html.indexOf('<h1>DAFTAR ISI</h1>'));
  assert.match(html, /TRIO MARSUKIYANTO/);
  assert.match(html, /Fauzia Dhiyaa&#39; Farros|Fauzia Dhiyaa' Farros/);
  assert.match(html, /062502035/);
  assert.match(html, /UNIVERSITAS SUGENG HARTONO/);
  assert.match(html, /Copyright © 2027/);
  assert.match(html, /https:\/\/geprek-aja\.vercel\.app\//);
  assert.doesNotMatch(html, /geprek-aja-wonogiri\.vercel\.app/i);
  assert.doesNotMatch(html, /trio-marsukiyanto\.vercel\.app/i);
  assert.match(html, /1FemowrQ7ZESHorhAOgNO5mW-PtqMbLmz/);
  assert.match(html, /https:\/\/github\.com\/triyannn\/TRIO-MARSUKIYANTO/);
  assert.doesNotMatch(html, /geprekbensu/i);
  assert.doesNotMatch(html, /Proposal Bisnis/i);
  assert.doesNotMatch(html, /Nasi Daun Jeruk/i);
  assert.doesNotMatch(html, /Galeri Visual 34 Menu Lengkap/i);
  assert.doesNotMatch(html, /class="menu-photo-grid"/);
  assert.doesNotMatch(html, /class="tips-strip"/);
  assert.doesNotMatch(html, /is-horizontal/);
  assert.doesNotMatch(html, /Jenis Sistem &amp; Arsitektur Teknis/);
  assert.doesNotMatch(html, /Diagram Arsitektur SPA/);
  assert.match(html, /class="seg-tbl"/);
  assert.match(html, /Menu Rekomendasi/);
  assert.match(html, /SHOT_HEADER/);
  assert.match(html, /SHOT_FOOTER/);
  assert.match(html, /MASCOT_STANDING/);
  assert.match(html, /SHOW_GEPREK/);
  assert.match(html, /SHOW_SAYAP/);
  assert.match(html, /SHOW_KARAGE/);
  assert.match(html, /SHOW_PAKET/);
  assert.match(html, /SHOW_MINUMAN/);
  assert.match(html, /SHOW_NASIBOX/);
  assert.match(html, /MASCOT_WAVING/);
  assert.match(html, /Tabel Segmentasi Berdasarkan Umur/);
  assert.match(html, /Tabel Segmentasi Berdasarkan Pekerjaan/);
  assert.match(html, /Plan Pembayaran \(Payment Plan/);
  assert.match(html, /Goal Project —/);
  assert.match(html, /Visi Geprek Aja/i);
  assert.match(html, /Maskot Ayam Ceria/);
  assert.match(html, /20 Halaman/);
  assert.match(html, /class="legend-list"/);
  assert.match(html, /marker-end="url\(#red-arrow-tip\)"/);
  const pageMatches = html.match(/class="book-page/g) ?? [];
  assert.equal(pageMatches.length, 20);
  const annotatedShots = html.match(/class="shot-frame"/g) ?? [];
  assert.equal(annotatedShots.length, 10);
});

test('Contact Us identity validators and multi-topic optional CS message builder', () => {
  assert.equal(validateCustomerName('Budi Santoso, S.Kom.'), null);
  assert.equal(validateCustomerName("Siti A'isyah"), null);
  assert.ok(validateCustomerName('Budi 123')?.includes('tanpa angka'));
  assert.ok(validateCustomerName('')?.includes('wajib'));
  assert.ok(validateCustomerName('...')?.includes('2 huruf'));
  assert.ok(validateCustomerName('A')?.includes('2 huruf'));

  assert.equal(validateCustomerPhone('083821846574'), null);
  assert.equal(validateCustomerPhone('6281234567890'), null);
  assert.ok(validateCustomerPhone('0812-3456')?.includes('angka'));
  assert.ok(validateCustomerPhone('0812abc')?.includes('angka'));
  assert.ok(validateCustomerPhone('08123')?.includes('minimal 9'));
  assert.ok(validateCustomerPhone('0812345678901234')?.includes('maksimal 15'));
  assert.ok(validateCustomerPhone('1234567890')?.includes('diawali 0 atau 62'));
  assert.ok(validateCustomerPhone('0000000000')?.includes('valid'));

  assert.equal(validateDeliveryAddress('Jl. Jend. Sudirman No. 88, Wonogiri'), null);
  assert.ok(validateDeliveryAddress('')?.includes('wajib'));
  assert.ok(validateDeliveryAddress('abc')?.includes('singkat'));
  assert.ok(validateDeliveryAddress('123456789012')?.includes('nama jalan'));

  assert.equal(validateCustomerEmail(''), null);
  assert.equal(validateCustomerEmail('pelanggan@geprekaja.id'), null);
  assert.equal(validateCustomerEmail('budi.santoso@gmail.com'), null);
  assert.equal(validateCustomerEmail('mahasiswa@student.ac.id'), null);
  assert.ok(validateCustomerEmail('bukan-email')?.includes('tidak valid'));
  assert.ok(validateCustomerEmail('budi@yahoo.com')?.toLowerCase().includes('yahoo'));
  assert.ok(validateCustomerEmail('budi@yahoo.co.id')?.toLowerCase().includes('yahoo'));
  assert.ok(validateCustomerEmail('budi@ymail.com')?.toLowerCase().includes('yahoo'));
  assert.ok(validateCustomerEmail('budi@rocketmail.com')?.toLowerCase().includes('yahoo'));
  assert.ok(validateCustomerEmail('budi@gmial.com')?.includes('gmail.com'));
  assert.ok(validateCustomerEmail('budi@gmail.con')?.includes('gmail.com'));
  assert.ok(validateCustomerEmail('budi@gmail.co')?.includes('gmail.com'));
  assert.ok(validateCustomerEmail('budi@gmail.id')?.includes('gmail.com'));
  assert.ok(validateCustomerEmail('budi@domain.zzz')?.includes('tidak dikenali'));

  assert.equal(isEmailInputComplete('budi'), false);
  assert.equal(isEmailInputComplete('budi@'), false);
  assert.equal(isEmailInputComplete('budi@gmail'), false);
  assert.equal(isEmailInputComplete('budi@gmail.'), false);
  assert.equal(isEmailInputComplete('budi@gmail.c'), false);
  assert.equal(isEmailInputComplete('budi@gmail.co'), false);
  assert.equal(isEmailInputComplete('budi@gmail.com'), true);
  assert.equal(isEmailInputComplete('budi@yahoo.com'), true);
  assert.equal(isEmailInputComplete('budi@geprekaja.id'), true);
  assert.equal(isEmailInputComplete('mhs@kampus.ac.id'), true);

  assert.ok(validateRequiredCustomerEmail('')?.includes('wajib'));
  assert.ok(validateRequiredCustomerEmail('   ')?.includes('wajib'));
  assert.ok(validateRequiredCustomerEmail('bukan-email')?.includes('tidak valid'));
  assert.ok(validateRequiredCustomerEmail('budi@yahoo.com')?.toLowerCase().includes('yahoo'));
  assert.ok(validateRequiredCustomerEmail('budi@gmal.com')?.includes('gmail.com'));
  assert.ok(validateRequiredCustomerEmail('ab@gmail.com')?.includes('terlalu singkat'));
  assert.equal(validateRequiredCustomerEmail('pelanggan@geprekaja.id'), null);
  assert.equal(validateRequiredCustomerEmail('budi.santoso@gmail.com'), null);

  const payload = {
    customerName: 'Rina Sari',
    customerEmail: 'rina@contoh.id',
    customerPhone: '081234567890',
    outletName: 'Outlet Wonogiri Kota (Pusat)',
    rating: 4,
    complaintProducts: ['Ayam Geprek Mozza'],
    complaintIssues: [],
    complaintNote: 'Keju kurang meleleh.',
    menuQuestionNote: '',
    suggestionNote: 'Mohon tambah kipas di area teras.',
    nasiKotakNote: 'Butuh 60 box untuk Jumat jam 11.30.',
  };
  const topics = detectFilledCsTopics(payload);
  assert.deepEqual(topics, [
    'Kritik & Keluhan',
    'Saran & Masukan',
    'Pesan Nasi Kotak / Acara',
  ]);
  const msg = buildCombinedCustomerServiceWaMessage({
    ...payload,
    ticketCode: 'CS-1223-0042',
    submittedAt: '2027-01-10T04:00:00.000Z',
    filledTopics: topics,
  });
  assert.match(msg, /CS-1223-0042/);
  assert.match(msg, /Topik Terkirim \(3\)/);
  assert.match(msg, /Keju kurang meleleh/);
  assert.match(msg, /Mohon tambah kipas/);
  assert.match(msg, /Butuh 60 box/);
  assert.doesNotMatch(msg, /Tanya Menu & Pesanan/);
});

test('HD_SHOWCASE_VIDEO and GALERI_SHOWCASE_VIDEO provide two distinct 1280x720 HD MP4 videos with unique posters and valid menu dishes', () => {
  const videos = [HD_SHOWCASE_VIDEO, GALERI_SHOWCASE_VIDEO];
  assert.notEqual(HD_SHOWCASE_VIDEO.videoSrc, GALERI_SHOWCASE_VIDEO.videoSrc);
  assert.notEqual(HD_SHOWCASE_VIDEO.posterSrc, GALERI_SHOWCASE_VIDEO.posterSrc);
  assert.match(HD_SHOWCASE_VIDEO.videoSrc, /geprek-aja-iklan-profil\.mp4$/);
  assert.match(GALERI_SHOWCASE_VIDEO.videoSrc, /gemini_generated_video_6ef446c1_0310892f\.mp4$/);
  for (const video of videos) {
    assert.equal(video.width, 1280);
    assert.equal(video.height, 720);
    assert.ok(video.videoSrc.endsWith('.mp4'));
    assert.ok(video.posterSrc.endsWith('.jpg'));
    assert.ok(video.featuredMenuIds.length >= 2);
    for (const menuId of video.featuredMenuIds) {
      assert.ok(
        MENU_ITEMS.some((m) => m.id === menuId),
        `Featured menu ID missing: ${menuId}`
      );
    }
  }
});

test('server complaintService enforces image magic bytes, SSRF protections, path confinement, and scrypt/HMAC auth', () => {
  const validPngBytes = Buffer.from([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
    0x49, 0x48, 0x44, 0x52,
  ]);
  const validDataUrl = `data:image/png;base64,${validPngBytes.toString('base64')}`;
  const decoded = decodeAndValidateImageDataUrl(validDataUrl, '../bukti saya.png');
  assert.equal(decoded.mimeType, 'image/png');
  assert.equal(decoded.ext, 'png');
  assert.equal(decoded.originalName, 'bukti_saya.png');

  const fakeDataUrl = `data:image/png;base64,${Buffer.from('<script>alert(1)</script>').toString('base64')}`;
  assert.throws(
    () => decodeAndValidateImageDataUrl(fakeDataUrl, 'bad.png'),
    /signature gambar/i
  );

  assert.ok(validateExternalWebhookUrl('https://hooks.example.com/geprek-cs'));
  assert.equal(validateExternalWebhookUrl('http://hooks.example.com/insecure'), null);
  assert.equal(validateExternalWebhookUrl('https://127.0.0.1/admin'), null);
  assert.equal(validateExternalWebhookUrl('https://169.254.169.254/latest'), null);
  assert.equal(validateExternalWebhookUrl('https://localhost:8080/hook'), null);

  assert.throws(
    () => resolveConfinedPath('/tmp/uploads', '../secret.txt'),
    /Nama file tidak valid|di luar direktori/i
  );

  const hash = hashPasscode('geprek-cs-2026');
  assert.equal(verifyPasscodeHash('geprek-cs-2026', hash), true);
  assert.equal(verifyPasscodeHash('salah-sandi', hash), false);

  const secret = crypto.randomBytes(32);
  const token = signAdminSessionToken(secret, 60_000);
  assert.equal(verifyAdminSessionToken(token, secret), true);
  assert.equal(verifyAdminSessionToken(`${token}x`, secret), false);

  const defaultGw = inspectGatewayConfig({});
  assert.equal(defaultGw.waGatewayConfigured, false);
  assert.equal(defaultGw.provider, 'inbox_only');
  assert.equal(defaultGw.targetWaDisplay, '0838-2184-6574');

  const fonnteGw = inspectGatewayConfig({ FONNTE_TOKEN: 'tok_test_123' });
  assert.equal(fonnteGw.waGatewayConfigured, true);
  assert.equal(fonnteGw.provider, 'fonnte');

  assert.equal(normalizeWaDigits('1234'), '6283821846574');
  assert.equal(normalizeWaDigits('083821846574'), '6283821846574');
  assert.equal(
    sanitizeAsciiHeaderToken(' "abc123XYZ" ', 'FONNTE_TOKEN'),
    'abc123XYZ'
  );
  assert.throws(
    () => sanitizeAsciiHeaderToken('••••••••', 'FONNTE_TOKEN'),
    /bukan token asli/i
  );
});

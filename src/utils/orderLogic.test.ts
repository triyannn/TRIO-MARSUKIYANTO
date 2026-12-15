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
  buildCustomerServiceWaUrl,
  COMPLAINT_RESOLUTION_OPTIONS,
  generateCsTicketCode,
  MAX_COMPLAINT_PHOTOS,
  SERVICE_COMPLAINT_GROUPS,
  SERVICE_ISSUE_OPTIONS,
  validateComplaintPhotoFiles,
  validateFeedbackPayload,
} from './feedbackLogic';
import { DISH_PHOTO_PATHS } from '../data/dishPhotos';
import { OUTLET_FACILITIES } from '../data/facilityData';
import {
  MENU_ITEMS,
  OUTLETS,
  PLATFORM_LINKS,
  RICE_OPTIONS,
  SPICE_LEVELS,
} from '../data/menuData';
import {
  buildNasiBoxWhatsAppUrl,
  calculateNasiBoxEstimate,
  GALERI_HIGHLIGHTS,
  NASI_BOX_PACKAGING_GALLERY,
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
  assert.equal(MENU_ITEMS.length, 27);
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

  const daunJerukTotals = calculateCartTotals(
    sampleItems,
    'pickup',
    'nasi-daun-jeruk'
  );
  assert.equal(daunJerukTotals.riceUpgradeFee, 3000);
  assert.equal(daunJerukTotals.total, 61000);
  assert.equal(RICE_OPTIONS.length, 2);
  assert.ok(RICE_OPTIONS[1].toppings.length >= 3);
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
    outletName: 'Outlet Wonogiri Kota (Pusat)',
    voucherCode: 'GPA-261119-0042',
    riceLabel: 'Nasi Daun Jeruk Wangi (+Rp 3.000)',
    total: 29000,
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
  assert.match(decoded, /Wonogiri/);
  assert.match(decoded, /Nasi Daun Jeruk/);
});

test('buildGitHubStaticFiles produces connected multi-page HTML/CSS/JS, unique dish SVGs, Outfit typography, and zero WordPress files', async () => {
  const ghFiles = buildGitHubStaticFiles();
  const ghPaths = ghFiles.map((f) => f.path);
  for (const requiredGh of [
    'geprek-aja-github/index.html',
    'geprek-aja-github/menu.html',
    'geprek-aja-github/lokasi.html',
    'geprek-aja-github/mitra.html',
    'geprek-aja-github/voucher.html',
    'geprek-aja-github/assets/css/geprek-style.css',
    'geprek-aja-github/assets/js/geprek-order.js',
    'geprek-aja-github/.github/workflows/deploy-pages.yml',
    'geprek-aja-github/package.json',
    'geprek-aja-github/.gitignore',
    'geprek-aja-github/README.md',
  ]) {
    assert.ok(ghPaths.includes(requiredGh), `Missing GH file: ${requiredGh}`);
  }

  for (const file of ghFiles) {
    assert.equal(
      /wordpress/i.test(file.path) || /wordpress/i.test(file.content),
      false,
      `Unexpected WordPress reference in ${file.path}`
    );
  }

  const indexHtml = ghFiles.find((f) => f.path === 'geprek-aja-github/index.html');
  assert.ok(indexHtml && indexHtml.content.includes('href="menu.html"'));
  assert.ok(indexHtml && indexHtml.content.includes('href="lokasi.html"'));
  assert.ok(indexHtml && indexHtml.content.includes('href="mitra.html"'));
  assert.ok(indexHtml && indexHtml.content.includes('href="voucher.html"'));
  assert.ok(indexHtml && indexHtml.content.includes('Bricolage+Grotesque'));

  const cssFile = ghFiles.find((f) => f.path === 'geprek-aja-github/assets/css/geprek-style.css');
  assert.ok(cssFile && cssFile.content.includes('--ga-bg: #FAF7F2'));
  assert.ok(cssFile && cssFile.content.includes("'Bricolage Grotesque'"));

  const jsFile = ghFiles.find((f) => f.path === 'geprek-aja-github/assets/js/geprek-order.js');
  assert.ok(jsFile && jsFile.content.includes('encodeBarcodeSvg'));
  assert.ok(jsFile && jsFile.content.includes('0838-2184-6574'));

  // Verify every menu item has its own SVG file and strictly unique SVG artwork
  const uniqueSvgs = new Set<string>();
  for (const item of MENU_ITEMS) {
    assert.ok(
      ghPaths.includes(`geprek-aja-github/assets/img/menu-${item.id}.svg`),
      `Missing dish SVG for ${item.id}`
    );
    const svg = getDishSvgMarkup(item.id);
    assert.ok(svg.startsWith('<svg') && svg.includes('</svg>'));
    uniqueSvgs.add(svg);
  }
  assert.equal(uniqueSvgs.size, MENU_ITEMS.length);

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
});

test('promoLogic provides gallery highlights, promo cart bundles, and tiered Nasi Box calculator', () => {
  assert.equal(GALERI_HIGHLIGHTS.length, 3);
  const galleryImgs = new Set(GALERI_HIGHLIGHTS.map((g) => g.imagePath));
  assert.equal(galleryImgs.size, 3);
  for (const g of GALERI_HIGHLIGHTS) {
    assert.ok(g.imagePath.endsWith('.jpg'));
  }

  assert.equal(NASI_BOX_PACKAGING_GALLERY.length, 2);
  assert.ok(NASI_BOX_PACKAGING_GALLERY.every((p) => p.imagePath.endsWith('.jpg')));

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
});

test('buildOfflinePages produces 6 self-contained offline index.html pages with relative folder links', () => {
  const pages = buildOfflinePages({
    logo: 'data:image/png;base64,AAA',
    mascotWaving: 'data:image/jpeg;base64,BBB',
    heroOutlet: 'data:image/jpeg;base64,DDD',
    qrisReal: 'data:image/jpeg;base64,EEE',
    'menu:geprek-mozza': 'data:image/jpeg;base64,CCC',
  });

  assert.equal(pages.length, 6);
  assert.deepEqual(
    pages.map((p) => p.relativePath),
    [
      'beranda/index.html',
      'menu/index.html',
      'promo/index.html',
      'reservasi/index.html',
      'lokasi/index.html',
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
    assert.ok(page.html.includes('../lokasi/index.html'));
    assert.ok(page.html.includes('../contact/index.html'));
    assert.equal(page.html.includes('../pesanan/index.html'), false);
    assert.equal(page.html.includes('Cek Pesanan'), false);
    assert.equal(/Dapur Resmi Wonogiri/i.test(page.html), false);
    assert.equal(/Ayam Segar Harian/i.test(page.html), false);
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
  assert.ok(menuPage.html.includes('Nasi Daun Jeruk Wangi'));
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
  assert.ok(promoPage.html.includes('Box Kraft Eksklusif'));
  assert.ok(promoPage.html.includes('Ayam Geprek Sambal Ulek &amp; Nasi Bungkus Rapi'));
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

test('manualBookBuilder includes dual logos, 15 chapters across 15 A4 pages, 26 unique images, official links, and USH copyright', () => {
  assert.equal(MANUAL_BOOK_AUTHOR.name, 'TRIO MARSIUKIYANTO');
  assert.equal(MANUAL_BOOK_AUTHOR.nim, '062502035');
  assert.equal(MANUAL_BOOK_AUTHOR.university, 'UNIVERSITAS SUGENG HARTONO');
  assert.equal(MANUAL_BOOK_AUTHOR.copyright, 'Copyright Universitas Sugeng Hartono @ 2026');
  assert.equal(MANUAL_BOOK_CHAPTERS.length, 15);

  const html = buildManualBookHtml({
    logoDataUri: 'data:image/png;base64,ASSET_01',
    ushLogoDataUri: 'data:image/png;base64,ASSET_02',
    prefaceMascotDataUri: 'data:image/jpeg;base64,ASSET_03',
    goalMozzaDataUri: 'data:image/jpeg;base64,ASSET_04',
    marketPelajarDataUri: 'data:image/jpeg;base64,ASSET_05',
    sysKitchenDataUri: 'data:image/jpeg;base64,ASSET_06',
    pricePaketHematDataUri: 'data:image/jpeg;base64,ASSET_07',
    prodKatsuDataUri: 'data:image/jpeg;base64,ASSET_08',
    prodEsSegerDataUri: 'data:image/jpeg;base64,ASSET_09',
    shotBerandaHeroDataUri: 'data:image/png;base64,ASSET_10',
    shotBerandaVideoDataUri: 'data:image/png;base64,ASSET_11',
    shotMenuDataUri: 'data:image/png;base64,ASSET_12',
    menuBakarMaduDataUri: 'data:image/jpeg;base64,ASSET_13',
    shotCheckoutQrisDataUri: 'data:image/png;base64,ASSET_14',
    ricePutihDataUri: 'data:image/jpeg;base64,ASSET_15',
    riceDaunJerukDataUri: 'data:image/jpeg;base64,ASSET_16',
    shotPromoVideoDataUri: 'data:image/png;base64,ASSET_17',
    shotNasiBoxDataUri: 'data:image/png;base64,ASSET_18',
    boxWadahDataUri: 'data:image/jpeg;base64,ASSET_19',
    shotReservasiDataUri: 'data:image/png;base64,ASSET_20',
    facKidsAreaDataUri: 'data:image/jpeg;base64,ASSET_21',
    facIndoorAcDataUri: 'data:image/jpeg;base64,ASSET_22',
    shotLokasiDataUri: 'data:image/png;base64,ASSET_23',
    facMushollaDataUri: 'data:image/jpeg;base64,ASSET_24',
    shotContactDataUri: 'data:image/png;base64,ASSET_25',
    closingMieGeprekDataUri: 'data:image/jpeg;base64,ASSET_26',
  });

  assert.match(html, /MANUAL BOOK/);
  assert.match(html, /GEPREK AJA/);
  assert.match(html, /TRIO MARSIUKIYANTO/);
  assert.match(html, /062502035/);
  assert.match(html, /UNIVERSITAS SUGENG HARTONO/);
  assert.match(html, /Copyright Universitas Sugeng Hartono @ 2026/);
  assert.match(html, /https:\/\/trio-marsukiyanto\.vercel\.app\//);
  assert.match(html, /1FemowrQ7ZESHorhAOgNO5mW-PtqMbLmz/);
  assert.match(html, /https:\/\/github\.com\/triyannn\/TRIO-MARSUKIYANTO/);
  assert.match(html, /Salam.*Penutup/i);
  assert.match(html, /Target Market/i);
  assert.match(html, /System Type/i);
  assert.match(html, /Payment Method/i);
  assert.match(html, /Project Goals/i);
  assert.doesNotMatch(html, /Identitas Visual Pembangun Kepercayaan/i);
  assert.doesNotMatch(html, /Krem Kertas/);
  assert.match(html, /Playfair Display/);
  assert.match(html, /Bricolage Grotesque/);
  assert.match(html, /083821846574/);
  assert.match(html, /@geprek_aja\.id/);
  assert.match(html, /@geprek_aja/);
  const pageMatches = html.match(/class="book-page/g) ?? [];
  assert.equal(pageMatches.length, 15);

  // Cover & Closing share both logos, while editorial/page photos remain unique
  const imgSrcMatches = [...html.matchAll(/<img src="(data:[^"]+)"/g)].map((m) => m[1]);
  assert.ok(imgSrcMatches.length >= 26);
  assert.equal(new Set(imgSrcMatches).size, 26);
});

test('HD_SHOWCASE_VIDEO and GALERI_SHOWCASE_VIDEO provide two distinct 1280x720 HD MP4 videos with unique posters and valid menu dishes', () => {
  const videos = [HD_SHOWCASE_VIDEO, GALERI_SHOWCASE_VIDEO];
  assert.notEqual(HD_SHOWCASE_VIDEO.videoSrc, GALERI_SHOWCASE_VIDEO.videoSrc);
  assert.notEqual(HD_SHOWCASE_VIDEO.posterSrc, GALERI_SHOWCASE_VIDEO.posterSrc);
  assert.match(HD_SHOWCASE_VIDEO.videoSrc, /gemini_generated_video_06863728_84d746f5\.mp4$/);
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




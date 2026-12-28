export type DishVisualId =
  | 'hero'
  | 'geprek-mozza'
  | 'geprek-lombok-ijo'
  | 'geprek-pedas-nagih'
  | 'geprek-sambal-matah'
  | 'geprek-ayam-keju'
  | 'geprek-sambal-korek'
  | 'geprek-bakar-madu'
  | 'paket-duo'
  | 'paket-hemat'
  | 'paket-spesial'
  | 'paket-dower'
  | 'paket-pelajar'
  | 'ayam-karage'
  | 'chicken-katsu-geprek'
  | 'dimsum-ayam'
  | 'ayam-keju-bites'
  | 'kulit-tahu-krispi'
  | 'es-teh-manis'
  | 'le-minerale'
  | 'lemon-tea'
  | 'es-jeruk'
  | 'es-milo'
  | 'es-teh-tarik'
  | 'bundling-ayam-utuh'
  | 'kentang-goreng'
  | 'mix-platter'
  | 'alacarte-sayap'
  | 'alacarte-paha-bawah'
  | 'alacarte-paha-atas'
  | 'alacarte-dada';

const SVG_HEADER =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 340" width="480" height="340">';

/**
 * Menghasilkan ilustrasi SVG kuliner realistis yang unik dan berbeda untuk setiap menu.
 * Dipakai langsung oleh UI React serta diekspor ke file assets/menu/menu-*.svg untuk repositori GitHub multi-halaman.
 */
export function getDishSvgMarkup(dishId: string): string {
  switch (dishId) {
    case 'geprek-mozza':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="gm-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#292524"/>
      <stop offset="100%" stop-color="#1C1917"/>
    </linearGradient>
    <radialGradient id="gm-plate" cx="50%" cy="46%" r="54%">
      <stop offset="0%" stop-color="#44403C"/>
      <stop offset="82%" stop-color="#292524"/>
      <stop offset="100%" stop-color="#18181B"/>
    </radialGradient>
    <linearGradient id="gm-crust" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="55%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#92400E"/>
    </linearGradient>
    <linearGradient id="gm-mozza" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#FFFBEB"/>
      <stop offset="55%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#FACC15"/>
    </linearGradient>
    <radialGradient id="gm-glow" cx="55%" cy="45%" r="45%">
      <stop offset="0%" stop-color="#F97316" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#1C1917" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="480" height="340" fill="url(#gm-bg)"/>
  <circle cx="260" cy="160" r="190" fill="url(#gm-glow)"/>
  <!-- Rectangular black slate hotplate -->
  <rect x="64" y="48" width="352" height="244" rx="22" fill="#09090B" opacity="0.55" transform="translate(8,10)"/>
  <rect x="64" y="48" width="352" height="244" rx="22" fill="url(#gm-plate)" stroke="#57534E" stroke-width="3"/>
  <rect x="80" y="64" width="320" height="212" rx="14" fill="none" stroke="#44403C" stroke-width="1.5"/>
  <!-- Parsley & cucumber slices corner -->
  <ellipse cx="122" cy="224" rx="26" ry="17" fill="#15803D"/>
  <ellipse cx="122" cy="224" rx="20" ry="12" fill="#BBF7D0"/>
  <ellipse cx="152" cy="238" rx="24" ry="15" fill="#166534"/>
  <ellipse cx="152" cy="238" rx="18" ry="10.5" fill="#DCFCE7"/>
  <!-- Steamed rice dome top left -->
  <ellipse cx="136" cy="126" rx="46" ry="38" fill="#E7E5E4"/>
  <ellipse cx="134" cy="120" rx="42" ry="32" fill="#FFFFFF"/>
  <circle cx="124" cy="112" r="2.2" fill="#CBD5E1"/>
  <circle cx="144" cy="124" r="2" fill="#CBD5E1"/>
  <!-- Crispy fried chicken breast -->
  <path d="M188 156 C178 112, 226 86, 286 92 C336 96, 376 130, 366 178 C356 218, 304 238, 248 232 C204 226, 192 192, 188 156 Z" fill="#78350F" transform="translate(4,6)"/>
  <path d="M188 156 C178 112, 226 86, 286 92 C336 96, 376 130, 366 178 C356 218, 304 238, 248 232 C204 226, 192 192, 188 156 Z" fill="url(#gm-crust)"/>
  <circle cx="220" cy="196" r="10" fill="#FBBF24" opacity="0.45"/>
  <circle cx="336" cy="144" r="11" fill="#FDE68A" opacity="0.4"/>
  <!-- Red sambal base -->
  <ellipse cx="278" cy="158" rx="64" ry="38" fill="#B91C1C"/>
  <!-- Torched melted mozzarella blanket -->
  <path d="M206 142 C212 106, 264 98, 314 108 C354 116, 368 152, 344 178 C326 196, 308 182, 294 206 C282 224, 266 192, 248 202 C226 212, 200 176, 206 142 Z" fill="url(#gm-mozza)" stroke="#FDE047" stroke-width="2"/>
  <!-- Torch char blisters & chili flakes -->
  <ellipse cx="256" cy="134" rx="16" ry="7.5" fill="#B45309" opacity="0.65" transform="rotate(-12 256 134)"/>
  <ellipse cx="308" cy="146" rx="18" ry="8" fill="#92400E" opacity="0.58" transform="rotate(14 308 146)"/>
  <ellipse cx="278" cy="166" rx="12" ry="5.5" fill="#B45309" opacity="0.52"/>
  <circle cx="242" cy="154" r="3" fill="#DC2626"/>
  <circle cx="292" cy="126" r="2.8" fill="#DC2626"/>
  <circle cx="322" cy="164" r="3" fill="#15803D"/>
  <circle cx="268" cy="148" r="2.2" fill="#FFFFFF" opacity="0.7"/>
</svg>`;

    case 'geprek-lombok-ijo':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="gli-wood" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ECFDF5"/>
      <stop offset="100%" stop-color="#D1FAE5"/>
    </linearGradient>
    <radialGradient id="gli-cobek" cx="50%" cy="46%" r="52%">
      <stop offset="0%" stop-color="#52525B"/>
      <stop offset="78%" stop-color="#3F3F46"/>
      <stop offset="100%" stop-color="#27272A"/>
    </radialGradient>
    <linearGradient id="gli-chicken" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FBBF24"/>
      <stop offset="55%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#92400E"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#gli-wood)"/>
  <!-- Traditional stone mortar (Cobek Batu) -->
  <ellipse cx="238" cy="186" rx="154" ry="108" fill="#18181B" opacity="0.16"/>
  <ellipse cx="230" cy="174" rx="152" ry="104" fill="url(#gli-cobek)" stroke="#18181B" stroke-width="3"/>
  <ellipse cx="230" cy="172" rx="126" ry="82" fill="#3F3F46" stroke="#52525B" stroke-width="2"/>
  <!-- Fresh banana leaf liner inside cobek -->
  <path d="M134 166 C144 124, 210 104, 280 112 C324 118, 344 156, 326 196 C300 232, 186 244, 142 204 Z" fill="#16A34A"/>
  <path d="M144 166 C168 144, 240 130, 322 146" fill="none" stroke="#4ADE80" stroke-width="1.5" opacity="0.6"/>
  <!-- Crispy drumstick + breast -->
  <path d="M168 158 C164 124, 206 106, 254 114 C294 122, 314 158, 294 192 C272 222, 208 224, 178 192 Z" fill="url(#gli-chicken)"/>
  <!-- Crushed green lombok ijo sambal heap -->
  <path d="M196 154 C202 128, 246 120, 286 134 C314 146, 312 184, 278 196 C240 208, 192 186, 196 154 Z" fill="#15803D"/>
  <path d="M208 152 C218 136, 258 134, 282 148 C294 158, 284 180, 256 184 C228 188, 202 170, 208 152 Z" fill="#22C55E" opacity="0.82"/>
  <!-- Coarse crushed green chili pieces & lime leaves -->
  <ellipse cx="232" cy="154" rx="11" ry="5.5" fill="#14532D" transform="rotate(-18 232 154)"/>
  <ellipse cx="268" cy="164" rx="10" ry="5" fill="#166534" transform="rotate(24 268 164)"/>
  <ellipse cx="248" cy="142" rx="12" ry="5" fill="#86EFAC" transform="rotate(-25 248 142)"/>
  <circle cx="242" cy="172" r="4" fill="#FEF08A" opacity="0.8"/>
  <!-- Whole fresh green chili & wooden ulekan resting top-right -->
  <path d="M326 84 L414 140 C424 146, 412 164, 400 156 L318 98 C310 92, 318 78, 326 84 Z" fill="#92400E" stroke="#78350F" stroke-width="2"/>
  <path d="M108 106 Q132 76 164 98" fill="none" stroke="#15803D" stroke-width="9" stroke-linecap="round"/>
  <path d="M126 122 Q156 96 182 122" fill="none" stroke="#22C55E" stroke-width="8" stroke-linecap="round"/>
</svg>`;

    case 'geprek-pedas-nagih':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="gpn-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FEF2F2"/>
      <stop offset="100%" stop-color="#FEE2E2"/>
    </linearGradient>
    <radialGradient id="gpn-plate" cx="50%" cy="46%" r="52%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="85%" stop-color="#FAFAFA"/>
      <stop offset="100%" stop-color="#E4E4E7"/>
    </radialGradient>
    <radialGradient id="gpn-sambal" cx="48%" cy="45%" r="52%">
      <stop offset="0%" stop-color="#EF4444"/>
      <stop offset="65%" stop-color="#DC2626"/>
      <stop offset="100%" stop-color="#991B1B"/>
    </radialGradient>
  </defs>
  <rect width="480" height="340" fill="url(#gpn-bg)"/>
  <!-- Woven bamboo mat pattern lines -->
  <g stroke="#FCA5A5" stroke-width="1" opacity="0.35">
    <line x1="0" y1="60" x2="480" y2="60"/><line x1="0" y1="120" x2="480" y2="120"/>
    <line x1="0" y1="180" x2="480" y2="180"/><line x1="0" y1="240" x2="480" y2="240"/>
  </g>
  <!-- Enamel red-rim Indonesian plate -->
  <ellipse cx="246" cy="182" rx="144" ry="102" fill="#991B1B" opacity="0.14"/>
  <ellipse cx="240" cy="172" rx="142" ry="98" fill="url(#gpn-plate)" stroke="#DC2626" stroke-width="5"/>
  <ellipse cx="240" cy="172" rx="118" ry="78" fill="#FFFFFF" stroke="#FECACA" stroke-width="1.5"/>
  <!-- Cucumber + kemangi leaves -->
  <ellipse cx="148" cy="204" rx="24" ry="15" fill="#16A34A"/>
  <ellipse cx="148" cy="204" rx="18" ry="11" fill="#DCFCE7"/>
  <ellipse cx="176" cy="218" rx="22" ry="13" fill="#15803D"/>
  <ellipse cx="176" cy="218" rx="16" ry="9" fill="#BBF7D0"/>
  <!-- Golden smashed chicken -->
  <path d="M168 144 C156 106, 208 82, 266 90 C316 96, 354 132, 342 178 C332 216, 274 232, 224 222 C182 214, 174 176, 168 144 Z" fill="#B45309"/>
  <path d="M174 142 C166 110, 212 88, 266 96 C312 102, 346 134, 336 174 C326 208, 272 222, 226 212 C188 204, 180 170, 174 142 Z" fill="#F59E0B"/>
  <!-- Fiery glistening sambal bawang layer -->
  <path d="M192 146 C198 112, 256 104, 298 122 C332 136, 326 184, 286 196 C242 208, 186 184, 192 146 Z" fill="url(#gpn-sambal)"/>
  <!-- Chili oil sheen & golden seeds & fried shallots -->
  <circle cx="236" cy="144" r="3" fill="#FEF08A"/>
  <circle cx="268" cy="138" r="2.8" fill="#FEF08A"/>
  <circle cx="282" cy="164" r="3.2" fill="#FEF08A"/>
  <circle cx="250" cy="172" r="2.6" fill="#FEF08A"/>
  <ellipse cx="260" cy="152" rx="9" ry="3.5" fill="#78350F" transform="rotate(24 260 152)"/>
  <ellipse cx="228" cy="162" rx="8" ry="3" fill="#92400E" transform="rotate(-18 228 162)"/>
  <!-- Extra whole red rawit chilies -->
  <path d="M312 198 Q336 216 356 202" fill="none" stroke="#DC2626" stroke-width="6.5" stroke-linecap="round"/>
  <path d="M326 216 Q350 232 368 214" fill="none" stroke="#B91C1C" stroke-width="6" stroke-linecap="round"/>
</svg>`;

    case 'geprek-sambal-matah':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="gsm-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF7ED"/>
      <stop offset="100%" stop-color="#FFEDD5"/>
    </linearGradient>
    <radialGradient id="gsm-bowl" cx="50%" cy="48%" r="52%">
      <stop offset="0%" stop-color="#0F766E"/>
      <stop offset="85%" stop-color="#115E59"/>
      <stop offset="100%" stop-color="#134E4A"/>
    </radialGradient>
  </defs>
  <rect width="480" height="340" fill="url(#gsm-bg)"/>
  <!-- Deep Balinese artisan teal ceramic plate -->
  <ellipse cx="246" cy="180" rx="142" ry="102" fill="#0F172A" opacity="0.14"/>
  <ellipse cx="240" cy="170" rx="140" ry="100" fill="url(#gsm-bowl)" stroke="#F59E0B" stroke-width="2.5"/>
  <ellipse cx="240" cy="170" rx="116" ry="78" fill="#F0FDFA"/>
  <!-- Golden crispy fillet -->
  <path d="M158 148 C154 114, 206 94, 266 100 C316 106, 348 138, 336 178 C324 214, 268 226, 218 216 C176 208, 162 178, 158 148 Z" fill="#D97706"/>
  <path d="M170 144 C172 118, 216 102, 266 108 C306 112, 332 138, 322 168 C312 198, 264 208, 222 198 C184 190, 168 168, 170 144 Z" fill="#FBBF24" opacity="0.72"/>
  <!-- Coconut oil shimmer pool -->
  <ellipse cx="250" cy="154" rx="68" ry="38" fill="#FB923C" opacity="0.28"/>
  <!-- Sliced purple/pink shallots -->
  <g stroke-width="2.5" fill="#FFE4E6">
    <circle cx="218" cy="144" r="11" stroke="#E11D48"/>
    <circle cx="254" cy="136" r="12" stroke="#BE123C"/>
    <circle cx="288" cy="154" r="11" stroke="#E11D48"/>
    <circle cx="246" cy="168" r="10.5" stroke="#FB7185"/>
    <circle cx="274" cy="172" r="9" stroke="#BE123C"/>
  </g>
  <!-- Lemongrass rings, red chili coins, green lime leaves -->
  <circle cx="236" cy="152" r="4.5" fill="#FEF3C7" stroke="#A3E635" stroke-width="2"/>
  <circle cx="268" cy="150" r="4.5" fill="#FEF3C7" stroke="#84CC16" stroke-width="2"/>
  <circle cx="204" cy="160" r="4.2" fill="#DC2626"/>
  <circle cx="298" cy="140" r="4" fill="#DC2626"/>
  <circle cx="262" cy="182" r="4.2" fill="#DC2626"/>
  <ellipse cx="230" cy="178" rx="10" ry="4" fill="#15803D" transform="rotate(-24 230 178)"/>
  <!-- Fresh Jeruk Limau wedge -->
  <g transform="translate(310, 186)">
    <path d="M0 0 A26 26 0 0 0 44 18 Z" fill="#15803D"/>
    <path d="M5 3 A20 20 0 0 0 38 16 Z" fill="#BEF264"/>
  </g>
</svg>`;

    case 'geprek-ayam-keju':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="gak-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FEFCE8"/>
      <stop offset="100%" stop-color="#FEF08A"/>
    </linearGradient>
    <linearGradient id="gak-cheese" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FB923C"/>
      <stop offset="50%" stop-color="#F97316"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#gak-bg)"/>
  <!-- Oval café cream platter -->
  <ellipse cx="246" cy="180" rx="154" ry="96" fill="#B45309" opacity="0.14"/>
  <ellipse cx="240" cy="170" rx="152" ry="92" fill="#FFFFFF" stroke="#FDE047" stroke-width="3"/>
  <ellipse cx="240" cy="170" rx="130" ry="74" fill="#FFFBEB"/>
  <!-- Small ramekin of extra cheese sauce -->
  <circle cx="118" cy="146" r="30" fill="#FFFFFF" stroke="#E4E4E7" stroke-width="2.5"/>
  <circle cx="118" cy="146" r="22" fill="#EA580C"/>
  <circle cx="112" cy="140" r="6" fill="#FBBF24" opacity="0.65"/>
  <!-- Crispy fried chicken -->
  <path d="M174 152 C170 116, 222 92, 286 98 C338 104, 372 138, 358 182 C346 218, 284 228, 230 218 C188 210, 178 182, 174 152 Z" fill="#B45309"/>
  <path d="M180 148 C178 118, 224 98, 284 104 C330 108, 360 138, 348 176 C336 208, 280 216, 232 208 C194 200, 182 174, 180 148 Z" fill="#F59E0B"/>
  <!-- Spicy sambal peek -->
  <ellipse cx="272" cy="154" rx="54" ry="26" fill="#DC2626"/>
  <!-- Glossy cheddar cheese waterfall -->
  <path d="M188 142 C208 112, 268 108, 322 124 C354 134, 350 164, 328 172 C308 180, 294 162, 278 190 C266 210, 248 178, 228 188 C206 198, 178 164, 188 142 Z" fill="url(#gak-cheese)"/>
  <path d="M206 140 C226 122, 278 122, 314 134 C328 140, 318 158, 288 160 C254 162, 212 156, 206 140 Z" fill="#FBBF24" opacity="0.88"/>
  <circle cx="242" cy="144" r="2.8" fill="#15803D"/>
  <circle cx="288" cy="148" r="2.8" fill="#DC2626"/>
  <circle cx="264" cy="134" r="2.5" fill="#15803D"/>
</svg>`;

    case 'paket-duo':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="pd-table" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F5EFE6"/>
      <stop offset="100%" stop-color="#E7DEC8"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#pd-table)"/>
  <!-- Wooden dining tray frame -->
  <rect x="26" y="28" width="428" height="284" rx="18" fill="#92400E" opacity="0.14" transform="translate(4,6)"/>
  <rect x="26" y="28" width="428" height="284" rx="18" fill="#FAF5EE" stroke="#D6C7B2" stroke-width="3"/>
  <!-- Two iced tea glasses top center -->
  <g transform="translate(152, 42)">
    <path d="M6 8 L50 8 L44 82 L12 82 Z" fill="#B45309" stroke="#FFFFFF" stroke-width="2"/>
    <rect x="16" y="18" width="12" height="12" rx="2" fill="#FEF3C7" opacity="0.7"/>
    <line x1="38" y1="-6" x2="26" y2="68" stroke="#15803D" stroke-width="3.5" stroke-linecap="round"/>
  </g>
  <g transform="translate(268, 42)">
    <path d="M6 8 L50 8 L44 82 L12 82 Z" fill="#B45309" stroke="#FFFFFF" stroke-width="2"/>
    <rect x="20" y="20" width="12" height="12" rx="2" fill="#FEF3C7" opacity="0.7"/>
    <line x1="36" y1="-6" x2="28" y2="68" stroke="#DC2626" stroke-width="3.5" stroke-linecap="round"/>
  </g>
  <!-- Plate 1 (Left: Pedas Nagih Merah) -->
  <circle cx="142" cy="204" r="90" fill="#FFFFFF" stroke="#D4D4D8" stroke-width="2.5"/>
  <circle cx="106" cy="212" r="28" fill="#F8FAFC" stroke="#E2E8F0"/>
  <ellipse cx="154" cy="194" rx="46" ry="34" fill="#D97706"/>
  <ellipse cx="162" cy="192" rx="26" ry="16" fill="#DC2626"/>
  <ellipse cx="128" cy="244" rx="14" ry="9" fill="#16A34A"/>
  <!-- Plate 2 (Right: Lombok Ijo) -->
  <circle cx="338" cy="204" r="90" fill="#FFFFFF" stroke="#D4D4D8" stroke-width="2.5"/>
  <circle cx="372" cy="212" r="28" fill="#F8FAFC" stroke="#E2E8F0"/>
  <ellipse cx="326" cy="194" rx="46" ry="34" fill="#D97706"/>
  <ellipse cx="320" cy="192" rx="26" ry="16" fill="#15803D"/>
  <ellipse cx="352" cy="244" rx="14" ry="9" fill="#16A34A"/>
</svg>`;

    case 'paket-hemat':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="ph-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F0FDF4"/>
      <stop offset="100%" stop-color="#DCFCE7"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#ph-bg)"/>
  <!-- Kraft Bento Box (Left-Center) -->
  <rect x="44" y="68" width="268" height="210" rx="18" fill="#92400E" opacity="0.16" transform="translate(6,8)"/>
  <rect x="44" y="68" width="268" height="210" rx="18" fill="#D6A97A" stroke="#B45309" stroke-width="2.5"/>
  <rect x="58" y="82" width="240" height="182" rx="12" fill="#FFFBEB"/>
  <!-- Divider inside bento -->
  <line x1="162" y1="82" x2="162" y2="264" stroke="#E5D3B3" stroke-width="3"/>
  <!-- Steamed Rice + black sesame -->
  <circle cx="110" cy="148" r="42" fill="#F1F5F9"/>
  <circle cx="108" cy="144" r="38" fill="#FFFFFF"/>
  <circle cx="102" cy="138" r="2" fill="#18181B"/>
  <circle cx="116" cy="146" r="2" fill="#18181B"/>
  <ellipse cx="106" cy="222" rx="20" ry="12" fill="#16A34A"/>
  <ellipse cx="106" cy="222" rx="14" ry="8" fill="#DCFCE7"/>
  <!-- Crispy Geprek Chicken + Red Sambal -->
  <ellipse cx="228" cy="164" rx="52" ry="44" fill="#D97706"/>
  <ellipse cx="232" cy="160" rx="32" ry="20" fill="#DC2626"/>
  <circle cx="224" cy="158" r="2.4" fill="#FEF08A"/>
  <circle cx="242" cy="164" r="2.2" fill="#FEF08A"/>
  <!-- Tall Iced Tea Cup (Right) -->
  <g transform="translate(334, 62)">
    <ellipse cx="52" cy="218" rx="44" ry="11" fill="#14532D" opacity="0.18"/>
    <path d="M16 42 L88 42 L78 214 C76 220, 28 220, 26 214 Z" fill="#B45309" stroke="#FFFFFF" stroke-width="2.5"/>
    <ellipse cx="52" cy="42" rx="38" ry="8" fill="#FFFFFF" stroke="#E4E4E7" stroke-width="2"/>
    <line x1="66" y1="4" x2="52" y2="178" stroke="#EA580C" stroke-width="5.5" stroke-linecap="round"/>
  </g>
</svg>`;

    case 'ayam-karage':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="ak-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <radialGradient id="ak-plate" cx="50%" cy="48%" r="54%">
      <stop offset="0%" stop-color="#1E293B"/>
      <stop offset="85%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#020617"/>
    </radialGradient>
  </defs>
  <rect width="480" height="340" fill="url(#ak-bg)"/>
  <!-- Deep navy ceramic Japanese plate -->
  <ellipse cx="230" cy="180" rx="146" ry="102" fill="#0F172A" opacity="0.18"/>
  <ellipse cx="224" cy="170" rx="144" ry="98" fill="url(#ak-plate)" stroke="#334155" stroke-width="3"/>
  <!-- Shredded green cabbage bed -->
  <g stroke="#86EFAC" stroke-width="2.5" fill="none" opacity="0.7">
    <path d="M118 190 Q146 176 172 204"/>
    <path d="M126 204 Q158 190 184 218"/>
    <path d="M138 216 Q168 206 196 226"/>
  </g>
  <!-- 6 Crispy Golden Chicken Karage Bites -->
  <g fill="#D97706" stroke="#92400E" stroke-width="2">
    <ellipse cx="176" cy="144" rx="30" ry="22" transform="rotate(-14 176 144)"/>
    <ellipse cx="238" cy="134" rx="32" ry="23" transform="rotate(12 238 134)"/>
    <ellipse cx="294" cy="154" rx="28" ry="20" transform="rotate(-10 294 154)"/>
    <ellipse cx="196" cy="188" rx="30" ry="22" transform="rotate(8 196 188)"/>
    <ellipse cx="256" cy="184" rx="32" ry="23" transform="rotate(-8 256 184)"/>
    <ellipse cx="304" cy="196" rx="26" ry="19" transform="rotate(20 304 196)"/>
  </g>
  <!-- Crispy highlight glints -->
  <circle cx="172" cy="138" r="6" fill="#FDE68A" opacity="0.45"/>
  <circle cx="234" cy="128" r="7" fill="#FDE68A" opacity="0.45"/>
  <circle cx="254" cy="178" r="7" fill="#FDE68A" opacity="0.4"/>
  <!-- Fresh lemon wedge -->
  <path d="M124 148 A26 26 0 0 0 156 112 Z" fill="#FACC15"/>
  <path d="M130 142 A20 20 0 0 0 152 118 Z" fill="#FEF08A"/>
  <!-- Spicy Mayo & Sambal Dipping Bowl -->
  <circle cx="386" cy="112" r="42" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.5"/>
  <circle cx="386" cy="112" r="31" fill="#EA580C"/>
  <path d="M372 108 Q386 98 398 112" fill="none" stroke="#FEF08A" stroke-width="3" stroke-linecap="round"/>
</svg>`;

    case 'dimsum-ayam':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="da-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFBEB"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
    <radialGradient id="da-steamer" cx="50%" cy="48%" r="52%">
      <stop offset="0%" stop-color="#FEF3C7"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </radialGradient>
  </defs>
  <rect width="480" height="340" fill="url(#da-bg)"/>
  <!-- Rising steam wisps -->
  <g stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.72">
    <path d="M172 64 Q160 44 176 26"/>
    <path d="M236 52 Q248 34 234 16"/>
    <path d="M294 66 Q282 46 298 28"/>
  </g>
  <!-- Bamboo Steamer Basket -->
  <circle cx="216" cy="182" r="126" fill="#78350F" opacity="0.16"/>
  <circle cx="210" cy="174" r="122" fill="#B45309" stroke="#78350F" stroke-width="4"/>
  <circle cx="210" cy="174" r="106" fill="url(#da-steamer)" stroke="#D97706" stroke-width="2.5"/>
  <circle cx="210" cy="174" r="96" fill="#FFFFFF" opacity="0.75"/>
  <!-- 4 Plump Chicken Dimsum Dumplings -->
  <g transform="translate(166, 136)">
    <circle cx="0" cy="0" r="32" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>
    <circle cx="0" cy="-2" r="24" fill="#FEF9C3"/>
    <circle cx="0" cy="-3" r="9" fill="#EA580C"/>
  </g>
  <g transform="translate(252, 136)">
    <circle cx="0" cy="0" r="32" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>
    <circle cx="0" cy="-2" r="24" fill="#FEF9C3"/>
    <circle cx="0" cy="-3" r="9" fill="#EA580C"/>
  </g>
  <g transform="translate(168, 214)">
    <circle cx="0" cy="0" r="32" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>
    <circle cx="0" cy="-2" r="24" fill="#FEF9C3"/>
    <circle cx="0" cy="-3" r="9" fill="#EA580C"/>
  </g>
  <g transform="translate(252, 214)">
    <circle cx="0" cy="0" r="32" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>
    <circle cx="0" cy="-2" r="24" fill="#FEF9C3"/>
    <circle cx="0" cy="-3" r="9" fill="#EA580C"/>
  </g>
  <!-- Porcelain chili oil saucer -->
  <circle cx="386" cy="236" r="44" fill="#FFFFFF" stroke="#D4D4D8" stroke-width="2.5"/>
  <circle cx="386" cy="236" r="31" fill="#DC2626"/>
  <circle cx="378" cy="228" r="3.2" fill="#FEF08A"/>
  <circle cx="394" cy="242" r="3" fill="#FEF08A"/>
</svg>`;

    case 'ayam-keju-bites':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="akb-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF7ED"/>
      <stop offset="100%" stop-color="#FED7AA"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#akb-bg)"/>
  <!-- Street-food kraft boat tray -->
  <polygon points="74,98 406,98 372,258 108,258" fill="#9A3412" opacity="0.16" transform="translate(6,8)"/>
  <polygon points="74,98 406,98 372,258 108,258" fill="#E7C8A0" stroke="#B45309" stroke-width="2.5"/>
  <polygon points="94,112 386,112 356,242 124,242" fill="#FFFFFF"/>
  <!-- Red gingham check accents -->
  <rect x="108" y="218" width="264" height="14" fill="#FCA5A5" opacity="0.45"/>
  <!-- Golden popcorn chicken cubes -->
  <g fill="#D97706" stroke="#92400E" stroke-width="1.8">
    <circle cx="164" cy="156" r="24"/><circle cx="212" cy="144" r="26"/><circle cx="264" cy="148" r="25"/>
    <circle cx="314" cy="160" r="24"/><circle cx="186" cy="196" r="26"/><circle cx="240" cy="194" r="27"/>
    <circle cx="294" cy="198" r="25"/>
  </g>
  <!-- Zigzag melted cheddar & paprika -->
  <path d="M138 164 Q168 122 198 166 T258 160 T322 178" fill="none" stroke="#F97316" stroke-width="11" stroke-linecap="round"/>
  <path d="M148 182 Q182 146 218 184 T288 172 T332 190" fill="none" stroke="#FACC15" stroke-width="6.5" stroke-linecap="round"/>
  <circle cx="214" cy="156" r="2.6" fill="#DC2626"/>
  <circle cx="266" cy="178" r="2.6" fill="#DC2626"/>
  <circle cx="242" cy="144" r="2.4" fill="#15803D"/>
</svg>`;

    case 'kulit-tahu-krispi':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="ktk-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FAFAF9"/>
      <stop offset="100%" stop-color="#E7E5E4"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#ktk-bg)"/>
  <!-- Terracotta rustic rectangular plate -->
  <rect x="64" y="64" width="352" height="214" rx="28" fill="#57534E" opacity="0.18" transform="translate(6,8)"/>
  <rect x="64" y="64" width="352" height="214" rx="28" fill="#C2410C" stroke="#9A3412" stroke-width="3"/>
  <rect x="82" y="82" width="316" height="178" rx="18" fill="#FFFBEB"/>
  <!-- Crispy fried tofu cubes (Left) -->
  <rect x="112" y="114" width="58" height="52" rx="8" fill="#F59E0B" stroke="#B45309" stroke-width="2.5"/>
  <rect x="122" y="124" width="38" height="32" rx="4" fill="#FEF3C7"/>
  <rect x="142" y="164" width="58" height="52" rx="8" fill="#D97706" stroke="#92400E" stroke-width="2.5"/>
  <rect x="152" y="174" width="38" height="32" rx="4" fill="#FEF9C3"/>
  <!-- Crispy curled chicken skin chips (Right) -->
  <path d="M262 114 C298 96, 354 120, 342 152 C328 184, 260 166, 262 114 Z" fill="#B45309" stroke="#78350F" stroke-width="2"/>
  <path d="M276 158 C318 148, 366 178, 346 212 C322 242, 264 214, 276 158 Z" fill="#D97706" stroke="#92400E" stroke-width="2"/>
  <path d="M236 184 C264 176, 304 198, 286 226 C268 248, 224 226, 236 184 Z" fill="#F59E0B"/>
  <!-- Red sambal cup in middle -->
  <circle cx="236" cy="148" r="28" fill="#FFFFFF" stroke="#D4D4D8" stroke-width="2"/>
  <circle cx="236" cy="148" r="21" fill="#DC2626"/>
  <circle cx="231" cy="144" r="2.5" fill="#FEF08A"/>
</svg>`;

    case 'es-teh-manis':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="etm-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFBEB"/>
      <stop offset="100%" stop-color="#FEF3C7"/>
    </linearGradient>
    <linearGradient id="etm-tea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D97706"/>
      <stop offset="50%" stop-color="#B45309"/>
      <stop offset="100%" stop-color="#78350F"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#etm-bg)"/>
  <!-- Coaster & shadow -->
  <ellipse cx="240" cy="290" rx="84" ry="18" fill="#B45309" opacity="0.22"/>
  <ellipse cx="240" cy="284" rx="78" ry="15" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
  <!-- Tall crystal glass -->
  <path d="M168 48 L312 48 L292 276 C290 286, 190 286, 188 276 Z" fill="#FFFFFF" fill-opacity="0.72" stroke="#CBD5E1" stroke-width="3"/>
  <!-- Jasmine tea body -->
  <path d="M176 92 L304 92 L286 270 C284 278, 196 278, 194 270 Z" fill="url(#etm-tea)"/>
  <!-- Ice cubes floating -->
  <rect x="192" y="96" width="34" height="34" rx="6" fill="#FEF9C3" opacity="0.58" transform="rotate(14 209 113)"/>
  <rect x="234" y="88" width="36" height="36" rx="6" fill="#FFFFFF" opacity="0.52" transform="rotate(-10 252 106)"/>
  <rect x="210" y="138" width="32" height="32" rx="6" fill="#FEF3C7" opacity="0.45" transform="rotate(8 226 154)"/>
  <!-- Mint leaf & lemon slice on rim -->
  <circle cx="306" cy="56" r="24" fill="#FACC15" stroke="#FEF08A" stroke-width="3"/>
  <ellipse cx="204" cy="46" rx="18" ry="8" fill="#15803D" transform="rotate(-24 204 46)"/>
  <!-- Green reusable straw -->
  <line x1="274" y1="14" x2="224" y2="250" stroke="#15803D" stroke-width="7" stroke-linecap="round"/>
  <!-- Glass shine highlight -->
  <line x1="184" y1="68" x2="198" y2="256" stroke="#FFFFFF" stroke-width="4" opacity="0.45" stroke-linecap="round"/>
</svg>`;

    case 'le-minerale':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="lm-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EFF6FF"/>
      <stop offset="100%" stop-color="#DBEAFE"/>
    </linearGradient>
    <linearGradient id="lm-bottle" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#93C5FD"/>
      <stop offset="45%" stop-color="#F8FAFC"/>
      <stop offset="100%" stop-color="#60A5FA"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#lm-bg)"/>
  <ellipse cx="194" cy="288" rx="62" ry="14" fill="#1D4ED8" opacity="0.14"/>
  <ellipse cx="312" cy="288" rx="48" ry="12" fill="#1D4ED8" opacity="0.14"/>
  <!-- Le Minerale 600ml Bottle -->
  <g transform="translate(148, 34)">
    <rect x="28" y="4" width="34" height="16" rx="4" fill="#1D4ED8"/>
    <path d="M28 20 L62 20 L78 58 L78 242 C78 250, 12 250, 12 242 L12 58 Z" fill="url(#lm-bottle)" stroke="#3B82F6" stroke-width="2.5"/>
    <rect x="13" y="106" width="64" height="62" fill="#1E40AF" opacity="0.92"/>
    <rect x="22" y="124" width="46" height="8" rx="3" fill="#FFFFFF" opacity="0.96"/>
    <rect x="26" y="138" width="38" height="5" rx="2" fill="#93C5FD"/>
    <circle cx="24" cy="78" r="2.5" fill="#FFFFFF"/>
    <circle cx="66" cy="186" r="3" fill="#FFFFFF"/>
    <circle cx="32" cy="212" r="2.2" fill="#FFFFFF"/>
  </g>
  <!-- Chilled Glass with Ice -->
  <g transform="translate(268, 152)">
    <path d="M8 8 L80 8 L70 128 C68 134, 20 134, 18 128 Z" fill="#FFFFFF" fill-opacity="0.85" stroke="#94A3B8" stroke-width="2.5"/>
    <path d="M12 36 L76 36 L68 122 C66 126, 22 126, 20 122 Z" fill="#93C5FD" opacity="0.58"/>
    <rect x="24" y="42" width="18" height="18" rx="4" fill="#FFFFFF" opacity="0.72" transform="rotate(10 33 51)"/>
    <rect x="46" y="46" width="18" height="18" rx="4" fill="#FFFFFF" opacity="0.68" transform="rotate(-12 55 55)"/>
  </g>
</svg>`;

    case 'lemon-tea':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="lt-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FEFCE8"/>
      <stop offset="100%" stop-color="#FEF08A"/>
    </linearGradient>
    <linearGradient id="lt-tea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="60%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#92400E"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#lt-bg)"/>
  <ellipse cx="240" cy="292" rx="82" ry="16" fill="#CA8A04" opacity="0.22"/>
  <path d="M170 50 L310 50 L290 276 C288 286, 192 286, 190 276 Z" fill="#FFFFFF" fill-opacity="0.76" stroke="#CBD5E1" stroke-width="3"/>
  <path d="M178 96 L302 96 L284 270 C282 278, 198 278, 196 270 Z" fill="url(#lt-tea)"/>
  <!-- Floating Lemon Wheels -->
  <circle cx="218" cy="158" r="28" fill="#FACC15" stroke="#FEF9C3" stroke-width="4"/>
  <circle cx="218" cy="158" r="18" fill="#FEF08A"/>
  <circle cx="264" cy="210" r="24" fill="#EAB308" stroke="#FEF9C3" stroke-width="3.5"/>
  <!-- Ice cubes & Mint -->
  <rect x="196" y="96" width="32" height="32" rx="6" fill="#FFFFFF" opacity="0.58" transform="rotate(14 212 112)"/>
  <rect x="242" y="102" width="32" height="32" rx="6" fill="#FEF9C3" opacity="0.56" transform="rotate(-10 258 118)"/>
  <circle cx="304" cy="58" r="26" fill="#FACC15" stroke="#FEF9C3" stroke-width="4"/>
  <ellipse cx="204" cy="54" rx="20" ry="9" fill="#16A34A" transform="rotate(-20 204 54)"/>
  <line x1="272" y1="14" x2="224" y2="246" stroke="#EA580C" stroke-width="7" stroke-linecap="round"/>
</svg>`;

    case 'es-jeruk':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="ej-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF7ED"/>
      <stop offset="100%" stop-color="#FFEDD5"/>
    </linearGradient>
    <linearGradient id="ej-juice" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FB923C"/>
      <stop offset="55%" stop-color="#F97316"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#ej-bg)"/>
  <ellipse cx="240" cy="292" rx="84" ry="16" fill="#EA580C" opacity="0.22"/>
  <path d="M166 56 L314 56 L292 276 C290 286, 190 286, 188 276 Z" fill="#FFFFFF" fill-opacity="0.78" stroke="#CBD5E1" stroke-width="3"/>
  <path d="M174 96 L306 96 L286 270 C284 278, 196 278, 194 270 Z" fill="url(#ej-juice)"/>
  <!-- Fresh Orange Garnish & Halved Orange -->
  <circle cx="336" cy="244" r="38" fill="#F97316" stroke="#EA580C" stroke-width="3"/>
  <circle cx="336" cy="244" r="28" fill="#FDBA74"/>
  <circle cx="308" cy="64" r="26" fill="#FB923C" stroke="#FFEDD5" stroke-width="4"/>
  <!-- Ice cubes -->
  <rect x="194" y="100" width="34" height="34" rx="6" fill="#FFFFFF" opacity="0.54" transform="rotate(12 211 117)"/>
  <rect x="242" y="108" width="32" height="32" rx="6" fill="#FFEDD5" opacity="0.58" transform="rotate(-12 258 124)"/>
  <line x1="214" y1="16" x2="254" y2="250" stroke="#16A34A" stroke-width="7" stroke-linecap="round"/>
</svg>`;

    case 'es-milo':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="em-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ECFDF5"/>
      <stop offset="100%" stop-color="#D1FAE5"/>
    </linearGradient>
    <linearGradient id="em-choco" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#92400E"/>
      <stop offset="55%" stop-color="#78350F"/>
      <stop offset="100%" stop-color="#451A03"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#em-bg)"/>
  <ellipse cx="240" cy="292" rx="82" ry="16" fill="#15803D" opacity="0.18"/>
  <path d="M168 54 L312 54 L292 276 C290 286, 190 286, 188 276 Z" fill="#FFFFFF" fill-opacity="0.82" stroke="#CBD5E1" stroke-width="3"/>
  <path d="M176 92 L304 92 L286 270 C284 278, 196 278, 194 270 Z" fill="url(#em-choco)"/>
  <!-- Milk swirl ribbons -->
  <path d="M192 150 Q240 128 286 168" fill="none" stroke="#FEF3C7" stroke-width="10" stroke-linecap="round" opacity="0.55"/>
  <path d="M198 202 Q240 184 282 214" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="0.45"/>
  <!-- Cocoa malt powder mound on top -->
  <ellipse cx="240" cy="92" rx="62" ry="16" fill="#B45309"/>
  <ellipse cx="240" cy="86" rx="46" ry="12" fill="#78350F"/>
  <line x1="274" y1="14" x2="226" y2="248" stroke="#16A34A" stroke-width="7" stroke-linecap="round"/>
</svg>`;

    case 'es-teh-tarik':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="ett-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FAF7F2"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
    <linearGradient id="ett-milk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="60%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#B45309"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#ett-bg)"/>
  <ellipse cx="240" cy="292" rx="82" ry="16" fill="#92400E" opacity="0.2"/>
  <path d="M168 52 L312 52 L292 276 C290 286, 190 286, 188 276 Z" fill="#FFFFFF" fill-opacity="0.8" stroke="#CBD5E1" stroke-width="3"/>
  <path d="M176 98 L304 98 L286 270 C284 278, 196 278, 194 270 Z" fill="url(#ett-milk)"/>
  <!-- Creamy Teh Tarik Foam -->
  <ellipse cx="240" cy="96" rx="62" ry="18" fill="#FEF3C7"/>
  <circle cx="212" cy="92" r="14" fill="#FFFFFF" opacity="0.9"/>
  <circle cx="240" cy="88" r="16" fill="#FFFFFF" opacity="0.95"/>
  <circle cx="268" cy="93" r="13" fill="#FFFFFF" opacity="0.88"/>
  <!-- Ice cubes beneath foam -->
  <rect x="200" y="118" width="32" height="32" rx="6" fill="#FFFBEB" opacity="0.48" transform="rotate(10 216 134)"/>
  <rect x="242" y="128" width="30" height="30" rx="6" fill="#FFFBEB" opacity="0.45" transform="rotate(-10 257 143)"/>
  <line x1="274" y1="14" x2="224" y2="248" stroke="#78350F" stroke-width="7" stroke-linecap="round"/>
</svg>`;

    case 'geprek-sambal-korek':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="gsk-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFBEB"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#gsk-bg)"/>
  <ellipse cx="240" cy="180" rx="146" ry="102" fill="#92400E" opacity="0.14"/>
  <ellipse cx="240" cy="170" rx="142" ry="98" fill="#44403C" stroke="#292524" stroke-width="3"/>
  <ellipse cx="240" cy="170" rx="118" ry="78" fill="#292524"/>
  <path d="M162 150 C160 116, 212 96, 272 104 C322 110, 348 144, 336 182 C324 214, 268 224, 216 214 C176 206, 164 176, 162 150 Z" fill="#D97706"/>
  <ellipse cx="254" cy="158" rx="60" ry="30" fill="#DC2626"/>
  <ellipse cx="236" cy="150" rx="14" ry="8" fill="#FEF3C7" opacity="0.9"/>
  <ellipse cx="272" cy="166" rx="12" ry="7" fill="#FEF9C3" opacity="0.88"/>
  <circle cx="248" cy="164" r="3" fill="#FEF08A"/>
  <circle cx="268" cy="148" r="2.8" fill="#FEF08A"/>
</svg>`;

    case 'geprek-bakar-madu':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="gbm-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF7ED"/>
      <stop offset="100%" stop-color="#FDBA74"/>
    </linearGradient>
    <linearGradient id="gbm-glaze" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EA580C"/>
      <stop offset="55%" stop-color="#9A3412"/>
      <stop offset="100%" stop-color="#451A03"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#gbm-bg)"/>
  <rect x="68" y="54" width="344" height="232" rx="22" fill="#FFFFFF" stroke="#E8DFD1" stroke-width="3"/>
  <ellipse cx="144" cy="168" rx="46" ry="36" fill="#F1F5F9"/>
  <ellipse cx="142" cy="162" rx="40" ry="30" fill="#FFFFFF"/>
  <path d="M198 148 C194 114, 246 96, 304 104 C350 110, 374 146, 360 186 C346 218, 294 228, 246 218 C208 210, 200 176, 198 148 Z" fill="url(#gbm-glaze)"/>
  <path d="M232 132 L336 168" stroke="#1C1917" stroke-width="5" stroke-linecap="round" opacity="0.55"/>
  <path d="M222 158 L326 194" stroke="#1C1917" stroke-width="5" stroke-linecap="round" opacity="0.55"/>
  <circle cx="272" cy="148" r="3" fill="#FEF08A"/>
  <circle cx="294" cy="166" r="3" fill="#FEF08A"/>
  <circle cx="256" cy="176" r="3" fill="#FFFFFF" opacity="0.8"/>
</svg>`;

    case 'paket-spesial':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="ps-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FAF7F2"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#ps-bg)"/>
  <rect x="34" y="42" width="290" height="256" rx="20" fill="#FFFFFF" stroke="#D97706" stroke-width="3"/>
  <circle cx="118" cy="128" r="46" fill="#F8FAFC" stroke="#E2E8F0"/>
  <ellipse cx="228" cy="134" rx="64" ry="44" fill="#D97706"/>
  <ellipse cx="232" cy="132" rx="34" ry="20" fill="#DC2626"/>
  <ellipse cx="128" cy="232" rx="48" ry="30" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>
  <ellipse cx="242" cy="236" rx="44" ry="26" fill="#92400E"/>
  <g transform="translate(342, 62)">
    <path d="M16 42 L88 42 L78 214 C76 220, 28 220, 26 214 Z" fill="#B45309" stroke="#FFFFFF" stroke-width="2.5"/>
    <line x1="66" y1="4" x2="52" y2="178" stroke="#16A34A" stroke-width="5.5" stroke-linecap="round"/>
  </g>
</svg>`;

    case 'paket-dower':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="pdw-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FEF2F2"/>
      <stop offset="100%" stop-color="#FECACA"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#pdw-bg)"/>
  <ellipse cx="206" cy="176" rx="144" ry="102" fill="#FFFFFF" stroke="#C81E1E" stroke-width="4"/>
  <ellipse cx="132" cy="168" rx="40" ry="32" fill="#F8FAFC"/>
  <ellipse cx="238" cy="164" rx="66" ry="44" fill="#D97706"/>
  <ellipse cx="238" cy="164" rx="56" ry="34" fill="#B91C1C"/>
  <rect x="148" y="216" width="44" height="34" rx="6" fill="#F59E0B"/>
  <circle cx="234" cy="156" r="3" fill="#FEF08A"/>
  <circle cx="256" cy="172" r="3" fill="#FEF08A"/>
  <g transform="translate(348, 70)">
    <path d="M14 38 L82 38 L72 204 C70 210, 26 210, 24 204 Z" fill="#B45309" stroke="#FFFFFF" stroke-width="2.5"/>
    <line x1="60" y1="4" x2="48" y2="170" stroke="#EA580C" stroke-width="5.5" stroke-linecap="round"/>
  </g>
</svg>`;

    case 'paket-pelajar':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="pp-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ECFDF5"/>
      <stop offset="100%" stop-color="#FEF3C7"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#pp-bg)"/>
  <rect x="64" y="64" width="352" height="212" rx="18" fill="#E7C8A0" stroke="#B45309" stroke-width="3"/>
  <rect x="78" y="78" width="324" height="184" rx="12" fill="#FFFBEB"/>
  <ellipse cx="152" cy="168" rx="50" ry="42" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
  <path d="M236 144 C252 112, 316 108, 344 134 C368 158, 342 198, 294 214 C252 226, 224 182, 236 144 Z" fill="#D97706"/>
  <ellipse cx="288" cy="156" rx="34" ry="20" fill="#DC2626"/>
  <ellipse cx="164" cy="226" rx="22" ry="12" fill="#16A34A"/>
  <rect x="308" y="210" width="74" height="36" rx="6" fill="#166534"/>
  <rect x="316" y="220" width="26" height="16" rx="3" fill="#FEF08A"/>
</svg>`;

    case 'chicken-katsu-geprek':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="ckg-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFBEB"/>
      <stop offset="100%" stop-color="#FED7AA"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#ckg-bg)"/>
  <ellipse cx="240" cy="176" rx="152" ry="98" fill="#FFFFFF" stroke="#E8DFD1" stroke-width="3"/>
  <g fill="#D97706" stroke="#92400E" stroke-width="2">
    <rect x="148" y="114" width="38" height="114" rx="12" transform="rotate(-8 167 171)"/>
    <rect x="192" y="110" width="38" height="118" rx="12" transform="rotate(-4 211 169)"/>
    <rect x="236" y="110" width="38" height="118" rx="12"/>
    <rect x="280" y="114" width="38" height="114" rx="12" transform="rotate(6 299 171)"/>
  </g>
  <ellipse cx="234" cy="168" rx="74" ry="26" fill="#DC2626" opacity="0.92"/>
  <circle cx="212" cy="166" r="3" fill="#FEF08A"/>
  <circle cx="246" cy="172" r="3" fill="#FEF08A"/>
  <circle cx="268" cy="162" r="3" fill="#15803D"/>
</svg>`;

    case 'es-kopi-gula-aren':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="ekm-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFBEB"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
    <linearGradient id="ekm-drink" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3E2723"/>
      <stop offset="45%" stop-color="#C68B59"/>
      <stop offset="82%" stop-color="#F5EBE0"/>
      <stop offset="100%" stop-color="#78350F"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#ekm-bg)"/>
  <ellipse cx="240" cy="296" rx="74" ry="14" fill="#92400E" opacity="0.16"/>
  <path d="M180 62 L300 62 L284 282 C282 292, 198 292, 196 282 Z" fill="url(#ekm-drink)" stroke="#FFFFFF" stroke-width="4"/>
  <rect x="206" y="76" width="28" height="28" rx="6" fill="#FFFFFF" opacity="0.55" transform="rotate(-12 220 90)"/>
  <rect x="242" y="84" width="24" height="24" rx="5" fill="#FFFFFF" opacity="0.45" transform="rotate(14 254 96)"/>
  <line x1="272" y1="22" x2="236" y2="230" stroke="#78350F" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="144" cy="276" rx="10" ry="6.5" fill="#451A03" transform="rotate(-20 144 276)"/>
  <ellipse cx="164" cy="288" rx="9" ry="6" fill="#5C2D16" transform="rotate(15 164 288)"/>
</svg>`;

    case 'telur-dadar-geprek':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="tdg-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FEFCE8"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#tdg-bg)"/>
  <ellipse cx="240" cy="176" rx="146" ry="98" fill="#FFFFFF" stroke="#E8DFD1" stroke-width="3"/>
  <ellipse cx="238" cy="172" rx="108" ry="74" fill="#D97706"/>
  <ellipse cx="238" cy="170" rx="96" ry="64" fill="#FACC15"/>
  <ellipse cx="240" cy="166" rx="56" ry="28" fill="#DC2626"/>
  <circle cx="222" cy="160" r="3" fill="#FEF08A"/>
  <circle cx="258" cy="168" r="3" fill="#FEF08A"/>
  <ellipse cx="152" cy="212" rx="22" ry="13" fill="#16A34A"/>
  <ellipse cx="152" cy="212" rx="15" ry="9" fill="#DCFCE7"/>
</svg>`;

    case 'mie-goreng-geprek':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="mgg-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFF7ED"/>
      <stop offset="100%" stop-color="#FED7AA"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#mgg-bg)"/>
  <ellipse cx="240" cy="176" rx="152" ry="102" fill="#292524" stroke="#E8DFD1" stroke-width="3"/>
  <ellipse cx="236" cy="176" rx="116" ry="74" fill="#B45309"/>
  <path d="M148 164 Q192 138 236 164 T324 164" fill="none" stroke="#FDE68A" stroke-width="6" stroke-linecap="round"/>
  <path d="M154 184 Q198 158 242 184 T318 184" fill="none" stroke="#FCD34D" stroke-width="6" stroke-linecap="round"/>
  <path d="M168 202 Q210 178 252 202 T304 202" fill="none" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="220" cy="152" rx="54" ry="30" fill="#D97706"/>
  <ellipse cx="220" cy="150" rx="34" ry="18" fill="#DC2626"/>
  <circle cx="308" cy="182" r="32" fill="#FFFFFF"/>
  <circle cx="308" cy="182" r="14" fill="#F59E0B"/>
</svg>`;

    case 'es-seger-mbok-sri':
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="esm-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ECFDF5"/>
      <stop offset="100%" stop-color="#A7F3D0"/>
    </linearGradient>
    <linearGradient id="esm-drink" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#86EFAC"/>
      <stop offset="55%" stop-color="#22C55E"/>
      <stop offset="100%" stop-color="#15803D"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#esm-bg)"/>
  <ellipse cx="240" cy="296" rx="74" ry="14" fill="#166534" opacity="0.16"/>
  <path d="M178 60 L302 60 L284 282 C282 292, 198 292, 196 282 Z" fill="url(#esm-drink)" stroke="#FFFFFF" stroke-width="4"/>
  <rect x="206" y="138" width="22" height="22" rx="4" fill="#ECFDF5" opacity="0.88" transform="rotate(8 217 149)"/>
  <rect x="242" y="164" width="20" height="20" rx="4" fill="#ECFDF5" opacity="0.88" transform="rotate(-10 252 174)"/>
  <circle cx="218" cy="108" r="3.5" fill="#1E293B"/>
  <circle cx="236" cy="118" r="3.5" fill="#1E293B"/>
  <circle cx="256" cy="104" r="3.5" fill="#1E293B"/>
  <circle cx="226" cy="204" r="3.5" fill="#1E293B"/>
  <circle cx="252" cy="216" r="3.5" fill="#1E293B"/>
  <circle cx="294" cy="64" r="24" fill="#15803D"/>
  <circle cx="294" cy="64" r="18" fill="#BEF264"/>
  <line x1="264" y1="20" x2="236" y2="232" stroke="#D97706" stroke-width="6.5" stroke-linecap="round"/>
</svg>`;

    case 'bundling-ayam-utuh':
      return `${SVG_HEADER}
  <rect width="480" height="340" fill="#FAF7F2"/>
  <ellipse cx="240" cy="180" rx="168" ry="102" fill="#E8DFD1"/>
  <ellipse cx="240" cy="172" rx="160" ry="96" fill="#FFFFFF" stroke="#D6CCC2" stroke-width="3"/>
  <ellipse cx="204" cy="166" rx="68" ry="44" fill="#D97706"/>
  <ellipse cx="282" cy="176" rx="60" ry="40" fill="#B45309"/>
  <ellipse cx="240" cy="158" rx="54" ry="28" fill="#DC2626"/>
  <circle cx="118" cy="108" r="26" fill="#FFFFFF" stroke="#166534" stroke-width="3"/>
  <circle cx="362" cy="108" r="26" fill="#FFFFFF" stroke="#166534" stroke-width="3"/>
  <circle cx="118" cy="244" r="26" fill="#FFFFFF" stroke="#166534" stroke-width="3"/>
  <circle cx="362" cy="244" r="26" fill="#FFFFFF" stroke="#166534" stroke-width="3"/>
</svg>`;

    case 'kentang-goreng':
      return `${SVG_HEADER}
  <rect width="480" height="340" fill="#FEF7EC"/>
  <ellipse cx="220" cy="212" rx="116" ry="72" fill="#FFFFFF" stroke="#D6CCC2" stroke-width="3"/>
  <rect x="164" y="110" width="16" height="106" rx="6" fill="#F59E0B" transform="rotate(-14 172 163)"/>
  <rect x="194" y="96" width="16" height="118" rx="6" fill="#FBBF24" transform="rotate(-4 202 155)"/>
  <rect x="224" y="102" width="16" height="112" rx="6" fill="#D97706" transform="rotate(8 232 158)"/>
  <rect x="256" y="116" width="16" height="98" rx="6" fill="#F59E0B" transform="rotate(18 264 165)"/>
  <circle cx="372" cy="222" r="32" fill="#DC2626" stroke="#FFFFFF" stroke-width="4"/>
  <circle cx="372" cy="144" r="30" fill="#FACC15" stroke="#FFFFFF" stroke-width="4"/>
</svg>`;

    case 'mix-platter':
      return `${SVG_HEADER}
  <rect width="480" height="340" fill="#F8F3EC"/>
  <rect x="52" y="64" width="376" height="214" rx="22" fill="#92400E" stroke="#78350F" stroke-width="4"/>
  <rect x="74" y="88" width="106" height="162" rx="14" fill="#FBBF24"/>
  <circle cx="242" cy="134" r="40" fill="#D97706"/>
  <circle cx="242" cy="214" r="34" fill="#FDE68A" stroke="#F59E0B" stroke-width="3"/>
  <rect x="304" y="92" width="96" height="72" rx="12" fill="#B45309"/>
  <circle cx="332" cy="212" r="24" fill="#DC2626"/>
  <circle cx="384" cy="212" r="24" fill="#FACC15"/>
</svg>`;

    case 'alacarte-sayap':
      return `${SVG_HEADER}
  <rect width="480" height="340" fill="#FAF5EC"/>
  <ellipse cx="240" cy="186" rx="146" ry="96" fill="#E8DFD1"/>
  <ellipse cx="240" cy="178" rx="138" ry="88" fill="#FFFFFF" stroke="#D6CCC2" stroke-width="3"/>
  <path d="M136 188 C148 134, 218 112, 272 132 C310 146, 314 196, 268 206 C230 214, 184 234, 146 218 Z" fill="#D97706"/>
  <path d="M150 186 C166 146, 218 128, 262 144 C290 154, 290 188, 256 196 C222 204, 182 218, 154 206 Z" fill="#F59E0B"/>
  <circle cx="318" cy="210" r="28" fill="#991B1B" stroke="#FFFFFF" stroke-width="4"/>
  <ellipse cx="332" cy="144" rx="20" ry="14" fill="#BBF7D0" stroke="#166534" stroke-width="2.5"/>
</svg>`;

    case 'alacarte-paha-bawah':
      return `${SVG_HEADER}
  <rect width="480" height="340" fill="#FBF6EE"/>
  <ellipse cx="240" cy="186" rx="148" ry="96" fill="#E5DCCF"/>
  <ellipse cx="240" cy="178" rx="140" ry="88" fill="#FFFDF9" stroke="#D6CCC2" stroke-width="3"/>
  <path d="M130 162 C136 116, 206 112, 246 148 L318 190 C338 198, 330 226, 306 218 L234 186 C188 220, 124 206, 130 162 Z" fill="#B45309"/>
  <circle cx="182" cy="164" r="46" fill="#D97706"/>
  <circle cx="322" cy="146" r="30" fill="#DC2626" stroke="#FFFFFF" stroke-width="4"/>
  <ellipse cx="146" cy="222" rx="18" ry="10" fill="#22C55E"/>
</svg>`;

    case 'alacarte-paha-atas':
      return `${SVG_HEADER}
  <rect width="480" height="340" fill="#F9F4EA"/>
  <ellipse cx="240" cy="188" rx="150" ry="98" fill="#E3DACB"/>
  <ellipse cx="240" cy="178" rx="142" ry="90" fill="#FFFFFF" stroke="#CFC4B4" stroke-width="3"/>
  <ellipse cx="244" cy="174" rx="76" ry="52" fill="#B45309"/>
  <ellipse cx="238" cy="166" rx="64" ry="42" fill="#EA580C" opacity="0.55"/>
  <ellipse cx="244" cy="174" rx="46" ry="28" fill="#F59E0B"/>
  <circle cx="142" cy="168" r="30" fill="#B91C1C" stroke="#FFFFFF" stroke-width="4"/>
  <ellipse cx="332" cy="204" rx="22" ry="14" fill="#DCFCE7" stroke="#15803D" stroke-width="2.5"/>
</svg>`;

    case 'alacarte-dada':
      return `${SVG_HEADER}
  <rect width="480" height="340" fill="#FAF6EF"/>
  <ellipse cx="240" cy="186" rx="152" ry="98" fill="#E7DED0"/>
  <ellipse cx="240" cy="178" rx="144" ry="90" fill="#FFFFFF" stroke="#D6CCC2" stroke-width="3"/>
  <path d="M126 176 C128 118, 206 102, 268 124 C306 138, 304 210, 242 222 C178 234, 124 214, 126 176 Z" fill="#92400E"/>
  <path d="M138 172 C142 128, 206 114, 256 132 C288 144, 286 198, 236 208 C182 218, 136 202, 138 172 Z" fill="#F59E0B"/>
  <circle cx="332" cy="144" r="28" fill="#B91C1C" stroke="#FFFFFF" stroke-width="4"/>
  <path d="M312 204 A26 26 0 0 0 356 220 Z" fill="#15803D"/>
  <path d="M318 206 A20 20 0 0 0 348 218 Z" fill="#BEF264"/>
</svg>`;

    default:
      // 'hero' feast spread
      return `${SVG_HEADER}
  <defs>
    <linearGradient id="hr-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FAF7F2"/>
      <stop offset="100%" stop-color="#EFE8DC"/>
    </linearGradient>
    <linearGradient id="hr-crust" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FBBF24"/>
      <stop offset="60%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#92400E"/>
    </linearGradient>
  </defs>
  <rect width="480" height="340" fill="url(#hr-bg)"/>
  <path d="M0 232 L480 202 L480 340 L0 340 Z" fill="#E5DEC9"/>
  <!-- Tall iced tea -->
  <g transform="translate(352, 34)">
    <ellipse cx="42" cy="144" rx="34" ry="9" fill="#C7BEA8"/>
    <path d="M14 20 L70 20 L62 138 C60 144, 24 144, 22 138 Z" fill="#B45309" stroke="#FFFFFF" stroke-width="2.5"/>
    <rect x="24" y="42" width="16" height="16" rx="3" fill="#FEF3C7" opacity="0.65" transform="rotate(10 32 50)"/>
    <line x1="54" y1="-2" x2="36" y2="112" stroke="#15803D" stroke-width="4.5" stroke-linecap="round"/>
  </g>
  <!-- Main feast plate -->
  <ellipse cx="222" cy="196" rx="154" ry="104" fill="#C7BEA8"/>
  <ellipse cx="216" cy="186" rx="152" ry="100" fill="#FFFFFF" stroke="#D4D4D8" stroke-width="3"/>
  <ellipse cx="216" cy="186" rx="126" ry="80" fill="#FAFAFA" stroke="#E4E4E7" stroke-width="1.5"/>
  <!-- Rice mound -->
  <ellipse cx="144" cy="192" rx="44" ry="34" fill="#F1F5F9"/>
  <ellipse cx="142" cy="186" rx="40" ry="30" fill="#FFFFFF"/>
  <!-- Cucumber & Kemangi -->
  <ellipse cx="164" cy="232" rx="22" ry="13" fill="#16A34A"/>
  <ellipse cx="164" cy="232" rx="16" ry="9" fill="#DCFCE7"/>
  <!-- Crispy fried chicken -->
  <path d="M188 158 C182 122, 228 98, 280 106 C324 112, 356 144, 346 184 C336 218, 286 232, 236 224 C198 216, 192 186, 188 158 Z" fill="url(#hr-crust)"/>
  <!-- Fresh red sambal -->
  <ellipse cx="268" cy="162" rx="54" ry="30" fill="#DC2626"/>
  <circle cx="252" cy="158" r="3" fill="#FEF08A"/>
  <circle cx="278" cy="166" r="2.8" fill="#FEF08A"/>
  <!-- Side cobek sambal -->
  <g transform="translate(26, 26)">
    <ellipse cx="48" cy="44" rx="42" ry="22" fill="#44403C"/>
    <ellipse cx="48" cy="40" rx="34" ry="16" fill="#292524"/>
    <ellipse cx="48" cy="40" rx="22" ry="10" fill="#EA580C"/>
  </g>
</svg>`;
  }
}

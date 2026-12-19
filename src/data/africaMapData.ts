// Stylized, geographically accurate vector silhouettes of Africa & neighboring regions
// Coordinate system: viewBox="0 0 700 620"
// Equator (0°): y = 310
// Tropic of Cancer (23.5°N): y = 178
// Tropic of Capricorn (23.5°S): y = 442

export const AFRICA_VIEWBOX = '0 0 700 620';

export const AFRICA_CONTINENT_PATH =
  'M 218 82 ' +
  'L 246 76 L 274 72 L 298 69 L 315 76 L 323 94 L 336 96 L 352 104 ' +
  'L 372 102 L 385 110 L 404 106 L 424 114 L 444 108 L 456 116 L 463 136 ' +
  'L 474 162 L 494 196 L 512 222 L 526 244 L 548 248 L 570 238 L 579 252 ' +
  'L 562 284 L 538 318 L 518 352 L 510 388 L 490 422 L 486 452 L 470 478 ' +
  'L 454 508 L 430 534 L 404 548 L 386 544 L 372 532 L 362 508 L 354 476 ' +
  'L 344 436 L 334 396 L 326 356 L 314 322 L 302 292 L 282 280 L 254 282 ' +
  'L 228 286 L 204 276 L 182 260 L 166 238 L 154 214 L 150 186 L 162 162 ' +
  'L 178 134 L 194 110 L 210 92 Z';

export const MADAGASCAR_PATH =
  'M 526 426 L 538 408 L 548 416 L 546 446 L 534 484 L 520 506 L 508 498 L 512 466 Z';

// Neighboring regions (shown muted in atlas & highlighted in Station 1)
export const EUROPE_PATH =
  'M 140 0 L 420 0 L 428 42 L 404 62 L 378 66 L 360 54 L 348 64 L 332 60 ' +
  'L 318 46 L 296 42 L 282 54 L 266 52 L 252 62 L 234 56 L 212 64 L 192 58 L 168 42 L 146 28 Z';

export const ARABIA_ASIA_PATH =
  'M 420 0 L 700 0 L 700 228 L 642 232 L 604 218 L 568 206 L 536 226 ' +
  'L 516 208 L 494 176 L 474 142 L 460 112 L 456 96 L 446 72 L 432 48 L 428 42 Z';

export const EQUATOR_Y = 310;
export const TROPIC_CANCER_Y = 178;
export const TROPIC_CAPRICORN_Y = 442;

// Relief elevation polygons clipped inside Africa (Station 2)
export const RELIEF_FEATURES = [
  {
    id: 'atlas',
    name: 'Dãy núi Át-lát',
    type: 'Dãy núi trẻ',
    shortHint: 'Phía tây bắc châu Phi, ven Địa Trung Hải',
    x: 242,
    y: 96,
    path: 'M 192 108 Q 232 82 296 80 Q 302 92 272 106 Q 222 114 196 120 Z',
    fill: '#8C4B2B',
  },
  {
    id: 'chad_basin',
    name: 'Bồn địa Sát',
    type: 'Bồn địa',
    shortHint: 'Trung tâm Bắc Phi, trũng thấp giữa vùng hoang mạc - xa-van',
    x: 344,
    y: 222,
    path: 'M 304 198 Q 346 184 388 200 Q 396 234 368 256 Q 320 260 298 232 Z',
    fill: '#C9B37E',
  },
  {
    id: 'congo_basin',
    name: 'Bồn địa Công-gô',
    type: 'Bồn địa',
    shortHint: 'Vùng Xích đạo Trung Phi, lưu vực sông Công-gô',
    x: 382,
    y: 332,
    path: 'M 332 298 Q 382 280 426 306 Q 436 352 406 382 Q 352 384 328 346 Z',
    fill: '#6DA36D',
  },
  {
    id: 'ethiopia',
    name: 'Sơn nguyên Ê-ti-ô-pi-a',
    type: 'Sơn nguyên',
    shortHint: 'Phía đông bắc, gần Biển Đỏ và Sừng châu Phi',
    x: 492,
    y: 246,
    path: 'M 458 214 Q 498 202 532 232 Q 528 274 488 282 Q 456 266 452 236 Z',
    fill: '#A35A2C',
  },
  {
    id: 'east_africa',
    name: 'Sơn nguyên Đông Phi',
    type: 'Sơn nguyên',
    shortHint: 'Phía đông gần Xích đạo, nơi có đỉnh Ki-li-man-gia-rô',
    x: 472,
    y: 346,
    path: 'M 436 296 Q 496 286 520 330 Q 508 388 468 412 Q 432 396 428 342 Z',
    fill: '#B86E34',
  },
  {
    id: 'kalahari_basin',
    name: 'Bồn địa Ca-la-ha-ri',
    type: 'Bồn địa',
    shortHint: 'Khu vực nội địa Nam Phi',
    x: 404,
    y: 462,
    path: 'M 366 432 Q 412 422 446 446 Q 446 492 406 508 Q 368 492 362 462 Z',
    fill: '#D1BA80',
  },
];

// Climate belt rectangles (clipped to Africa continent silhouette) - Station 3
export const CLIMATE_BELTS = [
  {
    id: 'subtropical',
    name: 'Khí hậu cận nhiệt',
    color: '#5C8D89',
    activeColor: '#2E8B7A',
    rects: [
      { x: 140, y: 60, w: 340, h: 48 }, // North Mediterranean coast
      { x: 340, y: 512, w: 150, h: 55 }, // South Cape coast
    ],
    pinX: 295,
    pinY: 84,
    secondaryPinX: 406,
    secondaryPinY: 530,
  },
  {
    id: 'desert',
    name: 'Khí hậu hoang mạc',
    color: '#E6B655',
    activeColor: '#E59A1A',
    rects: [
      { x: 140, y: 108, w: 390, h: 102 }, // Sahara
      { x: 328, y: 408, w: 112, h: 104 }, // Namib & Kalahari
    ],
    pinX: 300,
    pinY: 162,
    secondaryPinX: 378,
    secondaryPinY: 454,
  },
  {
    id: 'tropical',
    name: 'Khí hậu nhiệt đới',
    color: '#82B96E',
    activeColor: '#56A83E',
    rects: [
      { x: 140, y: 210, w: 460, h: 68 }, // North tropical belt
      { x: 320, y: 348, w: 260, h: 60 }, // South tropical belt
      { x: 430, y: 408, w: 150, h: 104 }, // SE Africa + Madagascar tropical
    ],
    pinX: 300,
    pinY: 244,
    secondaryPinX: 465,
    secondaryPinY: 382,
  },
  {
    id: 'equatorial',
    name: 'Khí hậu xích đạo',
    color: '#1F7A5A',
    activeColor: '#0E9F6E',
    rects: [
      { x: 240, y: 278, w: 330, h: 70 }, // Equatorial belt
    ],
    pinX: 390,
    pinY: 312,
    secondaryPinX: null,
    secondaryPinY: null,
  },
];

// Rivers and Lakes for Station 4
export const AFRICA_RIVERS = [
  {
    id: 'nile',
    name: 'Sông Nin',
    d: 'M 464 314 C 460 288 456 266 456 244 C 454 218 446 196 446 172 C 446 150 442 132 436 108',
    labelX: 462,
    labelY: 185,
    clickArea: { cx: 446, cy: 182, r: 34 },
  },
  {
    id: 'congo',
    name: 'Sông Công-gô',
    d: 'M 426 352 C 424 316 408 286 382 292 C 358 298 344 326 318 336',
    labelX: 368,
    labelY: 320,
    clickArea: { cx: 382, cy: 316, r: 36 },
  },
  {
    id: 'niger',
    name: 'Sông Ni-giê',
    d: 'M 192 246 C 216 218 242 204 268 214 C 284 224 274 256 276 284',
    labelX: 238,
    labelY: 222,
    clickArea: { cx: 244, cy: 226, r: 28 },
  },
  {
    id: 'zambezi',
    name: 'Sông Dăm-be-di',
    d: 'M 378 408 C 406 416 436 418 468 424 C 482 426 490 426 496 426',
    labelX: 432,
    labelY: 438,
    clickArea: { cx: 438, cy: 422, r: 30 },
  },
];

export const AFRICA_LAKES = [
  {
    id: 'victoria',
    name: 'Hồ Victoria',
    cx: 468,
    cy: 318,
    rx: 13,
    ry: 15,
    labelX: 492,
    labelY: 316,
  },
  {
    id: 'tanganyika',
    name: 'Hồ Tanganica',
    cx: 444,
    cy: 356,
    rx: 4.5,
    ry: 19,
    labelX: 444,
    labelY: 388,
  },
  {
    id: 'chad',
    name: 'Hồ Sát',
    cx: 344,
    cy: 226,
    rx: 9,
    ry: 7,
    labelX: 344,
    labelY: 210,
  },
];

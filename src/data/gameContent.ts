import { StationMeta } from '../types/game';
import { GAME_IMAGES } from './assets';

export const TEAM_COLORS = [
  '#0B69A3', // Atlas Blue
  '#0D8A65', // Expedition Emerald
  '#D98A16', // Compass Gold
  '#C84630', // Canyon Coral
  '#6D4C9E', // Highland Plum
  '#2E7D87', // Rift Teal
];

export const DEFAULT_TEAM_NAMES = [
  'Đội Sư Tử',
  'Đội Đại Bàng',
  'Đội Báo Đốm',
  'Đội Linh Dương',
  'Đội Hà Mã',
  'Đội Hồng Hạc',
];

export const STATIONS: StationMeta[] = [
  {
    id: 1,
    shortTitle: 'Vị trí địa lí',
    title: 'Trạm 1: Mở khóa bản đồ châu Phi',
    topic: 'Vị trí địa lí & phạm vi lãnh thổ',
    badgeName: 'Nhà thám hiểm bản đồ',
    badgeDesc: 'Xác định chính xác vị trí, biển, đại dương và đường Xích đạo.',
    taskCount: 5,
    color: '#0B69A3',
    mapX: 256,
    mapY: 168,
    regionLabel: 'Bắc Phi & Địa Trung Hải',
  },
  {
    id: 2,
    shortTitle: 'Địa hình',
    title: 'Trạm 2: Chinh phục địa hình',
    topic: 'Sơn nguyên, bồn địa, núi & đồng bằng',
    badgeName: 'Chuyên gia địa hình',
    badgeDesc: 'Giải mã thành công hệ thống sơn nguyên và bồn địa châu Phi.',
    taskCount: 4,
    color: '#A35A2C',
    mapX: 472,
    mapY: 252,
    regionLabel: 'Sơn nguyên Đông Bắc Phi',
  },
  {
    id: 3,
    shortTitle: 'Khí hậu',
    title: 'Trạm 3: Giải mã khí hậu',
    topic: 'Các đới khí hậu & sự nóng khô',
    badgeName: 'Nhà khí hậu học',
    badgeDesc: 'Nắm vững quy luật phân bố đối xứng và nguyên nhân hình thành hoang mạc.',
    taskCount: 4,
    color: '#D98A16',
    mapX: 334,
    mapY: 238,
    regionLabel: 'Xa-ha-ra & Xích đạo',
  },
  {
    id: 4,
    shortTitle: 'Sông và hồ',
    title: 'Trạm 4: Truy tìm dòng sông bí ẩn',
    topic: 'Hệ thống sông Nin, Công-gô & hồ Victoria',
    badgeName: 'Người truy tìm dòng sông',
    badgeDesc: 'Tìm ra các dòng sông lớn và hồ kiến tạo nổi tiếng châu Phi.',
    taskCount: 5,
    color: '#0D8A65',
    mapX: 462,
    mapY: 328,
    regionLabel: 'Đông Phi & Hồ Victoria',
  },
  {
    id: 5,
    shortTitle: 'Tự nhiên',
    title: 'Trạm 5: Khám phá thế giới tự nhiên',
    topic: '4 môi trường tự nhiên tiêu biểu',
    badgeName: 'Đại sứ thiên nhiên châu Phi',
    badgeDesc: 'Hoàn thành xuất sắc hành trình bảo vệ và khám phá thiên nhiên lục địa đen.',
    taskCount: 5,
    color: '#2E7D87',
    mapX: 416,
    mapY: 462,
    regionLabel: 'Nam Phi & Các cảnh quan',
  },
];

// Station 2 Task 2: Match terrain types
export const RELIEF_TYPE_ITEMS = [
  {
    id: 'son_nguyen',
    label: 'Sơn nguyên',
    clue: 'Địa hình cao, bề mặt tương đối bằng phẳng hoặc gợn sóng, sườn dốc (VD: Đông Phi, Ê-ti-ô-pi-a).',
  },
  {
    id: 'bon_dia',
    label: 'Bồn địa',
    clue: 'Vùng đất trũng thấp tương đối rộng, xung quanh có núi hoặc cao nguyên bao bọc (VD: Công-gô, Sát).',
  },
  {
    id: 'nui_tre',
    label: 'Dãy núi trẻ',
    clue: 'Dãy núi cao nằm ở rìa tây bắc ven Địa Trung Hải, nổi bật là dãy Át-lát.',
  },
  {
    id: 'dong_bang',
    label: 'Đồng bằng',
    clue: 'Chiếm diện tích nhỏ, phân bố chủ yếu dọc ven biển và hạ lưu các sông lớn.',
  },
];

// Station 4 Task 4: Match river/lake cards with descriptions
export const RIVER_MATCH_ITEMS = [
  {
    id: 'nile',
    name: 'Sông Nin',
    clue: 'Dòng sông dài nhất thế giới (~6.650 km), chảy về phía bắc qua hoang mạc Xa-ha-ra rồi đổ ra Địa Trung Hải.',
    stat: '6.650 km',
  },
  {
    id: 'congo',
    name: 'Sông Công-gô',
    clue: 'Chảy qua vùng xích đạo mưa nhiều nên có lưu lượng nước lớn thứ hai thế giới, đổ ra Đại Tây Dương.',
    stat: '4.700 km',
  },
  {
    id: 'zambezi',
    name: 'Sông Dăm-be-di',
    clue: 'Dòng sông lớn ở Nam Phi nổi tiếng với thác Victoria hùng vĩ, đổ ra Ấn Độ Dương.',
    stat: '2.574 km',
  },
  {
    id: 'victoria',
    name: 'Hồ Victoria',
    clue: 'Hồ nước ngọt lớn nhất châu Phi, nằm trên sơn nguyên Đông Phi, nguồn cung cấp nước cho sông Nin.',
    stat: '68.800 km²',
  },
];

// Station 5: 4 Natural Environments
export interface NaturalEnvironmentItem {
  id: 'equatorial' | 'tropical' | 'desert' | 'subtropical';
  name: string;
  image: string;
  color: string;
  climateDesc: string;
  vegetationDesc: string;
  orderFromEquator: number; // 1 = closest to Equator, 4 = furthest
  locationNote: string;
}

export const NATURAL_ENVIRONMENTS: NaturalEnvironmentItem[] = [
  {
    id: 'equatorial',
    name: 'Môi trường xích đạo',
    image: GAME_IMAGES.envEquatorial,
    color: '#0D8A65',
    climateDesc: 'Nóng ẩm quanh năm, lượng mưa trung bình năm rất lớn (trên 1.500 – 2.000 mm).',
    vegetationDesc: 'Rừng rậm xanh quanh năm nhiều tầng tán, dây leo chằng chịt; nhiều loài chim, thú leo trèo.',
    orderFromEquator: 1,
    locationNote: 'Bồn địa Công-gô & ven vịnh Ghi-nê',
  },
  {
    id: 'tropical',
    name: 'Môi trường nhiệt đới',
    image: GAME_IMAGES.envTropical,
    color: '#5B9E3D',
    climateDesc: 'Nóng quanh năm, có hai mùa rõ rệt: một mùa mưa và một mùa khô kéo dài.',
    vegetationDesc: 'Xa-van cỏ cao, cây bụi và cây keo, bao-báp; động vật ăn cỏ lớn (voi, hươu cao cổ, ngựa vằn).',
    orderFromEquator: 2,
    locationNote: 'Phía bắc, nam đường Xích đạo & Đông Phi',
  },
  {
    id: 'desert',
    name: 'Môi trường hoang mạc',
    image: GAME_IMAGES.envDesert,
    color: '#D98A16',
    climateDesc: 'Rất khô hạn, mưa cực ít (< 250 mm/năm), biên độ nhiệt ngày và đêm rất lớn.',
    vegetationDesc: 'Thảm thực vật cực kì nghèo nàn (xương rồng, cây bụi gai); ốc đảo có chà là; lạc đà, bò sát.',
    orderFromEquator: 3,
    locationNote: 'Xa-ha-ra (Bắc Phi), Na-míp & Ca-la-ha-ri (Nam Phi)',
  },
  {
    id: 'subtropical',
    name: 'Môi trường cận nhiệt',
    image: GAME_IMAGES.envSubtropical,
    color: '#2E7D87',
    climateDesc: 'Mùa hạ nóng khô, mùa đông ấm và có mưa (khí hậu Địa Trung Hải).',
    vegetationDesc: 'Rừng cây bụi lá cứng thường xanh (ô-liu, sồi); vùng trồng nho, cam, chanh phát triển.',
    orderFromEquator: 4,
    locationNote: 'Cực bắc & cực nam châu Phi',
  },
];

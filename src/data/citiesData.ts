import { CityInfo, RegionId } from '../types/atlas';
import { CITIES_NORTH } from './citiesNorth';
import { CITIES_EAST } from './citiesEast';
import { CITIES_SOUTH } from './citiesSouth';
import { CITIES_WEST } from './citiesWest';
import { REGIONS, DIVISIONS } from './regionsAndDivisions';

export const ALL_CITIES: CityInfo[] = [...CITIES_NORTH, ...CITIES_EAST, ...CITIES_SOUTH, ...CITIES_WEST];

export const CITY_MAP: Record<string, CityInfo> = Object.fromEntries(ALL_CITIES.map((c) => [c.id, c]));
export const REGION_MAP = Object.fromEntries(REGIONS.map((r) => [r.id, r])) as Record<RegionId, (typeof REGIONS)[number]>;
export const DIVISION_MAP = Object.fromEntries(DIVISIONS.map((d) => [d.id, d]));

/** 인구 순위 (1위부터) */
export const POPULATION_RANK: Record<string, number> = Object.fromEntries(
  [...ALL_CITIES].sort((a, b) => b.populationMan - a.populationMan).map((c, i) => [c.id, i + 1]),
);

export const formatPop = (man: number) => `${man.toLocaleString('ko-KR')}만 명`;

/** 대한민국 임시정부 이동 경로 (1919~1945) */
export const KPG_ROUTE: { step: number; name: string; period: string; coord: [number, number]; cityId?: string }[] = [
  { step: 1, name: '상하이', period: '1919~1932', coord: [121.47, 31.23], cityId: 'shanghai' },
  { step: 2, name: '항저우', period: '1932~1935', coord: [120.16, 30.27], cityId: 'hangzhou' },
  { step: 3, name: '진장(난징 인근)', period: '1935~1937', coord: [119.45, 32.2], cityId: 'nanjing' },
  { step: 4, name: '창사', period: '1937~1938', coord: [112.94, 28.23], cityId: 'changsha' },
  { step: 5, name: '광저우', period: '1938', coord: [113.26, 23.13], cityId: 'guangzhou' },
  { step: 6, name: '류저우', period: '1938~1939', coord: [109.41, 24.33] },
  { step: 7, name: '치장', period: '1939~1940', coord: [106.65, 29.03] },
  { step: 8, name: '충칭', period: '1940~1945', coord: [106.55, 29.56], cityId: 'chongqing' },
];

/** 지도 기본 화면에서 라벨이 겹치는 도시는 확대 시에만 라벨 표시 */
export const DENSE_CITY_IDS = new Set(['wuxi', 'suzhou', 'ningbo', 'dongguan', 'quanzhou', 'baoding', 'hongkong', 'macau']);

export const LABEL_POS: Record<string, 'left' | 'right' | 'top' | 'bottom'> = {
  beijing: 'top', tianjin: 'right', baoding: 'left', shijiazhuang: 'left', hohhot: 'right', baotou: 'left',
  shanghai: 'right', nanjing: 'left', hangzhou: 'left', suzhou: 'top', wuxi: 'left', ningbo: 'right', wenzhou: 'right',
  hefei: 'left', jinan: 'left', qingdao: 'right', fuzhou: 'right', xiamen: 'left', quanzhou: 'right',
  taipei: 'right', kaohsiung: 'right', zhengzhou: 'right', luoyang: 'left',
  guangzhou: 'left', shenzhen: 'right', dongguan: 'top', hongkong: 'right', macau: 'bottom',
  chongqing: 'right', chengdu: 'left', dalian: 'left', taiyuan: 'left', xian: 'left', wuhan: 'right',
  changsha: 'left', nanchang: 'right',
};

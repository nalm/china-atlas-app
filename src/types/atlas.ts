export type RegionId = 'huabei' | 'dongbei' | 'huadong' | 'zhongnan' | 'xibei' | 'xinan';

export type DivisionType = '직할시' | '성(省)' | '자치구' | '특별행정구';

export interface RegionInfo {
  id: RegionId;
  number: number;
  nameKo: string;
  nameHanja: string;
  direction: string;
  fullTitle: string;
  description: string;
  themeColor: string;
  fillColor: string;
  activeFillColor: string;
  strokeColor: string;
  badgeBg: string;
  badgeText: string;
  summaryDivisions: {
    municipalities?: string[];
    provinces?: string[];
    autonomous?: string[];
    sars?: string[];
  };
}

export interface DivisionInfo {
  id: string;
  nameKo: string;
  nameHanja: string;
  pinyin: string;
  shortNameHanja: string;
  regionId: RegionId;
  type: DivisionType;
  representativeCityIds: string[];
  centerCoord: [number, number]; // [lng, lat]
  specialNote?: string;
}

export interface CapitalRecord {
  dynasty: string;
  eraId: string;
  oldName?: string;
  period?: string;
  note: string;
}

export interface FamousPerson {
  name: string;
  hanja: string;
  era: string;
  role: string;
  connectionType: '출생' | '거병·건국' | '활동·통치' | '유배·순국·의거';
  description: string;
}

export interface KoreanHistoryLink {
  category: '임시정부 대장정' | '항일 독립운동' | '전근대 한중교류';
  title: string;
  year: string;
  description: string;
  kpgStep?: number; // 1~6 for Provisional Government route
}

export interface CityInfo {
  id: string;
  nameKo: string;
  nameHanja: string;
  pinyin: string;
  regionId: RegionId;
  divisionId: string;
  divisionNameKo: string;
  divisionNameHanja: string;
  divisionType: DivisionType;
  populationMan: number; // 만 명 단위 (예: 2189 -> 2,189만 명)
  populationText: string; // 첨부 문서 원문 표기 (예: '약 2,189만 명')
  coord: [number, number]; // [lng, lat]
  nickname: string;
  isCapitalOfDivision: boolean;
  ancientCapitalBadge?: '중국 4대 고도' | '중국 8대 고도' | '역대 왕조·정권 수도';
  capitals: CapitalRecord[];
  historicalRoleSummary: string;
  historicalEvents: {
    era: string;
    title: string;
    detail: string;
  }[];
  famousPeople: FamousPerson[];
  characteristicsSummary: string;
  keyIndustries: string[];
  landmarks: string[];
  koreanHistory?: KoreanHistoryLink[];
}

export interface DynastyEra {
  id: string;
  name: string;
  period: string;
  description: string;
  primaryCapitalCityIds: string[];
  majorHubCityIds: string[];
  highlightNote: string;
}

export interface HierarchyLevel {
  level: number;
  titleKo: string;
  titleHanja: string;
  subtitle: string;
  koreaComparison: string;
  colorClass: string;
  borderClass: string;
  badgeClass: string;
  units: {
    nameKo: string;
    nameHanja: string;
    description: string;
    example: string;
    isSpecial?: boolean;
  }[];
}

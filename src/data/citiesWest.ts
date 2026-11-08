import { CityInfo } from '../types/atlas';
import { cap, person, ev, kor } from './helpers';

// ⑤ 시베이 (5) + ⑥ 시난 (5)
export const CITIES_WEST: CityInfo[] = [
  {
    id: 'xian', nameKo: '시안', nameHanja: '西安', pinyin: 'Xī\'ān',
    regionId: 'xibei', divisionId: 'shaanxi', divisionNameKo: '산시(陝西)', divisionNameHanja: '陕西省', divisionType: '성(省)',
    populationMan: 1020, populationText: '약 1,020만 명', coord: [108.94, 34.34],
    nickname: '장안(長安) · 13조 고도 · 실크로드의 기점', isCapitalOfDivision: true, ancientCapitalBadge: '중국 4대 고도',
    capitals: [
      cap('서주(西周)', 'ancient', '주 무왕의 수도', '호경(鎬京)', '기원전 1046~771'),
      cap('진(秦)', 'qin-han', '진시황 통일 제국의 수도(인접 셴양)', '함양(咸陽)', '기원전 350~207'),
      cap('전한(前漢) · 신(新)', 'qin-han', '유방이 세운 한의 수도', '장안(長安)', '기원전 202~서기 23'),
      cap('전조·전진·후진·서위·북주', 'three-kingdoms', '위진남북조 시기 북방 왕조들의 수도', '장안'),
      cap('수(隋)', 'sui-tang', '수 문제가 새로 건설한 수도', '대흥성(大興城)', '582~618'),
      cap('당(唐)', 'sui-tang', '인구 100만의 세계 최대 국제도시', '장안(長安)', '618~904'),
    ],
    historicalRoleSummary: '옛 이름은 ‘장안’입니다. 서주부터 당까지 1,100년 넘게 제국의 수도였고, 실크로드의 출발점이었습니다. 1936년에는 제2차 국공합작을 이끌어낸 ‘시안 사건’이 일어났습니다.',
    historicalEvents: [
      ev('기원전 210', '진시황릉과 병마용', '진시황 무덤을 지키는 8,000여 점의 병마용이 1974년 발견되었습니다.'),
      ev('기원전 139', '장건의 서역 출사', '한 무제가 보낸 장건이 실크로드를 열었습니다.'),
      ev('652', '대안탑 건립', '현장법사가 인도에서 가져온 경전을 보관하려고 지었습니다.'),
      ev('1936', '시안 사건', '장쉐량이 장제스를 감금하고 국공합작을 요구했습니다.'),
    ],
    famousPeople: [
      person('진시황', '秦始皇', '진', '최초의 황제', '활동·통치', '함양에서 천하를 통일했습니다. 진시황릉과 병마용이 있습니다.'),
      person('한 무제', '漢武帝', '전한', '전한 7대 황제', '활동·통치', '장안에서 실크로드를 열고 한의 전성기를 이끌었습니다.'),
      person('당 태종', '唐太宗', '당', '당 2대 황제', '활동·통치', '장안에서 ‘정관의 치’를 이루었습니다.'),
      person('장이머우', '張藝謀', '현대', '영화감독', '출생', '시안 출신으로 2008 베이징 올림픽 개막식을 연출했습니다.'),
    ],
    characteristicsSummary: '병마용·성벽·대안탑이 있는 세계적인 역사 도시입니다. 항공우주·방위산업·반도체(삼성 공장)와 대학이 모인 서부 거점입니다.',
    keyIndustries: ['항공우주·방위', '반도체 (삼성전자 시안)', '관광', '교육·연구'],
    landmarks: ['진시황 병마용', '시안 성벽', '대안탑', '회족거리', '화칭궁'],
    koreanHistory: [
      kor('전근대 한중교류', '신라 유학생·구법승의 장안', '통일신라', '최치원이 당 빈공과에 급제하고, 혜초가 장안에서 『왕오천축국전』을 남겼습니다.'),
      kor('항일 독립운동', '한국광복군 제2지대 주둔지', '1940~1945', '광복군 제2지대가 시안 두취에 주둔하며 미군 OSS와 국내 진공 작전을 준비했습니다.'),
    ],
  },
  {
    id: 'lanzhou', nameKo: '란저우', nameHanja: '蘭州', pinyin: 'Lánzhōu',
    regionId: 'xibei', divisionId: 'gansu', divisionNameKo: '간쑤', divisionNameHanja: '甘肃省', divisionType: '성(省)',
    populationMan: 301, populationText: '약 301만 명', coord: [103.83, 36.06],
    nickname: '황하가 관통하는 성도 · 금성(金城)', isCapitalOfDivision: true, ancientCapitalBadge: '역대 왕조·정권 수도',
    capitals: [
      cap('서진(西秦)', 'three-kingdoms', '오호십육국 서진(걸복씨)의 수도', '금성(金城)', '412~431'),
    ],
    historicalRoleSummary: '황하가 도심을 가로지르는 유일한 성도입니다. 실크로드의 하서회랑으로 들어가는 길목이었습니다.',
    historicalEvents: [
      ev('기원전 121', '곽거병의 하서 원정', '한이 흉노를 몰아내고 하서회랑을 차지했습니다.'),
      ev('1909', '중산교 건설', '황하에 첫 철교(황허 제일교)가 놓였습니다.'),
    ],
    famousPeople: [
      person('곽거병', '霍去病', '전한', '표기장군', '활동·통치', '흉노를 무찌르고 하서회랑을 열었습니다.'),
    ],
    characteristicsSummary: '중국 어디서나 먹는 ‘란저우 우육면’의 본고장입니다. 서북 지역 석유화학·철도 교통의 중심입니다.',
    keyIndustries: ['석유화학', '철도 교통 허브', '외식 (우육면)', '원자력 연구'],
    landmarks: ['중산교(황허 제일교)', '황허 어머니상', '바이타산', '간쑤성 박물관(마답비연)'],
  },
  {
    id: 'xining', nameKo: '시닝', nameHanja: '西寧', pinyin: 'Xīníng',
    regionId: 'xibei', divisionId: 'qinghai', divisionNameKo: '칭하이', divisionNameHanja: '青海省', divisionType: '성(省)',
    populationMan: 246, populationText: '약 246만 명', coord: [101.78, 36.62],
    nickname: '여름의 수도(하도) · 칭짱고원의 관문', isCapitalOfDivision: true, ancientCapitalBadge: '역대 왕조·정권 수도',
    capitals: [
      cap('남량(南涼)', 'three-kingdoms', '오호십육국 남량(독발씨)의 수도', '서평(西平)', '399~414'),
    ],
    historicalRoleSummary: '칭짱고원의 동쪽 관문이자 실크로드 남로와 당번고도(당-토번 길)가 만나는 곳이었습니다. 티베트 불교의 성지 타얼사가 있습니다.',
    historicalEvents: [
      ev('641', '문성공주의 입장', '당 문성공주가 이곳을 거쳐 토번으로 시집갔습니다.'),
      ev('1560', '타얼사 창건', '총카파 탄생지에 겔룩파 6대 사원 중 하나가 세워졌습니다.'),
      ev('2006', '칭짱철도 개통', '시닝-라사 고원 철도가 완전 개통되었습니다.'),
    ],
    famousPeople: [
      person('총카파', '宗喀巴', '원말명초', '겔룩파 창시자', '출생', '시닝 황중구(타얼사)에서 태어났습니다.'),
      person('제14대 달라이 라마', '達賴喇嘛', '현대', '티베트 불교 지도자', '출생', '시닝 인근 하이둥 핑안의 탁체르 마을에서 태어났습니다.'),
    ],
    characteristicsSummary: '해발 약 2,260m에 있어 여름이 시원한 ‘여름의 수도’입니다. 칭하이호 관광과 칭짱철도의 출발점이며 리튬·태양광 산업이 발달했습니다.',
    keyIndustries: ['리튬·염호 자원', '태양광', '고원 관광', '야크·고원 농목업'],
    landmarks: ['타얼사(쿰붐 사원)', '둥관 청진대사', '칭하이호(인근)', '칭하이성 박물관'],
  },
  {
    id: 'yinchuan', nameKo: '인촨', nameHanja: '銀川', pinyin: 'Yínchuān',
    regionId: 'xibei', divisionId: 'ningxia', divisionNameKo: '닝샤 후이족', divisionNameHanja: '宁夏回族自治区', divisionType: '자치구',
    populationMan: 285, populationText: '약 285만 명', coord: [106.23, 38.49],
    nickname: '변방의 강남(새상강남) · 서하의 수도', isCapitalOfDivision: true, ancientCapitalBadge: '역대 왕조·정권 수도',
    capitals: [
      cap('서하(西夏)', 'song-yuan', '탕구트족 이원호가 세운 서하 왕조의 수도', '흥경부(興慶府)·중흥부', '1038~1227'),
    ],
    historicalRoleSummary: '황하의 관개수로 덕분에 사막 한가운데 비옥한 땅이 생겨 ‘변방의 강남’이라 불립니다. 190년간 서하 제국의 수도였습니다.',
    historicalEvents: [
      ev('1038', '서하 건국', '이원호가 황제를 칭하고 서하 문자를 만들었습니다.'),
      ev('1227', '몽골에 멸망', '칭기즈 칸의 원정으로 서하가 멸망했습니다.'),
    ],
    famousPeople: [
      person('이원호(경종)', '李元昊', '서하', '서하 건국 황제', '거병·건국', '흥경부에서 서하를 세웠습니다. 서하왕릉에 잠들어 있습니다.'),
    ],
    characteristicsSummary: '‘동방의 피라미드’로 불리는 서하왕릉이 있습니다. 후이족 이슬람 문화와 허란산 와인 산업의 중심지입니다.',
    keyIndustries: ['와인 (허란산 동록)', '에너지·화학', '할랄 식품', '구기자'],
    landmarks: ['서하왕릉', '허란산 암각화', '전베이바오 서부영화성', '사호(沙湖)'],
  },
  {
    id: 'urumqi', nameKo: '우루무치', nameHanja: '烏魯木齊', pinyin: 'Wūlǔmùqí',
    regionId: 'xibei', divisionId: 'xinjiang', divisionNameKo: '신장 위구르', divisionNameHanja: '新疆维吾尔自治区', divisionType: '자치구',
    populationMan: 384, populationText: '약 384만 명', coord: [87.62, 43.83],
    nickname: '아름다운 목장 · 바다에서 가장 먼 대도시', isCapitalOfDivision: true,
    capitals: [
      cap('청 신장성 성도', 'yuan-ming-qing', '1884년 신장성 설치 후 성도', '디화(迪化)', '1884~'),
    ],
    historicalRoleSummary: '몽골어로 ‘아름다운 목장’이라는 뜻입니다. 톈산산맥 북쪽 실크로드 천산북로의 교역 거점이었습니다.',
    historicalEvents: [
      ev('702', '북정도호부 설치', '당이 인근에 북정도호부를 두어 서역을 다스렸습니다.'),
      ev('1884', '신장성 설치', '청이 신장성을 설치하고 디화를 성도로 삼았습니다.'),
    ],
    famousPeople: [
      person('기효람(기윤)', '紀昀', '청', '『사고전서』 총편찬관', '유배·순국·의거', '우루무치에 유배되어 『오로목제잡시』를 남겼습니다.'),
      person('디리러바', '迪麗熱巴', '현대', '배우', '출생', '우루무치 출신 위구르족 배우입니다.'),
    ],
    characteristicsSummary: '바다에서 가장 멀리 떨어진 대도시입니다. 위구르·카자흐 등 다민족 문화(국제 바자르)와 중앙아시아 무역의 중심입니다.',
    keyIndustries: ['석유·천연가스', '중앙아시아 무역', '풍력', '면화·과일 가공'],
    landmarks: ['신장 국제 대바자르', '톈산 톈츠(천지)', '홍산 공원', '신장 박물관(누란 미라)'],
  },

  // ⑥ 시난
  {
    id: 'chongqing', nameKo: '충칭', nameHanja: '重慶', pinyin: 'Chóngqìng',
    regionId: 'xinan', divisionId: 'chongqing', divisionNameKo: '충칭', divisionNameHanja: '重庆市', divisionType: '직할시',
    populationMan: 3205, populationText: '약 3,205만 명', coord: [106.55, 29.56],
    nickname: '산성(山城) · 8D 입체 도시 · 전시수도', isCapitalOfDivision: true, ancientCapitalBadge: '역대 왕조·정권 수도',
    capitals: [
      cap('파(巴)', 'spring-autumn', '고대 파국의 도읍', '강주(江州)'),
      cap('중화민국 전시수도', 'modern', '중일전쟁 중 국민정부의 임시 수도(배도)', '충칭', '1937~1946'),
    ],
    historicalRoleSummary: '장강과 자링강이 만나는 산악 요새로 ‘산성’이라 불립니다. 중일전쟁 때 국민정부의 전시수도였고, 대한민국 임시정부의 마지막 청사가 있었습니다.',
    historicalEvents: [
      ev('1189', '충칭 지명 유래', '남송 광종이 왕에 이어 황제가 된 ‘두 번의 경사(雙重喜慶)’를 기려 이름을 붙였습니다.'),
      ev('1938~1943', '충칭 대폭격', '일본군이 5년 넘게 폭격했습니다.'),
      ev('1997', '직할시 승격', '쓰촨성에서 분리되어 4번째 직할시가 되었습니다.'),
    ],
    famousPeople: [
      person('김구', '金九', '근현대', '임시정부 주석', '활동·통치', '충칭에서 임시정부를 이끌고 한국광복군을 창설했습니다.'),
      person('장제스', '蔣介石', '근현대', '국민정부 주석', '활동·통치', '전시수도 충칭에서 항일전쟁을 지휘했습니다.'),
      person('샤오잔', '肖戰', '현대', '배우·가수', '출생', '충칭 출신 인기 배우입니다.'),
    ],
    characteristicsSummary: '행정구역 기준 인구 1위(3,205만 명)입니다. 마라 훠궈의 본고장이며 산비탈의 입체 도시 경관과 노트북·자동차 제조로 유명합니다.',
    keyIndustries: ['노트북·전자 제조', '자동차 (창안자동차)', '오토바이', '물류 (중국-유럽 화물열차)'],
    landmarks: ['훙야둥', '제팡베이 기념비', '리쯔바 경전철역', '다쭈 석각', '대한민국 임시정부 연화지 청사'],
    koreanHistory: [
      kor('임시정부 대장정', '충칭 임시정부 (마지막 청사)', '1940~1945', '류저우·치장을 거쳐 도착한 마지막 근거지입니다. 연화지 청사가 복원되어 있습니다.', 8),
      kor('항일 독립운동', '한국광복군 창설', '1940.9.17', '충칭 자링빈관에서 한국광복군 총사령부가 창설되었습니다.'),
    ],
  },
  {
    id: 'chengdu', nameKo: '청두', nameHanja: '成都', pinyin: 'Chéngdū',
    regionId: 'xinan', divisionId: 'sichuan', divisionNameKo: '쓰촨', divisionNameHanja: '四川省', divisionType: '성(省)',
    populationMan: 2093, populationText: '약 2,093만 명', coord: [104.07, 30.57],
    nickname: '천부지국(天府之國) · 판다의 고향 · 금관성', isCapitalOfDivision: true, ancientCapitalBadge: '역대 왕조·정권 수도',
    capitals: [
      cap('고촉(古蜀)', 'ancient', '진사 유적 등 고촉 문명의 도읍', '성도'),
      cap('촉한(蜀漢)', 'three-kingdoms', '유비가 세운 촉한의 수도', '성도', '221~263'),
      cap('성한(成漢)', 'three-kingdoms', '오호십육국 성한의 수도', '성도', '304~347'),
      cap('전촉 · 후촉', 'song-yuan', '오대십국 전촉·후촉의 수도', '성도', '907~965'),
    ],
    historicalRoleSummary: '기원전 256년 두장옌 수리시설이 생기면서 풍요로운 ‘천부지국’이 되었습니다. 2,300년 동안 이름과 위치가 바뀌지 않았으며, 삼국시대 촉한의 수도였습니다.',
    historicalEvents: [
      ev('기원전 256', '두장옌 건설', '진나라 이빙 부자가 지금도 쓰이는 수리시설을 만들었습니다.'),
      ev('221', '촉한 건국', '유비가 청두에서 황제에 올랐습니다.'),
      ev('북송', '세계 최초의 지폐 교자', '청두 상인들이 세계 최초의 지폐 ‘교자’를 썼습니다.'),
    ],
    famousPeople: [
      person('유비 · 제갈량', '劉備·諸葛亮', '삼국', '촉한 황제·승상', '활동·통치', '청두를 수도로 촉한을 이끌었습니다. 무후사에 함께 모셔져 있습니다.'),
      person('두보', '杜甫', '당', '시성', '활동·통치', '안사의 난을 피해 청두 초당에서 240여 편의 시를 썼습니다.'),
      person('사마상여', '司馬相如', '전한', '부(賦) 문학가', '출생', '청두 출신으로 탁문군과의 사랑 이야기로 유명합니다.'),
      person('양웅', '揚雄', '전한', '사상가·문인', '출생', '청두 출신 학자입니다.'),
    ],
    characteristicsSummary: '자이언트 판다와 쓰촨요리(마파두부)의 본고장입니다. 여유로운 생활 문화와 함께 서남 최대의 IT·게임·항공 산업 도시입니다.',
    keyIndustries: ['IT·게임 (텐센트·NetEase 지사)', '항공기 (청두항공)', '전자정보', '관광·미식'],
    landmarks: ['청두 판다 기지', '무후사', '두보초당', '콴자이샹쯔', '두장옌(인근)', '진사 유적'],
  },
  {
    id: 'guiyang', nameKo: '구이양', nameHanja: '貴陽', pinyin: 'Guìyáng',
    regionId: 'xinan', divisionId: 'guizhou', divisionNameKo: '구이저우', divisionNameHanja: '贵州省', divisionType: '성(省)',
    populationMan: 402, populationText: '약 402만 명', coord: [106.63, 26.65],
    nickname: '숲의 도시(임성) · 중국 빅데이터의 수도', isCapitalOfDivision: true,
    capitals: [],
    historicalRoleSummary: '명나라 왕양명이 이곳 룽창에 유배되어 깨달음을 얻은 ‘용장오도(龍場悟道)’로 양명학이 시작된 곳입니다.',
    historicalEvents: [
      ev('1508', '용장오도', '왕양명이 룽창역(현 슈원현)에서 ‘심즉리’를 깨달았습니다.'),
      ev('2015~', '빅데이터 시범구', '중국 최초의 국가 빅데이터 종합시험구가 되었습니다.'),
    ],
    famousPeople: [
      person('왕양명', '王守仁', '명', '양명학 창시자', '유배·순국·의거', '룽창에 유배되어 양명학을 깨우쳤습니다. 양명동이 있습니다.'),
    ],
    characteristicsSummary: '서늘한 기후와 풍부한 수력 전기를 바탕으로 애플·화웨이·텐센트 데이터센터가 모인 ‘빅데이터의 수도’입니다.',
    keyIndustries: ['빅데이터·데이터센터', '알루미늄·인산 화학', '관광'],
    landmarks: ['자슈러우(갑수루)', '첸링산 공원', '칭옌 고진', '황궈수 폭포(인근)'],
  },
  {
    id: 'kunming', nameKo: '쿤밍', nameHanja: '昆明', pinyin: 'Kūnmíng',
    regionId: 'xinan', divisionId: 'yunnan', divisionNameKo: '윈난', divisionNameHanja: '云南省', divisionType: '성(省)',
    populationMan: 527, populationText: '약 527만 명', coord: [102.83, 24.88],
    nickname: '춘성(春城) · 봄의 도시', isCapitalOfDivision: true, ancientCapitalBadge: '역대 왕조·정권 수도',
    capitals: [
      cap('전(滇)', 'qin-han', '고대 전국(滇國)의 중심지(뎬츠 호수 일대)', '전'),
    ],
    historicalRoleSummary: '중일전쟁 때 베이징대·칭화대·난카이대가 합쳐 만든 ‘국립서남연합대학’이 있었고, 버마 로드의 종착점이었습니다.',
    historicalEvents: [
      ev('기원전 109', '한, 전왕지인 하사', '한 무제가 전왕에게 금인을 내렸습니다.'),
      ev('1938~1946', '국립서남연합대학', '피난 온 명문대들이 쿤밍에서 수많은 인재를 길렀습니다.'),
    ],
    famousPeople: [
      person('정화', '鄭和', '명', '대항해가', '출생', '쿤밍 진닝 출신으로 7차례 남해 원정을 이끌었습니다.'),
      person('녜얼', '聶耳', '근현대', '작곡가', '출생', '쿤밍 출신으로 중국 국가 『의용군 행진곡』을 작곡했습니다.'),
    ],
    characteristicsSummary: '일 년 내내 봄 날씨인 ‘봄의 도시’입니다. 아시아 최대의 꽃시장, 석림, 25개 소수민족 문화로 유명한 관광 도시입니다.',
    keyIndustries: ['화훼 (도우난 꽃시장)', '담배', '관광', '동남아 무역'],
    landmarks: ['석림(石林)', '뎬츠 호수', '윈난 육군강무당', '시산 룽먼', '원통사'],
    koreanHistory: [
      kor('항일 독립운동', '윈난 육군강무당 한인 졸업생', '1910년대', '이범석 등 독립군 지도자들이 윈난 육군강무당에서 군사 교육을 받았습니다.'),
    ],
  },
  {
    id: 'lhasa', nameKo: '라사', nameHanja: '拉薩', pinyin: 'Lāsà',
    regionId: 'xinan', divisionId: 'tibet', divisionNameKo: '티베트(시짱)', divisionNameHanja: '西藏自治区', divisionType: '자치구',
    populationMan: 86, populationText: '약 86만 명', coord: [91.13, 29.65],
    nickname: '신들의 땅 · 태양의 도시(일광성)', isCapitalOfDivision: true, ancientCapitalBadge: '역대 왕조·정권 수도',
    capitals: [
      cap('토번(吐蕃)', 'sui-tang', '송첸감포가 세운 토번 제국의 수도', '라싸(逻些)', '633~842'),
      cap('간덴포탕 정권', 'yuan-ming-qing', '5대 달라이 라마 이후 티베트 정권의 중심', '라사', '1642~1959'),
    ],
    historicalRoleSummary: '티베트어로 ‘신들의 땅’이라는 뜻입니다. 송첸감포가 당 문성공주를 맞으며 포탈라궁과 조캉 사원을 세운 티베트 불교의 성지입니다.',
    historicalEvents: [
      ev('641', '문성공주 혼인', '당 태종의 문성공주가 송첸감포와 혼인했습니다.'),
      ev('1645', '포탈라궁 중건', '5대 달라이 라마가 지금의 포탈라궁을 다시 지었습니다.'),
      ev('2006', '칭짱철도 개통', '시닝과 라사가 고원 철도로 연결되었습니다.'),
    ],
    famousPeople: [
      person('송첸감포', '松贊干布', '토번', '토번 제국 건국자', '거병·건국', '라사를 수도로 정하고 티베트 문자를 만들게 했습니다.'),
      person('문성공주', '文成公主', '당', '당 황실 공주', '활동·통치', '라사에 불상과 중원 문물을 전했다고 합니다.'),
      person('5대 달라이 라마', '阿旺羅桑嘉措', '청초', '티베트 불교 지도자', '활동·통치', '포탈라궁을 중건하고 정교일치 정권을 세웠습니다.'),
    ],
    characteristicsSummary: '해발 약 3,650m의 고원 도시로, 일조량이 많아 ‘태양의 도시’라 불립니다. 유네스코 세계유산 포탈라궁이 있습니다.',
    keyIndustries: ['관광', '티베트 전통의약', '고원 농목업', '수력·태양광'],
    landmarks: ['포탈라궁', '조캉 사원(대소사)', '바코르 거리', '노블링카'],
  },
];

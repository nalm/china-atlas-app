import { useState, useMemo } from 'react';
import {
  Search,
  Crown,
  Flag,
  Layers,
  Scale,
  BarChart3,
  Map as MapIcon,
  X,
  Compass,
} from 'lucide-react';
import ChinaMap, { Lens } from './components/ChinaMap';
import CityDetail from './components/CityDetail';
import OverviewPanel from './components/OverviewPanel';
import HierarchyModal from './components/HierarchyModal';
import CompareModal from './components/CompareModal';
import StatsModal from './components/StatsModal';
import { REGIONS, DYNASTY_ERAS } from './data/regionsAndDivisions';
import { ALL_CITIES, CITY_MAP, REGION_MAP } from './data/citiesData';
import { RegionId } from './types/atlas';

export default function App() {
  const [selectedCityId, setSelectedCityId] = useState<string | null>('xian');
  const [selectedDivisionId, setSelectedDivisionId] = useState<string | null>(null);
  const [regionFilter, setRegionFilter] = useState<RegionId | 'all'>('all');
  const [lens, setLens] = useState<Lens>('none');
  const [selectedEraId, setSelectedEraId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [compareIds, setCompareIds] = useState<string[]>(['xian', 'luoyang', 'beijing']);
  const [activeModal, setActiveModal] = useState<'hierarchy' | 'compare' | 'stats' | null>(null);

  const currentEra = useMemo(
    () => DYNASTY_ERAS.find((e) => e.id === selectedEraId) ?? DYNASTY_ERAS[0],
    [selectedEraId],
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_CITIES.filter((c) => {
      const hay = [
        c.nameKo,
        c.nameHanja,
        c.pinyin,
        c.divisionNameKo,
        c.divisionNameHanja,
        c.nickname,
        c.historicalRoleSummary,
        ...c.capitals.map((x) => `${x.dynasty} ${x.oldName ?? ''}`),
        ...c.famousPeople.map((p) => `${p.name} ${p.hanja} ${p.role}`),
        ...c.keyIndustries,
        ...c.landmarks,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    }).slice(0, 10);
  }, [searchQuery]);

  const handleSelectCity = (id: string) => {
    setSelectedCityId(id);
    setSelectedDivisionId(null);
    setSearchQuery('');
  };

  const handleSelectDivision = (divId: string) => {
    setSelectedDivisionId(divId);
    setSelectedCityId(null);
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev,
    );
  };

  const selectedCity = selectedCityId ? CITY_MAP[selectedCityId] : null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      {/* 상단 네비게이션 헤더 */}
      <header className="bg-white border-b border-slate-200 px-4 lg:px-6 py-3 shadow-sm z-30">
        <div className="max-w-[1800px] mx-auto flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          {/* 브랜드 타이틀 */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center shadow">
                <Compass size={22} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg sm:text-xl font-black tracking-tight text-slate-900">
                    중국 6대 지리구 · 34개 행정구역 · 48대 대표도시 아틀라스
                  </h1>
                  <span className="hidden sm:inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                    Interactive Historical & Geo Atlas
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  역대 왕조 수도 · 중국사 핵심 역할 · 출신 유명 인물 · 인구 및 현대 산업 탐색
                </p>
              </div>
            </div>
          </div>

          {/* 통합 검색 + 특화 모달 버튼들 */}
          <div className="flex flex-wrap items-center gap-2">
            {/* 검색창 */}
            <div className="relative flex-1 sm:flex-initial sm:w-72">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="도시, 왕조(당·촉한), 인물(제갈량·안중근) 검색..."
                className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-300 bg-slate-50 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X size={14} />
                </button>
              )}

              {/* 검색 드롭다운 */}
              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-2xl shadow-xl border border-slate-200 max-h-80 overflow-y-auto z-50 p-1.5">
                  {searchResults.map((c) => {
                    const r = REGION_MAP[c.regionId];
                    return (
                      <button
                        key={c.id}
                        onClick={() => handleSelectCity(c.id)}
                        className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-100 flex items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-xs font-bold text-slate-900">
                            {c.nameKo} <span className="text-slate-400">{c.nameHanja}</span> ·{' '}
                            <span className="text-slate-500 font-medium">{c.divisionNameKo}</span>
                          </div>
                          <div className="text-[11px] text-slate-500 truncate max-w-[220px]">{c.nickname}</div>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${r.badgeBg} ${r.badgeText}`}>
                          {r.nameKo}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 모달 버튼 3종 */}
            <button
              onClick={() => setActiveModal('hierarchy')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs font-bold hover:bg-rose-600 hover:text-white transition"
            >
              <Layers size={15} />
              <span>5단계 위계 · 두 산시성 구분</span>
            </button>

            <button
              onClick={() => setActiveModal('compare')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition"
            >
              <Scale size={15} />
              <span>도시 비교함 ({compareIds.length}/3)</span>
            </button>

            <button
              onClick={() => setActiveModal('stats')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold hover:bg-blue-600 hover:text-white transition"
            >
              <BarChart3 size={15} />
              <span>인구 랭킹 · 통계</span>
            </button>
          </div>
        </div>

        {/* 2단 컨트롤 바: 6대 지리구 필터 + 역사 렌즈 전환 */}
        <div className="max-w-[1800px] mx-auto mt-2.5 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          {/* 6대 지리구 필터 칩 */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-400 mr-1">6대 지리구:</span>
            <button
              onClick={() => setRegionFilter('all')}
              className={`text-xs font-bold px-3 py-1 rounded-full transition ${
                regionFilter === 'all'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              전체 (34구역 · 48도시)
            </button>
            {REGIONS.map((r) => {
              const active = regionFilter === r.id;
              return (
                <button
                  key={r.id}
                  onClick={() => setRegionFilter(active ? 'all' : r.id)}
                  className="text-xs font-bold px-3 py-1 rounded-full border transition flex items-center gap-1"
                  style={{
                    backgroundColor: active ? r.themeColor : `${r.fillColor}77`,
                    borderColor: active ? r.strokeColor : r.fillColor,
                    color: active ? '#ffffff' : r.strokeColor,
                  }}
                >
                  <span>{r.number}. {r.nameKo}</span>
                  <span className="text-[10px] opacity-85">({r.direction})</span>
                </button>
              );
            })}
          </div>

          {/* 렌즈 모드 스위치 */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setLens('none')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                lens === 'none' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MapIcon size={13} /> 기본 아틀라스
            </button>
            <button
              onClick={() => {
                setLens('dynasty');
                setSelectedCityId(null);
                setSelectedDivisionId(null);
              }}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                lens === 'dynasty' ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Crown size={13} /> 역대 왕조 수도 타임라인
            </button>
            <button
              onClick={() => {
                setLens('korea');
                setSelectedCityId(null);
                setSelectedDivisionId(null);
              }}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                lens === 'korea' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Flag size={13} /> 한국사 연고 · 임시정부 경로
            </button>
          </div>
        </div>

        {/* 왕조 타임라인 세부 선택 바 (왕조 렌즈 활성화 시 표시) */}
        {lens === 'dynasty' && (
          <div className="max-w-[1800px] mx-auto mt-2 pt-2 border-t border-amber-200/70 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-black text-amber-800 mr-1">👑 시대 선택:</span>
            {DYNASTY_ERAS.map((era) => {
              const active = selectedEraId === era.id;
              return (
                <button
                  key={era.id}
                  onClick={() => setSelectedEraId(era.id)}
                  className={`text-xs font-bold px-2.5 py-1 rounded-lg transition ${
                    active
                      ? 'bg-amber-600 text-white shadow-sm'
                      : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
                  }`}
                >
                  {era.name}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* 메인 대시보드 영역 */}
      <main className="flex-1 max-w-[1800px] w-full mx-auto p-3 lg:p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* 좌측/중앙: 인터랙티브 지도 + 하단 48개 도시 퀵 인덱스 바 */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-3 min-h-[540px] lg:h-[calc(100vh-150px)]">
          <div className="flex-1 min-h-[460px]">
            <ChinaMap
              selectedCityId={selectedCityId}
              selectedDivisionId={selectedDivisionId}
              regionFilter={regionFilter}
              lens={lens}
              era={lens === 'dynasty' ? currentEra : null}
              onSelectCity={handleSelectCity}
              onSelectDivision={handleSelectDivision}
            />
          </div>

          {/* 하단 빠른 도시 탐색 칩 바 */}
          <div className="bg-white rounded-2xl border border-slate-200 px-3.5 py-2.5 shadow-sm">
            <div className="flex items-center gap-2 overflow-x-auto scroll-thin pb-1">
              <span className="text-[11px] font-black text-slate-500 shrink-0">빠른 도시 선택:</span>
              {ALL_CITIES.filter((c) => regionFilter === 'all' || c.regionId === regionFilter).map((c) => {
                const r = REGION_MAP[c.regionId];
                const active = selectedCityId === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => handleSelectCity(c.id)}
                    className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded-lg border transition flex items-center gap-1 ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: r.themeColor }} />
                    <span>{c.nameKo}</span>
                    {c.capitals.length > 0 && <span className="text-[10px]">👑</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 우측: 도시 상세 브리핑 패널 또는 지리구/렌즈 개요 패널 */}
        <div className="lg:col-span-5 xl:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden lg:h-[calc(100vh-150px)]">
          {selectedCity ? (
            <CityDetail
              city={selectedCity}
              inCompare={compareIds.includes(selectedCity.id)}
              compareFull={compareIds.length >= 3}
              onToggleCompare={() => toggleCompare(selectedCity.id)}
              onSelectCity={handleSelectCity}
              onClose={() => setSelectedCityId(null)}
            />
          ) : (
            <OverviewPanel
              divisionId={selectedDivisionId}
              regionFilter={regionFilter}
              lens={lens}
              era={lens === 'dynasty' ? currentEra : null}
              onSelectCity={handleSelectCity}
              onSelectRegion={(rId) => setRegionFilter(rId)}
              onClearDivision={() => setSelectedDivisionId(null)}
            />
          )}
        </div>
      </main>

      {/* 모달 3종 */}
      {activeModal === 'hierarchy' && (
        <HierarchyModal onClose={() => setActiveModal(null)} onSelectCity={handleSelectCity} />
      )}
      {activeModal === 'compare' && (
        <CompareModal
          cityIds={compareIds}
          onChangeIds={setCompareIds}
          onSelectCity={handleSelectCity}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === 'stats' && (
        <StatsModal onClose={() => setActiveModal(null)} onSelectCity={handleSelectCity} />
      )}
    </div>
  );
}

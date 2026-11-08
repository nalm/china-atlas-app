import { Info, ChevronRight, Crown, Flag, X } from 'lucide-react';
import { RegionId, DynastyEra } from '../types/atlas';
import { REGIONS, DIVISIONS } from '../data/regionsAndDivisions';
import { ALL_CITIES, REGION_MAP, DIVISION_MAP, CITY_MAP, KPG_ROUTE, formatPop } from '../data/citiesData';
import { Lens } from './ChinaMap';

interface Props {
  divisionId: string | null;
  regionFilter: RegionId | 'all';
  lens: Lens;
  era: DynastyEra | null;
  onSelectCity: (id: string) => void;
  onSelectRegion: (id: RegionId) => void;
  onClearDivision: () => void;
}

const CityButton = ({ id, onClick, sub }: { id: string; onClick: (id: string) => void; sub?: string }) => {
  const c = CITY_MAP[id];
  const r = REGION_MAP[c.regionId];
  return (
    <button onClick={() => onClick(id)} className="w-full flex items-center justify-between gap-2 rounded-xl border border-slate-200 px-3 py-2 hover:border-slate-400 hover:shadow-sm transition text-left bg-white">
      <div className="flex items-center gap-2 min-w-0">
        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: r.themeColor }} />
        <div className="min-w-0">
          <div className="text-sm font-bold text-slate-900 truncate">{c.nameKo} <span className="text-slate-400 text-xs font-medium">{c.nameHanja}</span></div>
          <div className="text-[11px] text-slate-500 truncate">{sub ?? c.nickname}</div>
        </div>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <span className="text-xs font-semibold text-slate-600">{formatPop(c.populationMan)}</span>
        <ChevronRight size={14} className="text-slate-400" />
      </div>
    </button>
  );
};

export default function OverviewPanel({ divisionId, regionFilter, lens, era, onSelectCity, onSelectRegion, onClearDivision }: Props) {
  // 행정구역 선택됨
  if (divisionId) {
    const d = DIVISION_MAP[divisionId];
    const r = REGION_MAP[d.regionId];
    return (
      <div className="h-full overflow-y-auto scroll-thin">
        <div className="p-5 border-b border-slate-100" style={{ background: `linear-gradient(135deg, ${r.fillColor}88, #fff)` }}>
          <div className="flex justify-between items-start">
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${r.badgeBg} ${r.badgeText}`}>{r.number} {r.fullTitle}</span>
            <button onClick={onClearDivision} className="text-slate-400 hover:text-slate-800"><X size={18} /></button>
          </div>
          <h2 className="mt-3 text-3xl font-black text-slate-900">{d.nameKo}</h2>
          <div className="text-sm text-slate-500 font-medium">{d.nameHanja} · {d.pinyin} · 약칭 「{d.shortNameHanja}」</div>
          <div className="mt-2 inline-block text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-900 text-white">1급 성급 행정구역 · {d.type}</div>
          {d.specialNote && (
            <div className="mt-3 flex gap-2 text-xs text-slate-700 bg-white/80 border border-slate-200 rounded-xl p-3 leading-relaxed">
              <Info size={15} className="shrink-0 mt-0.5 text-slate-500" /> {d.specialNote}
            </div>
          )}
        </div>
        <div className="p-5 space-y-2">
          <h3 className="section-title">대표 도시 ({d.representativeCityIds.length}곳)</h3>
          {d.representativeCityIds.map((id) => <CityButton key={id} id={id} onClick={onSelectCity} />)}
        </div>
      </div>
    );
  }

  // 한국사 렌즈
  if (lens === 'korea') {
    const korCities = ALL_CITIES.filter((c) => c.koreanHistory?.length);
    return (
      <div className="h-full overflow-y-auto scroll-thin p-5 space-y-4">
        <div>
          <h2 className="text-xl font-black text-rose-800 flex items-center gap-2"><Flag size={20} /> 한국사 연고지 렌즈</h2>
          <p className="text-xs text-slate-600 mt-1">대한민국 임시정부의 이동 경로와 독립운동 유적, 전근대 한중 교류의 현장을 지도에서 확인해 보세요.</p>
        </div>
        <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4">
          <div className="text-sm font-bold text-rose-900 mb-2">🚩 대한민국 임시정부 이동 경로 (1919~1945)</div>
          <ol className="space-y-1.5">
            {KPG_ROUTE.map((r) => (
              <li key={r.step} className="flex items-center gap-2 text-xs">
                <span className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0">{r.step}</span>
                {r.cityId ? (
                  <button onClick={() => onSelectCity(r.cityId!)} className="font-bold text-rose-900 hover:underline">{r.name}</button>
                ) : <span className="font-bold text-slate-700">{r.name}</span>}
                <span className="text-slate-500">{r.period}</span>
              </li>
            ))}
          </ol>
          <p className="text-[11px] text-slate-500 mt-2">※ 이 밖에 자싱·전장 등 피난처를 거쳤습니다. 류저우·치장은 48개 대표 도시에 포함되지 않아 경유지로만 표시했습니다.</p>
        </div>
        <h3 className="section-title">관련 도시 ({korCities.length}곳)</h3>
        <div className="space-y-2">
          {korCities.map((c) => <CityButton key={c.id} id={c.id} onClick={onSelectCity} sub={c.koreanHistory!.map((k) => k.title).join(' · ')} />)}
        </div>
      </div>
    );
  }

  // 왕조 렌즈
  if (lens === 'dynasty' && era) {
    const capitals = era.id === 'all' ? ALL_CITIES.filter((c) => c.capitals.length).map((c) => c.id) : era.primaryCapitalCityIds;
    return (
      <div className="h-full overflow-y-auto scroll-thin p-5 space-y-4">
        <div>
          <div className="text-[11px] font-bold text-amber-700">{era.period}</div>
          <h2 className="text-xl font-black text-amber-900 flex items-center gap-2"><Crown size={20} /> {era.name}</h2>
          <p className="text-sm text-slate-700 mt-2 leading-relaxed">{era.description}</p>
          <div className="mt-3 text-xs bg-amber-50 border border-amber-200 rounded-xl p-3 text-amber-900 leading-relaxed"><b>핵심 포인트</b> · {era.highlightNote}</div>
        </div>
        <h3 className="section-title">👑 {era.id === 'all' ? '수도 기록이 있는 도시' : '이 시대의 수도'} ({capitals.length}곳)</h3>
        <div className="space-y-2">
          {capitals.map((id) => {
            const c = CITY_MAP[id];
            const recs = era.id === 'all' ? c.capitals : c.capitals.filter((x) => x.eraId === era.id);
            return <CityButton key={id} id={id} onClick={onSelectCity} sub={recs.length ? recs.map((x) => x.dynasty + (x.oldName ? `(${x.oldName})` : '')).join(' · ') : c.nickname} />;
          })}
        </div>
        {era.majorHubCityIds.length > 0 && (
          <>
            <h3 className="section-title">⭕ 이 시대의 주요 거점 도시</h3>
            <div className="space-y-2">{era.majorHubCityIds.map((id) => <CityButton key={id} id={id} onClick={onSelectCity} />)}</div>
          </>
        )}
      </div>
    );
  }

  // 지리구 개요
  const regions = regionFilter === 'all' ? REGIONS : REGIONS.filter((r) => r.id === regionFilter);
  return (
    <div className="h-full overflow-y-auto scroll-thin p-5 space-y-4">
      {regionFilter === 'all' && (
        <div>
          <h2 className="text-xl font-black text-slate-900">중국 6대 지리구 한눈에 보기</h2>
          <p className="text-xs text-slate-600 mt-1">34개 성급 행정구역 = 성 23(타이완 포함) · 자치구 5 · 직할시 4 · 특별행정구 2. 지도에서 행정구역이나 도시를 클릭해 보세요.</p>
        </div>
      )}
      {regions.map((r) => {
        const cities = ALL_CITIES.filter((c) => c.regionId === r.id).sort((a, b) => b.populationMan - a.populationMan);
        const divs = DIVISIONS.filter((d) => d.regionId === r.id);
        const total = cities.reduce((s, c) => s + c.populationMan, 0);
        return (
          <div key={r.id} className="rounded-2xl border overflow-hidden" style={{ borderColor: r.fillColor }}>
            <button onClick={() => onSelectRegion(r.id)} className="w-full text-left p-4 hover:brightness-95 transition" style={{ background: `${r.fillColor}77` }}>
              <div className="flex items-center justify-between">
                <div className="font-black text-lg" style={{ color: r.strokeColor }}>
                  <span className="inline-flex w-6 h-6 rounded-full text-white text-sm items-center justify-center mr-1.5" style={{ background: r.themeColor }}>{r.number}</span>
                  {r.nameKo} <span className="text-sm font-bold">({r.nameHanja} · {r.direction})</span>
                </div>
                <div className="text-[11px] font-semibold text-slate-600">{divs.length}개 구역 · {cities.length}개 도시</div>
              </div>
              {regionFilter !== 'all' && <p className="text-xs text-slate-700 mt-2 leading-relaxed">{r.description}</p>}
              <div className="mt-2 text-[11px] text-slate-700 space-y-0.5">
                {r.summaryDivisions.municipalities && <div><b>직할시</b> · {r.summaryDivisions.municipalities.join(', ')}</div>}
                {r.summaryDivisions.provinces && <div><b>성</b> · {r.summaryDivisions.provinces.join(', ')}</div>}
                {r.summaryDivisions.autonomous && <div><b>자치구</b> · {r.summaryDivisions.autonomous.join(', ')}</div>}
                {r.summaryDivisions.sars && <div><b>특별행정구</b> · {r.summaryDivisions.sars.join(', ')}</div>}
              </div>
            </button>
            <div className="p-3 bg-white">
              <div className="text-[11px] text-slate-500 font-semibold mb-1.5">대표 도시 인구 합계 {formatPop(total)}</div>
              {regionFilter !== 'all' ? (
                <div className="space-y-2">{cities.map((c) => <CityButton key={c.id} id={c.id} onClick={onSelectCity} />)}</div>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {cities.map((c) => (
                    <button key={c.id} onClick={() => onSelectCity(c.id)} className="text-[11px] font-semibold px-2 py-1 rounded-lg border border-slate-200 hover:bg-slate-900 hover:text-white transition">
                      {c.nameKo}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
      {regionFilter === 'huadong' && (
        <div className="text-[11px] text-slate-500 bg-slate-50 rounded-lg p-3">* 타이완: 중화인민공화국 헌법상 화둥 지역의 23번째 성으로 규정되어 있으나, 실제로는 중화민국이 실효 지배하고 있습니다.</div>
      )}
    </div>
  );
}

import { useState, useMemo } from 'react';
import { X, BarChart3, Crown } from 'lucide-react';
import { ALL_CITIES, REGION_MAP, POPULATION_RANK, formatPop } from '../data/citiesData';
import { REGIONS } from '../data/regionsAndDivisions';
import { RegionId, DivisionType } from '../types/atlas';

interface Props {
  onSelectCity: (id: string) => void;
  onClose: () => void;
}

export default function StatsModal({ onSelectCity, onClose }: Props) {
  const [regionFilter, setRegionFilter] = useState<RegionId | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<DivisionType | 'all'>('all');
  const [onlyCapitals, setOnlyCapitals] = useState(false);

  const sorted = useMemo(() => {
    return [...ALL_CITIES]
      .filter((c) => (regionFilter === 'all' || c.regionId === regionFilter))
      .filter((c) => (typeFilter === 'all' || c.divisionType === typeFilter))
      .filter((c) => (!onlyCapitals || c.capitals.length > 0))
      .sort((a, b) => b.populationMan - a.populationMan);
  }, [regionFilter, typeFilter, onlyCapitals]);

  const maxPop = Math.max(...ALL_CITIES.map((c) => c.populationMan));
  const totalAllPop = ALL_CITIES.reduce((s, c) => s + c.populationMan, 0);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-6xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* 헤더 */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
              <BarChart3 size={20} />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">48대 대표 도시 인구 랭킹 & 6대 지리구 통계</h2>
              <p className="text-xs text-slate-500">첨부 문서의 행정구역 기준 인구수 데이터 (전체 48개 도시 합계: 약 {formatPop(totalAllPop)})</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-200/60">
            <X size={20} />
          </button>
        </div>

        {/* 본문 */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* 6대 지리구 요약 카드 */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
            {REGIONS.map((r) => {
              const rCities = ALL_CITIES.filter((c) => c.regionId === r.id);
              const sum = rCities.reduce((s, c) => s + c.populationMan, 0);
              const pct = Math.round((sum / totalAllPop) * 100);
              const active = regionFilter === r.id;
              return (
                <button
                  key={r.id}
                  onClick={() => setRegionFilter(active ? 'all' : r.id)}
                  className={`rounded-2xl p-3 border-2 text-left transition ${
                    active ? 'ring-2 ring-slate-900 shadow-md' : 'hover:brightness-95'
                  }`}
                  style={{ background: `${r.fillColor}66`, borderColor: active ? r.strokeColor : r.fillColor }}
                >
                  <div className="text-xs font-black" style={{ color: r.strokeColor }}>
                    {r.number}. {r.nameKo} ({r.direction})
                  </div>
                  <div className="text-lg font-black text-slate-900 mt-1">{formatPop(sum)}</div>
                  <div className="text-[11px] font-semibold text-slate-600">
                    {rCities.length}개 도시 · 비중 {pct}%
                  </div>
                </button>
              );
            })}
          </div>

          {/* 필터 바 */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold text-slate-500 mr-1">행정구분:</span>
              {(['all', '직할시', '성(省)', '자치구', '특별행정구'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTypeFilter(t)}
                  className={`text-xs font-bold px-3 py-1 rounded-lg transition ${
                    typeFilter === t ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {t === 'all' ? '전체 구분' : t}
                </button>
              ))}
            </div>

            <button
              onClick={() => setOnlyCapitals(!onlyCapitals)}
              className={`text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition ${
                onlyCapitals ? 'bg-amber-500 text-white' : 'bg-white border border-slate-200 text-slate-700'
              }`}
            >
              <Crown size={14} /> 역대 왕조·정권 수도만 보기
            </button>
          </div>

          {/* 48개 도시 인구 바 차트 */}
          <div className="space-y-2">
            {sorted.map((c) => {
              const r = REGION_MAP[c.regionId];
              const rank = POPULATION_RANK[c.id];
              const isMega = c.populationMan >= 1000;
              return (
                <button
                  key={c.id}
                  onClick={() => { onSelectCity(c.id); onClose(); }}
                  className="w-full group rounded-xl border border-slate-200 bg-white hover:border-slate-400 p-3 flex items-center gap-3 text-left transition"
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${
                    rank <= 3 ? 'bg-slate-900 text-white' : isMega ? 'bg-amber-100 text-amber-900' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {rank}위
                  </div>

                  <div className="w-44 shrink-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-black text-sm text-slate-900 group-hover:underline">{c.nameKo}</span>
                      <span className="text-xs text-slate-400 font-semibold">{c.nameHanja}</span>
                      {c.capitals.length > 0 && <span title="역대 수도">👑</span>}
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {r.nameKo} · {c.divisionNameKo} ({c.divisionType})
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(3, (c.populationMan / maxPop) * 100)}%`, background: r.themeColor }}
                      />
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1 truncate">{c.nickname}</div>
                  </div>

                  <div className="w-28 text-right shrink-0">
                    <div className="font-black text-sm text-slate-900">{c.populationText}</div>
                    {isMega && <span className="text-[10px] font-bold text-rose-600">천만 메가시티</span>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

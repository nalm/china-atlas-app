import { X, Scale, Crown, Trash2, Sparkles } from 'lucide-react';
import { ALL_CITIES, CITY_MAP, REGION_MAP, POPULATION_RANK, formatPop } from '../data/citiesData';

interface Props {
  cityIds: string[];
  onChangeIds: (ids: string[]) => void;
  onSelectCity: (id: string) => void;
  onClose: () => void;
}

const PRESETS = [
  { label: '중국 4대 고도 (시안·뤄양·베이징)', ids: ['xian', 'luoyang', 'beijing'] },
  { label: '삼국지 3대 수도 (뤄양·청두·난징)', ids: ['luoyang', 'chengdu', 'nanjing'] },
  { label: '3대 경제 허브 (상하이·선전·광저우)', ids: ['shanghai', 'shenzhen', 'guangzhou'] },
  { label: '한국사 핵심 거점 (상하이·충칭·하얼빈)', ids: ['shanghai', 'chongqing', 'harbin'] },
  { label: '두 산시성 성도 (타이위안 vs 시안)', ids: ['taiyuan', 'xian'] },
];

export default function CompareModal({ cityIds, onChangeIds, onSelectCity, onClose }: Props) {
  const cities = cityIds.map((id) => CITY_MAP[id]).filter(Boolean);
  const maxPop = Math.max(...ALL_CITIES.map((c) => c.populationMan));

  const addOrReplace = (slotIdx: number, newId: string) => {
    if (!newId) return;
    const next = [...cityIds];
    if (slotIdx < next.length) {
      next[slotIdx] = newId;
    } else {
      next.push(newId);
    }
    onChangeIds(Array.from(new Set(next)).slice(0, 3));
  };

  const removeAt = (id: string) => {
    onChangeIds(cityIds.filter((x) => x !== id));
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-6xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* 헤더 */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <Scale size={20} />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">도시 스펙 1:1:1 비교함 (최대 3개 도시)</h2>
              <p className="text-xs text-slate-500">인구, 소속 지리구, 역대 왕조 수도 기록, 역사적 역할, 출신 인물, 핵심 산업을 나란히 비교합니다.</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-200/60">
            <X size={20} />
          </button>
        </div>

        {/* 추천 프리셋 바 */}
        <div className="px-6 py-3 bg-slate-100/80 border-b border-slate-200 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
            <Sparkles size={13} className="text-amber-600" /> 추천 비교 조합:
          </span>
          {PRESETS.map((p) => (
            <button
              key={p.label}
              onClick={() => onChangeIds(p.ids)}
              className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-slate-300 text-slate-700 hover:bg-slate-900 hover:text-white transition"
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* 비교 본문 */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[0, 1, 2].map((slot) => {
              const city = cities[slot];
              if (!city) {
                return (
                  <div key={slot} className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/60 p-6 flex flex-col items-center justify-center min-h-[420px]">
                    <div className="text-sm font-bold text-slate-600 mb-3">비교할 도시 추가 ({slot + 1}번 슬롯)</div>
                    <select
                      value=""
                      onChange={(e) => addOrReplace(slot, e.target.value)}
                      className="w-full max-w-xs rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800"
                    >
                      <option value="">도시를 선택하세요...</option>
                      {ALL_CITIES.filter((c) => !cityIds.includes(c.id)).map((c) => (
                        <option key={c.id} value={c.id}>
                          [{REGION_MAP[c.regionId].nameKo}] {c.nameKo} ({c.divisionNameKo} · {c.populationText})
                        </option>
                      ))}
                    </select>
                  </div>
                );
              }

              const region = REGION_MAP[city.regionId];
              const rank = POPULATION_RANK[city.id];

              return (
                <div key={city.id} className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
                  {/* 도시 헤더 */}
                  <div className="p-4 border-b border-slate-100" style={{ background: `linear-gradient(135deg, ${region.fillColor}77, #ffffff)` }}>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${region.badgeBg} ${region.badgeText}`}>
                        {region.number} {region.nameKo} · {city.divisionNameKo}
                      </span>
                      <button onClick={() => removeAt(city.id)} className="text-slate-400 hover:text-rose-600" title="비교함에서 제거">
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <div className="mt-2 flex items-baseline justify-between">
                      <button
                        onClick={() => { onSelectCity(city.id); onClose(); }}
                        className="text-2xl font-black text-slate-900 hover:underline text-left"
                      >
                        {city.nameKo} <span className="text-base font-bold text-slate-400">{city.nameHanja}</span>
                      </button>
                      <select
                        value={city.id}
                        onChange={(e) => addOrReplace(slot, e.target.value)}
                        className="text-[11px] border border-slate-200 rounded-lg px-1.5 py-0.5 bg-white text-slate-600"
                      >
                        {ALL_CITIES.map((c) => (
                          <option key={c.id} value={c.id}>{c.nameKo}</option>
                        ))}
                      </select>
                    </div>
                    <div className="text-xs font-semibold mt-1" style={{ color: region.themeColor }}>{city.nickname}</div>
                  </div>

                  {/* 비교 항목들 */}
                  <div className="p-4 space-y-4 text-xs flex-1">
                    {/* 인구 */}
                    <div className="rounded-xl bg-slate-50 p-3 border border-slate-200/70">
                      <div className="flex justify-between items-baseline">
                        <span className="text-slate-500 font-semibold">행정구역 기준 인구</span>
                        <span className="font-black text-base text-slate-900">{formatPop(city.populationMan)} <span className="text-xs font-bold text-slate-500">({rank}위)</span></span>
                      </div>
                      <div className="mt-1.5 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${(city.populationMan / maxPop) * 100}%`, background: region.themeColor }} />
                      </div>
                    </div>

                    {/* 역대 수도 */}
                    <div>
                      <div className="font-bold text-slate-800 flex items-center gap-1 mb-1">
                        <Crown size={13} className="text-amber-600" /> 역대 수도 기록 ({city.capitals.length}건)
                      </div>
                      {city.capitals.length === 0 ? (
                        <div className="text-slate-400">해당 없음 (상공업·항만·거점 도시)</div>
                      ) : (
                        <div className="flex flex-wrap gap-1">
                          {city.capitals.map((c, i) => (
                            <span key={i} className="px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-900 font-semibold text-[11px]">
                              {c.dynasty}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* 역사적 역할 */}
                    <div>
                      <div className="font-bold text-slate-800 mb-1">중국 역사에서의 역할</div>
                      <p className="text-slate-600 leading-relaxed">{city.historicalRoleSummary}</p>
                    </div>

                    {/* 출신·연고 인물 */}
                    <div>
                      <div className="font-bold text-slate-800 mb-1">출신 · 연고 유명 인물</div>
                      <div className="space-y-1">
                        {city.famousPeople.map((p, i) => (
                          <div key={i} className="bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-200/60">
                            <span className="font-bold text-slate-900">{p.name}({p.hanja})</span> · <span className="text-slate-500">{p.era} {p.role}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 핵심 산업 & 명소 */}
                    <div>
                      <div className="font-bold text-slate-800 mb-1">핵심 산업 & 랜드마크</div>
                      <div className="flex flex-wrap gap-1 mb-1.5">
                        {city.keyIndustries.map((k) => (
                          <span key={k} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold text-[11px]">{k}</span>
                        ))}
                      </div>
                      <div className="text-slate-500">{city.landmarks.join(' · ')}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

import { Crown, Users, Landmark, Factory, ScrollText, Plus, Check, MapPin, Flag, Sparkles, X } from 'lucide-react';
import { CityInfo } from '../types/atlas';
import { REGION_MAP, POPULATION_RANK, ALL_CITIES, DIVISION_MAP, formatPop } from '../data/citiesData';
import { DYNASTY_ERAS } from '../data/regionsAndDivisions';

interface Props {
  city: CityInfo;
  inCompare: boolean;
  compareFull: boolean;
  onToggleCompare: () => void;
  onSelectCity: (id: string) => void;
  onClose: () => void;
}

const connColor: Record<string, string> = {
  '출생': 'bg-sky-100 text-sky-800',
  '거병·건국': 'bg-amber-100 text-amber-800',
  '활동·통치': 'bg-emerald-100 text-emerald-800',
  '유배·순국·의거': 'bg-rose-100 text-rose-800',
};

export default function CityDetail({ city, inCompare, compareFull, onToggleCompare, onSelectCity, onClose }: Props) {
  const region = REGION_MAP[city.regionId];
  const rank = POPULATION_RANK[city.id];
  const maxPop = Math.max(...ALL_CITIES.map((c) => c.populationMan));
  const division = DIVISION_MAP[city.divisionId];
  const siblings = division.representativeCityIds.filter((id) => id !== city.id);
  const eraName = (id: string) => DYNASTY_ERAS.find((e) => e.id === id)?.name ?? '';

  return (
    <div className="h-full flex flex-col">
      {/* 헤더 */}
      <div className="p-5 border-b border-slate-100" style={{ background: `linear-gradient(135deg, ${region.fillColor}66, #ffffff)` }}>
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${region.badgeBg} ${region.badgeText}`}>{region.number} {region.fullTitle}</span>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">{city.divisionType} · {city.divisionNameKo}</span>
            {city.isCapitalOfDivision && <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-900 text-white">성도·수부</span>}
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-800" title="닫기"><X size={18} /></button>
        </div>
        <h2 className="mt-3 text-3xl font-black text-slate-900 tracking-tight">
          {city.nameKo} <span className="text-xl font-bold text-slate-400">{city.nameHanja}</span>
        </h2>
        <div className="text-sm text-slate-500 font-medium">{city.pinyin}</div>
        <div className="mt-2 flex items-center gap-1.5 text-sm font-semibold" style={{ color: region.themeColor }}>
          <Sparkles size={14} /> {city.nickname}
        </div>
        {city.ancientCapitalBadge && (
          <div className="mt-2 inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-500 text-white shadow-sm">
            <Crown size={13} /> {city.ancientCapitalBadge}
          </div>
        )}

        {/* 인구 */}
        <div className="mt-4 bg-white rounded-xl border border-slate-200 p-3">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-[11px] text-slate-500 font-semibold">행정구역 기준 인구</div>
              <div className="text-2xl font-black text-slate-900">{formatPop(city.populationMan)}</div>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-slate-500 font-semibold">48개 도시 중</div>
              <div className="text-xl font-black" style={{ color: region.themeColor }}>{rank}위</div>
            </div>
          </div>
          <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(city.populationMan / maxPop) * 100}%`, background: region.themeColor }} />
          </div>
        </div>

        <button onClick={onToggleCompare} disabled={!inCompare && compareFull}
          className={`mt-3 w-full flex items-center justify-center gap-1.5 text-sm font-bold rounded-xl py-2 transition ${inCompare ? 'bg-slate-900 text-white' : compareFull ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-900 hover:text-white'}`}>
          {inCompare ? <><Check size={15} /> 비교함에 담김 (클릭 시 제거)</> : compareFull ? '비교함이 가득 찼습니다 (최대 3개)' : <><Plus size={15} /> 도시 비교함에 담기</>}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-6 scroll-thin">
        {/* 역사적 역할 */}
        <section>
          <h3 className="section-title"><ScrollText size={16} /> 중국 역사에서의 역할</h3>
          <p className="text-sm leading-relaxed text-slate-700">{city.historicalRoleSummary}</p>
          <ol className="mt-3 relative border-l-2 border-slate-200 ml-1.5 space-y-3">
            {city.historicalEvents.map((e, i) => (
              <li key={i} className="ml-4">
                <span className="absolute -left-[7px] mt-1.5 w-3 h-3 rounded-full border-2 border-white" style={{ background: region.themeColor }} />
                <div className="text-[11px] font-bold text-slate-500">{e.era}</div>
                <div className="text-sm font-bold text-slate-800">{e.title}</div>
                <div className="text-xs text-slate-600 leading-relaxed">{e.detail}</div>
              </li>
            ))}
          </ol>
        </section>

        {/* 수도 기록 */}
        <section>
          <h3 className="section-title"><Crown size={16} /> 역대 왕조·정권 수도 기록</h3>
          {city.capitals.length === 0 ? (
            <div className="text-xs text-slate-500 bg-slate-50 rounded-lg p-3">왕조나 정권의 수도였던 기록은 없습니다. 주로 교역·산업·군사 거점으로 성장한 도시입니다.</div>
          ) : (
            <div className="space-y-2">
              {city.capitals.map((c, i) => (
                <div key={i} className="rounded-xl border border-amber-200 bg-amber-50/60 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-bold text-sm text-amber-900">👑 {c.dynasty}</div>
                    {c.period && <div className="text-[11px] font-semibold text-amber-700 whitespace-nowrap">{c.period}</div>}
                  </div>
                  <div className="text-[11px] text-amber-700 font-medium">{eraName(c.eraId)}{c.oldName ? ` · 당시 명칭: ${c.oldName}` : ''}</div>
                  <div className="text-xs text-slate-700 mt-1">{c.note}</div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 인물 */}
        <section>
          <h3 className="section-title"><Users size={16} /> 출신·연고 유명 인물</h3>
          <div className="grid gap-2">
            {city.famousPeople.map((p, i) => (
              <div key={i} className="rounded-xl border border-slate-200 p-3 hover:shadow-sm transition">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-bold text-sm text-slate-900">{p.name} <span className="text-slate-400 font-medium text-xs">{p.hanja}</span></div>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${connColor[p.connectionType]}`}>{p.connectionType}</span>
                </div>
                <div className="text-[11px] text-slate-500 font-semibold">{p.era} · {p.role}</div>
                <div className="text-xs text-slate-700 mt-1 leading-relaxed">{p.description}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 특징 */}
        <section>
          <h3 className="section-title"><Factory size={16} /> 현대 도시 특징 · 산업</h3>
          <p className="text-sm leading-relaxed text-slate-700">{city.characteristicsSummary}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {city.keyIndustries.map((k) => (
              <span key={k} className="text-[11px] font-semibold px-2 py-1 rounded-lg bg-slate-100 text-slate-700">{k}</span>
            ))}
          </div>
        </section>

        <section>
          <h3 className="section-title"><Landmark size={16} /> 대표 명소</h3>
          <div className="flex flex-wrap gap-1.5">
            {city.landmarks.map((l) => (
              <span key={l} className="text-[11px] font-semibold px-2 py-1 rounded-lg border" style={{ borderColor: region.fillColor, color: region.strokeColor }}>
                <MapPin size={10} className="inline -mt-0.5 mr-0.5" />{l}
              </span>
            ))}
          </div>
        </section>

        {city.koreanHistory && city.koreanHistory.length > 0 && (
          <section>
            <h3 className="section-title text-rose-700"><Flag size={16} /> 한국사와의 인연</h3>
            <div className="space-y-2">
              {city.koreanHistory.map((k, i) => (
                <div key={i} className="rounded-xl bg-rose-50 border border-rose-200 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-bold text-sm text-rose-900">{k.kpgStep ? `🚩 경로 ${k.kpgStep}단계 · ` : ''}{k.title}</div>
                    <div className="text-[11px] font-semibold text-rose-700 whitespace-nowrap">{k.year}</div>
                  </div>
                  <div className="text-[10px] font-bold text-rose-600">{k.category}</div>
                  <div className="text-xs text-slate-700 mt-1 leading-relaxed">{k.description}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {siblings.length > 0 && (
          <section>
            <h3 className="section-title">같은 행정구역({city.divisionNameKo})의 대표 도시</h3>
            <div className="flex gap-2 flex-wrap">
              {siblings.map((id) => {
                const s = ALL_CITIES.find((c) => c.id === id)!;
                return (
                  <button key={id} onClick={() => onSelectCity(id)} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-900 hover:text-white transition">
                    {s.nameKo} · {s.populationText}
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

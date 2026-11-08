import { useMemo, useRef, useState, useEffect } from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { CHINA_PROVINCE_PATHS, HK_INSET_PATH, MACAU_INSET_PATH, projectCoord } from '../data/chinaMapPaths';
import { DIVISIONS } from '../data/regionsAndDivisions';
import { ALL_CITIES, REGION_MAP, KPG_ROUTE, DENSE_CITY_IDS, LABEL_POS, DIVISION_MAP } from '../data/citiesData';
import { RegionId, DynastyEra } from '../types/atlas';

export type Lens = 'none' | 'dynasty' | 'korea';

interface Props {
  selectedCityId: string | null;
  selectedDivisionId: string | null;
  regionFilter: RegionId | 'all';
  lens: Lens;
  era: DynastyEra | null;
  onSelectCity: (id: string) => void;
  onSelectDivision: (id: string) => void;
}

const BASE = { x: 30, y: 15, w: 920, h: 700 };

export default function ChinaMap({ selectedCityId, selectedDivisionId, regionFilter, lens, era, onSelectCity, onSelectDivision }: Props) {
  const [view, setView] = useState(BASE);
  const [hoverCity, setHoverCity] = useState<string | null>(null);
  const [hoverDiv, setHoverDiv] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const drag = useRef<{ x: number; y: number; vx: number; vy: number; moved: boolean } | null>(null);

  const scale = BASE.w / view.w;

  // 지리구 필터 변경 시 카메라 포커스
  useEffect(() => {
    if (regionFilter === 'all') {
      setView(BASE);
      return;
    }
    const pts = [
      ...ALL_CITIES.filter((c) => c.regionId === regionFilter).map((c) => projectCoord(c.coord)),
      ...DIVISIONS.filter((d) => d.regionId === regionFilter).map((d) => projectCoord(d.centerCoord)),
    ];
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    const pad = 70;
    let x0 = Math.min(...xs) - pad, x1 = Math.max(...xs) + pad, y0 = Math.min(...ys) - pad, y1 = Math.max(...ys) + pad;
    let w = x1 - x0, h = y1 - y0;
    const ratio = BASE.w / BASE.h;
    if (w / h > ratio) { const nh = w / ratio; y0 -= (nh - h) / 2; h = nh; } else { const nw = h * ratio; x0 -= (nw - w) / 2; w = nw; }
    setView({ x: x0, y: y0, w, h });
  }, [regionFilter]);

  const zoom = (factor: number) => {
    setView((v) => {
      const nw = Math.min(BASE.w * 1.1, Math.max(BASE.w / 8, v.w / factor));
      const nh = nw * (BASE.h / BASE.w);
      const cx = v.x + v.w / 2, cy = v.y + v.h / 2;
      return { x: cx - nw / 2, y: cy - nh / 2, w: nw, h: nh };
    });
  };

  const onWheel = (e: React.WheelEvent) => {
    zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const k = view.w / rect.width;
    const dx = e.clientX - drag.current.x, dy = e.clientY - drag.current.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) drag.current.moved = true;
    if (drag.current.moved) {
      const d = drag.current;
      setView((v) => ({ ...v, x: d.vx - dx * k, y: d.vy - dy * k }));
    }
  };
  const endDrag = () => { setTimeout(() => (drag.current = null), 0); };
  const clickGuard = (fn: () => void) => () => { if (!drag.current?.moved) fn(); };

  const eraPrimary = useMemo(() => new Set(lens === 'dynasty' && era && era.id !== 'all' ? era.primaryCapitalCityIds : []), [lens, era]);
  const eraHub = useMemo(() => new Set(lens === 'dynasty' && era && era.id !== 'all' ? era.majorHubCityIds : []), [lens, era]);
  const allEraCapitals = useMemo(() => new Set(ALL_CITIES.filter((c) => c.capitals.length > 0).map((c) => c.id)), []);

  const cityState = (id: string, regionId: RegionId) => {
    const c = ALL_CITIES.find((x) => x.id === id)!;
    if (regionFilter !== 'all' && regionId !== regionFilter) return 'dim';
    if (lens === 'korea') return c.koreanHistory?.length ? 'korea' : 'dim';
    if (lens === 'dynasty' && era) {
      if (era.id === 'all') return allEraCapitals.has(id) ? 'capital' : 'dim';
      if (eraPrimary.has(id)) return 'capital';
      if (eraHub.has(id)) return 'hub';
      return 'dim';
    }
    return 'normal';
  };

  const fs = 10.5 / scale;
  const kpgPts = KPG_ROUTE.map((r) => projectCoord(r.coord));

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-sky-50 via-slate-50 to-blue-50 rounded-2xl overflow-hidden border border-slate-200">
      <svg
        ref={svgRef}
        viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
        className="w-full h-full select-none cursor-grab active:cursor-grabbing touch-none"
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
      >
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* 성급 행정구역 */}
        {DIVISIONS.map((d) => {
          const region = REGION_MAP[d.regionId];
          const path = CHINA_PROVINCE_PATHS[d.id];
          if (!path) return null;
          const active = selectedDivisionId === d.id;
          const hovered = hoverDiv === d.id;
          const dimmed = regionFilter !== 'all' && d.regionId !== regionFilter;
          return (
            <path
              key={d.id}
              d={path}
              fill={active ? region.activeFillColor : region.fillColor}
              fillOpacity={dimmed ? 0.25 : hovered ? 0.95 : lens !== 'none' ? 0.55 : 0.8}
              stroke={active ? region.strokeColor : '#ffffff'}
              strokeWidth={(active ? 2.2 : 0.9) / scale}
              strokeLinejoin="round"
              className="transition-[fill-opacity] duration-200 cursor-pointer"
              onMouseEnter={() => setHoverDiv(d.id)}
              onMouseLeave={() => setHoverDiv(null)}
              onClick={clickGuard(() => onSelectDivision(d.id))}
            />
          );
        })}

        {/* 행정구역 라벨 */}
        {DIVISIONS.filter((d) => !['beijing', 'tianjin', 'shanghai', 'hongkong', 'macau'].includes(d.id)).map((d) => {
          const [x, y] = projectCoord(d.centerCoord);
          const dimmed = regionFilter !== 'all' && d.regionId !== regionFilter;
          return (
            <text key={d.id} x={x} y={y} fontSize={fs * 0.95} textAnchor="middle"
              className="pointer-events-none font-semibold" fill="#475569" fillOpacity={dimmed ? 0.3 : 0.75}
              style={{ paintOrder: 'stroke' }} stroke="#ffffff" strokeWidth={2.5 / scale} strokeOpacity={0.6}>
              {d.nameKo.replace('*', '')}
            </text>
          );
        })}

        {/* 임시정부 이동 경로 */}
        {lens === 'korea' && (
          <g>
            <polyline points={kpgPts.map((p) => p.join(',')).join(' ')} fill="none" stroke="#DC2626" strokeWidth={2.6 / scale}
              strokeDasharray={`${7 / scale} ${5 / scale}`} strokeLinecap="round" className="kpg-route" />
            {KPG_ROUTE.map((r, i) => {
              const [x, y] = kpgPts[i];
              return (
                <g key={r.step}>
                  <circle cx={x} cy={y} r={8 / scale} fill="#DC2626" stroke="#fff" strokeWidth={1.5 / scale} />
                  <text x={x} y={y + 3.2 / scale} fontSize={9 / scale} textAnchor="middle" fill="#fff" fontWeight={800} className="pointer-events-none">{r.step}</text>
                  {!r.cityId && (
                    <text x={x - 11 / scale} y={y + 3 / scale} fontSize={fs * 0.9} textAnchor="end" fill="#B91C1C" fontWeight={700}
                      style={{ paintOrder: 'stroke' }} stroke="#fff" strokeWidth={3 / scale} className="pointer-events-none">{r.name}</text>
                  )}
                </g>
              );
            })}
          </g>
        )}

        {/* 도시 마커 */}
        {ALL_CITIES.map((c) => {
          const [x, y] = projectCoord(c.coord);
          const st = cityState(c.id, c.regionId);
          const region = REGION_MAP[c.regionId];
          const selected = selectedCityId === c.id;
          const hovered = hoverCity === c.id;
          const baseR = (3 + Math.sqrt(c.populationMan) / 14) / scale;
          const r = selected ? baseR * 1.5 : baseR;
          const showLabel = selected || hovered || st === 'capital' || st === 'korea' || !DENSE_CITY_IDS.has(c.id) || scale > 1.8;
          const pos = LABEL_POS[c.id] ?? 'right';
          const off = r + 3 / scale;
          const lx = pos === 'left' ? x - off : pos === 'right' ? x + off : x;
          const ly = pos === 'top' ? y - off - 1 / scale : pos === 'bottom' ? y + off + fs * 0.8 : y + fs * 0.35;
          const anchor = pos === 'left' ? 'end' : pos === 'right' ? 'start' : 'middle';
          const color = st === 'korea' ? '#DC2626' : st === 'capital' ? '#B45309' : region.strokeColor;
          return (
            <g key={c.id} className="cursor-pointer" opacity={st === 'dim' ? 0.28 : 1}
              onMouseEnter={() => setHoverCity(c.id)} onMouseLeave={() => setHoverCity(null)}
              onClick={clickGuard(() => onSelectCity(c.id))}>
              {(selected || st === 'capital' || st === 'korea') && (
                <circle cx={x} cy={y} r={r + 5 / scale} fill={color} fillOpacity={0.18} className="pulse-ring" />
              )}
              {st === 'hub' && <circle cx={x} cy={y} r={r + 3 / scale} fill="none" stroke="#B45309" strokeWidth={1.2 / scale} strokeDasharray={`${2 / scale} ${2 / scale}`} />}
              <circle cx={x} cy={y} r={r} fill={c.isCapitalOfDivision ? color : '#fff'} stroke={color} strokeWidth={(selected ? 2.4 : 1.6) / scale}
                filter={selected ? 'url(#glow)' : undefined} />
              {st === 'capital' && (
                <text x={x} y={y - r - 2 / scale} fontSize={fs * 1.1} textAnchor="middle" className="pointer-events-none">👑</text>
              )}
              {showLabel && (
                <text x={lx} y={st === 'capital' && pos === 'top' ? ly - fs : ly} fontSize={selected ? fs * 1.2 : fs} textAnchor={anchor}
                  fontWeight={selected || c.isCapitalOfDivision ? 800 : 600} fill={selected ? '#0f172a' : '#1e293b'}
                  style={{ paintOrder: 'stroke' }} stroke="#ffffff" strokeWidth={3 / scale} strokeLinejoin="round" className="pointer-events-none">
                  {c.nameKo}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* 호버 툴팁 */}
      {(hoverCity || hoverDiv) && (
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur rounded-xl shadow-lg border border-slate-200 px-3 py-2 text-xs pointer-events-none">
          {hoverCity ? (() => {
            const c = ALL_CITIES.find((x) => x.id === hoverCity)!;
            return (<>
              <div className="font-bold text-sm text-slate-900">{c.nameKo} <span className="text-slate-400 font-medium">{c.nameHanja}</span></div>
              <div className="text-slate-600">{c.divisionNameKo} · {c.populationText}</div>
              <div className="text-slate-500 italic">{c.nickname}</div>
            </>);
          })() : (() => {
            const d = DIVISION_MAP[hoverDiv!];
            return (<>
              <div className="font-bold text-sm text-slate-900">{d.nameKo} <span className="text-slate-400 font-medium">{d.nameHanja}</span></div>
              <div className="text-slate-600">{REGION_MAP[d.regionId].fullTitle} · {d.type}</div>
            </>);
          })()}
        </div>
      )}

      {/* 줌 컨트롤 */}
      <div className="absolute top-3 right-3 flex flex-col gap-1.5">
        {[{ icon: ZoomIn, fn: () => zoom(1.4), t: '확대' }, { icon: ZoomOut, fn: () => zoom(1 / 1.4), t: '축소' }, { icon: RotateCcw, fn: () => setView(BASE), t: '전체 보기' }].map(({ icon: I, fn, t }) => (
          <button key={t} title={t} onClick={fn} className="w-9 h-9 rounded-lg bg-white/95 shadow border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white transition">
            <I size={16} />
          </button>
        ))}
      </div>

      {/* 홍콩·마카오 확대도 */}
      <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur rounded-xl shadow-lg border border-slate-200 p-2">
        <div className="text-[11px] font-bold text-slate-700 text-center mb-1">홍콩 · 마카오 확대도</div>
        <div className="flex gap-2">
          {[
            { id: 'hongkong', name: '홍콩', path: HK_INSET_PATH, vb: '0 0 165 125', w: 120, h: 92, m: [90.5, 75] },
            { id: 'macau', name: '마카오', path: MACAU_INSET_PATH, vb: '0 0 90 115', w: 66, h: 92, m: [34.5, 42] },
          ].map((s) => {
            const selected = selectedCityId === s.id;
            const dimmed = (regionFilter !== 'all' && regionFilter !== 'zhongnan') || lens === 'dynasty' || (lens === 'korea' && s.id !== 'macau');
            return (
              <button key={s.id} onClick={() => onSelectCity(s.id)}
                className={`rounded-lg border transition ${selected ? 'border-emerald-600 bg-emerald-50' : 'border-slate-200 hover:border-emerald-400'} ${dimmed ? 'opacity-40' : ''}`}>
                <svg viewBox={s.vb} width={s.w} height={s.h}>
                  <path d={s.path} fill={s.id === 'hongkong' ? '#A7F3D0' : '#FDE68A'} stroke="#047857" strokeWidth={0.8} />
                  <circle cx={s.m[0]} cy={s.m[1]} r={selected ? 6 : 4.5} fill="#059669" stroke="#fff" strokeWidth={1.5} />
                </svg>
                <div className="text-[11px] font-semibold text-slate-700 pb-1">{s.name}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-3 left-3 text-[10px] text-slate-500 bg-white/80 rounded-md px-2 py-1">
        스크롤: 확대/축소 · 드래그: 이동 · 마커 크기 = 인구 규모 · 채워진 마커 = 성도(省都)
      </div>
    </div>
  );
}

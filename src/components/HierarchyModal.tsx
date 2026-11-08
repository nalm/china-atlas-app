import { useState } from 'react';
import { X, ArrowDown, AlertCircle, Building2, Compass, Layers } from 'lucide-react';
import { HIERARCHY_LEVELS } from '../data/regionsAndDivisions';

interface Props {
  onClose: () => void;
  onSelectCity: (id: string) => void;
}

export default function HierarchyModal({ onClose, onSelectCity }: Props) {
  const [activeTab, setActiveTab] = useState<'hierarchy' | 'shanxi'>('hierarchy');
  const [selectedLevel, setSelectedLevel] = useState<number>(1);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* 상단 헤더 */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-black">
              <Layers size={20} />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">중국 행정구역 5단계 위계 구조 & 핵심 구분 가이드</h2>
              <p className="text-xs text-slate-500">성급(1급)부터 촌급(5급)까지 한눈에 보는 행정 체계 및 발음이 같은 두 산시성(山西·陝西) 비교</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex bg-slate-200/80 p-1 rounded-xl text-xs font-bold">
              <button
                onClick={() => setActiveTab('hierarchy')}
                className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'hierarchy' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                5단계 행정 위계도
              </button>
              <button
                onClick={() => setActiveTab('shanxi')}
                className={`px-3 py-1.5 rounded-lg transition ${activeTab === 'shanxi' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
              >
                산시(山西) vs 산시(陝西) & 특례
              </button>
            </div>
            <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-200/60">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* 본문 */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'hierarchy' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* 왼쪽: 5단계 플로우차트 */}
              <div className="lg:col-span-8 space-y-2">
                {HIERARCHY_LEVELS.map((lvl, idx) => {
                  const isSelected = selectedLevel === lvl.level;
                  return (
                    <div key={lvl.level}>
                      <div
                        onClick={() => setSelectedLevel(lvl.level)}
                        className={`rounded-2xl border-2 p-4 cursor-pointer transition-all ${
                          isSelected ? `${lvl.borderClass} ring-2 ring-offset-2 ring-slate-900 shadow-md` : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200/80">
                          <div className="flex items-center gap-2.5">
                            <span className={`px-3 py-1 rounded-xl text-sm font-black ${lvl.badgeClass}`}>{lvl.level}급</span>
                            <div>
                              <div className="font-black text-base text-slate-900">
                                {lvl.titleKo} <span className="text-xs font-semibold text-slate-500">· {lvl.titleHanja}</span>
                              </div>
                              <div className="text-xs text-slate-600">{lvl.subtitle}</div>
                            </div>
                          </div>
                          <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 shrink-0">
                            🇰🇷 {lvl.koreaComparison}
                          </span>
                        </div>

                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {lvl.units.map((u) => (
                            <div
                              key={u.nameKo}
                              className={`rounded-xl p-2.5 border ${
                                u.isSpecial ? 'bg-amber-50/90 border-amber-300' : 'bg-white/90 border-slate-200/80'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-xs text-slate-900">{u.nameKo}</span>
                                <span className="text-[11px] font-semibold text-slate-500">{u.nameHanja}</span>
                              </div>
                              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{u.description}</p>
                              <div className="text-[10px] font-semibold text-slate-500 mt-1">예: {u.example}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                      {idx < HIERARCHY_LEVELS.length - 1 && (
                        <div className="flex justify-center py-1 text-slate-400">
                          <ArrowDown size={18} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* 오른쪽: 첨부 문서 우측의 핵심 예외 박스 2개 + 내몽골 단위 요약 */}
              <div className="lg:col-span-4 space-y-4">
                <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/70 p-4">
                  <div className="flex items-center gap-2 font-black text-amber-900 text-sm">
                    <Building2 size={18} /> 특별행정구 참고 (홍콩 · 마카오)
                  </div>
                  <p className="text-xs text-amber-900/90 mt-2 leading-relaxed">
                    <strong>홍콩·마카오 특별행정구</strong>는 ‘일국양제(한 국가 두 체제)’ 원칙에 따라 중국 본토의 5단계 행정 위계를 따르지 않고 독자적인 행정·사법·통화 체계를 유지합니다.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => { onSelectCity('hongkong'); onClose(); }}
                      className="text-xs font-bold px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-amber-900 hover:bg-amber-900 hover:text-white transition"
                    >
                      홍콩 상세 보기
                    </button>
                    <button
                      onClick={() => { onSelectCity('macau'); onClose(); }}
                      className="text-xs font-bold px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-amber-900 hover:bg-amber-900 hover:text-white transition"
                    >
                      마카오 상세 보기
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border-2 border-dashed border-rose-400 bg-rose-50/60 p-4">
                  <div className="flex items-center gap-2 font-black text-rose-900 text-sm">
                    <AlertCircle size={18} /> 직할시(直辖市)의 위계 단축
                  </div>
                  <p className="text-xs text-rose-900/90 mt-2 leading-relaxed">
                    <strong>베이징·톈진·상하이·충칭 4대 직할시</strong>는 1급(성급) 도시이지만 산하에 <strong>2급(지급)을 두지 않고 3급(시할구·현)으로 바로 연결</strong>됩니다.
                  </p>
                  <div className="mt-2 p-2.5 rounded-xl bg-white border border-rose-200 text-[11px] font-semibold text-slate-700">
                    일반 성: 1급(성) → 2급(지급시) → 3급(구·현)<br />
                    <span className="text-rose-700 font-bold">직할시: 1급(직할시) ──(2급 생략)──▶ 3급(시할구·현)</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="font-black text-slate-900 text-sm">🐎 내몽골 자치구 전용 행정 단위</div>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    유목 전통을 반영하여 각 급마다 고유 명칭을 함께 사용합니다.
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                    <li>• <strong>2급(지급)</strong>: 맹 (盟, 예: 시린궈러맹)</li>
                    <li>• <strong>3급(현급)</strong>: 기 / 자치기 (旗, 예: 에진기)</li>
                    <li>• <strong>4급(향급)</strong>: 소목 (苏木, 향에 해당)</li>
                    <li>• <strong>5급(촌급)</strong>: 가차 (嘎查, 촌에 해당)</li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* 발음이 같은 두 산시성 비교 */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center gap-2 text-base font-black text-slate-900">
                  <Compass size={20} className="text-amber-600" />
                  발음이 같은 두 ‘산시성’ 완벽 비교 — 한자와 위치가 다릅니다!
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  한국어 표기와 중국어 병음 철자(Shanxi)가 같아 가장 자주 혼동되지만, 성조·한자·지리구·역사적 역할이 뚜렷이 구별됩니다.
                </p>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/60 p-5">
                    <div className="text-xs font-bold text-amber-800">① 화베이 (華北 - 북부) 지리구</div>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">산시성 · 山西省</h3>
                    <div className="text-xs font-semibold text-slate-600 mt-0.5">병음: Shānxī (1성-1성) · 약칭: 진(晋)</div>
                    <ul className="mt-3 space-y-2 text-xs text-slate-700 leading-relaxed">
                      <li>• <strong>지명 유래</strong>: <strong>타이항산맥(太行山脈)의 서쪽(山西)</strong>에 위치하여 붙은 이름입니다.</li>
                      <li>• <strong>성도(대표 도시)</strong>: <strong>타이위안 (太原, 약 430만 명)</strong></li>
                      <li>• <strong>역사 특징</strong>: 춘추시대 진(晉)·조(趙)의 본거지이자 당 고조 이연·태종 이세민의 거병지, 청대 금융을 지배한 <strong>진상(晉商)</strong>과 석탄 산업의 중심지입니다.</li>
                    </ul>
                    <button
                      onClick={() => { onSelectCity('taiyuan'); onClose(); }}
                      className="mt-4 text-xs font-bold px-3.5 py-2 rounded-xl bg-amber-600 text-white hover:bg-amber-700 transition"
                    >
                      성도 타이위안(太原) 바로가기 →
                    </button>
                  </div>

                  <div className="rounded-2xl border-2 border-purple-300 bg-purple-50/60 p-5">
                    <div className="text-xs font-bold text-purple-800">⑤ 시베이 (西北 - 서북) 지리구</div>
                    <h3 className="text-2xl font-black text-slate-900 mt-1">산시성 · 陕西省</h3>
                    <div className="text-xs font-semibold text-slate-600 mt-0.5">병음: Shǎnxī (3성-1성, 영문 표기 Shaanxi) · 약칭: 섬(陕) 또는 진(秦)</div>
                    <ul className="mt-3 space-y-2 text-xs text-slate-700 leading-relaxed">
                      <li>• <strong>지명 유래</strong>: 황하 남쪽 섬원(陕原)의 서쪽이라는 뜻으로, <strong>화베이 산시성(山西)보다 황하를 건너 더 서쪽 내륙</strong>에 위치합니다.</li>
                      <li>• <strong>성도(대표 도시)</strong>: <strong>시안 (西安, 옛 장안, 약 1,020만 명)</strong></li>
                      <li>• <strong>역사 특징</strong>: 서주·진(병마용)·전한·수·당 등 <strong>13개 왕조의 수도(장안)</strong>이자 실크로드의 출발점입니다.</li>
                    </ul>
                    <button
                      onClick={() => { onSelectCity('xian'); onClose(); }}
                      className="mt-4 text-xs font-bold px-3.5 py-2 rounded-xl bg-purple-600 text-white hover:bg-purple-700 transition"
                    >
                      성도 시안(西安·장안) 바로가기 →
                    </button>
                  </div>
                </div>
              </div>

              {/* 타이완 참고사항 */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="font-black text-sm text-slate-900">📌 타이완(臺灣) 표기 참고 사항 (첨부 문서 기준)</div>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  타이완은 중화인민공화국 헌법상 화둥(華東) 지역의 23번째 성(台湾省)으로 규정되어 있으나, 실제로는 1949년 이래 중화민국(대만) 정부가 실효 지배하고 있습니다. 본 아틀라스에서는 첨부 문서의 표기 기준에 따라 화둥 권역 내 타이베이(약 250만 명)와 가오슝(약 273만 명)을 함께 수록하고 있습니다.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

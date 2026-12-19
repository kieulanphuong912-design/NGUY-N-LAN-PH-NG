import { useState } from 'react';
import { ArrowRight, Check, Lightbulb, Sparkles } from 'lucide-react';
import {
  AFRICA_CONTINENT_PATH,
  AFRICA_VIEWBOX,
  CLIMATE_BELTS,
  EQUATOR_Y,
  MADAGASCAR_PATH,
  TROPIC_CANCER_Y,
  TROPIC_CAPRICORN_Y,
} from '../../data/africaMapData';
import { STATIONS } from '../../data/gameContent';
import { Team } from '../../types/game';
import { FeedbackBox, StationHeader } from './StationHeader';

interface Station3Props {
  teams: Team[];
  onScore: (points: number, isCorrect: boolean) => void;
  onAwardBonus: (teamIndex: number, points: number) => void;
  onComplete: () => void;
}

const STATION_META = STATIONS[2];
const STEP_LABELS = ['NV 1', 'NV 2', 'NV 3', 'NV 4'];

export function Station3Climate({ teams, onScore, onAwardBonus, onComplete }: Station3Props) {
  const [step, setStep] = useState(0);

  // Task 1: Match 4 climate belts on map
  const [unlockedBelts, setUnlockedBelts] = useState<Record<string, boolean>>({});
  const [selectedBelt, setSelectedBelt] = useState<string | null>(null);

  // Task 2 & 3 MCQ
  const [task2Solved, setTask2Solved] = useState(false);
  const [task3Solved, setTask3Solved] = useState(false);

  // Task 4 Short explanation
  const [answerText, setAnswerText] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [task4Done, setTask4Done] = useState(false);

  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'info';
    title: string;
    detail?: string;
  } | null>(null);

  const handlePlaceBelt = (targetId: string, draggedId: string) => {
    if (unlockedBelts[targetId]) return;
    if (targetId === draggedId) {
      const belt = CLIMATE_BELTS.find((b) => b.id === targetId)!;
      setUnlockedBelts((prev) => ({ ...prev, [targetId]: true }));
      setSelectedBelt(null);
      onScore(10, true);
      setFeedback({
        type: 'success',
        title: `Chính xác: ${belt.name}! (+10 điểm)`,
        detail: 'Đới khí hậu trên bản đồ vừa đổi màu sáng lên rõ nét!',
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Chưa đúng vùng phân bố của đới khí hậu này!',
        detail: 'Gợi ý: Xích đạo ở giữa, sau đó ra xa dần là Nhiệt đới → Hoang mạc → Cận nhiệt.',
      });
    }
  };

  const handleTask2 = (idx: number) => {
    if (task2Solved) return;
    if (idx === 1) {
      setTask2Solved(true);
      onScore(10, true);
      setFeedback({
        type: 'success',
        title: 'Chính xác! (+10 điểm)',
        detail:
          'Vì đường Xích đạo đi qua gần giữa lãnh thổ nên các đới khí hậu phân bố gần như đối xứng qua đường Xích đạo.',
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Chưa đúng!',
        detail: 'Quan sát thứ tự màu từ đường Xích đạo đi lên phía Bắc và đi xuống phía Nam trên bản đồ.',
      });
    }
  };

  const handleTask3 = (idx: number) => {
    if (task3Solved) return;
    if (idx === 0) {
      setTask3Solved(true);
      onScore(10, true);
      setFeedback({
        type: 'success',
        title: 'Chuẩn xác! (+10 điểm)',
        detail:
          'Châu Phi có khí hậu nóng và khô bậc nhất thế giới (nhiệt độ trung bình năm phổ biến trên 20°C, lượng mưa thấp ở nhiều vùng rộng lớn).',
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Chưa đúng rồi!',
        detail: 'Nhớ rằng phần lớn châu Phi nằm giữa hai chí tuyến Bắc và Nam.',
      });
    }
  };

  const remainingBelts = CLIMATE_BELTS.filter((b) => !unlockedBelts[b.id]);

  const canContinue =
    (step === 0 && Object.keys(unlockedBelts).length === CLIMATE_BELTS.length) ||
    (step === 1 && task2Solved) ||
    (step === 2 && task3Solved) ||
    (step === 3 && task4Done);

  const goNext = () => {
    setFeedback(null);
    setSelectedBelt(null);
    if (step < 3) setStep(step + 1);
    else onComplete();
  };

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <StationHeader
        station={STATION_META}
        currentStep={step}
        totalSteps={4}
        stepLabels={STEP_LABELS}
        onJumpStep={(i) => {
          setFeedback(null);
          setStep(i);
        }}
      />

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Dynamic Color-Changing Climate Map (7 cols) */}
        <section className="lg:col-span-7 bg-[#0C2338] rounded-2xl overflow-hidden shadow-md border border-[#1E3A54] flex flex-col">
          <div className="flex-1 flex items-center justify-center p-2 sm:p-4">
            <svg
              viewBox={AFRICA_VIEWBOX}
              className="w-full h-auto max-h-[520px] select-none"
              role="img"
              aria-label="Bản đồ các đới khí hậu châu Phi"
            >
              <defs>
                <clipPath id="africaClimateClip">
                  <path d={AFRICA_CONTINENT_PATH} />
                  <path d={MADAGASCAR_PATH} />
                </clipPath>
              </defs>

              {/* Base neutral silhouette before belts unlock */}
              <path d={AFRICA_CONTINENT_PATH} fill="#3B4F63" stroke="#FFFFFF" strokeWidth="2.5" />
              <path d={MADAGASCAR_PATH} fill="#3B4F63" stroke="#FFFFFF" strokeWidth="2" />

              {/* Climate Belts (dramatically recolor when unlocked!) */}
              <g clipPath="url(#africaClimateClip)">
                {CLIMATE_BELTS.map((belt) => {
                  const isActive = unlockedBelts[belt.id] || step > 0;
                  return belt.rects.map((r, rIdx) => (
                    <rect
                      key={`${belt.id}-${rIdx}`}
                      x={r.x}
                      y={r.y}
                      width={r.w}
                      height={r.h}
                      fill={isActive ? belt.activeColor : '#4A6178'}
                      opacity={isActive ? '0.96' : '0.68'}
                      className="transition-all duration-700"
                    />
                  ));
                })}
              </g>

              {/* Re-draw crisp outer border */}
              <path
                d={AFRICA_CONTINENT_PATH}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                pointerEvents="none"
              />
              <path
                d={MADAGASCAR_PATH}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                pointerEvents="none"
              />

              {/* Symmetry lines */}
              <line
                x1="10"
                y1={TROPIC_CANCER_Y}
                x2="690"
                y2={TROPIC_CANCER_Y}
                stroke="#FDE68A"
                strokeWidth="1.4"
                strokeDasharray="6 5"
                opacity="0.7"
              />
              <text x="16" y={TROPIC_CANCER_Y - 6} fill="#FDE68A" fontSize="11.5" fontWeight="600">
                Chí tuyến Bắc
              </text>

              <line
                x1="10"
                y1={EQUATOR_Y}
                x2="690"
                y2={EQUATOR_Y}
                stroke={task2Solved ? '#FFFFFF' : '#FDE68A'}
                strokeWidth={task2Solved ? '3.5' : '2'}
                strokeDasharray={task2Solved ? undefined : '8 5'}
              />
              <text x="16" y={EQUATOR_Y - 7} fill="#FFFFFF" fontSize="12.5" fontWeight="700">
                Xích đạo (0°)
              </text>

              <line
                x1="10"
                y1={TROPIC_CAPRICORN_Y}
                x2="690"
                y2={TROPIC_CAPRICORN_Y}
                stroke="#FDE68A"
                strokeWidth="1.4"
                strokeDasharray="6 5"
                opacity="0.7"
              />
              <text x="16" y={TROPIC_CAPRICORN_Y - 6} fill="#FDE68A" fontSize="11.5" fontWeight="600">
                Chí tuyến Nam
              </text>

              {/* Drop Zones on Step 0 */}
              {CLIMATE_BELTS.map((belt) => {
                const isUnlocked = unlockedBelts[belt.id];
                const renderPin = (x: number, y: number, primary: boolean) => (
                  <g
                    key={`${belt.id}-${primary ? 'p' : 's'}`}
                    transform={`translate(${x}, ${y})`}
                    onClick={() => selectedBelt && handlePlaceBelt(belt.id, selectedBelt)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const d = e.dataTransfer.getData('text/plain');
                      if (d) handlePlaceBelt(belt.id, d);
                    }}
                    className={step === 0 && !isUnlocked ? 'cursor-pointer' : ''}
                  >
                    {step === 0 && !isUnlocked && (
                      <>
                        <rect
                          x="-58"
                          y="-14"
                          width="116"
                          height="28"
                          rx="8"
                          fill="#0C2338"
                          fillOpacity="0.88"
                          stroke="#FDE68A"
                          strokeWidth="2"
                          strokeDasharray="5 3"
                        />
                        <text
                          y="4.5"
                          textAnchor="middle"
                          fill="#FDE68A"
                          fontSize="11.5"
                          fontWeight="700"
                          pointerEvents="none"
                        >
                          {primary ? 'Thả đới khí hậu' : 'Cùng đới ?'}
                        </text>
                      </>
                    )}
                    {(isUnlocked || step > 0) && primary && (
                      <>
                        <rect
                          x="-66"
                          y="-13"
                          width="132"
                          height="26"
                          rx="7"
                          fill="#0C2338"
                          fillOpacity="0.88"
                        />
                        <text
                          y="4.5"
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="11.5"
                          fontWeight="700"
                          pointerEvents="none"
                        >
                          {belt.name}
                        </text>
                      </>
                    )}
                  </g>
                );
                return (
                  <g key={belt.id}>
                    {renderPin(belt.pinX, belt.pinY, true)}
                    {belt.secondaryPinX && belt.secondaryPinY && step > 0 && (
                      <g transform={`translate(${belt.secondaryPinX}, ${belt.secondaryPinY})`}>
                        <circle r="4" fill="#FFFFFF" opacity="0.85" />
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Desert callouts on Step 3 */}
              {step === 3 && (
                <g>
                  <text x="305" y="142" textAnchor="middle" fill="#0C2338" fontSize="14" fontWeight="800">
                    Hoang mạc Xa-ha-ra
                  </text>
                  <text x="382" y="476" textAnchor="middle" fill="#0C2338" fontSize="12" fontWeight="800">
                    Na-míp &amp; Ca-la-ha-ri
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Climate Legend */}
          <div className="px-5 py-3 bg-[#081A2B] border-t border-white/10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-200">
            {CLIMATE_BELTS.map((b) => (
              <span key={b.id} className="inline-flex items-center gap-2">
                <span
                  className="w-3.5 h-3.5 rounded-sm transition-colors duration-500"
                  style={{
                    backgroundColor:
                      unlockedBelts[b.id] || step > 0 ? b.activeColor : '#4A6178',
                  }}
                />
                <span>{b.name}</span>
              </span>
            ))}
          </div>
        </section>

        {/* Right: Tasks Panel (5 cols) */}
        <aside className="lg:col-span-5 bg-white rounded-2xl border border-[#D5E0EB] shadow-sm p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            {step === 0 && (
              <div className="space-y-4 animate-pop-in">
                <div className="text-xs font-bold text-[#D98A16]">
                  Nhiệm vụ 1 / 4 · Ghép đới khí hậu
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Ghép tên 4 đới khí hậu vào bản đồ
                </h2>
                <p className="text-sm text-[#4C6278]">
                  Khi ghép đúng, từng đới khí hậu trên bản đồ châu Phi sẽ sáng bừng màu sắc đặc trưng.
                </p>

                <div className="flex flex-wrap gap-2.5">
                  {remainingBelts.map((b) => {
                    const active = selectedBelt === b.id;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', b.id);
                          setSelectedBelt(b.id);
                        }}
                        onClick={() => setSelectedBelt(active ? null : b.id)}
                        className={`px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition-all cursor-grab active:cursor-grabbing ${
                          active
                            ? 'bg-[#D98A16] text-white border-[#D98A16] shadow-md'
                            : 'bg-[#FEF9EC] text-[#8A5600] border-[#F6D383] hover:border-[#D98A16]'
                        }`}
                      >
                        {b.name}
                      </button>
                    );
                  })}
                  {remainingBelts.length === 0 && (
                    <div className="text-sm font-semibold text-[#0D8A65]">
                      Bản đồ khí hậu châu Phi đã được mở màu hoàn toàn!
                    </div>
                  )}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4 animate-pop-in">
                <div className="text-xs font-bold text-[#D98A16]">
                  Nhiệm vụ 2 / 4 · Quan sát bản đồ
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Các đới khí hậu châu Phi phân bố như thế nào so với đường Xích đạo?
                </h2>
                <div className="space-y-2.5">
                  {[
                    'Chỉ phân bố ở phía bắc đường Xích đạo.',
                    'Phân bố gần như đối xứng qua đường Xích đạo ở hai bán cầu.',
                    'Phân bố ngẫu nhiên, không có quy luật rõ ràng.',
                    'Chỉ thay đổi từ tây sang đông.',
                  ].map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={task2Solved}
                      onClick={() => handleTask2(idx)}
                      className={`w-full text-left p-4 rounded-xl border text-[15px] font-medium transition-all flex items-center justify-between gap-3 cursor-pointer ${
                        task2Solved && idx === 1
                          ? 'bg-[#E6F7F1] border-[#0D8A65] text-[#064E3B]'
                          : 'bg-[#F4F7FA] border-[#D5E0EB] hover:border-[#D98A16] hover:bg-white'
                      }`}
                    >
                      <span>{opt}</span>
                      {task2Solved && idx === 1 && <Check className="w-5 h-5 text-[#0D8A65] shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4 animate-pop-in">
                <div className="text-xs font-bold text-[#D98A16]">
                  Nhiệm vụ 3 / 4 · Đặc điểm khí hậu
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Đặc điểm nổi bật nhất của khí hậu châu Phi là gì?
                </h2>
                <div className="space-y-2.5">
                  {[
                    'Nóng và khô bậc nhất thế giới, nhiệt độ trung bình năm phổ biến trên 20°C.',
                    'Lạnh quanh năm, nhiều băng tuyết bao phủ.',
                    'Ôn hòa, mát mẻ và mưa rất nhiều ở mọi nơi.',
                    'Có 4 mùa xuân, hạ, thu, đông rõ rệt trên toàn lục địa.',
                  ].map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={task3Solved}
                      onClick={() => handleTask3(idx)}
                      className={`w-full text-left p-4 rounded-xl border text-[15px] font-medium transition-all flex items-center justify-between gap-3 cursor-pointer ${
                        task3Solved && idx === 0
                          ? 'bg-[#E6F7F1] border-[#0D8A65] text-[#064E3B]'
                          : 'bg-[#F4F7FA] border-[#D5E0EB] hover:border-[#D98A16] hover:bg-white'
                      }`}
                    >
                      <span>{opt}</span>
                      {task3Solved && idx === 0 && <Check className="w-5 h-5 text-[#0D8A65] shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4 animate-pop-in">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D98A16]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Nhiệm vụ 4 / 4 · Giải thích ngắn (Điểm thưởng thảo luận!)</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Vì sao ở châu Phi có các hoang mạc lớn như Xa-ha-ra, Ca-la-ha-ri, Na-míp?
                </h2>
                <textarea
                  value={answerText}
                  onChange={(e) => setAnswerText(e.target.value)}
                  rows={3}
                  placeholder="Ghi ngắn gọn ý kiến thảo luận của các đội (không bắt buộc gõ)..."
                  className="w-full p-3.5 rounded-xl border border-[#D5E0EB] bg-[#F4F7FA] focus:bg-white focus:border-[#0B69A3] text-sm outline-none resize-none"
                />

                {!revealed ? (
                  <button
                    type="button"
                    onClick={() => {
                      setRevealed(true);
                      setTask4Done(true);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0C2338] hover:bg-[#143A5A] text-white font-semibold text-sm rounded-xl cursor-pointer"
                  >
                    <Lightbulb className="w-4 h-4 text-[#FDE68A]" />
                    <span>Hiện đáp án gợi ý</span>
                  </button>
                ) : (
                  <div className="space-y-3 animate-pop-in">
                    <div className="p-4 rounded-xl bg-[#FEF9EC] border border-[#F6D383] text-sm text-[#5C3D00] space-y-1.5">
                      <div className="font-bold">Đáp án chuẩn kiến thức SGK:</div>
                      <div>1. Hai chí tuyến (Bắc và Nam) đi qua giữa vùng Bắc Phi và Nam Phi (khu vực áp cao cận chí tuyến ít mưa).</div>
                      <div>2. Lãnh thổ rộng lớn, dạng hình khối nên ảnh hưởng của biển khó vào sâu nội địa.</div>
                      <div>3. Ảnh hưởng của gió Tín phong khô từ đất liền và dòng biển lạnh ven bờ (Ca-na-ri, Ben-ghê-la) làm giảm mưa.</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#F4F7FA]">
                      <div className="text-xs font-semibold text-[#4C6278] mb-2">
                        Giáo viên thưởng +15 điểm cho đội giải thích hay nhất:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {teams.map((t, idx) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => {
                              onAwardBonus(idx, 15);
                              setFeedback({
                                type: 'success',
                                title: `Đã thưởng +15 điểm cho ${t.name}!`,
                              });
                            }}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold text-white cursor-pointer hover:opacity-90 transition-opacity"
                            style={{ backgroundColor: t.color }}
                          >
                            +15đ · {t.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {feedback && (
              <FeedbackBox type={feedback.type} title={feedback.title} detail={feedback.detail} />
            )}
          </div>

          <div className="pt-4 border-t border-[#EBF0F5] flex items-center justify-between gap-3">
            <span className="text-xs text-[#4C6278]">Mỗi đáp án đúng: +10 điểm</span>
            <button
              type="button"
              disabled={!canContinue}
              onClick={goNext}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
                canContinue
                  ? 'bg-[#0D8A65] hover:bg-[#096B4E] text-white cursor-pointer shadow-sm'
                  : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
              }`}
            >
              <span>{step === 3 ? 'Mở khóa Trạm 4' : 'Nhiệm vụ tiếp theo'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}

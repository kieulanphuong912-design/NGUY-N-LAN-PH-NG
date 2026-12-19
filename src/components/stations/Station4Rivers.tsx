import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  AFRICA_CONTINENT_PATH,
  AFRICA_LAKES,
  AFRICA_RIVERS,
  AFRICA_VIEWBOX,
  EQUATOR_Y,
  MADAGASCAR_PATH,
} from '../../data/africaMapData';
import { RIVER_MATCH_ITEMS, STATIONS } from '../../data/gameContent';
import { FeedbackBox, StationHeader } from './StationHeader';

interface Station4Props {
  onScore: (points: number, isCorrect: boolean) => void;
  onComplete: () => void;
}

const STATION_META = STATIONS[3];
const STEP_LABELS = ['NV 1', 'NV 2', 'NV 3', 'NV 4', 'NV 5'];

export function Station4Rivers({ onScore, onComplete }: Station4Props) {
  const [step, setStep] = useState(0);

  const [litRivers, setLitRivers] = useState<Record<string, boolean>>({});
  const [litLakes, setLitLakes] = useState<Record<string, boolean>>({});

  // Task 4 matching
  const [matchedItems, setMatchedItems] = useState<Record<string, boolean>>({});
  const [selectedName, setSelectedName] = useState<string | null>(null);

  // Task 5 MCQ
  const [task5Solved, setTask5Solved] = useState(false);

  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'info';
    title: string;
    detail?: string;
  } | null>(null);

  const handleRiverClick = (riverId: string) => {
    if (step === 0) {
      if (litRivers.nile) return;
      if (riverId === 'nile') {
        setLitRivers((p) => ({ ...p, nile: true }));
        onScore(10, true);
        setFeedback({
          type: 'success',
          title: 'Tìm thấy Sông Nin! (+10 điểm)',
          detail: 'Dòng sông dài nhất thế giới (~6.650 km), chảy từ hồ Victoria lên phía bắc đổ ra Địa Trung Hải.',
        });
      } else {
        onScore(0, false);
        setFeedback({
          type: 'error',
          title: 'Đó chưa phải Sông Nin!',
          detail: 'Gợi ý: Sông Nin nằm ở phía đông bắc châu Phi, chảy qua hoang mạc Xa-ha-ra lên Địa Trung Hải.',
        });
      }
    } else if (step === 1) {
      if (litRivers.congo) return;
      if (riverId === 'congo') {
        setLitRivers((p) => ({ ...p, congo: true }));
        onScore(10, true);
        setFeedback({
          type: 'success',
          title: 'Tìm thấy Sông Công-gô! (+10 điểm)',
          detail: 'Chảy qua vùng xích đạo mưa nhiều ở Trung Phi, đổ ra Đại Tây Dương với lưu lượng nước rất lớn.',
        });
      } else {
        onScore(0, false);
        setFeedback({
          type: 'error',
          title: 'Chưa đúng sông Công-gô!',
          detail: 'Gợi ý: Sông Công-gô nằm ngay vùng Xích đạo ở Trung Phi, uốn cong đổ ra phía tây.',
        });
      }
    } else if (step === 2) {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Hãy nhấn vào mặt hồ tròn lớn ở Đông Phi!',
        detail: 'Hồ Victoria nằm ở khu vực sơn nguyên Đông Phi, ngay trên đường Xích đạo.',
      });
    }
  };

  const handleLakeClick = (lakeId: string) => {
    if (step !== 2 || litLakes.victoria) return;
    if (lakeId === 'victoria') {
      setLitLakes((p) => ({ ...p, victoria: true }));
      onScore(10, true);
      setFeedback({
        type: 'success',
        title: 'Phát sáng Hồ Victoria! (+10 điểm)',
        detail: 'Hồ nước ngọt lớn nhất châu Phi (68.800 km²), cung cấp nguồn nước quan trọng cho sông Nin.',
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Đó là một hồ khác!',
        detail: 'Hãy chọn hồ lớn nhất có hình bầu dục nằm ở phía đông đường Xích đạo.',
      });
    }
  };

  const handleMatchClue = (clueId: string) => {
    if (!selectedName || matchedItems[clueId]) return;
    if (selectedName === clueId) {
      setMatchedItems((p) => ({ ...p, [clueId]: true }));
      setSelectedName(null);
      onScore(10, true);
      setFeedback({
        type: 'success',
        title: 'Ghép cặp chính xác! (+10 điểm)',
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Chưa khớp đặc điểm sông/hồ này!',
        detail: 'Đọc kỹ hướng chảy, độ dài hoặc tên thác nổi tiếng để chọn đúng.',
      });
    }
  };

  const handleTask5 = (idx: number) => {
    if (task5Solved) return;
    if (idx === 1) {
      setTask5Solved(true);
      onScore(10, true);
      setFeedback({
        type: 'success',
        title: 'Chính xác! (+10 điểm)',
        detail:
          'Mạng lưới sông hồ châu Phi phân bố không đều: vùng xích đạo, nhiệt đới nhiều nước; vùng hoang mạc rất ít sông; Đông Phi có nhiều hồ kiến tạo dài và sâu.',
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Chưa đúng rồi!',
        detail: 'Quan sát bản đồ: ở khu vực hoang mạc Xa-ha-ra phía bắc hầu như không có sông lớn trừ sông Nin chảy qua.',
      });
    }
  };

  const canContinue =
    (step === 0 && litRivers.nile) ||
    (step === 1 && litRivers.congo) ||
    (step === 2 && litLakes.victoria) ||
    (step === 3 && Object.keys(matchedItems).length === RIVER_MATCH_ITEMS.length) ||
    (step === 4 && task5Solved);

  const goNext = () => {
    setFeedback(null);
    setSelectedName(null);
    if (step < 4) setStep(step + 1);
    else onComplete();
  };

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <StationHeader
        station={STATION_META}
        currentStep={step}
        totalSteps={5}
        stepLabels={STEP_LABELS}
        onJumpStep={(i) => {
          setFeedback(null);
          setStep(i);
        }}
      />

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Hydrography Map (7 cols) */}
        <section className="lg:col-span-7 bg-[#0C2338] rounded-2xl overflow-hidden shadow-md border border-[#1E3A54] flex items-center justify-center p-2 sm:p-4">
          <svg
            viewBox={AFRICA_VIEWBOX}
            className="w-full h-auto max-h-[550px] select-none"
            role="img"
            aria-label="Bản đồ sông và hồ lớn châu Phi"
          >
            <defs>
              <filter id="riverGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Continent base muted green/sand so glowing blue rivers stand out clearly */}
            <path d={AFRICA_CONTINENT_PATH} fill="#C9D6BE" stroke="#FFFFFF" strokeWidth="2.5" />
            <path d={MADAGASCAR_PATH} fill="#B8C9AB" stroke="#FFFFFF" strokeWidth="2" />

            {/* Subtle Sahara zone cue */}
            <ellipse cx="320" cy="165" rx="135" ry="58" fill="#E6CFA0" opacity="0.55" pointerEvents="none" />
            <text x="275" y="162" fill="#8C6D3F" fontSize="13" fontWeight="600" opacity="0.72" pointerEvents="none">
              Xa-ha-ra (rất ít sông)
            </text>

            {/* Equator dashed line */}
            <line
              x1="15"
              y1={EQUATOR_Y}
              x2="685"
              y2={EQUATOR_Y}
              stroke="#475569"
              strokeWidth="1.2"
              strokeDasharray="6 6"
              opacity="0.65"
            />
            <text x="18" y={EQUATOR_Y - 6} fill="#CBD5E1" fontSize="11.5">
              Xích đạo
            </text>

            {/* Rivers */}
            {AFRICA_RIVERS.map((river) => {
              const isLit = litRivers[river.id] || (step >= 3 && (river.id === 'nile' || river.id === 'congo'));
              return (
                <g key={river.id}>
                  {/* Wide transparent hit area for easy classroom tapping */}
                  <path
                    d={river.d}
                    fill="none"
                    stroke="transparent"
                    strokeWidth="26"
                    strokeLinecap="round"
                    className={step <= 2 ? 'cursor-pointer' : ''}
                    onClick={() => handleRiverClick(river.id)}
                  />
                  {/* Visible River Line */}
                  <path
                    d={river.d}
                    fill="none"
                    stroke={isLit ? '#00E5FF' : '#3B78A6'}
                    strokeWidth={isLit ? '6.5' : '4'}
                    strokeLinecap="round"
                    filter={isLit ? 'url(#riverGlow)' : undefined}
                    className="transition-all duration-500 pointer-events-none"
                  />
                  {/* Label after unlocked or during matching */}
                  {(isLit || step >= 4) && (
                    <g transform={`translate(${river.labelX}, ${river.labelY})`} pointerEvents="none">
                      <rect x="-46" y="-11" width="92" height="20" rx="5" fill="#0C2338" opacity="0.9" />
                      <text
                        y="3.5"
                        textAnchor="middle"
                        fill={isLit ? '#7DD3FC' : '#FFFFFF'}
                        fontSize="11"
                        fontWeight="700"
                      >
                        {river.name}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Lakes */}
            {AFRICA_LAKES.map((lake) => {
              const isLit = litLakes[lake.id] || (step >= 3 && lake.id === 'victoria');
              return (
                <g key={lake.id}>
                  <ellipse
                    cx={lake.cx}
                    cy={lake.cy}
                    rx={lake.rx + 12}
                    ry={lake.ry + 12}
                    fill="transparent"
                    className={step <= 2 ? 'cursor-pointer' : ''}
                    onClick={() => handleLakeClick(lake.id)}
                  />
                  <ellipse
                    cx={lake.cx}
                    cy={lake.cy}
                    rx={lake.rx}
                    ry={lake.ry}
                    fill={isLit ? '#00E5FF' : '#2E6FA1'}
                    stroke={isLit ? '#FFFFFF' : '#1E4E79'}
                    strokeWidth={isLit ? '2.5' : '1.5'}
                    filter={isLit ? 'url(#riverGlow)' : undefined}
                    className="transition-all duration-500 pointer-events-none"
                  />
                  {(isLit || step >= 4) && (
                    <text
                      x={lake.labelX}
                      y={lake.labelY}
                      fill="#0C2338"
                      fontSize="11.5"
                      fontWeight="800"
                      textAnchor="start"
                      pointerEvents="none"
                    >
                      {lake.name}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </section>

        {/* Right: Tasks Panel (5 cols) */}
        <aside className="lg:col-span-5 bg-white rounded-2xl border border-[#D5E0EB] shadow-sm p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            {step === 0 && (
              <div className="space-y-3 animate-pop-in">
                <div className="text-xs font-bold text-[#0D8A65]">
                  Nhiệm vụ 1 / 5 · Nhấn tìm trên bản đồ
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Hãy nhấn vào vị trí của Sông Nin
                </h2>
                <p className="text-sm leading-relaxed text-[#4C6278]">
                  Gợi ý: Đây là dòng sông dài nhất thế giới, chảy ngược lên phía bắc băng qua vùng hoang mạc khô hạn rồi đổ ra Địa Trung Hải.
                </p>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-3 animate-pop-in">
                <div className="text-xs font-bold text-[#0D8A65]">
                  Nhiệm vụ 2 / 5 · Nhấn tìm trên bản đồ
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Hãy nhấn vào vị trí của Sông Công-gô
                </h2>
                <p className="text-sm leading-relaxed text-[#4C6278]">
                  Gợi ý: Sông chảy qua bồn địa rộng lớn quanh Xích đạo có mưa quanh năm, đổ nước ra Đại Tây Dương ở phía tây.
                </p>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3 animate-pop-in">
                <div className="text-xs font-bold text-[#0D8A65]">
                  Nhiệm vụ 3 / 5 · Nhấn tìm trên bản đồ
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Hãy nhấn vào vị trí của Hồ Victoria
                </h2>
                <p className="text-sm leading-relaxed text-[#4C6278]">
                  Gợi ý: Hồ nước ngọt lớn nhất châu Phi, nằm trên sơn nguyên Đông Phi, ngay đầu nguồn của dòng sông Nin.
                </p>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4 animate-pop-in">
                <div className="text-xs font-bold text-[#0D8A65]">
                  Nhiệm vụ 4 / 5 · Ghép thông tin sông, hồ
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Ghép tên sông/hồ với mô tả đúng
                </h2>

                <div className="flex flex-wrap gap-2">
                  {RIVER_MATCH_ITEMS.filter((i) => !matchedItems[i.id]).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setSelectedName(selectedName === item.id ? null : item.id)
                      }
                      className={`px-3.5 py-2 rounded-lg text-sm font-bold border-2 cursor-pointer transition-all ${
                        selectedName === item.id
                          ? 'bg-[#0D8A65] text-white border-[#0D8A65]'
                          : 'bg-[#E6F7F1] text-[#065F46] border-[#8AD9BC] hover:border-[#0D8A65]'
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>

                <div className="space-y-2.5">
                  {RIVER_MATCH_ITEMS.map((item) => {
                    const done = matchedItems[item.id];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={done}
                        onClick={() => handleMatchClue(item.id)}
                        className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${
                          done
                            ? 'bg-[#E6F7F1] border-[#8AD9BC] text-[#064E3B]'
                            : selectedName
                              ? 'bg-white border-[#0D8A65]/60 hover:bg-[#F0FAF6] cursor-pointer'
                              : 'bg-[#F4F7FA] border-[#D5E0EB]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-bold mb-1">
                          <span>{done ? `✓ ${item.name}` : 'Chạm để ghép nhãn đang chọn'}</span>
                          <span className="font-mono text-[#0B69A3] tabular-nums">{item.stat}</span>
                        </div>
                        <div className="leading-snug">{item.clue}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4 animate-pop-in">
                <div className="text-xs font-bold text-[#0D8A65]">
                  Nhiệm vụ 5 / 5 · Nhận xét chung
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Nhận xét nào đúng về mạng lưới sông, hồ châu Phi?
                </h2>
                <div className="space-y-2.5">
                  {[
                    'Phân bố rất đồng đều khắp mọi nơi trên lục địa.',
                    'Phân bố không đều; hoang mạc rất ít sông, Đông Phi có nhiều hồ kiến tạo dài và sâu.',
                    'Châu Phi hoàn toàn không có hồ nước ngọt lớn nào.',
                    'Tất cả các sông đều ngắn, nhỏ và đổ ra Địa Trung Hải.',
                  ].map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={task5Solved}
                      onClick={() => handleTask5(idx)}
                      className={`w-full text-left p-4 rounded-xl border text-[15px] font-medium transition-all flex items-center justify-between gap-3 cursor-pointer ${
                        task5Solved && idx === 1
                          ? 'bg-[#E6F7F1] border-[#0D8A65] text-[#064E3B]'
                          : 'bg-[#F4F7FA] border-[#D5E0EB] hover:border-[#0D8A65] hover:bg-white'
                      }`}
                    >
                      <span>{opt}</span>
                      {task5Solved && idx === 1 && <Check className="w-5 h-5 text-[#0D8A65] shrink-0" />}
                    </button>
                  ))}
                </div>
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
              <span>{step === 4 ? 'Mở khóa Trạm 5' : 'Nhiệm vụ tiếp theo'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}

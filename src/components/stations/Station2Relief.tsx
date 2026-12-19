import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  AFRICA_CONTINENT_PATH,
  AFRICA_VIEWBOX,
  MADAGASCAR_PATH,
  RELIEF_FEATURES,
} from '../../data/africaMapData';
import { GAME_IMAGES } from '../../data/assets';
import { RELIEF_TYPE_ITEMS, STATIONS } from '../../data/gameContent';
import { SafeImage } from '../SafeImage';
import { FeedbackBox, StationHeader } from './StationHeader';

interface Station2Props {
  onScore: (points: number, isCorrect: boolean) => void;
  onComplete: () => void;
}

const STATION_META = STATIONS[1];
const STEP_LABELS = ['NV 1', 'NV 2', 'NV 3', 'NV 4'];
const TARGET_IDS = ['atlas', 'chad_basin', 'congo_basin', 'ethiopia', 'east_africa'];

export function Station2Relief({ onScore, onComplete }: Station2Props) {
  const [step, setStep] = useState(0);

  // Task 1: Map placement of 5 relief regions
  const [placed, setPlaced] = useState<Record<string, boolean>>({});
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);

  // Task 2: Match landform type to clue
  const [matchedTypes, setMatchedTypes] = useState<Record<string, boolean>>({});
  const [selectedType, setSelectedType] = useState<string | null>(null);

  // Task 3 & 4 MCQ
  const [task3Solved, setTask3Solved] = useState(false);
  const [task4Solved, setTask4Solved] = useState(false);

  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'info';
    title: string;
    detail?: string;
  } | null>(null);

  const remainingFeatures = RELIEF_FEATURES.filter(
    (f) => TARGET_IDS.includes(f.id) && !placed[f.id]
  );

  const handleDropFeature = (targetId: string, draggedId: string) => {
    if (placed[targetId]) return;
    if (targetId === draggedId) {
      const f = RELIEF_FEATURES.find((x) => x.id === targetId)!;
      setPlaced((prev) => ({ ...prev, [targetId]: true }));
      setSelectedLabel(null);
      onScore(10, true);
      setFeedback({
        type: 'success',
        title: `Đúng rồi: ${f.name}! (+10 điểm)`,
        detail: `${f.type} · ${f.shortHint}.`,
      });
    } else {
      onScore(0, false);
      const t = RELIEF_FEATURES.find((x) => x.id === targetId)!;
      setFeedback({
        type: 'error',
        title: 'Chưa khớp vị trí trên bản đồ địa hình!',
        detail: `Gợi ý vùng đang chọn: ${t.shortHint}.`,
      });
    }
  };

  const handleMatchType = (clueId: string) => {
    if (!selectedType || matchedTypes[clueId]) return;
    if (selectedType === clueId) {
      setMatchedTypes((prev) => ({ ...prev, [clueId]: true }));
      setSelectedType(null);
      onScore(10, true);
      setFeedback({
        type: 'success',
        title: 'Ghép cặp chính xác! (+10 điểm)',
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Khái niệm chưa khớp với đặc điểm mô tả!',
        detail: 'Thử đọc kỹ từ khóa về độ cao và bề mặt địa hình nhé.',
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
        title: 'Chính xác! (+10 điểm)',
        detail:
          'Núi Ki-li-man-gia-rô (5.895 m) là đỉnh núi cao nhất châu Phi, nằm trên sơn nguyên Đông Phi gần Xích đạo nhưng đỉnh vẫn có băng tuyết.',
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Chưa đúng rồi!',
        detail: 'Quan sát đỉnh núi có tuyết phủ phía sau các bậc sơn nguyên và hồ kiến tạo.',
      });
    }
  };

  const handleTask4 = (idx: number) => {
    if (task4Solved) return;
    if (idx === 2) {
      setTask4Solved(true);
      onScore(10, true);
      setFeedback({
        type: 'success',
        title: 'Hoàn hảo! (+10 điểm)',
        detail:
          'Châu Phi có địa hình khá đơn giản: toàn bộ lục địa như một khối sơn nguyên khổng lồ cao trung bình khoảng 750 m, ít núi cao và đồng bằng thấp.',
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Chưa đúng!',
        detail: 'Nhìn lại màu phân tầng độ cao trên bản đồ: phần lớn lãnh thổ châu Phi có màu vàng/cam (cao nguyên, sơn nguyên) xen các bồn địa.',
      });
    }
  };

  const canContinue =
    (step === 0 && Object.keys(placed).length === TARGET_IDS.length) ||
    (step === 1 && Object.keys(matchedTypes).length === RELIEF_TYPE_ITEMS.length) ||
    (step === 2 && task3Solved) ||
    (step === 3 && task4Solved);

  const goNext = () => {
    setFeedback(null);
    setSelectedLabel(null);
    setSelectedType(null);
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
        {/* Left: Relief Map OR Real Aerial Photograph (7 cols) */}
        <section className="lg:col-span-7 bg-[#0C2338] rounded-2xl overflow-hidden shadow-md border border-[#1E3A54] flex flex-col">
          {step === 2 ? (
            <div className="relative flex-1 min-h-[360px]">
              <SafeImage
                src={GAME_IMAGES.reliefHighland}
                alt="Toàn cảnh sơn nguyên Đông Phi, thung lũng tách giãn và đỉnh núi tuyết Ki-li-man-gia-rô"
                className="w-full h-full object-cover"
                fallbackLabel="Sơn nguyên Đông Phi và núi Ki-li-man-gia-rô"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#081A2B]/90 via-[#081A2B]/50 to-transparent text-white">
                <div className="text-sm font-bold text-[#FDE68A]">Hình ảnh địa hình thực tế</div>
                <div className="text-base font-medium mt-0.5">
                  Cảnh quan núi lửa, bậc sơn nguyên và hồ kiến tạo đặc trưng tại miền Đông châu Phi.
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 flex items-center justify-center p-2 sm:p-4">
                <svg
                  viewBox={AFRICA_VIEWBOX}
                  className="w-full h-auto max-h-[520px] select-none"
                  role="img"
                  aria-label="Bản đồ phân tầng độ cao địa hình châu Phi"
                >
                  <defs>
                    <clipPath id="africaReliefClip">
                      <path d={AFRICA_CONTINENT_PATH} />
                    </clipPath>
                  </defs>

                  {/* Base continent with warm plateau elevation tint */}
                  <path
                    d={AFRICA_CONTINENT_PATH}
                    fill="#DFC68E"
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />
                  <path d={MADAGASCAR_PATH} fill="#C9A361" stroke="#FFFFFF" strokeWidth="2" />

                  {/* Clipped hypsometric terrain overlays */}
                  <g clipPath="url(#africaReliefClip)">
                    {/* Coastal narrow lowland green strips */}
                    <path
                      d={AFRICA_CONTINENT_PATH}
                      fill="none"
                      stroke="#7DB87B"
                      strokeWidth="24"
                      opacity="0.72"
                    />
                    {/* Southern Africa elevated plateau */}
                    <ellipse cx="425" cy="465" rx="95" ry="75" fill="#C99652" opacity="0.55" />
                    {/* Major terrain polygons */}
                    {RELIEF_FEATURES.map((feat) => (
                      <path
                        key={feat.id}
                        d={feat.path}
                        fill={feat.fill}
                        stroke="#4A2D18"
                        strokeWidth="1.2"
                        opacity={placed[feat.id] ? '0.96' : '0.82'}
                      />
                    ))}
                  </g>

                  {/* Interactive Drop Pins on Step 0 */}
                  {RELIEF_FEATURES.filter((f) => TARGET_IDS.includes(f.id)).map((feat) => {
                    const isPlaced = placed[feat.id];
                    return (
                      <g
                        key={feat.id}
                        transform={`translate(${feat.x}, ${feat.y})`}
                        onClick={() => selectedLabel && handleDropFeature(feat.id, selectedLabel)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          const dragged = e.dataTransfer.getData('text/plain');
                          if (dragged) handleDropFeature(feat.id, dragged);
                        }}
                        className={step === 0 && !isPlaced ? 'cursor-pointer' : ''}
                      >
                        {step === 0 && !isPlaced && (
                          <circle
                            r="18"
                            fill="#0C2338"
                            fillOpacity="0.6"
                            stroke="#FDE68A"
                            strokeWidth="2.5"
                            strokeDasharray="4 3"
                          />
                        )}
                        {(isPlaced || step > 0) && (
                          <g>
                            <circle r="8" fill="#0D8A65" stroke="#FFFFFF" strokeWidth="2.5" />
                            <rect
                              x="-62"
                              y="11"
                              width="124"
                              height="21"
                              rx="6"
                              fill="#0C2338"
                              opacity="0.92"
                            />
                            <text
                              y="25.5"
                              textAnchor="middle"
                              fill="#FFFFFF"
                              fontSize="11"
                              fontWeight="700"
                              pointerEvents="none"
                            >
                              {feat.name}
                            </text>
                          </g>
                        )}
                        {step === 0 && !isPlaced && (
                          <text
                            y="4.5"
                            textAnchor="middle"
                            fill="#FDE68A"
                            fontSize="13"
                            fontWeight="800"
                            pointerEvents="none"
                          >
                            ?
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Hypsometric Legend */}
              <div className="px-5 py-3 bg-[#081A2B] border-t border-white/10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-200">
                <span className="inline-flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-sm bg-[#7DB87B]" /> Đồng bằng thấp (&lt;200 m)
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-sm bg-[#DFC68E]" /> Cao nguyên / Bồn địa (200–1.000 m)
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-sm bg-[#B86E34]" /> Sơn nguyên cao (1.000–2.000 m)
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-sm bg-[#8C4B2B]" /> Núi cao (&gt;2.000 m)
                </span>
              </div>
            </>
          )}
        </section>

        {/* Right: Tasks Panel (5 cols) */}
        <aside className="lg:col-span-5 bg-white rounded-2xl border border-[#D5E0EB] shadow-sm p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            {step === 0 && (
              <div className="space-y-4 animate-pop-in">
                <div className="text-xs font-bold text-[#A35A2C]">
                  Nhiệm vụ 1 / 4 · Ghép địa danh lên bản đồ
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Kéo thả 5 khu vực địa hình chính
                </h2>
                <p className="text-sm text-[#4C6278]">
                  Chọn một thẻ địa danh rồi nhấn (hoặc kéo thả) vào dấu chấm hỏi (?) tương ứng trên bản đồ phân tầng độ cao.
                </p>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  {remainingFeatures.map((f) => {
                    const active = selectedLabel === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', f.id);
                          setSelectedLabel(f.id);
                        }}
                        onClick={() => setSelectedLabel(active ? null : f.id)}
                        className={`px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition-all cursor-grab active:cursor-grabbing ${
                          active
                            ? 'bg-[#A35A2C] text-white border-[#A35A2C] shadow-md'
                            : 'bg-[#FBF4EE] text-[#7A3F1A] border-[#E5B893] hover:border-[#A35A2C]'
                        }`}
                      >
                        {f.name}
                      </button>
                    );
                  })}
                  {remainingFeatures.length === 0 && (
                    <div className="text-sm font-semibold text-[#0D8A65]">
                      Tuyệt vời! Cả 5 địa danh địa hình đều đã sáng trên bản đồ.
                    </div>
                  )}
                </div>

                {selectedLabel && (
                  <div className="p-3 rounded-xl bg-[#F4F7FA] text-xs text-[#4C6278]">
                    Đang chọn:{' '}
                    <strong className="text-[#0F2233]">
                      {RELIEF_FEATURES.find((x) => x.id === selectedLabel)?.name}
                    </strong>{' '}
                    — Hãy nhấn vào đúng vòng tròn (?) trên bản đồ!
                  </div>
                )}
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4 animate-pop-in">
                <div className="text-xs font-bold text-[#A35A2C]">
                  Nhiệm vụ 2 / 4 · Phân biệt dạng địa hình
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Ghép tên dạng địa hình với đặc điểm
                </h2>
                <div className="flex flex-wrap gap-2">
                  {RELIEF_TYPE_ITEMS.filter((i) => !matchedTypes[i.id]).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setSelectedType(selectedType === item.id ? null : item.id)
                      }
                      className={`px-3.5 py-2 rounded-lg text-sm font-bold border-2 cursor-pointer transition-all ${
                        selectedType === item.id
                          ? 'bg-[#A35A2C] text-white border-[#A35A2C]'
                          : 'bg-[#FBF4EE] text-[#7A3F1A] border-[#E5B893] hover:border-[#A35A2C]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-2.5">
                  {RELIEF_TYPE_ITEMS.map((item) => {
                    const done = matchedTypes[item.id];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={done}
                        onClick={() => handleMatchType(item.id)}
                        className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all ${
                          done
                            ? 'bg-[#E6F7F1] border-[#8AD9BC] text-[#064E3B]'
                            : selectedType
                              ? 'bg-white border-[#A35A2C]/60 hover:bg-[#FBF4EE] cursor-pointer'
                              : 'bg-[#F4F7FA] border-[#D5E0EB]'
                        }`}
                      >
                        <div className="font-bold text-xs mb-1">
                          {done ? `✓ ${item.label}` : 'Chọn nhãn rồi nhấn để ghép:'}
                        </div>
                        <div>{item.clue}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4 animate-pop-in">
                <div className="text-xs font-bold text-[#A35A2C]">
                  Nhiệm vụ 3 / 4 · Nhận diện qua ảnh thực tế
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Bức ảnh bên trái thuộc khu vực địa hình nào?
                </h2>
                <div className="space-y-2.5">
                  {[
                    'Sơn nguyên Đông Phi với đỉnh núi lửa Ki-li-man-gia-rô cao nhất châu Phi.',
                    'Đồng bằng ven biển Bắc Phi thấp phẳng.',
                    'Bồn địa Công-gô rậm rạp cây xanh.',
                    'Dãy núi trẻ Át-lát ở cực tây bắc châu Phi.',
                  ].map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={task3Solved}
                      onClick={() => handleTask3(idx)}
                      className={`w-full text-left p-4 rounded-xl border text-[15px] font-medium transition-all flex items-center justify-between gap-3 cursor-pointer ${
                        task3Solved && idx === 0
                          ? 'bg-[#E6F7F1] border-[#0D8A65] text-[#064E3B]'
                          : 'bg-[#F4F7FA] border-[#D5E0EB] hover:border-[#A35A2C] hover:bg-white'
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
                <div className="text-xs font-bold text-[#A35A2C]">
                  Nhiệm vụ 4 / 4 · Nhận xét đặc điểm chung
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Nhận xét nào đúng nhất về địa hình châu Phi?
                </h2>
                <div className="space-y-2.5">
                  {[
                    'Địa hình bị chia cắt mạnh với nhiều dãy núi trẻ rất cao chạy dọc chính giữa.',
                    'Đồng bằng thấp chiếm phần lớn diện tích lục địa.',
                    'Tương đối đơn giản; toàn bộ lục địa như một khối sơn nguyên khổng lồ xen các bồn địa.',
                    'Bề mặt thấp dần từ tây sang đông.',
                  ].map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={task4Solved}
                      onClick={() => handleTask4(idx)}
                      className={`w-full text-left p-4 rounded-xl border text-[15px] font-medium transition-all flex items-center justify-between gap-3 cursor-pointer ${
                        task4Solved && idx === 2
                          ? 'bg-[#E6F7F1] border-[#0D8A65] text-[#064E3B]'
                          : 'bg-[#F4F7FA] border-[#D5E0EB] hover:border-[#A35A2C] hover:bg-white'
                      }`}
                    >
                      <span>{opt}</span>
                      {task4Solved && idx === 2 && <Check className="w-5 h-5 text-[#0D8A65] shrink-0" />}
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
              <span>{step === 3 ? 'Mở khóa Trạm 3' : 'Nhiệm vụ tiếp theo'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}

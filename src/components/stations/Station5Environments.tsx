import { useMemo, useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { NATURAL_ENVIRONMENTS, STATIONS } from '../../data/gameContent';
import { SafeImage } from '../SafeImage';
import { FeedbackBox, StationHeader } from './StationHeader';

interface Station5Props {
  onScore: (points: number, isCorrect: boolean) => void;
  onComplete: () => void;
}

const STATION_META = STATIONS[4];
const STEP_LABELS = ['NV 1', 'NV 2', 'NV 3', 'NV 4', 'NV 5'];

// Deterministic shuffled order for visual challenge
const SHUFFLED_IDS: Array<'equatorial' | 'tropical' | 'desert' | 'subtropical'> = [
  'desert',
  'equatorial',
  'subtropical',
  'tropical',
];

export function Station5Environments({ onScore, onComplete }: Station5Props) {
  const [step, setStep] = useState(0);

  // Task 1: Photo identification
  const [photoMatched, setPhotoMatched] = useState<Record<string, boolean>>({});
  const [selectedChip, setSelectedChip] = useState<string | null>(null);

  // Task 2: Climate matching
  const [climateMatched, setClimateMatched] = useState<Record<string, boolean>>({});

  // Task 3: Vegetation matching
  const [vegMatched, setVegMatched] = useState<Record<string, boolean>>({});

  // Task 4: Order from Equator outward (1 -> 4)
  const [orderList, setOrderList] = useState<string[]>([]);
  const [orderSolved, setOrderSolved] = useState(false);

  // Task 5: Application MCQ
  const [task5Solved, setTask5Solved] = useState(false);

  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'info';
    title: string;
    detail?: string;
  } | null>(null);

  const displayEnvs = useMemo(
    () =>
      SHUFFLED_IDS.map((id) => NATURAL_ENVIRONMENTS.find((e) => e.id === id)!),
    []
  );

  // Generic match handler for Task 1, 2, 3
  const handleMatch = (
    targetId: string,
    chipId: string,
    state: Record<string, boolean>,
    setter: React.Dispatch<React.SetStateAction<Record<string, boolean>>>,
    successDetail?: string
  ) => {
    if (state[targetId]) return;
    if (targetId === chipId) {
      setter((p) => ({ ...p, [targetId]: true }));
      setSelectedChip(null);
      onScore(10, true);
      const env = NATURAL_ENVIRONMENTS.find((e) => e.id === targetId)!;
      setFeedback({
        type: 'success',
        title: `Chính xác: ${env.name}! (+10 điểm)`,
        detail: successDetail || env.locationNote,
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Chưa khớp rồi! Hãy quan sát kỹ cảnh quan và đặc điểm nhé.',
      });
    }
  };

  // Task 4: Click in order from Equator -> Poles
  const handleOrderPick = (id: string) => {
    if (orderSolved || orderList.includes(id)) return;
    const expectedIndex = orderList.length; // 0..3
    const expectedId = NATURAL_ENVIRONMENTS[expectedIndex].id;
    if (id === expectedId) {
      const next = [...orderList, id];
      setOrderList(next);
      if (next.length === 4) {
        setOrderSolved(true);
        onScore(10, true);
        setFeedback({
          type: 'success',
          title: 'Sắp xếp hoàn hảo! (+10 điểm)',
          detail:
            'Từ Xích đạo ra hai cực lần lượt là: Xích đạo → Nhiệt đới → Hoang mạc → Cận nhiệt (gần như đối xứng ở hai bán cầu).',
        });
      } else {
        setFeedback({
          type: 'info',
          title: `Đúng vị trí số ${next.length}! Chọn tiếp môi trường kế tiếp.`,
        });
      }
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Thứ tự chưa chính xác!',
        detail:
          'Bắt đầu từ môi trường nằm ngay đường Xích đạo (nóng ẩm quanh năm, rừng rậm xanh tốt) rồi tiến dần ra xa cực.',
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
        title: 'Xuất sắc! Hoàn thành câu hỏi cuối cùng! (+10 điểm)',
        detail:
          'Môi trường nhiệt đới và hoang mạc chiếm diện tích lớn nhất châu Phi. Vì vậy, trồng cây xanh, giữ nguồn nước và bảo vệ động vật hoang dã là nhiệm vụ cấp thiết.',
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Chưa đúng rồi!',
        detail: 'Nhớ lại bản đồ khí hậu: hai dải hoang mạc và xa-van nhiệt đới chiếm phần lớn diện tích lục địa châu Phi.',
      });
    }
  };

  const canContinue =
    (step === 0 && Object.keys(photoMatched).length === 4) ||
    (step === 1 && Object.keys(climateMatched).length === 4) ||
    (step === 2 && Object.keys(vegMatched).length === 4) ||
    (step === 3 && orderSolved) ||
    (step === 4 && task5Solved);

  const goNext = () => {
    setFeedback(null);
    setSelectedChip(null);
    if (step < 4) setStep(step + 1);
    else onComplete();
  };

  const activeMap = step === 0 ? photoMatched : step === 1 ? climateMatched : vegMatched;
  const availableChips = NATURAL_ENVIRONMENTS.filter((e) => !activeMap[e.id]);

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <StationHeader
        station={STATION_META}
        currentStep={step}
        totalSteps={5}
        stepLabels={STEP_LABELS}
        onJumpStep={(i) => {
          setFeedback(null);
          setSelectedChip(null);
          setStep(i);
        }}
      />

      <div className="bg-white rounded-2xl border border-[#D5E0EB] shadow-sm p-5 sm:p-7 space-y-6">
        {/* Steps 0, 1, 2: Visual 4-Environment Gallery Grid */}
        {step <= 2 && (
          <div className="space-y-5 animate-pop-in">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-[#2E7D87]">
                  Nhiệm vụ {step + 1} / 5 ·{' '}
                  {step === 0
                    ? 'Nhận diện qua hình ảnh'
                    : step === 1
                      ? 'Ghép với đặc điểm khí hậu'
                      : 'Ghép với thảm thực vật & động vật'}
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233] mt-0.5">
                  {step === 0 && 'Chọn tên đúng cho 4 cảnh quan châu Phi'}
                  {step === 1 && 'Ghép môi trường với đặc điểm khí hậu tương ứng'}
                  {step === 2 && 'Ghép môi trường với thảm thực vật đặc trưng'}
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {availableChips.map((env) => {
                  const isActive = selectedChip === env.id;
                  return (
                    <button
                      key={env.id}
                      type="button"
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', env.id);
                        setSelectedChip(env.id);
                      }}
                      onClick={() => setSelectedChip(isActive ? null : env.id)}
                      className={`px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all cursor-grab active:cursor-grabbing whitespace-nowrap ${
                        isActive
                          ? 'bg-[#0C2338] text-white border-[#0C2338] shadow-md'
                          : 'bg-[#F4F7FA] text-[#0F2233] border-[#CBD5E1] hover:border-[#0B69A3]'
                      }`}
                    >
                      {env.name}
                    </button>
                  );
                })}
                {availableChips.length === 0 && (
                  <span className="text-sm font-bold text-[#0D8A65]">
                    ✓ Đã ghép đủ 4 môi trường!
                  </span>
                )}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {displayEnvs.map((env) => {
                const isDone = activeMap[env.id];
                const setter =
                  step === 0
                    ? setPhotoMatched
                    : step === 1
                      ? setClimateMatched
                      : setVegMatched;

                return (
                  <div
                    key={env.id}
                    onClick={() =>
                      selectedChip && !isDone && handleMatch(env.id, selectedChip, activeMap, setter)
                    }
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const d = e.dataTransfer.getData('text/plain');
                      if (d) handleMatch(env.id, d, activeMap, setter);
                    }}
                    className={`rounded-2xl overflow-hidden border-2 transition-all flex flex-col ${
                      isDone
                        ? 'border-[#0D8A65] bg-[#F0FAF6]'
                        : selectedChip
                          ? 'border-dashed border-[#0B69A3] bg-[#F8FAFC] hover:bg-[#EFF6FB] cursor-pointer'
                          : 'border-[#D5E0EB] bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                      <SafeImage
                        src={env.image}
                        alt={env.name}
                        className="w-full h-full object-cover"
                        fallbackLabel={isDone ? env.name : 'Cảnh quan tự nhiên châu Phi'}
                      />
                      {isDone && (
                        <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#0D8A65] text-white flex items-center justify-center shadow-md">
                          <Check className="w-4 h-4" />
                        </div>
                      )}
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div className="text-sm text-[#2C4257] leading-relaxed">
                        {step === 0 && (
                          <span className="text-[#4C6278]">
                            Quan sát thực vật, màu đất và bầu trời trong ảnh để nhận diện đúng tên môi trường.
                          </span>
                        )}
                        {step === 1 && env.climateDesc}
                        {step === 2 && env.vegetationDesc}
                      </div>

                      <div
                        className={`px-3 py-2 rounded-lg text-center text-sm font-bold ${
                          isDone
                            ? 'bg-[#0D8A65] text-white'
                            : 'bg-white border border-dashed border-[#9FB3C8] text-[#4C6278]'
                        }`}
                      >
                        {isDone ? env.name : selectedChip ? 'Chạm để đặt nhãn tại đây' : 'Kéo thả hoặc chạm chọn nhãn'}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Ordering from Equator outward */}
        {step === 3 && (
          <div className="space-y-6 animate-pop-in">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-[#2E7D87]">
                  Nhiệm vụ 4 / 5 · Sắp xếp thứ tự phân bố địa lí
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233] mt-0.5">
                  Sắp xếp 4 môi trường từ đường Xích đạo tiến dần ra phía cực
                </h2>
              </div>
              {orderList.length > 0 && !orderSolved && (
                <button
                  type="button"
                  onClick={() => {
                    setOrderList([]);
                    setFeedback(null);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4C6278] hover:text-[#0F2233] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Xếp lại</span>
                </button>
              )}
            </div>

            {/* 4 Sequence Slots */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[0, 1, 2, 3].map((slotIdx) => {
                const pickedId = orderList[slotIdx];
                const env = pickedId
                  ? NATURAL_ENVIRONMENTS.find((e) => e.id === pickedId)
                  : null;
                return (
                  <div
                    key={slotIdx}
                    className={`rounded-xl border-2 p-4 min-h-[120px] flex flex-col justify-between ${
                      env
                        ? 'bg-[#F0FAF6] border-[#0D8A65]'
                        : 'bg-[#F4F7FA] border-dashed border-[#9FB3C8]'
                    }`}
                  >
                    <div className="text-xs font-bold text-[#4C6278]">
                      Vị trí {slotIdx + 1}{' '}
                      {slotIdx === 0 ? '· Gần Xích đạo nhất' : slotIdx === 3 ? '· Gần cực nhất' : ''}
                    </div>
                    {env ? (
                      <div className="font-display text-lg font-bold text-[#064E3B] mt-2">
                        {env.name}
                      </div>
                    ) : (
                      <div className="text-sm text-[#829AB1] mt-2">Chưa chọn</div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Selectable Cards */}
            {!orderSolved && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {displayEnvs
                  .filter((e) => !orderList.includes(e.id))
                  .map((env) => (
                    <button
                      key={env.id}
                      type="button"
                      onClick={() => handleOrderPick(env.id)}
                      className="text-left rounded-xl border border-[#D5E0EB] overflow-hidden hover:border-[#0B69A3] hover:shadow-md transition-all cursor-pointer bg-white"
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <SafeImage
                          src={env.image}
                          alt={env.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-3 font-bold text-sm text-[#0F2233] text-center">
                        {env.name}
                      </div>
                    </button>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* Step 4: Application MCQ */}
        {step === 4 && (
          <div className="grid lg:grid-cols-12 gap-6 items-center animate-pop-in">
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {NATURAL_ENVIRONMENTS.map((env) => (
                <div key={env.id} className="rounded-xl overflow-hidden aspect-[4/3] relative">
                  <SafeImage src={env.image} alt={env.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/75 to-transparent text-[11px] font-bold text-white">
                    {env.name}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-bold text-[#2E7D87]">
                Nhiệm vụ 5 / 5 · Nhận xét &amp; Vận dụng
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                Nhận xét nào đúng nhất về sự phân bố các môi trường tự nhiên ở châu Phi?
              </h2>
              <div className="space-y-2.5">
                {[
                  'Môi trường rừng xích đạo và cận nhiệt chiếm diện tích lớn nhất lục địa.',
                  'Phân bố gần như đối xứng qua Xích đạo; môi trường nhiệt đới và hoang mạc chiếm diện tích lớn nhất.',
                  'Châu Phi chỉ có duy nhất một kiểu môi trường hoang mạc.',
                  'Các môi trường thay đổi không theo quy luật vĩ độ.',
                ].map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={task5Solved}
                    onClick={() => handleTask5(idx)}
                    className={`w-full text-left p-4 rounded-xl border text-[15px] font-medium transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      task5Solved && idx === 1
                        ? 'bg-[#E6F7F1] border-[#0D8A65] text-[#064E3B]'
                        : 'bg-[#F4F7FA] border-[#D5E0EB] hover:border-[#2E7D87] hover:bg-white'
                    }`}
                  >
                    <span>{opt}</span>
                    {task5Solved && idx === 1 && <Check className="w-5 h-5 text-[#0D8A65] shrink-0" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {feedback && (
          <FeedbackBox type={feedback.type} title={feedback.title} detail={feedback.detail} />
        )}

        <div className="pt-4 border-t border-[#EBF0F5] flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-[#4C6278]">Mỗi đáp án đúng: +10 điểm · Sẵn sàng về đích!</span>
          <button
            type="button"
            disabled={!canContinue}
            onClick={goNext}
            className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
              canContinue
                ? 'bg-[#0D8A65] hover:bg-[#096B4E] text-white cursor-pointer shadow-sm'
                : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
            }`}
          >
            <span>{step === 4 ? 'Hoàn thành chuyến thám hiểm' : 'Nhiệm vụ tiếp theo'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  );
}

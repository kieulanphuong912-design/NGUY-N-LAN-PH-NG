import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  AFRICA_CONTINENT_PATH,
  AFRICA_VIEWBOX,
  ARABIA_ASIA_PATH,
  EQUATOR_Y,
  EUROPE_PATH,
  MADAGASCAR_PATH,
  TROPIC_CANCER_Y,
  TROPIC_CAPRICORN_Y,
} from '../../data/africaMapData';
import { STATIONS } from '../../data/gameContent';
import { FeedbackBox, StationHeader } from './StationHeader';

interface Station1Props {
  onScore: (points: number, isCorrect: boolean) => void;
  onComplete: () => void;
}

const STATION_META = STATIONS[0];
const STEP_LABELS = ['NV 1', 'NV 2', 'NV 3', 'NV 4', 'NV 5'];

export function Station1Location({ onScore, onComplete }: Station1Props) {
  const [step, setStep] = useState(0);

  // Track solved visuals on map
  const [hemisphereSolved, setHemisphereSolved] = useState(false);
  const [oceansPlaced, setOceansPlaced] = useState<Record<string, string>>({});
  const [seasPlaced, setSeasPlaced] = useState<Record<string, string>>({});
  const [equatorSolved, setEquatorSolved] = useState(false);
  const [relativeSolved, setRelativeSolved] = useState(false);

  // Selection for click-to-place OR drag
  const [selectedChip, setSelectedChip] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'info';
    title: string;
    detail?: string;
  } | null>(null);

  const goNextStep = () => {
    setFeedback(null);
    setSelectedChip(null);
    if (step < 4) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  // --- Task 1: MCQ Hemisphere ---
  const handleTask1 = (idx: number) => {
    if (hemisphereSolved) return;
    if (idx === 1) {
      setHemisphereSolved(true);
      onScore(10, true);
      setFeedback({
        type: 'success',
        title: 'Chính xác! (+10 điểm)',
        detail:
          'Châu Phi nằm chủ yếu ở bán cầu Đông và trải rộng về hai phía của đường Xích đạo (thuộc cả bán cầu Bắc và bán cầu Nam).',
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Chưa đúng rồi! Thử lại nhé.',
        detail: 'Quan sát vị trí của châu Phi so với đường Xích đạo (0°) và kinh tuyến gốc.',
      });
    }
  };

  // --- Task 2: Place Oceans ---
  const handlePlaceOcean = (zoneId: 'west_ocean' | 'east_ocean', label: string) => {
    if (oceansPlaced[zoneId]) return;
    const expected = zoneId === 'west_ocean' ? 'Đại Tây Dương' : 'Ấn Độ Dương';
    if (label === expected) {
      const next = { ...oceansPlaced, [zoneId]: label };
      setOceansPlaced(next);
      setSelectedChip(null);
      onScore(10, true);
      const doneAll = Object.keys(next).length === 2;
      setFeedback({
        type: 'success',
        title: doneAll ? 'Hoàn thành nhiệm vụ 2! (+10 điểm)' : `Đúng rồi: ${label}! (+10 điểm)`,
        detail:
          zoneId === 'west_ocean'
            ? 'Đại Tây Dương tiếp giáp toàn bộ bờ biển phía tây châu Phi.'
            : 'Ấn Độ Dương tiếp giáp phía đông và đông nam châu Phi.',
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Vị trí chưa khớp!',
        detail: 'Gợi ý: Đại Tây Dương nằm bên trái (phía tây), Ấn Độ Dương nằm bên phải (phía đông).',
      });
    }
  };

  // --- Task 3: Place Seas ---
  const handlePlaceSea = (zoneId: 'north_sea' | 'red_sea', label: string) => {
    if (seasPlaced[zoneId]) return;
    const expected = zoneId === 'north_sea' ? 'Địa Trung Hải' : 'Biển Đỏ';
    if (label === expected) {
      const next = { ...seasPlaced, [zoneId]: label };
      setSeasPlaced(next);
      setSelectedChip(null);
      onScore(10, true);
      const doneAll = Object.keys(next).length === 2;
      setFeedback({
        type: 'success',
        title: doneAll ? 'Hoàn thành nhiệm vụ 3! (+10 điểm)' : `Tuyệt vời: ${label}! (+10 điểm)`,
        detail:
          zoneId === 'north_sea'
            ? 'Địa Trung Hải nằm ở phía bắc, ngăn cách châu Phi với châu Âu.'
            : 'Biển Đỏ nằm ở phía đông bắc, ngăn cách châu Phi với bán đảo Ả-rập (châu Á).',
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Chưa đúng vị trí biển rồi!',
        detail: 'Địa Trung Hải ở phía bắc giáp châu Âu; Biển Đỏ hẹp và dài ở phía đông bắc.',
      });
    }
  };

  // --- Task 4: Click Equator region on map ---
  const handleMapBandClick = (band: 'north' | 'center' | 'south') => {
    if (step !== 3 || equatorSolved) return;
    if (band === 'center') {
      setEquatorSolved(true);
      onScore(10, true);
      setFeedback({
        type: 'success',
        title: 'Chuẩn xác! (+10 điểm)',
        detail:
          'Đường Xích đạo (0°) đi qua gần giữa lãnh thổ châu Phi, khiến phần lớn lục địa nằm giữa hai chí tuyến.',
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Chưa đúng khu vực rồi!',
        detail: 'Hãy nhấn vào phần giữa của lục địa châu Phi nơi đường nét đứt Xích đạo đi qua.',
      });
    }
  };

  // --- Task 5: Relative position ---
  const handleTask5 = (idx: number) => {
    if (relativeSolved) return;
    if (idx === 2) {
      setRelativeSolved(true);
      onScore(10, true);
      setFeedback({
        type: 'success',
        title: 'Xuất sắc! (+10 điểm)',
        detail:
          'Châu Phi ngăn cách với châu Âu bởi Địa Trung Hải và nối liền/ngăn cách với châu Á qua kênh đào Xuy-ê và Biển Đỏ.',
      });
    } else {
      onScore(0, false);
      setFeedback({
        type: 'error',
        title: 'Chưa chính xác!',
        detail: 'Quan sát hai vùng đất lục địa ở phía bắc (châu Âu) và đông bắc (châu Á) trên bản đồ.',
      });
    }
  };

  const oceanChips = ['Đại Tây Dương', 'Ấn Độ Dương'].filter(
    (c) => !Object.values(oceansPlaced).includes(c)
  );
  const seaChips = ['Địa Trung Hải', 'Biển Đỏ'].filter(
    (c) => !Object.values(seasPlaced).includes(c)
  );

  const canContinue =
    (step === 0 && hemisphereSolved) ||
    (step === 1 && Object.keys(oceansPlaced).length === 2) ||
    (step === 2 && Object.keys(seasPlaced).length === 2) ||
    (step === 3 && equatorSolved) ||
    (step === 4 && relativeSolved);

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

      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Interactive Africa Map (7 cols) */}
        <section className="lg:col-span-7 bg-[#0C2338] rounded-2xl overflow-hidden shadow-md border border-[#1E3A54] flex items-center justify-center p-2 sm:p-4">
          <svg
            viewBox={AFRICA_VIEWBOX}
            className="w-full h-auto max-h-[560px] select-none"
            role="img"
            aria-label="Bản đồ tương tác vị trí địa lí châu Phi"
          >
            {/* Ocean zones highlighting */}
            {step === 1 && (
              <>
                <rect
                  x="8"
                  y="240"
                  width="150"
                  height="260"
                  rx="16"
                  fill={oceansPlaced.west_ocean ? '#0EA5E9' : '#1E4E79'}
                  fillOpacity={oceansPlaced.west_ocean ? '0.45' : '0.4'}
                  stroke={oceansPlaced.west_ocean ? '#7DD3FC' : '#FDE68A'}
                  strokeWidth="2.5"
                  strokeDasharray={oceansPlaced.west_ocean ? undefined : '8 5'}
                  className={oceansPlaced.west_ocean ? '' : 'cursor-pointer hover:fill-[#2563EB]/40'}
                  onClick={() => selectedChip && handlePlaceOcean('west_ocean', selectedChip)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const label = e.dataTransfer.getData('text/plain');
                    if (label) handlePlaceOcean('west_ocean', label);
                  }}
                />
                <text
                  x="83"
                  y="374"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize={oceansPlaced.west_ocean ? '14' : '13'}
                  fontWeight="700"
                  pointerEvents="none"
                >
                  {oceansPlaced.west_ocean || 'Thả đại dương'}
                </text>

                <rect
                  x="542"
                  y="290"
                  width="150"
                  height="240"
                  rx="16"
                  fill={oceansPlaced.east_ocean ? '#0EA5E9' : '#1E4E79'}
                  fillOpacity={oceansPlaced.east_ocean ? '0.45' : '0.4'}
                  stroke={oceansPlaced.east_ocean ? '#7DD3FC' : '#FDE68A'}
                  strokeWidth="2.5"
                  strokeDasharray={oceansPlaced.east_ocean ? undefined : '8 5'}
                  className={oceansPlaced.east_ocean ? '' : 'cursor-pointer hover:fill-[#2563EB]/40'}
                  onClick={() => selectedChip && handlePlaceOcean('east_ocean', selectedChip)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const label = e.dataTransfer.getData('text/plain');
                    if (label) handlePlaceOcean('east_ocean', label);
                  }}
                />
                <text
                  x="617"
                  y="414"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize={oceansPlaced.east_ocean ? '14' : '13'}
                  fontWeight="700"
                  pointerEvents="none"
                >
                  {oceansPlaced.east_ocean || 'Thả đại dương'}
                </text>
              </>
            )}

            {/* Solved ocean labels shown on later steps */}
            {step > 1 && (
              <>
                <text x="84" y="380" textAnchor="middle" fill="#7DD3FC" fontSize="14" fontWeight="700">
                  Đại Tây Dương
                </text>
                <text x="615" y="420" textAnchor="middle" fill="#7DD3FC" fontSize="14" fontWeight="700">
                  Ấn Độ Dương
                </text>
              </>
            )}

            {/* Neighboring Europe & Asia */}
            <path
              d={EUROPE_PATH}
              fill={relativeSolved || step === 4 ? '#365D7E' : '#1D3C57'}
              stroke={relativeSolved ? '#FDE68A' : '#3E6587'}
              strokeWidth={relativeSolved ? '2.5' : '1.5'}
            />
            <text x="275" y="32" fill="#E2E8F0" fontSize="14" fontWeight="700" textAnchor="middle">
              {relativeSolved ? 'Châu Âu' : 'Châu Âu'}
            </text>

            <path
              d={ARABIA_ASIA_PATH}
              fill={relativeSolved || step === 4 ? '#365D7E' : '#1D3C57'}
              stroke={relativeSolved ? '#FDE68A' : '#3E6587'}
              strokeWidth={relativeSolved ? '2.5' : '1.5'}
            />
            <text x="580" y="128" fill="#E2E8F0" fontSize="14" fontWeight="700" textAnchor="middle">
              Châu Á
            </text>

            {/* Africa Continent Silhouette */}
            <path
              d={AFRICA_CONTINENT_PATH}
              fill={hemisphereSolved || equatorSolved || relativeSolved ? '#2F9E78' : '#356E66'}
              stroke={hemisphereSolved ? '#FDE68A' : '#FFFFFF'}
              strokeWidth="2.5"
              className="transition-colors duration-500"
            />
            <path
              d={MADAGASCAR_PATH}
              fill={hemisphereSolved || equatorSolved || relativeSolved ? '#2F9E78' : '#356E66'}
              stroke="#FFFFFF"
              strokeWidth="2"
              className="transition-colors duration-500"
            />

            {/* Task 4: Clickable North / Center / South regions for Equator */}
            {step === 3 && (
              <g>
                <rect
                  x="150"
                  y="72"
                  width="380"
                  height="168"
                  rx="12"
                  fill={equatorSolved ? 'transparent' : '#FFFFFF'}
                  fillOpacity={equatorSolved ? '0' : '0.08'}
                  stroke={equatorSolved ? 'none' : '#CBD5E1'}
                  strokeDasharray="6 6"
                  className={equatorSolved ? '' : 'cursor-pointer hover:fill-[#FDE68A]/20'}
                  onClick={() => handleMapBandClick('north')}
                />
                <text x="278" y="156" fill="#FFFFFF" fontSize="15" fontWeight="700" textAnchor="middle" pointerEvents="none">
                  Bắc Phi
                </text>

                <rect
                  x="150"
                  y="246"
                  width="380"
                  height="128"
                  rx="12"
                  fill={equatorSolved ? '#FDE68A' : '#FFFFFF'}
                  fillOpacity={equatorSolved ? '0.28' : '0.1'}
                  stroke={equatorSolved ? '#FDE68A' : '#CBD5E1'}
                  strokeWidth={equatorSolved ? '3' : '1.5'}
                  strokeDasharray={equatorSolved ? undefined : '6 6'}
                  className={equatorSolved ? '' : 'cursor-pointer hover:fill-[#FDE68A]/25'}
                  onClick={() => handleMapBandClick('center')}
                />
                <text x="380" y="344" fill="#FDE68A" fontSize="15" fontWeight="800" textAnchor="middle" pointerEvents="none">
                  {equatorSolved ? 'Xích đạo đi qua giữa châu Phi!' : 'Khu vực giữa châu Phi'}
                </text>

                <rect
                  x="290"
                  y="382"
                  width="210"
                  height="170"
                  rx="12"
                  fill={equatorSolved ? 'transparent' : '#FFFFFF'}
                  fillOpacity={equatorSolved ? '0' : '0.08'}
                  stroke={equatorSolved ? 'none' : '#CBD5E1'}
                  strokeDasharray="6 6"
                  className={equatorSolved ? '' : 'cursor-pointer hover:fill-[#FDE68A]/20'}
                  onClick={() => handleMapBandClick('south')}
                />
                <text x="415" y="472" fill="#FFFFFF" fontSize="15" fontWeight="700" textAnchor="middle" pointerEvents="none">
                  Nam Phi
                </text>
              </g>
            )}

            {/* Latitudes */}
            <line
              x1="0"
              y1={TROPIC_CANCER_Y}
              x2="700"
              y2={TROPIC_CANCER_Y}
              stroke="#9FBAD1"
              strokeWidth="1.2"
              strokeDasharray="6 6"
              opacity="0.65"
            />
            <text x="14" y={TROPIC_CANCER_Y - 6} fill="#CBD5E1" fontSize="11.5">
              Chí tuyến Bắc (23°27'B)
            </text>

            <line
              x1="0"
              y1={TROPIC_CAPRICORN_Y}
              x2="700"
              y2={TROPIC_CAPRICORN_Y}
              stroke="#9FBAD1"
              strokeWidth="1.2"
              strokeDasharray="6 6"
              opacity="0.65"
            />
            <text x="14" y={TROPIC_CAPRICORN_Y - 6} fill="#CBD5E1" fontSize="11.5">
              Chí tuyến Nam (23°27'N)
            </text>

            {/* Equator glowing line */}
            <line
              x1="0"
              y1={EQUATOR_Y}
              x2="700"
              y2={EQUATOR_Y}
              stroke={equatorSolved || hemisphereSolved ? '#FDE68A' : '#FFFFFF'}
              strokeWidth={equatorSolved ? '4' : '2'}
              strokeDasharray={equatorSolved ? undefined : '8 6'}
              opacity={equatorSolved ? '1' : '0.8'}
            />
            <text
              x="14"
              y={EQUATOR_Y - 8}
              fill="#FDE68A"
              fontSize="13"
              fontWeight="700"
            >
              Xích đạo (0°)
            </text>

            {/* Task 3: Sea Drop Zones */}
            {step === 2 && (
              <>
                <rect
                  x="220"
                  y="52"
                  width="180"
                  height="38"
                  rx="10"
                  fill={seasPlaced.north_sea ? '#0EA5E9' : '#1E4E79'}
                  fillOpacity="0.88"
                  stroke={seasPlaced.north_sea ? '#7DD3FC' : '#FDE68A'}
                  strokeWidth="2.5"
                  strokeDasharray={seasPlaced.north_sea ? undefined : '6 4'}
                  className={seasPlaced.north_sea ? '' : 'cursor-pointer'}
                  onClick={() => selectedChip && handlePlaceSea('north_sea', selectedChip)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const label = e.dataTransfer.getData('text/plain');
                    if (label) handlePlaceSea('north_sea', label);
                  }}
                />
                <text
                  x="310"
                  y="76"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="13"
                  fontWeight="700"
                  pointerEvents="none"
                >
                  {seasPlaced.north_sea || 'Thả tên biển phía bắc'}
                </text>

                <rect
                  x="442"
                  y="148"
                  width="102"
                  height="38"
                  rx="10"
                  fill={seasPlaced.red_sea ? '#0EA5E9' : '#1E4E79'}
                  fillOpacity="0.92"
                  stroke={seasPlaced.red_sea ? '#7DD3FC' : '#FDE68A'}
                  strokeWidth="2.5"
                  strokeDasharray={seasPlaced.red_sea ? undefined : '6 4'}
                  className={seasPlaced.red_sea ? '' : 'cursor-pointer'}
                  onClick={() => selectedChip && handlePlaceSea('red_sea', selectedChip)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const label = e.dataTransfer.getData('text/plain');
                    if (label) handlePlaceSea('red_sea', label);
                  }}
                />
                <text
                  x="493"
                  y="172"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="12.5"
                  fontWeight="700"
                  pointerEvents="none"
                >
                  {seasPlaced.red_sea || 'Biển đông bắc'}
                </text>
              </>
            )}

            {/* Solved Sea Labels on Step 4 */}
            {step >= 3 && (
              <>
                <text x="330" y="75" textAnchor="middle" fill="#BAE6FD" fontSize="13" fontWeight="700">
                  Địa Trung Hải
                </text>
                <text x="502" y="168" textAnchor="middle" fill="#BAE6FD" fontSize="12" fontWeight="700">
                  Biển Đỏ
                </text>
              </>
            )}

            {/* Suez marker when Task 5 solved */}
            {relativeSolved && (
              <g>
                <circle cx="456" cy="112" r="8" fill="#FDE68A" stroke="#0C2338" strokeWidth="2" />
                <text x="468" y="106" fill="#FDE68A" fontSize="12" fontWeight="800">
                  Kênh đào Xuy-ê
                </text>
              </g>
            )}
          </svg>
        </section>

        {/* Right: Task Panel (5 cols) */}
        <aside className="lg:col-span-5 bg-white rounded-2xl border border-[#D5E0EB] shadow-sm p-6 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            {step === 0 && (
              <div className="space-y-4 animate-pop-in">
                <div className="text-xs font-bold text-[#0B69A3]">Nhiệm vụ 1 / 5 · Trắc nghiệm</div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Châu Phi nằm ở bán cầu nào?
                </h2>
                <div className="space-y-2.5">
                  {[
                    'Chỉ nằm hoàn toàn ở bán cầu Bắc và bán cầu Tây.',
                    'Nằm chủ yếu ở bán cầu Đông, trải rộng hai phía đường Xích đạo (thuộc cả Bắc và Nam).',
                    'Chỉ nằm hoàn toàn ở bán cầu Nam.',
                    'Nằm hoàn toàn ở bán cầu Tây, cách xa Xích đạo.',
                  ].map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={hemisphereSolved}
                      onClick={() => handleTask1(idx)}
                      className={`w-full text-left p-4 rounded-xl border text-[15px] font-medium transition-all flex items-center justify-between gap-3 cursor-pointer ${
                        hemisphereSolved && idx === 1
                          ? 'bg-[#E6F7F1] border-[#0D8A65] text-[#064E3B]'
                          : 'bg-[#F4F7FA] border-[#D5E0EB] hover:border-[#0B69A3] hover:bg-white text-[#0F2233]'
                      }`}
                    >
                      <span>{opt}</span>
                      {hemisphereSolved && idx === 1 && <Check className="w-5 h-5 text-[#0D8A65] shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4 animate-pop-in">
                <div className="text-xs font-bold text-[#0B69A3]">
                  Nhiệm vụ 2 / 5 · Kéo thả hoặc chạm đặt
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Xác định 2 đại dương tiếp giáp châu Phi
                </h2>
                <p className="text-sm text-[#4C6278]">
                  Kéo tên đại dương thả vào ô nét đứt trên bản đồ (hoặc nhấn chọn thẻ tên bên dưới rồi nhấn vào ô trên bản đồ).
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  {oceanChips.map((chip) => {
                    const active = selectedChip === chip;
                    return (
                      <button
                        key={chip}
                        type="button"
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', chip);
                          setSelectedChip(chip);
                        }}
                        onClick={() => setSelectedChip(active ? null : chip)}
                        className={`px-5 py-3 rounded-xl font-bold text-sm border-2 transition-all cursor-grab active:cursor-grabbing ${
                          active
                            ? 'bg-[#0B69A3] text-white border-[#0B69A3] shadow-md'
                            : 'bg-[#EFF6FB] text-[#0B69A3] border-[#9CC7E4] hover:border-[#0B69A3]'
                        }`}
                      >
                        {chip}
                      </button>
                    );
                  })}
                  {oceanChips.length === 0 && (
                    <div className="text-sm font-semibold text-[#0D8A65]">
                      Đã ghép đủ cả 2 đại dương!
                    </div>
                  )}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4 animate-pop-in">
                <div className="text-xs font-bold text-[#0B69A3]">
                  Nhiệm vụ 3 / 5 · Kéo thả hoặc chạm đặt
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Xác định các biển tiếp giáp châu Phi
                </h2>
                <p className="text-sm text-[#4C6278]">
                  Kéo hoặc chạm chọn tên biển rồi đặt vào vùng biển phía bắc và phía đông bắc trên bản đồ.
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  {seaChips.map((chip) => {
                    const active = selectedChip === chip;
                    return (
                      <button
                        key={chip}
                        type="button"
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', chip);
                          setSelectedChip(chip);
                        }}
                        onClick={() => setSelectedChip(active ? null : chip)}
                        className={`px-5 py-3 rounded-xl font-bold text-sm border-2 transition-all cursor-grab active:cursor-grabbing ${
                          active
                            ? 'bg-[#0B69A3] text-white border-[#0B69A3] shadow-md'
                            : 'bg-[#EFF6FB] text-[#0B69A3] border-[#9CC7E4] hover:border-[#0B69A3]'
                        }`}
                      >
                        {chip}
                      </button>
                    );
                  })}
                  {seaChips.length === 0 && (
                    <div className="text-sm font-semibold text-[#0D8A65]">
                      Đã xác định chính xác cả 2 biển tiếp giáp!
                    </div>
                  )}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4 animate-pop-in">
                <div className="text-xs font-bold text-[#0B69A3]">
                  Nhiệm vụ 4 / 5 · Nhấn trực tiếp lên bản đồ
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Đường Xích đạo đi qua khu vực nào của châu Phi?
                </h2>
                <p className="text-sm text-[#4C6278]">
                  Hãy quan sát đường Xích đạo (0°) và nhấn trực tiếp vào 1 trong 3 khung khu vực trên bản đồ bên trái (Bắc Phi, khu vực giữa châu Phi, hoặc Nam Phi).
                </p>
                {equatorSolved && (
                  <div className="p-3.5 rounded-xl bg-[#FEF9E7] text-sm text-[#784A00]">
                    Hệ quả địa lí: Lãnh thổ châu Phi nằm cân đối giữa hai chí tuyến Bắc và Nam nên nhận được lượng nhiệt mặt trời rất lớn.
                  </div>
                )}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4 animate-pop-in">
                <div className="text-xs font-bold text-[#0B69A3]">Nhiệm vụ 5 / 5 · Trắc nghiệm</div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Vị trí của châu Phi so với châu Âu và châu Á?
                </h2>
                <div className="space-y-2.5">
                  {[
                    'Nằm tách biệt hoàn toàn, không gần châu Âu lẫn châu Á.',
                    'Nối liền với châu Âu ở phía nam, ngăn cách châu Á bởi Đại Tây Dương.',
                    'Ngăn cách châu Âu bởi Địa Trung Hải; tiếp giáp châu Á qua kênh đào Xuy-ê và Biển Đỏ.',
                    'Nằm ở phía đông của châu Á và phía tây của châu Mỹ.',
                  ].map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={relativeSolved}
                      onClick={() => handleTask5(idx)}
                      className={`w-full text-left p-4 rounded-xl border text-[15px] font-medium transition-all flex items-center justify-between gap-3 cursor-pointer ${
                        relativeSolved && idx === 2
                          ? 'bg-[#E6F7F1] border-[#0D8A65] text-[#064E3B]'
                          : 'bg-[#F4F7FA] border-[#D5E0EB] hover:border-[#0B69A3] hover:bg-white text-[#0F2233]'
                      }`}
                    >
                      <span>{opt}</span>
                      {relativeSolved && idx === 2 && <Check className="w-5 h-5 text-[#0D8A65] shrink-0" />}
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
              onClick={goNextStep}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
                canContinue
                  ? 'bg-[#0D8A65] hover:bg-[#096B4E] text-white cursor-pointer shadow-sm'
                  : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
              }`}
            >
              <span>{step === 4 ? 'Mở khóa Trạm 2' : 'Nhiệm vụ tiếp theo'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}

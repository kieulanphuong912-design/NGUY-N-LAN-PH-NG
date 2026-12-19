import { ArrowRight, Check, Lock, Play, Trophy } from 'lucide-react';
import {
  AFRICA_CONTINENT_PATH,
  AFRICA_VIEWBOX,
  ARABIA_ASIA_PATH,
  EQUATOR_Y,
  EUROPE_PATH,
  MADAGASCAR_PATH,
  TROPIC_CANCER_Y,
  TROPIC_CAPRICORN_Y,
} from '../data/africaMapData';
import { STATIONS } from '../data/gameContent';
import { StationId, Team } from '../types/game';
import { BadgeIcon } from './BadgeIcon';

interface JourneyMapScreenProps {
  teams: Team[];
  unlockedStations: StationId[];
  completedStations: StationId[];
  onEnterStation: (id: StationId) => void;
  onViewVictory: () => void;
}

export function JourneyMapScreen({
  teams,
  unlockedStations,
  completedStations,
  onEnterStation,
  onViewVictory,
}: JourneyMapScreenProps) {
  const allCompleted = completedStations.length === 5;
  const routePath = STATIONS.map((s, i) => `${i === 0 ? 'M' : 'L'} ${s.mapX} ${s.mapY}`).join(' ');

  const sortedTeams = [...teams].sort((a, b) => b.score - a.score);

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left/Center: Stylized Interactive Africa Map (7 cols) */}
        <section className="lg:col-span-7 bg-[#0C2338] rounded-2xl overflow-hidden shadow-lg border border-[#1E3A54] flex flex-col">
          <div className="px-6 py-4 flex items-center justify-between gap-4 border-b border-white/10">
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
                Bản đồ hành trình khám phá châu Phi
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                Chọn trạm đang mở khóa để bắt đầu thử thách cùng Alex
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="font-mono text-lg font-bold text-[#FDE68A] tabular-nums">
                {completedStations.length}/5
              </div>
              <div className="text-[11px] text-slate-300">trạm hoàn thành</div>
            </div>
          </div>

          <div className="relative flex-1 flex items-center justify-center p-2 sm:p-4 bg-[radial-gradient(ellipse_at_center,_#184469_0%,_#0C2338_72%)]">
            <svg
              viewBox={AFRICA_VIEWBOX}
              className="w-full h-auto max-h-[600px] select-none"
              role="img"
              aria-label="Bản đồ tương tác 5 trạm thám hiểm châu Phi"
            >
              <defs>
                <linearGradient id="africaLandGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#F0D18A" />
                  <stop offset="30%" stopColor="#E5C072" />
                  <stop offset="50%" stopColor="#77B57E" />
                  <stop offset="72%" stopColor="#C9BA7B" />
                  <stop offset="100%" stopColor="#8DB48E" />
                </linearGradient>
                <filter id="landShadow" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#04101C" floodOpacity="0.45" />
                </filter>
              </defs>

              {/* Subtle ocean latitude/longitude gridlines */}
              <g stroke="#2B5B84" strokeWidth="1" strokeDasharray="4 6" opacity="0.45">
                <line x1="0" y1={TROPIC_CANCER_Y} x2="700" y2={TROPIC_CANCER_Y} />
                <line x1="0" y1={TROPIC_CAPRICORN_Y} x2="700" y2={TROPIC_CAPRICORN_Y} />
                <line x1="175" y1="0" x2="175" y2="620" />
                <line x1="350" y1="0" x2="350" y2="620" />
                <line x1="525" y1="0" x2="525" y2="620" />
              </g>

              {/* Equator line */}
              <line
                x1="0"
                y1={EQUATOR_Y}
                x2="700"
                y2={EQUATOR_Y}
                stroke="#FDE68A"
                strokeWidth="1.5"
                strokeDasharray="7 5"
                opacity="0.6"
              />
              <text x="14" y={EQUATOR_Y - 7} fill="#FDE68A" fontSize="12" fontWeight="600" opacity="0.85">
                Xích đạo (0°)
              </text>
              <text x="14" y={TROPIC_CANCER_Y - 7} fill="#9FBAD1" fontSize="11" opacity="0.8">
                Chí tuyến Bắc
              </text>
              <text x="14" y={TROPIC_CAPRICORN_Y - 7} fill="#9FBAD1" fontSize="11" opacity="0.8">
                Chí tuyến Nam
              </text>

              {/* Neighboring continents muted */}
              <path d={EUROPE_PATH} fill="#1E3F5C" stroke="#31587A" strokeWidth="1.5" opacity="0.85" />
              <text x="278" y="34" fill="#9FBAD1" fontSize="13" fontWeight="600" textAnchor="middle" opacity="0.8">
                Châu Âu
              </text>
              <path d={ARABIA_ASIA_PATH} fill="#1E3F5C" stroke="#31587A" strokeWidth="1.5" opacity="0.85" />
              <text x="582" y="128" fill="#9FBAD1" fontSize="13" fontWeight="600" textAnchor="middle" opacity="0.8">
                Châu Á
              </text>

              {/* Main Ocean Labels */}
              <text x="98" y="395" fill="#7FB3D5" fontSize="14" fontWeight="600" textAnchor="middle" opacity="0.85">
                Đại Tây
              </text>
              <text x="98" y="413" fill="#7FB3D5" fontSize="14" fontWeight="600" textAnchor="middle" opacity="0.85">
                Dương
              </text>
              <text x="615" y="432" fill="#7FB3D5" fontSize="14" fontWeight="600" textAnchor="middle" opacity="0.85">
                Ấn Độ
              </text>
              <text x="615" y="450" fill="#7FB3D5" fontSize="14" fontWeight="600" textAnchor="middle" opacity="0.85">
                Dương
              </text>

              {/* Africa Continent & Madagascar */}
              <g filter="url(#landShadow)">
                <path
                  d={AFRICA_CONTINENT_PATH}
                  fill="url(#africaLandGrad)"
                  stroke="#0C2338"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path
                  d={MADAGASCAR_PATH}
                  fill="#8DB48E"
                  stroke="#0C2338"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </g>

              {/* Stylized Compass Rose in bottom-left ocean */}
              <g transform="translate(88, 535)" opacity="0.72">
                <circle r="28" fill="none" stroke="#FDE68A" strokeWidth="1.2" opacity="0.55" />
                <polygon points="0,-24 5,-5 0,0 -5,-5" fill="#FDE68A" />
                <polygon points="0,24 5,5 0,0 -5,5" fill="#9FBAD1" />
                <polygon points="-24,0 -5,-5 0,0 -5,5" fill="#9FBAD1" />
                <polygon points="24,0 5,-5 0,0 5,5" fill="#9FBAD1" />
                <text x="0" y="-32" fill="#FDE68A" fontSize="11" fontWeight="700" textAnchor="middle">
                  B
                </text>
              </g>

              {/* Connecting Route Line */}
              <path
                d={routePath}
                fill="none"
                stroke="#0F2233"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.35"
              />
              <path
                d={routePath}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeDasharray="10 8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-route-dash"
              />

              {/* 5 Station Pins */}
              {STATIONS.map((station) => {
                const isUnlocked = unlockedStations.includes(station.id);
                const isCompleted = completedStations.includes(station.id);
                const isNext = isUnlocked && !isCompleted;

                return (
                  <g
                    key={station.id}
                    transform={`translate(${station.mapX}, ${station.mapY})`}
                    onClick={() => isUnlocked && onEnterStation(station.id)}
                    className={isUnlocked ? 'cursor-pointer group' : 'cursor-not-allowed'}
                    role="button"
                    tabIndex={isUnlocked ? 0 : -1}
                    aria-label={`${station.title} - ${
                      isCompleted ? 'Đã hoàn thành' : isUnlocked ? 'Đang mở khóa' : 'Đã khóa'
                    }`}
                    onKeyDown={(e) => {
                      if (isUnlocked && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        onEnterStation(station.id);
                      }
                    }}
                  >
                    {/* Pulse ring for active next station */}
                    {isNext && (
                      <circle
                        r="31"
                        fill={station.color}
                        opacity="0.35"
                        className="animate-pin-glow"
                      />
                    )}

                    {/* Main pin body */}
                    <circle
                      r="22"
                      fill={isCompleted ? '#0D8A65' : isUnlocked ? station.color : '#475569'}
                      stroke={isCompleted ? '#FDE68A' : '#FFFFFF'}
                      strokeWidth="3.5"
                      className={isUnlocked ? 'transition-transform duration-200 group-hover:scale-110' : ''}
                    />

                    {/* Pin content */}
                    {isCompleted ? (
                      <path
                        d="M -8 0 L -2 6 L 9 -6"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ) : isUnlocked ? (
                      <text
                        y="6"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="18"
                        fontWeight="800"
                        fontFamily="Bricolage Grotesque, Be Vietnam Pro, sans-serif"
                      >
                        {station.id}
                      </text>
                    ) : (
                      <g fill="none" stroke="#CBD5E1" strokeWidth="2.2" strokeLinecap="round">
                        <rect x="-7" y="-2" width="14" height="10" rx="2" fill="#334155" />
                        <path d="M -4 -2 V -6 A 4 4 0 0 1 4 -6 V -2" />
                      </g>
                    )}

                    {/* Station Label Plate */}
                    <g transform="translate(0, 34)">
                      <rect
                        x="-58"
                        y="-10"
                        width="116"
                        height="22"
                        rx="6"
                        fill="#0C2338"
                        opacity="0.92"
                      />
                      <text
                        y="5"
                        textAnchor="middle"
                        fill={isCompleted ? '#6EE7B7' : isUnlocked ? '#FFFFFF' : '#CBD5E1'}
                        fontSize="11.5"
                        fontWeight="700"
                      >
                        {`Trạm ${station.id}: ${station.shortTitle}`}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>
        </section>

        {/* Right: Station Progression Cards & Quick Standings (5 cols) */}
        <aside className="lg:col-span-5 flex flex-col gap-5">
          {allCompleted && (
            <div className="p-5 rounded-2xl bg-[#0D8A65] text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-pop-in">
              <div>
                <h2 className="font-display text-xl font-bold">
                  Đã chinh phục cả 5 trạm!
                </h2>
                <p className="text-sm text-white/90 mt-0.5">
                  Mở lễ trao huy hiệu và vinh danh đội vô địch.
                </p>
              </div>
              <button
                type="button"
                onClick={onViewVictory}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#FDE68A] hover:bg-[#FCD34D] text-[#0F2233] font-bold text-sm rounded-xl cursor-pointer whitespace-nowrap shrink-0"
              >
                <Trophy className="w-4 h-4" />
                <span>Xem kết quả</span>
              </button>
            </div>
          )}

          {/* Station List */}
          <div className="bg-white rounded-2xl border border-[#D5E0EB] shadow-sm p-5 flex-1">
            <h2 className="font-display text-lg font-bold text-[#0F2233] mb-3.5">
              5 khu vực thử thách
            </h2>

            <div className="space-y-3">
              {STATIONS.map((station) => {
                const isUnlocked = unlockedStations.includes(station.id);
                const isCompleted = completedStations.includes(station.id);

                return (
                  <button
                    key={station.id}
                    type="button"
                    disabled={!isUnlocked}
                    onClick={() => isUnlocked && onEnterStation(station.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center gap-3.5 ${
                      isCompleted
                        ? 'bg-[#F0FAF6] border-[#A7E3CE] hover:border-[#0D8A65] cursor-pointer'
                        : isUnlocked
                          ? 'bg-white border-[#0B69A3]/40 hover:border-[#0B69A3] hover:shadow-sm cursor-pointer'
                          : 'bg-[#F4F7FA] border-[#E2E8F0] opacity-70 cursor-not-allowed'
                    }`}
                  >
                    <BadgeIcon stationId={station.id} unlocked={isUnlocked} size="md" />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#4C6278]">
                        <span>{station.regionLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            isCompleted
                              ? 'text-[#0D8A65] font-semibold'
                              : isUnlocked
                                ? 'text-[#0B69A3] font-semibold'
                                : 'text-slate-500'
                          }
                        >
                          {isCompleted ? 'Đã hoàn thành' : isUnlocked ? 'Sẵn sàng' : 'Đang khóa'}
                        </span>
                      </div>
                      <div className="font-semibold text-[15px] text-[#0F2233] truncate mt-0.5">
                        {station.title}
                      </div>
                      <div className="text-xs text-[#4C6278] truncate mt-0.5">
                        Huy hiệu: {station.badgeName}
                      </div>
                    </div>

                    <div className="shrink-0">
                      {isCompleted ? (
                        <div className="w-8 h-8 rounded-full bg-[#0D8A65] text-white flex items-center justify-center">
                          <Check className="w-4 h-4" />
                        </div>
                      ) : isUnlocked ? (
                        <div
                          className="w-8 h-8 rounded-full text-white flex items-center justify-center"
                          style={{ backgroundColor: station.color }}
                        >
                          <Play className="w-4 h-4 ml-0.5" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center">
                          <Lock className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compact Team Ranking Strip */}
          <div className="bg-white rounded-2xl border border-[#D5E0EB] shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-base font-bold text-[#0F2233]">
                Xếp hạng tạm thời
              </h3>
              <span className="text-xs text-[#4C6278]">{teams.length} đội</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {sortedTeams.map((team, idx) => (
                <div
                  key={team.id}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#F4F7FA]"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#4C6278] tabular-nums">
                      #{idx + 1}
                    </span>
                    <span
                      className="w-2.5 h-2.5 rounded-sm shrink-0"
                      style={{ backgroundColor: team.color }}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-[#0F2233] truncate">
                      {team.name}
                    </span>
                  </div>
                  <span className="font-mono text-sm font-bold text-[#0B69A3] tabular-nums shrink-0">
                    {team.score}
                  </span>
                </div>
              ))}
            </div>

            {!allCompleted && (
              <div className="mt-4 pt-3 border-t border-[#EBF0F5] flex items-center justify-between text-xs text-[#4C6278]">
                <span>Hoàn thành trạm trước để mở trạm tiếp theo</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0D8A65]" />
              </div>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}

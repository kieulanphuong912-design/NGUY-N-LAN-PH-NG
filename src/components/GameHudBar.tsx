import { useState } from 'react';
import { Award, Map, Plus, Trophy, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { StationId, Team } from '../types/game';
import { STATIONS } from '../data/gameContent';
import { BadgeIcon } from './BadgeIcon';

interface GameHudBarProps {
  teams: Team[];
  activeTeamIndex: number;
  autoRotateTurn: boolean;
  completedStations: StationId[];
  muted: boolean;
  inStation?: boolean;
  currentStationTitle?: string;
  onSelectTeam: (index: number) => void;
  onToggleAutoRotate: () => void;
  onAwardBonus: (teamIndex: number, points: number) => void;
  onToggleMute: () => void;
  onBackToMap?: () => void;
  onResetGame: () => void;
}

export function GameHudBar({
  teams,
  activeTeamIndex,
  autoRotateTurn,
  completedStations,
  muted,
  inStation,
  currentStationTitle,
  onSelectTeam,
  onToggleAutoRotate,
  onAwardBonus,
  onToggleMute,
  onBackToMap,
  onResetGame,
}: GameHudBarProps) {
  const [showBoard, setShowBoard] = useState(false);
  const [showBonus, setShowBonus] = useState(false);

  const sortedTeams = [...teams]
    .map((t, idx) => ({ ...t, origIndex: idx }))
    .sort((a, b) => b.score - a.score);

  const activeTeam = teams[activeTeamIndex];

  return (
    <>
      {/* Top 3-zone header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#D5E0EB]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          {/* Zone 1: Brand or Back to Map */}
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            {inStation && onBackToMap ? (
              <button
                type="button"
                onClick={onBackToMap}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B69A3] hover:text-[#084D79] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Map className="w-4 h-4" />
                <span>Bản đồ hành trình</span>
              </button>
            ) : (
              <span className="font-display text-lg font-bold text-[#0F2233] whitespace-nowrap shrink-0">
                Hành trình châu Phi
              </span>
            )}
          </div>

          {/* Zone 2: Current context / clean nav */}
          <div className="hidden md:flex items-center gap-4 text-sm text-[#4C6278] min-w-0">
            <span className="font-semibold text-[#0F2233] truncate">
              {currentStationTitle || `Tiến độ: ${completedStations.length}/5 trạm`}
            </span>
          </div>

          {/* Zone 3: Primary action controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowBonus((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-[#8A5600] bg-[#FEF3C7] hover:bg-[#FDE68A] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Cộng điểm thưởng thảo luận"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Thưởng</span>
            </button>

            <button
              type="button"
              onClick={() => setShowBoard(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-[#0F2233] bg-[#EBF0F5] hover:bg-[#DCE5EE] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Trophy className="w-4 h-4 text-[#D98A16]" />
              <span>Bảng điểm</span>
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              className="p-2 text-[#4C6278] hover:text-[#0F2233] hover:bg-[#EBF0F5] rounded-lg transition-colors cursor-pointer shrink-0"
              aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Compact Active Team Turn Selector Strip */}
        <div className="border-t border-[#EBF0F5] bg-[#F8FAFC]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center gap-2 overflow-x-auto">
            <span className="text-xs font-semibold text-[#4C6278] whitespace-nowrap shrink-0 mr-1">
              Lượt trả lời:
            </span>
            {teams.map((team, idx) => {
              const isActive = idx === activeTeamIndex;
              return (
                <button
                  key={team.id}
                  type="button"
                  onClick={() => onSelectTeam(idx)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white shadow-sm'
                      : 'bg-white text-[#2C4257] border border-[#D5E0EB] hover:border-[#9FB3C8]'
                  }`}
                  style={isActive ? { backgroundColor: team.color } : undefined}
                >
                  <span className="max-w-[140px] truncate">{team.name}</span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isActive ? 'text-white/95' : 'text-[#0B69A3]'
                    }`}
                  >
                    {team.score}đ
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={onToggleAutoRotate}
              className="ml-auto text-xs font-medium text-[#4C6278] hover:text-[#0F2233] whitespace-nowrap shrink-0 pl-3 cursor-pointer"
              title="Tự động chuyển lượt sang đội kế tiếp sau mỗi câu trả lời"
            >
              {autoRotateTurn ? 'Đổi lượt tự động: Bật' : 'Đổi lượt tự động: Tắt'}
            </button>
          </div>
        </div>
      </header>

      {/* Bonus Point Quick Panel */}
      {showBonus && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-end p-4 pt-20 bg-[#081A2B]/30"
          onClick={() => setShowBonus(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-2xl border border-[#D5E0EB] shadow-xl p-5 animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-lg font-bold text-[#0F2233]">
              Cộng điểm thưởng
            </h3>
            <p className="text-xs text-[#4C6278] mt-1">
              Dành cho đội thảo luận sôi nổi, giải thích hay hoặc trả lời nhanh nhất.
            </p>
            <div className="mt-4 space-y-2.5">
              {teams.map((team, idx) => (
                <div
                  key={team.id}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F4F7FA]"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-3 h-3 rounded-sm shrink-0"
                      style={{ backgroundColor: team.color }}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-[#0F2233] truncate">
                      {team.name}
                    </span>
                    <span className="text-xs font-mono text-[#4C6278] tabular-nums">
                      {team.score}đ
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onAwardBonus(idx, 5)}
                      className="px-2.5 py-1 text-xs font-bold bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#8A5600] rounded-md cursor-pointer tabular-nums"
                    >
                      +5
                    </button>
                    <button
                      type="button"
                      onClick={() => onAwardBonus(idx, 10)}
                      className="px-2.5 py-1 text-xs font-bold bg-[#0D8A65] hover:bg-[#096B4E] text-white rounded-md cursor-pointer tabular-nums"
                    >
                      +10
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setShowBonus(false)}
                className="text-sm font-semibold text-[#4C6278] hover:text-[#0F2233] cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Leaderboard Modal */}
      {showBoard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081A2B]/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowBoard(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-2xl shadow-2xl p-6 sm:p-8 animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#D5E0EB]">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0F2233]">
                  Bảng xếp hạng các đội
                </h2>
                <p className="text-sm text-[#4C6278] mt-0.5">
                  Đang tới lượt: <strong className="text-[#0F2233]">{activeTeam?.name}</strong> · Hoàn thành {completedStations.length}/5 trạm
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowBoard(false)}
                className="px-3 py-1.5 text-sm font-semibold text-[#4C6278] hover:text-[#0F2233] rounded-lg hover:bg-[#F4F7FA] cursor-pointer"
              >
                Đóng
              </button>
            </div>

            <div className="mt-5 divide-y divide-[#EBF0F5]">
              {sortedTeams.map((team, rank) => (
                <div key={team.id} className="py-3.5 flex items-center gap-4">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center font-display font-bold text-base shrink-0 tabular-nums ${
                      rank === 0
                        ? 'bg-[#D98A16] text-white'
                        : rank === 1
                          ? 'bg-[#64748B] text-white'
                          : rank === 2
                            ? 'bg-[#A35A2C] text-white'
                            : 'bg-[#EBF0F5] text-[#4C6278]'
                    }`}
                  >
                    {rank + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: team.color }}
                        aria-hidden="true"
                      />
                      <span className="font-semibold text-[#0F2233] truncate">{team.name}</span>
                    </div>
                    <div className="text-xs text-[#4C6278] mt-0.5 tabular-nums">
                      Đúng: {team.correctCount} · Sai: {team.wrongCount}
                      {team.bonusCount > 0 ? ` · Thưởng: +${team.bonusCount}đ` : ''}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-display text-2xl font-bold text-[#0F2233] tabular-nums">
                      {team.score}
                    </div>
                    <div className="text-xs text-[#4C6278]">điểm</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Badges Status */}
            <div className="mt-6 pt-5 border-t border-[#D5E0EB]">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#0F2233] mb-3">
                <Award className="w-4 h-4 text-[#D98A16]" />
                <span>Bộ huy hiệu của lớp ({completedStations.length}/5)</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {STATIONS.map((st) => {
                  const earned = completedStations.includes(st.id);
                  return (
                    <div
                      key={st.id}
                      className={`flex items-center gap-3 p-2.5 rounded-xl ${
                        earned ? 'bg-[#F0FAF6]' : 'bg-[#F4F7FA] opacity-70'
                      }`}
                    >
                      <BadgeIcon stationId={st.id} unlocked={earned} size="sm" />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#0F2233] truncate">
                          {st.badgeName}
                        </div>
                        <div className="text-xs text-[#4C6278]">
                          {earned ? 'Đã mở khóa' : `Hoàn thành Trạm ${st.id}`}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#D5E0EB] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowBoard(false);
                  onResetGame();
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C84630] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tạo ván chơi mới</span>
              </button>
              <button
                type="button"
                onClick={() => setShowBoard(false)}
                className="px-5 py-2.5 text-sm font-bold text-white bg-[#0C2338] hover:bg-[#143A5A] rounded-lg cursor-pointer"
              >
                Tiếp tục chơi
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

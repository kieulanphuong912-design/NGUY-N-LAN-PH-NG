import { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Users } from 'lucide-react';
import { DEFAULT_TEAM_NAMES, TEAM_COLORS } from '../data/gameContent';
import { Team } from '../types/game';

interface TeamSetupScreenProps {
  onBack: () => void;
  onStartGame: (teams: Team[]) => void;
}

export function TeamSetupScreen({ onBack, onStartGame }: TeamSetupScreenProps) {
  const [teamCount, setTeamCount] = useState<number>(4);
  const [names, setNames] = useState<string[]>([...DEFAULT_TEAM_NAMES]);

  const handleNameChange = (index: number, value: string) => {
    setNames((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const teams: Team[] = Array.from({ length: teamCount }, (_, i) => ({
      id: `team-${i + 1}`,
      name: names[i].trim() || DEFAULT_TEAM_NAMES[i],
      color: TEAM_COLORS[i % TEAM_COLORS.length],
      score: 0,
      correctCount: 0,
      wrongCount: 0,
      bonusCount: 0,
      badges: [],
    }));
    onStartGame(teams);
  };

  return (
    <div className="min-h-screen bg-[#F4F7FA] flex flex-col">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-8 px-6 lg:px-10 py-4 bg-white border-b border-[#D5E0EB]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#4C6278] hover:text-[#0F2233] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại trang chủ</span>
        </button>

        <span className="font-display text-lg font-bold text-[#0F2233] whitespace-nowrap shrink-0">
          Thiết lập đội chơi
        </span>

        <span className="text-sm text-[#4C6278] whitespace-nowrap shrink-0 hidden sm:inline">
          2–6 đội · 1 máy chiếu chung
        </span>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-10">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-3xl bg-white rounded-2xl border border-[#D5E0EB] shadow-sm p-6 sm:p-10 animate-pop-in"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#D5E0EB]">
            <div>
              <h1 className="font-display text-3xl font-bold text-[#0F2233]">
                Nhập tên các đội thám hiểm
              </h1>
              <p className="mt-1.5 text-[15px] text-[#4C6278]">
                Giáo viên chọn số lượng nhóm trong lớp và đặt tên dễ nhớ trước khi mở bản đồ châu Phi.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setNames([...DEFAULT_TEAM_NAMES])}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B69A3] hover:text-[#084D79] cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Tên mặc định</span>
            </button>
          </div>

          {/* Segmented Team Count Picker */}
          <div className="mt-6">
            <label className="flex items-center gap-2 text-sm font-semibold text-[#0F2233] mb-3">
              <Users className="w-4 h-4 text-[#0D8A65]" />
              <span>Số lượng đội tham gia</span>
            </label>
            <div className="grid grid-cols-5 gap-2 p-1.5 bg-[#EBF0F5] rounded-xl max-w-md">
              {[2, 3, 4, 5, 6].map((count) => {
                const active = teamCount === count;
                return (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setTeamCount(count)}
                    className={`py-2.5 text-sm font-bold rounded-lg transition-all cursor-pointer tabular-nums ${
                      active
                        ? 'bg-[#0C2338] text-white shadow-sm'
                        : 'text-[#4C6278] hover:text-[#0F2233] hover:bg-white/60'
                    }`}
                  >
                    {count} đội
                  </button>
                );
              })}
            </div>
          </div>

          {/* Team Name Inputs */}
          <div className="mt-7 grid sm:grid-cols-2 gap-4">
            {Array.from({ length: teamCount }, (_, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F4F7FA] border border-[#D5E0EB] focus-within:border-[#0B69A3] focus-within:bg-white transition-colors"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-display font-bold text-base shrink-0 tabular-nums"
                  style={{ backgroundColor: TEAM_COLORS[i % TEAM_COLORS.length] }}
                  aria-hidden="true"
                >
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor={`team-input-${i}`}
                    className="block text-xs font-medium text-[#4C6278] mb-0.5"
                  >
                    Đội {i + 1}
                  </label>
                  <input
                    id={`team-input-${i}`}
                    type="text"
                    value={names[i]}
                    onChange={(e) => handleNameChange(i, e.target.value)}
                    placeholder={DEFAULT_TEAM_NAMES[i]}
                    maxLength={28}
                    className="w-full bg-transparent text-base font-semibold text-[#0F2233] outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Submit */}
          <div className="mt-8 pt-6 border-t border-[#D5E0EB] flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#4C6278]">
              Mỗi câu đúng: <strong className="text-[#0F2233] tabular-nums">+10 điểm</strong> · Sai: 0 điểm · Có điểm thưởng thảo luận.
            </p>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#0D8A65] hover:bg-[#096B4E] active:scale-[0.98] text-white font-bold text-base rounded-xl shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>BẮT ĐẦU TRÒ CHƠI</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

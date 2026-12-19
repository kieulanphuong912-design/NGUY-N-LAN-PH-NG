import { useEffect, useRef } from 'react';
import { Award, Map, RotateCcw, Trophy } from 'lucide-react';
import { GAME_IMAGES } from '../data/assets';
import { STATIONS } from '../data/gameContent';
import { Team } from '../types/game';
import { BadgeIcon } from './BadgeIcon';
import { SafeImage } from './SafeImage';

interface VictoryScreenProps {
  teams: Team[];
  onBackToMap: () => void;
  onPlayAgain: () => void;
}

export function VictoryScreen({ teams, onBackToMap, onPlayAgain }: VictoryScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const sortedTeams = [...teams].sort((a, b) => b.score - a.score);
  const champion = sortedTeams[0];

  // Lightweight canvas confetti celebrating completion
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#0D8A65', '#FDE68A', '#0B69A3', '#D98A16', '#C84630', '#FFFFFF'];
    const particles = Array.from({ length: 95 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      w: 6 + Math.random() * 8,
      h: 4 + Math.random() * 6,
      vy: 1.8 + Math.random() * 2.8,
      vx: -1.1 + Math.random() * 2.2,
      rot: Math.random() * Math.PI * 2,
      vrot: -0.08 + Math.random() * 0.16,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx;
        p.rot += p.vrot;
        if (p.y > canvas.height + 20) {
          p.y = -18;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0C2338] text-white overflow-hidden flex flex-col">
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-10"
        aria-hidden="true"
      />

      <div className="absolute inset-0 opacity-22">
        <SafeImage
          src={GAME_IMAGES.heroExplorer}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C2338]/85 via-[#0C2338]/90 to-[#081A2B]" />
      </div>

      <main className="relative z-20 max-w-5xl w-full mx-auto px-6 py-10 lg:py-14 flex-1 flex flex-col items-center justify-center">
        <div className="w-16 h-16 rounded-2xl bg-[#D98A16] flex items-center justify-center shadow-lg shadow-[#D98A16]/30 mb-5">
          <Trophy className="w-9 h-9 text-white" />
        </div>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-center leading-tight text-[#FDE68A] max-w-4xl">
          CHÚC MỪNG! BẠN ĐÃ HOÀN THÀNH CHUYẾN THÁM HIỂM CHÂU PHI!
        </h1>

        <p className="mt-3 text-base sm:text-lg text-slate-200 text-center max-w-2xl">
          Nhà thám hiểm Alex đã khôi phục thành công toàn bộ bản đồ lục địa châu Phi nhờ sự hợp
          tác xuất sắc của cả lớp.
        </p>

        {/* Champion Highlight */}
        {champion && (
          <div className="mt-8 w-full max-w-2xl bg-white/10 backdrop-blur-sm border border-[#FDE68A]/50 rounded-2xl p-6 text-center">
            <div className="text-sm font-semibold text-[#FDE68A]">Đội dẫn đầu chung cuộc</div>
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
              {champion.name}
            </div>
            <div className="mt-2 font-mono text-2xl font-bold text-[#6EE7B7] tabular-nums">
              {champion.score} điểm
            </div>
          </div>
        )}

        {/* Full Standings */}
        <div className="mt-6 w-full max-w-3xl bg-white text-[#0F2233] rounded-2xl shadow-2xl p-6">
          <h2 className="font-display text-xl font-bold mb-4">Bảng xếp hạng chung cuộc</h2>
          <div className="divide-y divide-[#EBF0F5]">
            {sortedTeams.map((team, idx) => (
              <div key={team.id} className="py-3 flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-lg shrink-0 tabular-nums ${
                    idx === 0
                      ? 'bg-[#D98A16] text-white'
                      : idx === 1
                        ? 'bg-[#64748B] text-white'
                        : idx === 2
                          ? 'bg-[#A35A2C] text-white'
                          : 'bg-[#EBF0F5] text-[#4C6278]'
                  }`}
                >
                  {idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-base text-[#0F2233] truncate">{team.name}</div>
                  <div className="text-xs text-[#4C6278] tabular-nums">
                    Trả lời đúng: {team.correctCount} · Sai: {team.wrongCount}
                    {team.bonusCount > 0 ? ` · Thưởng: +${team.bonusCount}đ` : ''}
                  </div>
                </div>
                <div className="font-display text-2xl font-extrabold text-[#0B69A3] tabular-nums">
                  {team.score}đ
                </div>
              </div>
            ))}
          </div>

          {/* 5 Earned Badges */}
          <div className="mt-6 pt-5 border-t border-[#D5E0EB]">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#0F2233] mb-3.5">
              <Award className="w-4 h-4 text-[#D98A16]" />
              <span>5 huy hiệu đã chinh phục</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
              {STATIONS.map((st) => (
                <div key={st.id} className="flex flex-col items-center gap-2 p-2.5 rounded-xl bg-[#F4F7FA]">
                  <BadgeIcon stationId={st.id} unlocked size="md" />
                  <span className="text-xs font-semibold text-[#0F2233] leading-snug">
                    {st.badgeName}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold rounded-xl cursor-pointer whitespace-nowrap"
          >
            <Map className="w-5 h-5" />
            <span>Quay lại bản đồ</span>
          </button>

          <button
            type="button"
            onClick={onPlayAgain}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0D8A65] hover:bg-[#0B7757] text-white font-bold rounded-xl shadow-lg cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Chơi lại</span>
          </button>
        </div>
      </main>
    </div>
  );
}

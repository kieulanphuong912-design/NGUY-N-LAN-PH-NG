import { useState } from 'react';
import { ArrowRight, BookOpen, Compass, Map, Trophy, Users, Volume2, VolumeX, X } from 'lucide-react';
import { GAME_IMAGES } from '../data/assets';
import { STATIONS } from '../data/gameContent';
import { BadgeIcon } from './BadgeIcon';
import { SafeImage } from './SafeImage';

interface HomeScreenProps {
  hasSavedGame: boolean;
  muted: boolean;
  onToggleMute: () => void;
  onStartNew: () => void;
  onResume: () => void;
}

export function HomeScreen({
  hasSavedGame,
  muted,
  onToggleMute,
  onStartNew,
  onResume,
}: HomeScreenProps) {
  const [showGuide, setShowGuide] = useState(false);

  return (
    <div className="min-h-screen bg-[#0C2338] text-white flex flex-col">
      {/* Top Bar (Clean 3-zone contract) */}
      <header className="relative z-20 flex items-center justify-between gap-8 px-6 lg:px-10 py-4 bg-[#0C2338]/90 border-b border-white/10">
        <span className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
          Châu Phi Phiêu Lưu
        </span>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-200">
          <span className="whitespace-nowrap shrink-0">Lịch sử và Địa lí 7</span>
          <span className="text-white/30" aria-hidden="true">·</span>
          <span className="whitespace-nowrap shrink-0">Bài 9: Châu Phi</span>
          <span className="text-white/30" aria-hidden="true">·</span>
          <span className="whitespace-nowrap shrink-0">Kết nối tri thức</span>
        </nav>

        <button
          type="button"
          onClick={onToggleMute}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A]"
          aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          <span>{muted ? 'Đang tắt tiếng' : 'Âm thanh'}</span>
        </button>
      </header>

      {/* Main Panoramic Hero */}
      <main className="relative flex-1 flex flex-col justify-between overflow-hidden">
        {/* Background illustration with measured contrast scrim */}
        <div className="absolute inset-0">
          <SafeImage
            src={GAME_IMAGES.heroExplorer}
            alt="Nhà thám hiểm Alex đứng cạnh xe địa hình giữa khung cảnh châu Phi với hoang mạc Sahara, rừng nhiệt đới, núi và động vật hoang dã"
            className="w-full h-full object-cover object-[center_45%]"
            fallbackLabel="Hành trình khám phá châu Phi"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#081A2B]/92 via-[#0C2338]/74 to-[#0C2338]/24"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#081A2B]/90 via-transparent to-[#081A2B]/30"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-10 py-10 lg:py-16 flex-1 flex flex-col justify-center">
          <div className="max-w-2xl animate-pop-in">
            <p className="text-sm font-semibold text-[#FDE68A] tracking-wide mb-3">
              5 trạm thử thách – 1 hành trình khám phá – Chinh phục lục địa châu Phi!
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.08] tracking-tight text-white">
              Giải cứu nhà thám hiểm – Hành trình khám phá châu Phi
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-100 max-w-[60ch]">
              Nhà thám hiểm Alex đang thực hiện chuyến hành trình khám phá châu Phi. Tuy nhiên,
              một cơn bão bất ngờ đã làm thất lạc bản đồ và khóa toàn bộ 5 khu vực bí ẩn. Các bạn
              hãy cùng Alex vượt qua 5 thử thách địa lí để khôi phục bản đồ và hoàn thành chuyến
              thám hiểm!
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartNew}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#0D8A65] hover:bg-[#0B7757] active:scale-[0.98] text-white font-bold text-base rounded-xl shadow-lg shadow-[#0D8A65]/30 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A]"
              >
                <span>BẮT ĐẦU HÀNH TRÌNH</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setShowGuide(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white/12 hover:bg-white/22 text-white font-semibold text-base rounded-xl border border-white/25 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <BookOpen className="w-5 h-5" />
                <span>HƯỚNG DẪN CHƠI</span>
              </button>

              {hasSavedGame && (
                <button
                  type="button"
                  onClick={onResume}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 text-[#FDE68A] hover:text-white font-semibold text-base underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Tiếp tục ván đang chơi</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom 5-station journey preview strip */}
        <div className="relative z-10 border-t border-white/12 bg-[#081A2B]/80 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {STATIONS.map((st) => (
              <div key={st.id} className="flex items-center gap-3 min-w-0">
                <BadgeIcon stationId={st.id} size="sm" />
                <div className="min-w-0">
                  <div className="text-xs text-[#FDE68A] font-medium">Trạm {st.id}</div>
                  <div className="text-sm font-semibold text-white truncate">{st.shortTitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Instructions Modal */}
      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081A2B]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white text-[#0F2233] rounded-2xl shadow-2xl p-6 sm:p-8 animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#D5E0EB]">
              <h2 id="guide-title" className="font-display text-2xl font-bold text-[#0F2233]">
                Hướng dẫn chơi trên lớp
              </h2>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                aria-label="Đóng hướng dẫn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-[15px] leading-relaxed text-[#2C4257]">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F4F7FA]">
                  <div className="flex items-center gap-2 font-semibold text-[#0F2233] mb-1.5">
                    <Users className="w-4 h-4 text-[#0B69A3]" />
                    <span>1. Tổ chức theo đội</span>
                  </div>
                  <p className="text-sm">
                    Giáo viên chọn từ 2 đến 6 đội chơi và đặt tên đội. Các đội thảo luận nhóm rồi
                    cử đại diện hoặc giơ bảng trả lời.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F4F7FA]">
                  <div className="flex items-center gap-2 font-semibold text-[#0F2233] mb-1.5">
                    <Map className="w-4 h-4 text-[#0D8A65]" />
                    <span>2. Mở khóa 5 trạm</span>
                  </div>
                  <p className="text-sm">
                    Ban đầu chỉ Trạm 1 mở. Hoàn thành lần lượt từng trạm để mở khóa khu vực tiếp
                    theo trên bản đồ châu Phi.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F4F7FA]">
                  <div className="flex items-center gap-2 font-semibold text-[#0F2233] mb-1.5">
                    <Trophy className="w-4 h-4 text-[#D98A16]" />
                    <span>3. Tính điểm &amp; điểm thưởng</span>
                  </div>
                  <p className="text-sm">
                    Mỗi đáp án đúng được cộng 10 điểm. Trả lời sai không bị trừ điểm. Giáo viên có
                    thể cộng thêm điểm thưởng cho đội giải thích hay hoặc phản biện tốt.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F4F7FA]">
                  <div className="flex items-center gap-2 font-semibold text-[#0F2233] mb-1.5">
                    <Compass className="w-4 h-4 text-[#2E7D87]" />
                    <span>4. Thao tác tương tác</span>
                  </div>
                  <p className="text-sm">
                    Hỗ trợ cả kéo thả trực tiếp và chạm chọn – chạm đặt để dễ dàng sử dụng trên
                    máy chiếu lẫn màn hình tương tác.
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-[#D5E0EB]">
                <h3 className="font-semibold text-[#0F2233] mb-3">5 huy hiệu thám hiểm</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {STATIONS.map((st) => (
                    <div key={st.id} className="flex items-center gap-3">
                      <BadgeIcon stationId={st.id} size="sm" />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#0F2233] truncate">
                          {st.badgeName}
                        </div>
                        <div className="text-xs text-[#4C6278]">Hoàn thành Trạm {st.id}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#D5E0EB] flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="px-5 py-2.5 text-sm font-semibold text-[#4C6278] hover:text-[#0F2233] cursor-pointer"
              >
                Đóng
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowGuide(false);
                  onStartNew();
                }}
                className="px-5 py-2.5 text-sm font-bold text-white bg-[#0D8A65] hover:bg-[#0B7757] rounded-lg cursor-pointer"
              >
                Bắt đầu ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

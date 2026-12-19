import { ArrowRight, CheckCircle2, Map, Trophy } from 'lucide-react';
import { STATIONS } from '../data/gameContent';
import { StationId } from '../types/game';
import { BadgeIcon } from './BadgeIcon';

interface StationCompleteCardProps {
  stationId: StationId;
  onBackToMap: () => void;
  onGoNext?: () => void;
  onViewVictory?: () => void;
}

export function StationCompleteCard({
  stationId,
  onBackToMap,
  onGoNext,
  onViewVictory,
}: StationCompleteCardProps) {
  const station = STATIONS.find((s) => s.id === stationId)!;
  const nextStation = stationId < 5 ? STATIONS.find((s) => s.id === stationId + 1) : null;

  return (
    <div className="bg-white rounded-2xl border border-[#A7E3CE] shadow-lg p-6 sm:p-10 text-center max-w-2xl mx-auto my-8 animate-pop-in">
      <div className="flex justify-center mb-4">
        <BadgeIcon stationId={stationId} unlocked size="lg" />
      </div>

      <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0D8A65] mb-2">
        <CheckCircle2 className="w-4 h-4" />
        <span>Hoàn thành Trạm {stationId}</span>
      </div>

      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2233]">
        Mở khóa huy hiệu: {station.badgeName}
      </h2>

      <p className="mt-2.5 text-[15px] text-[#4C6278] max-w-lg mx-auto">
        {station.badgeDesc}
      </p>

      {nextStation && (
        <div className="mt-6 p-4 rounded-xl bg-[#F4F7FA] text-sm text-[#2C4257]">
          Đã mở khóa khu vực tiếp theo:{' '}
          <strong className="text-[#0F2233]">{nextStation.title}</strong>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onBackToMap}
          className="inline-flex items-center gap-2 px-5 py-3 bg-[#EBF0F5] hover:bg-[#DCE5EE] text-[#0F2233] font-semibold text-sm rounded-xl cursor-pointer whitespace-nowrap"
        >
          <Map className="w-4 h-4" />
          <span>Về bản đồ hành trình</span>
        </button>

        {stationId < 5 && onGoNext && (
          <button
            type="button"
            onClick={onGoNext}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D8A65] hover:bg-[#096B4E] text-white font-bold text-sm rounded-xl cursor-pointer whitespace-nowrap"
          >
            <span>Sang Trạm {stationId + 1}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}

        {stationId === 5 && onViewVictory && (
          <button
            type="button"
            onClick={onViewVictory}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#D98A16] hover:bg-[#BA7510] text-white font-bold text-sm rounded-xl cursor-pointer whitespace-nowrap"
          >
            <Trophy className="w-4 h-4" />
            <span>Xem lễ vinh danh</span>
          </button>
        )}
      </div>
    </div>
  );
}

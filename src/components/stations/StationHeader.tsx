import { CheckCircle2, AlertCircle } from 'lucide-react';
import { StationMeta } from '../../types/game';
import { BadgeIcon } from '../BadgeIcon';

interface StationHeaderProps {
  station: StationMeta;
  currentStep: number; // 0-indexed
  totalSteps: number;
  stepLabels: string[];
  onJumpStep?: (idx: number) => void;
}

export function StationHeader({
  station,
  currentStep,
  totalSteps,
  stepLabels,
  onJumpStep,
}: StationHeaderProps) {
  const pct = Math.round(((currentStep + 1) / totalSteps) * 100);

  return (
    <div className="bg-white rounded-2xl border border-[#D5E0EB] shadow-sm p-4 sm:p-5 mb-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <BadgeIcon stationId={station.id} unlocked size="md" />
          <div className="min-w-0">
            <div className="text-xs font-medium text-[#4C6278]">
              {station.topic} · Nhiệm vụ {currentStep + 1}/{totalSteps}
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-[#0F2233] truncate">
              {station.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto max-w-full">
          {stepLabels.map((label, idx) => {
            const done = idx < currentStep;
            const active = idx === currentStep;
            return (
              <button
                key={label}
                type="button"
                disabled={!onJumpStep || idx > currentStep}
                onClick={() => onJumpStep && idx <= currentStep && onJumpStep(idx)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                  active
                    ? 'bg-[#0C2338] text-white'
                    : done
                      ? 'bg-[#E6F7F1] text-[#0D8A65] cursor-pointer hover:bg-[#D1F2E6]'
                      : 'bg-[#F4F7FA] text-[#829AB1] cursor-default'
                }`}
              >
                {done ? '✓ ' : ''}
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-3.5 h-1.5 bg-[#EBF0F5] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${pct}%`, backgroundColor: station.color }}
        />
      </div>
    </div>
  );
}

interface FeedbackBoxProps {
  type: 'success' | 'error' | 'info';
  title: string;
  detail?: string;
}

export function FeedbackBox({ type, title, detail }: FeedbackBoxProps) {
  const styles =
    type === 'success'
      ? 'bg-[#E6F7F1] border-[#8AD9BC] text-[#064E3B]'
      : type === 'error'
        ? 'bg-[#FDECEA] border-[#F3B7AE] text-[#7A1C10]'
        : 'bg-[#EFF6FB] border-[#BCD8EC] text-[#0C3554]';

  return (
    <div className={`p-3.5 rounded-xl border flex items-start gap-2.5 animate-pop-in ${styles}`}>
      {type === 'success' ? (
        <CheckCircle2 className="w-5 h-5 text-[#0D8A65] shrink-0 mt-0.5" />
      ) : (
        <AlertCircle
          className={`w-5 h-5 shrink-0 mt-0.5 ${
            type === 'error' ? 'text-[#C84630]' : 'text-[#0B69A3]'
          }`}
        />
      )}
      <div className="text-sm leading-relaxed">
        <div className="font-bold">{title}</div>
        {detail && <div className="mt-0.5 opacity-90">{detail}</div>}
      </div>
    </div>
  );
}

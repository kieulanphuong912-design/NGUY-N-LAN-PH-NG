import { Compass, Mountain, Sun, Waves, Trees } from 'lucide-react';
import { StationId } from '../types/game';

interface BadgeIconProps {
  stationId: StationId;
  unlocked?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const BADGE_STYLE: Record<StationId, { bg: string; ring: string; Icon: typeof Compass }> = {
  1: { bg: '#0B69A3', ring: '#7CC4FA', Icon: Compass },
  2: { bg: '#A35A2C', ring: '#F6C28B', Icon: Mountain },
  3: { bg: '#D98A16', ring: '#FDE68A', Icon: Sun },
  4: { bg: '#0D8A65', ring: '#6EE7B7', Icon: Waves },
  5: { bg: '#2E7D87', ring: '#7DD3FC', Icon: Trees },
};

const SIZE_MAP = {
  sm: { box: 'w-9 h-9', icon: 'w-4 h-4', border: 'border-2' },
  md: { box: 'w-12 h-12', icon: 'w-6 h-6', border: 'border-2' },
  lg: { box: 'w-16 h-16', icon: 'w-8 h-8', border: 'border-[3px]' },
};

export function BadgeIcon({ stationId, unlocked = true, size = 'md' }: BadgeIconProps) {
  const { bg, ring, Icon } = BADGE_STYLE[stationId];
  const s = SIZE_MAP[size];

  return (
    <div
      className={`${s.box} ${s.border} rounded-full flex items-center justify-center shrink-0 transition-transform duration-200`}
      style={
        unlocked
          ? {
              backgroundColor: bg,
              borderColor: ring,
              boxShadow: `0 6px 16px -4px ${bg}66`,
            }
          : {
              backgroundColor: '#E2E8F0',
              borderColor: '#CBD5E1',
            }
      }
      aria-hidden="true"
    >
      <Icon className={`${s.icon} ${unlocked ? 'text-white' : 'text-slate-400'}`} />
    </div>
  );
}

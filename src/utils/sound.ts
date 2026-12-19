let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  startTime = 0,
  volume = 0.09
) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + startTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.03);
}

export function playClickSound(muted: boolean) {
  if (muted) return;
  playTone(520, 0.06, 'triangle', 0, 0.04);
}

export function playCorrectSound(muted: boolean) {
  if (muted) return;
  playTone(523.25, 0.14, 'triangle', 0, 0.08);
  playTone(659.25, 0.16, 'triangle', 0.09, 0.08);
  playTone(783.99, 0.28, 'sine', 0.18, 0.09);
}

export function playWrongSound(muted: boolean) {
  if (muted) return;
  playTone(290, 0.16, 'sawtooth', 0, 0.045);
  playTone(230, 0.22, 'sawtooth', 0.12, 0.04);
}

export function playBonusSound(muted: boolean) {
  if (muted) return;
  playTone(659.25, 0.12, 'triangle', 0, 0.08);
  playTone(880, 0.16, 'triangle', 0.08, 0.08);
  playTone(1046.5, 0.26, 'sine', 0.17, 0.085);
}

export function playUnlockSound(muted: boolean) {
  if (muted) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((f, i) => playTone(f, 0.28, 'triangle', i * 0.1, 0.09));
}

export function playVictorySound(muted: boolean) {
  if (muted) return;
  const melody: Array<[number, number, number]> = [
    [523.25, 0, 0.16],
    [659.25, 0.15, 0.16],
    [783.99, 0.3, 0.18],
    [1046.5, 0.48, 0.45],
    [783.99, 0.72, 0.16],
    [1046.5, 0.9, 0.65],
  ];
  melody.forEach(([f, t, d]) => playTone(f, d, 'triangle', t, 0.1));
}

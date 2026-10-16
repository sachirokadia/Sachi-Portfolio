import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from 'react';

/**
 * 8-bit sound effects, synthesized with WebAudio (square waves).
 * OFF by default, toggled from the HUD. Never autoplays: the AudioContext is
 * created lazily on the first user-triggered play() call.
 */

type SfxKind = 'click' | 'coin' | 'select' | 'rustle';

interface SoundApi {
  enabled: boolean;
  toggle: () => void;
  play: (kind: SfxKind) => void;
}

const SoundCtx = createContext<SoundApi>({
  enabled: false,
  toggle: () => {},
  play: () => {},
});

function beep(
  ctx: AudioContext,
  freq: number,
  durMs: number,
  delayMs = 0,
  type: OscillatorType = 'square',
) {
  const t = ctx.currentTime + delayMs / 1000;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.12, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + durMs / 1000);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + durMs / 1000 + 0.03);
}

/**
 * Leaf-rustle: band-passed noise with a sweeping filter and a fluttery
 * multi-burst envelope — closer to real leaves shivering in a bush.
 */
function rustle(ctx: AudioContext) {
  const dur = 0.55;
  const len = Math.floor(ctx.sampleRate * dur);
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 1.1;
  const t = ctx.currentTime;
  // shimmer: sweep the band up and back down like moving leaves
  filter.frequency.setValueAtTime(1500, t);
  filter.frequency.linearRampToValueAtTime(3400, t + dur * 0.45);
  filter.frequency.linearRampToValueAtTime(1900, t + dur);
  const gain = ctx.createGain();
  // flutter: a run of quick soft bursts instead of one smooth swell
  gain.gain.setValueAtTime(0.0001, t);
  const bursts = 5;
  for (let b = 0; b < bursts; b++) {
    const bt = t + (b / bursts) * dur;
    const peak = 0.09 + Math.random() * 0.13;
    gain.gain.exponentialRampToValueAtTime(peak, bt + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0012, bt + (dur / bursts) * 0.92);
  }
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(t);
  src.stop(t + dur + 0.05);
}

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('px-sound') === '1';
    } catch {
      return false;
    }
  });
  const ctxRef = useRef<AudioContext | null>(null);

  const toggle = useCallback(() => {
    setEnabled((e) => {
      const next = !e;
      try {
        localStorage.setItem('px-sound', next ? '1' : '0');
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  }, []);

  const play = useCallback(
    (kind: SfxKind) => {
      if (!enabled) return;
      try {
        if (!ctxRef.current) {
          const AC = window.AudioContext;
          ctxRef.current = new AC();
        }
        const ctx = ctxRef.current;
        if (ctx.state === 'suspended') void ctx.resume();
        if (kind === 'click') beep(ctx, 660, 70);
        else if (kind === 'coin') {
          beep(ctx, 880, 80);
          beep(ctx, 1320, 150, 80);
        } else if (kind === 'rustle') rustle(ctx);
        else beep(ctx, 440, 90);
      } catch {
        /* audio unavailable on this device */
      }
    },
    [enabled],
  );

  return (
    <SoundCtx.Provider value={{ enabled, toggle, play }}>
      {children}
    </SoundCtx.Provider>
  );
}

export const useSoundFX = () => useContext(SoundCtx);

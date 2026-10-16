export type WipePhase = 'idle' | 'cover' | 'reveal';

/**
 * Pixel-wipe screen transition: 10 staggered black bands that slam shut
 * (cover) and peel open (reveal), like a retro scene change.
 */
export function WipeOverlay({ phase }: { phase: WipePhase }) {
  if (phase === 'idle') return null;
  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[90] ${
        phase === 'cover' ? 'wipe-cover' : 'wipe-reveal'
      }`}
      aria-hidden="true"
    >
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="wipe-row h-[10%] w-full bg-pxink"
          style={{
            animationDelay: `${i * 35}ms`,
            transformOrigin: i % 2 ? 'right' : 'left',
          }}
        />
      ))}
    </div>
  );
}

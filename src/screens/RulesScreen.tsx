import { useCallback, useEffect, useRef, useState } from 'react';
import { Screen, Reveal, SectionTitle } from '../components/Screen';
import { PixelSprite } from '../components/PixelArt';
import { GrassStrip, Bush } from '../components/scenery';
import { invader, ghost, cat } from '../sprites/art';
import { useSoundFX } from '../sound';
import { useContent } from '../data/ContentProvider';
import type { GameScreenProps } from '../nav';

/**
 * A bush with something hiding in it. Hover / tap / focus — or a random
 * timer — makes the bush shake with a leaf-rustle sound, then the creature
 * pops up for a look around before ducking back down.
 */
function PeekBush({
  creature,
  label,
  bushWidth,
  pokeDelay,
}: {
  creature: typeof invader;
  label: string;
  bushWidth: string;
  pokeDelay: number;
}) {
  const { play } = useSoundFX();
  const [up, setUp] = useState(false);
  const [shaking, setShaking] = useState(false);
  const busy = useRef(false);
  const timers = useRef<number[]>([]);
  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const poke = useCallback(() => {
    if (busy.current) return;
    busy.current = true;
    setShaking(true);
    play('rustle');
    later(320, () => {
      setUp(true);
      setShaking(false);
    });
    later(2300, () => {
      setUp(false);
      busy.current = false;
    });
  }, [play]);

  /* ambient rustles: something moves in the bushes on its own */
  useEffect(() => {
    let alive = true;
    const schedule = (ms: number) => {
      later(ms, () => {
        if (!alive) return;
        if (!document.hidden) poke();
        schedule(7000 + Math.random() * 9000);
      });
    };
    schedule(pokeDelay);
    return () => {
      alive = false;
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [];
    };
  }, [poke, pokeDelay]);

  return (
    <button
      type="button"
      onClick={poke}
      onMouseEnter={poke}
      onFocus={poke}
      aria-label={label}
      className={`relative block h-28 cursor-pointer ${bushWidth}`}
    >
      {/* creature pops up from behind the bush */}
      <span
        aria-hidden="true"
        className={`absolute bottom-12 left-1/2 block -translate-x-1/2 overflow-hidden transition-all duration-300 ${
          up ? 'h-16 opacity-100' : 'h-0 opacity-0'
        }`}
      >
        <span className="block h-16">
          <PixelSprite def={creature} px={4} animated bob />
        </span>
      </span>
      {/* ground shadow grounds the bush */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 block h-2 w-3/4 -translate-x-1/2 bg-black/25"
      />
      <span className="absolute bottom-1 left-1/2 block -translate-x-1/2">
        <Bush className={`block ${bushWidth} ${shaking ? 'px-shake' : ''}`} />
      </span>
    </button>
  );
}

/** Screen 6 — RULES! How I work, with critters hiding in the bushes. */
export function RulesScreen(_props: GameScreenProps) {
  const { rules } = useContent();
  return (
    <Screen
      id="rules"
      label="Rules: how I work"
      index={6}
      total={10}
      scenery={<GrassStrip />}
    >
      <Reveal className="flex flex-col items-center">
        <SectionTitle variant="neon">RULES!</SectionTitle>

        <div className="grid w-full gap-4 md:grid-cols-3">
          {rules.map((rule, i) => (
            <div key={i} className="px-bubble px-notch">
              <div className="px-bubble-inner px-notch p-5 text-center">
                <div className="mb-3 font-pixel text-xs text-pxpink">
                  RULE 0{i + 1}
                </div>
                <p className="text-pxink" style={{ fontSize: 23, lineHeight: 1.35 }}>
                  {rule}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* critters hiding in the bushes — poke them! */}
        <div className="mt-12 flex w-full items-end justify-center gap-4 md:gap-14">
          <PeekBush
            creature={invader}
            label="Poke the left bush — something is hiding in it"
            bushWidth="w-36 md:w-40"
            pokeDelay={2500}
          />
          <PeekBush
            creature={cat}
            label="Poke the middle bush — something is hiding in it"
            bushWidth="w-32 md:w-36"
            pokeDelay={8000}
          />
          <PeekBush
            creature={ghost}
            label="Poke the right bush — something is hiding in it"
            bushWidth="w-40 md:w-44"
            pokeDelay={5500}
          />
        </div>
        <p className="mt-2 text-white/60" style={{ fontSize: 18 }}>
          (something is rustling in the bushes… poke one!)
        </p>
      </Reveal>
    </Screen>
  );
}

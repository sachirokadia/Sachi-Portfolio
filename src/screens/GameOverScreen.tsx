import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { Screen, Reveal } from '../components/Screen';
import { PixelSprite } from '../components/PixelArt';
import { PixelButton } from '../components/PixelButton';
import { Clouds, BrickGround } from '../components/scenery';
import { hero, coin } from '../sprites/art';
import { EMAIL, LINKEDIN_URL, GITHUB_USERNAME } from '../data/content';
import type { GameScreenProps } from '../nav';

/**
 * Screen 10 — GAME OVER? An arcade "CONTINUE?" countdown that chickens out
 * into contact buttons. The game never really ends.
 */
export function GameOverScreen(_props: GameScreenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const reduce = useReducedMotion();
  const [count, setCount] = useState(10);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDone(true);
      return;
    }
    if (count <= 0) {
      setDone(true);
      return;
    }
    const t = window.setTimeout(() => setCount((c) => c - 1), 650);
    return () => window.clearTimeout(t);
  }, [inView, count, reduce]);

  return (
    <Screen
      id="contact"
      label="Game over: contact"
      index={10}
      total={10}
      scenery={
        <>
          <Clouds count={3} />
          <BrickGround />
        </>
      }
    >
      <div ref={ref} className="flex flex-col items-center text-center">
        <h2 className="neon-pink text-3xl leading-snug md:text-5xl">GAME</h2>
        <h2 className="neon-cyan mt-2 text-3xl leading-snug md:text-5xl">OVER?</h2>

        <div className="mt-6 flex items-end gap-4" aria-hidden="true">
          <PixelSprite def={coin} px={3} animated />
          <PixelSprite def={hero} px={6} animated bob />
          <PixelSprite def={coin} px={3} animated />
        </div>

        {!done ? (
          <div className="mt-8" aria-live="polite">
            <p className="font-pixel text-sm text-white">CONTINUE?</p>
            <p className="mt-3 font-pixel text-4xl text-pxyellow" aria-label={`${count} seconds`}>
              {count}
            </p>
            <button
              type="button"
              onClick={() => setDone(true)}
              className="mt-6 font-pixel text-[10px] text-pxcyan underline underline-offset-4"
            >
              SKIP ▸
            </button>
          </div>
        ) : (
          <Reveal className="mt-8 flex w-full max-w-xl flex-col items-center">
            <p className="text-2xl text-white md:text-3xl">
              Time's up… just kidding. The game never ends — let's talk.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <PixelButton variant="pink" href={`mailto:${EMAIL}`} sfx="coin">
                EMAIL
              </PixelButton>
              <PixelButton variant="blue" href={LINKEDIN_URL} newTab sfx="coin">
                LINKEDIN
              </PixelButton>
              <PixelButton
                variant="grey"
                href={`https://github.com/${GITHUB_USERNAME}`}
                newTab
                sfx="coin"
              >
                GITHUB
              </PixelButton>
            </div>
            <PixelButton
              variant="green"
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(
                'Internship opportunity for Sachi Rokadia',
              )}`}
              sfx="select"
              className="mt-6"
            >
              ▸ PRESS START TO HIRE ME ◂
            </PixelButton>
          </Reveal>
        )}

        <footer className="mt-12">
          <p className="px-title text-sm md:text-base">Thanks for playing!</p>
          <p className="mt-3 text-white/60" style={{ fontSize: 18 }}>
            © 2026 Sachi Rokadia · Vadodara, India · Built with React + pixels
          </p>
        </footer>
      </div>
    </Screen>
  );
}

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { Screen, Reveal } from '../components/Screen';
import { PixelSprite } from '../components/PixelArt';
import { PixelButton } from '../components/PixelButton';
import { DialogWindow } from '../components/DialogWindow';
import { BrickGround, Bush } from '../components/scenery';
import { hero, invader, ghost } from '../sprites/art';
import type { GameScreenProps } from '../nav';

/** Screen 2 — "ARE YOU READY?" retro OS dialog. No keeps you waiting anyway. */
export function ReadyScreen({ goTo }: GameScreenProps) {
  const [stage, setStage] = useState<'ask' | 'sure'>('ask');
  const [count, setCount] = useState(3);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (stage !== 'sure' || reduce) return;
    if (count <= 0) {
      const t = window.setTimeout(() => goTo('menu'), 700);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setCount((c) => c - 1), 900);
    return () => window.clearTimeout(t);
  }, [stage, count, reduce, goTo]);

  return (
    <Screen
      id="ready"
      label="Are you ready"
      index={2}
      total={10}
      scenery={
        <>
          <BrickGround />
          <Bush className="absolute bottom-10 left-[6%] w-36" />
          <Bush className="absolute bottom-10 right-[6%] w-44" />
        </>
      }
    >
      <Reveal className="flex flex-col items-center">
        <DialogWindow title="SYSTEM" className="w-full max-w-md">
          {stage === 'ask' ? (
            <div className="text-center">
              <p className="font-pixel text-sm md:text-base">ARE YOU READY?</p>
              <div className="mt-6 flex justify-center gap-4">
                <PixelButton
                  variant="grey"
                  className="w-28"
                  onClick={() => goTo('menu')}
                  ariaLabel="Yes, I am ready"
                >
                  Yes
                </PixelButton>
                <PixelButton
                  variant="grey"
                  className="w-28"
                  onClick={() => setStage('sure')}
                  ariaLabel="No, I am not ready"
                >
                  No
                </PixelButton>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <p className="font-pixel text-sm md:text-base">Are you sure? ;)</p>
              <p className="mt-3" style={{ fontSize: 22 }}>
                Too bad — the adventure starts anyway.
              </p>
              {!reduce && count > 0 && (
                <p className="mt-2 font-pixel text-xs text-pxpink">
                  Continuing in {count}…
                </p>
              )}
              <PixelButton
                variant="green"
                className="mt-5"
                onClick={() => goTo('menu')}
              >
                OK, LET'S GO
              </PixelButton>
            </div>
          )}
        </DialogWindow>

        {/* enemies at the sides, heroes in the center */}
        <div
          className="mt-10 flex w-full max-w-lg items-end justify-between"
          aria-hidden="true"
        >
          <PixelSprite def={invader} px={4} animated bob />
          <div className="flex items-end gap-3">
            <PixelSprite def={hero} px={5} animated bob />
            <PixelSprite def={hero} px={5} style={{ transform: 'scaleX(-1)' }} />
          </div>
          <PixelSprite def={ghost} px={4} animated bob />
        </div>
      </Reveal>
    </Screen>
  );
}

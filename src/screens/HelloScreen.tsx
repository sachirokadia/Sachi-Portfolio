import { useRef } from 'react';
import { useInView } from 'motion/react';
import { Screen, Reveal, SectionTitle } from '../components/Screen';
import { PixelSprite } from '../components/PixelArt';
import { SpeechBubble } from '../components/SpeechBubble';
import { NightSkyline, BrickGround } from '../components/scenery';
import { hero } from '../sprites/art';
import { useContent } from '../data/ContentProvider';
import type { GameScreenProps } from '../nav';

/** Screen 4 — HELLO: night skyline, moon, hero with a typed-out about bubble. */
export function HelloScreen(_props: GameScreenProps) {
  const { profile } = useContent();
  const bubbleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(bubbleRef, { once: true, margin: '-80px' });

  return (
    <Screen
      id="about"
      label="About Sachi"
      index={4}
      total={10}
      scenery={
        <>
          <NightSkyline />
          <BrickGround />
        </>
      }
    >
      <Reveal className="flex flex-col items-center">
        <SectionTitle variant="neon">HELLO</SectionTitle>
        <div
          ref={bubbleRef}
          className="flex w-full flex-col items-center gap-8 md:flex-row md:items-start"
        >
          <PixelSprite
            def={hero}
            px={7}
            animated
            bob
            className="shrink-0"
            decorative={false}
            label="Sachi waving hello"
          />
          <SpeechBubble
            text={profile.about}
            typewriter
            started={inView}
            tail="left"
            className="w-full md:flex-1"
          />
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <span className="border-2 border-pxink bg-panel px-3 py-1 font-pixel text-[9px] text-pxyellow">
            LOC: {profile.location.toUpperCase()}
          </span>
          <span className="border-2 border-pxink bg-panel px-3 py-1 font-pixel text-[9px] text-pxcyan">
            SEEKING: SOFTWARE DEV INTERNSHIPS
          </span>
          <span className="border-2 border-pxink bg-panel px-3 py-1 font-pixel text-[9px] text-pxpink">
            OPEN TO: REMOTE INTERNSHIPS
          </span>
        </div>
      </Reveal>
    </Screen>
  );
}

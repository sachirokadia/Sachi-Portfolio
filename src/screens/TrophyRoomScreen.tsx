import { Screen, Reveal, SectionTitle } from '../components/Screen';
import { PixelSprite } from '../components/PixelArt';
import { Clouds, BrickGround } from '../components/scenery';
import { trophy, medal, mushroom } from '../sprites/art';
import { type Achievement } from '../data/content';
import { useContent } from '../data/ContentProvider';
import type { GameScreenProps } from '../nav';

const ICONS: Record<Achievement['icon'], typeof trophy> = {
  trophy,
  medal,
  mushroom,
};

/** Screen 9 — TROPHY ROOM: hackathons + certifications. */
export function TrophyRoomScreen(_props: GameScreenProps) {
  const { achievements, certifications } = useContent();
  return (
    <Screen
      id="achievements"
      label="Trophy room: achievements"
      index={9}
      total={10}
      scenery={
        <>
          <Clouds count={2} />
          <BrickGround />
        </>
      }
    >
      <Reveal className="flex flex-col items-center">
        <SectionTitle>ACHIEVEMENTS</SectionTitle>

        <div className="mb-8 flex items-end justify-center gap-6 md:gap-10" aria-hidden="true">
          <PixelSprite def={trophy} px={6} bob />
          <PixelSprite def={medal} px={6} bob />
          <PixelSprite def={mushroom} px={6} bob />
        </div>

        <div className="grid w-full gap-4 md:grid-cols-2">
          {achievements.map((a) => (
            <div key={a.title} className="px-bubble px-notch">
              <div className="px-bubble-inner px-notch flex h-full flex-col p-5">
                <PixelSprite def={ICONS[a.icon]} px={4} />
                <h3 className="mt-3 font-pixel text-xs leading-relaxed text-pxink">
                  {a.title}
                </h3>
                <p className="mt-2 font-pixel text-[9px] leading-relaxed text-pxpink">
                  {[a.org, a.year].filter(Boolean).join(' · ')}
                </p>
                <p className="mt-3 text-pxink" style={{ fontSize: 21, lineHeight: 1.35 }}>
                  {a.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="mb-4 mt-10 font-pixel text-sm text-pxyellow">CERTIFICATIONS</h3>
        <div className="flex flex-wrap justify-center gap-3">
          {certifications.map((c) => (
            <span
              key={c.title}
              className="flex items-center gap-3 border-4 border-pxink bg-panel px-4 py-2"
            >
              <PixelSprite def={medal} px={2} />
              <span className="text-left">
                <span className="block font-pixel text-[10px] text-white">{c.title}</span>
                <span className="block font-pixel text-[8px] text-pxcyan">
                  {[c.org, c.year].filter(Boolean).join(' · ')}
                </span>
              </span>
            </span>
          ))}
        </div>
      </Reveal>
    </Screen>
  );
}

import { Screen, Reveal, SectionTitle } from '../components/Screen';
import { PixelSprite } from '../components/PixelArt';
import { PixelBar } from '../components/Bars';
import { Clouds, GrassStrip } from '../components/scenery';
import { heart, coin } from '../sprites/art';
import { degreeProgress } from '../data/content';
import { useContent } from '../data/ContentProvider';
import type { GameScreenProps } from '../nav';

/** Screen 7 — QUEST LOG: education + journey, with HP and degree-XP bars. */
export function QuestLogScreen(_props: GameScreenProps) {
  const { profile, journey } = useContent();
  const prog = degreeProgress();

  return (
    <Screen
      id="journey"
      label="Quest log: education and journey"
      index={7}
      total={10}
      scenery={
        <>
          <Clouds count={3} />
          <GrassStrip />
        </>
      }
    >
      <Reveal className="flex flex-col items-center">
        <SectionTitle>QUEST LOG</SectionTitle>

        <div className="px-bubble px-notch w-full max-w-3xl">
          <div className="px-bubble-inner px-notch p-6">
            <p className="text-pxink" style={{ fontSize: 23, lineHeight: 1.4 }}>
              <span className="font-pixel text-xs text-pxpink">EDUCATION — </span>
              {profile.education}.
            </p>
            <ul className="mt-5 space-y-3">
              {journey.map((j) => (
                <li key={j.year} className="flex gap-3">
                  <span className="mt-1 h-fit shrink-0 border-2 border-pxink bg-panel px-2 py-0.5 font-pixel text-[9px] text-pxyellow">
                    {j.year}
                  </span>
                  <span className="text-pxink" style={{ fontSize: 21, lineHeight: 1.35 }}>
                    {j.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 w-full max-w-3xl space-y-5">
          <PixelBar
            label="HP"
            pct={100}
            fill="linear-gradient(90deg,#5FAD3E,#7CCB5F)"
            icon={<PixelSprite def={heart} px={3} />}
            sub="FULL"
          />
          <PixelBar
            label="DEGREE XP"
            pct={prog.pct}
            fill="linear-gradient(90deg,#FFE14D,#F4A24A)"
            icon={<PixelSprite def={coin} px={3} animated />}
            sub={`YEAR ${prog.year} · SEM ${prog.sem}`}
          />
        </div>
      </Reveal>
    </Screen>
  );
}

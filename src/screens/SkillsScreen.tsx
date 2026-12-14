import { useState } from 'react';
import { Screen, Reveal, SectionTitle } from '../components/Screen';
import { PixelSprite } from '../components/PixelArt';
import { SpeechBubble } from '../components/SpeechBubble';
import { GrassStrip, DirtGround } from '../components/scenery';
import { characterSprites } from '../sprites/art';
import { useContent } from '../data/ContentProvider';
import { useSoundFX } from '../sound';
import type { GameScreenProps } from '../nav';

/** Screen 5 — CHOOSE YOUR CHARACTER: one sprite per skill category. */
export function SkillsScreen(_props: GameScreenProps) {
  const { skillCategories } = useContent();
  const [selected, setSelected] = useState('frontend');
  const { play } = useSoundFX();
  const active =
    skillCategories.find((c) => c.id === selected) ?? skillCategories[0];

  return (
    <Screen
      id="skills"
      label="Skills: choose your character"
      index={5}
      total={10}
      scenery={
        <>
          <DirtGround />
          <GrassStrip className="!bottom-12" />
        </>
      }
    >
      <Reveal className="flex flex-col items-center">
        <SectionTitle>CHOOSE YOUR CHARACTER</SectionTitle>

        <div className="w-full max-w-3xl" aria-live="polite">
          <SpeechBubble
            key={active.id}
            text={`${active.name} — ${active.blurb} Stats: ${active.skills.join(', ')}.`}
            typewriter
            tail="none"
            className="w-full"
          />
        </div>

        <div
          className="mt-10 flex flex-wrap items-end justify-center gap-3 md:gap-6"
          role="group"
          aria-label="Skill categories"
        >
          {skillCategories.map((c) => {
            const isActive = c.id === selected;
            return (
              <button
                key={c.id}
                type="button"
                onMouseEnter={() => setSelected(c.id)}
                onFocus={() => setSelected(c.id)}
                onClick={() => {
                  setSelected(c.id);
                  play('select');
                }}
                aria-pressed={isActive}
                aria-label={`${c.name}: ${c.skills.join(', ')}`}
                className={`flex flex-col items-center gap-2 border-4 p-3 transition-transform duration-100 ${
                  isActive
                    ? 'scale-110 border-pxyellow bg-panel'
                    : 'border-transparent hover:scale-105'
                }`}
              >
                <PixelSprite
                  def={characterSprites[c.character]}
                  px={5}
                  animated={isActive}
                  bob={isActive}
                />
                <span className="font-pixel text-[9px] text-white">{c.name}</span>
              </button>
            );
          })}
        </div>

        <p className="mt-8 text-center text-white/70" style={{ fontSize: 20 }}>
          Hover, tap, or tab to a character to inspect their stats.
        </p>
      </Reveal>
    </Screen>
  );
}

import { useState } from 'react';
import { Screen, Reveal, SectionTitle } from '../components/Screen';
import { PixelButton } from '../components/PixelButton';
import { ResumeViewer } from '../components/ResumeViewer';
import { Clouds, CastleMountains, GrassStrip } from '../components/scenery';
import type { GameScreenProps } from '../nav';

/** Screen 3 — MAIN MENU: START / MENU / RESUME over castle + mountains. */
export function MenuScreen({ goTo, openMenu }: GameScreenProps) {
  const [resumeOpen, setResumeOpen] = useState(false);
  return (
    <Screen
      id="menu"
      label="Main menu"
      index={3}
      total={10}
      scenery={
        <>
          <Clouds count={3} />
          <CastleMountains />
          <GrassStrip />
        </>
      }
    >
      <Reveal className="flex flex-col items-center">
        <SectionTitle className="!text-lg md:!text-2xl">MAIN MENU</SectionTitle>
        <nav aria-label="Main menu" className="flex flex-col items-center gap-5">
          <PixelButton
            variant="pink"
            className="w-64 md:w-72"
            onClick={() => goTo('projects')}
            sfx="select"
          >
            START
          </PixelButton>
          <PixelButton variant="green" className="w-64 md:w-72" onClick={openMenu}>
            MENU
          </PixelButton>
          <PixelButton
            variant="orange"
            className="w-64 md:w-72"
            onClick={() => setResumeOpen(true)}
            sfx="select"
            ariaLabel="View resume"
          >
            RESUME
          </PixelButton>
        </nav>
        <p className="mt-8 text-center text-white/80" style={{ fontSize: 22 }}>
          START jumps to the project levels · MENU lists every stage · RESUME
          opens the CV right here.
        </p>
      </Reveal>
      <ResumeViewer open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </Screen>
  );
}

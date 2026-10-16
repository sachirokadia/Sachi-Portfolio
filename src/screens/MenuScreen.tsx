import { Screen, Reveal, SectionTitle } from '../components/Screen';
import { PixelButton } from '../components/PixelButton';
import { Clouds, CastleMountains, GrassStrip } from '../components/scenery';
import type { GameScreenProps } from '../nav';

/** Screen 3 — MAIN MENU: START / MENU / RESUME over castle + mountains. */
export function MenuScreen({ goTo, openMenu }: GameScreenProps) {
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
            href="/resume.pdf"
            download="sachi-rokadia-resume.pdf"
            ariaLabel="Download resume PDF"
          >
            RESUME
          </PixelButton>
        </nav>
        <p className="mt-8 text-center text-white/80" style={{ fontSize: 22 }}>
          START jumps to the project levels · MENU lists every stage · RESUME
          downloads the CV.
        </p>
      </Reveal>
    </Screen>
  );
}

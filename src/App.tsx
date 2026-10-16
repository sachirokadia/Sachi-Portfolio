import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { SoundProvider, useSoundFX } from './sound';
import { WipeOverlay, type WipePhase } from './components/WipeOverlay';
import { SectionMenu } from './components/SectionMenu';
import { SCREEN_IDS, type GameScreenProps } from './nav';
import { TitleScreen } from './screens/TitleScreen';
import { ReadyScreen } from './screens/ReadyScreen';
import { MenuScreen } from './screens/MenuScreen';
import { HelloScreen } from './screens/HelloScreen';
import { SkillsScreen } from './screens/SkillsScreen';
import { RulesScreen } from './screens/RulesScreen';
import { QuestLogScreen } from './screens/QuestLogScreen';
import { LevelsScreen } from './screens/LevelsScreen';
import { TrophyRoomScreen } from './screens/TrophyRoomScreen';
import { GameOverScreen } from './screens/GameOverScreen';

function SoundToggle() {
  const { enabled, toggle, play } = useSoundFX();
  return (
    <button
      type="button"
      onClick={() => {
        toggle();
        // sample blip right after enabling (state already flipped)
        if (!enabled) window.setTimeout(() => play('coin'), 30);
      }}
      aria-pressed={enabled}
      aria-label={enabled ? 'Mute sound effects' : 'Unmute sound effects'}
      title="Toggle 8-bit sound effects (off by default)"
      className="px-btn btn-grey !px-3 !py-2 !text-[10px]"
    >
      SFX {enabled ? 'ON' : 'OFF'}
    </button>
  );
}

function Site() {
  const reduce = useReducedMotion();
  const [wipe, setWipe] = useState<WipePhase>('idle');
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>('title');
  const wiping = useRef(false);

  /** Pixel-wipe to a screen (plain scroll when reduced motion is on). */
  const goTo = useCallback(
    (id: string) => {
      if (wiping.current) return;
      const el = document.getElementById(id);
      if (!el) return;
      if (reduce) {
        el.scrollIntoView();
        return;
      }
      wiping.current = true;
      setWipe('cover');
      window.setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setWipe('reveal');
        window.setTimeout(() => {
          setWipe('idle');
          wiping.current = false;
        }, 600);
      }, 430);
    },
    [reduce],
  );

  const openMenu = useCallback(() => setMenuOpen(true), []);

  /* Arrow keys / Home / End move between screens. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (menuOpen) return; // let the dialog own the keyboard
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const i = SCREEN_IDS.indexOf(active as (typeof SCREEN_IDS)[number]);
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goTo(SCREEN_IDS[Math.min(SCREEN_IDS.length - 1, i + 1)]);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goTo(SCREEN_IDS[Math.max(0, i - 1)]);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(SCREEN_IDS[0]);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(SCREEN_IDS[SCREEN_IDS.length - 1]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, goTo, menuOpen]);

  /* Track the currently visible screen for dots + counter. */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: '-40% 0px -40% 0px' },
    );
    SCREEN_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const screenProps: GameScreenProps = { goTo, openMenu };
  const activeIndex = Math.max(0, SCREEN_IDS.indexOf(active as (typeof SCREEN_IDS)[number]));

  return (
    <>
      <a
        href="#contact"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-pxyellow focus:px-4 focus:py-2 focus:font-pixel focus:text-[10px] focus:text-pxink"
      >
        Skip to contact
      </a>

      {/* HUD */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[70] flex items-start justify-between p-3 md:p-4">
        <span className="bg-pxink/60 px-2 py-1 font-pixel text-[10px] text-pxyellow">
          &gt; SACHI.RKD
        </span>
        <div className="pointer-events-auto flex items-center gap-2">
          <span
            className="bg-pxink/60 px-2 py-1 font-pixel text-[10px] text-white"
            aria-hidden="true"
          >
            {String(activeIndex + 1).padStart(2, '0')}/10
          </span>
          <SoundToggle />
        </div>
      </header>

      {/* screen dots */}
      <nav
        aria-label="Game screens"
        className="fixed right-2 top-1/2 z-[70] flex -translate-y-1/2 flex-col gap-2 md:right-4"
      >
        {SCREEN_IDS.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => goTo(id)}
            aria-label={`Go to ${id} screen`}
            aria-current={active === id ? 'true' : undefined}
            className={`h-3 w-3 border-2 border-pxink ${
              active === id ? 'bg-pxyellow' : 'bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </nav>

      <main>
        <TitleScreen {...screenProps} />
        <ReadyScreen {...screenProps} />
        <MenuScreen {...screenProps} />
        <HelloScreen {...screenProps} />
        <SkillsScreen {...screenProps} />
        <RulesScreen {...screenProps} />
        <QuestLogScreen {...screenProps} />
        <LevelsScreen {...screenProps} />
        <TrophyRoomScreen {...screenProps} />
        <GameOverScreen {...screenProps} />
      </main>

      <SectionMenu open={menuOpen} onClose={() => setMenuOpen(false)} goTo={goTo} />
      <WipeOverlay phase={wipe} />
    </>
  );
}

export default function App() {
  return (
    <SoundProvider>
      <Site />
    </SoundProvider>
  );
}

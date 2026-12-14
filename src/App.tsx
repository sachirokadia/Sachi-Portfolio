import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { SoundProvider, useSoundFX } from './sound';
import { ContentProvider } from './data/ContentProvider';
import { WipeOverlay, type WipePhase } from './components/WipeOverlay';
import { SectionMenu } from './components/SectionMenu';
import { PixelSprite } from './components/PixelArt';
import { coin } from './sprites/art';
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
  const { play } = useSoundFX();
  const [wipe, setWipe] = useState<WipePhase>('idle');
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>('title');
  const [coinRain, setCoinRain] = useState(0);
  const wiping = useRef(false);
  const konami = useRef(0);

  /* Konami code easter egg: ↑↑↓↓←→←→BA rains coins. */
  useEffect(() => {
    const CODE = [
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a',
    ];
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      konami.current = key === CODE[konami.current] ? konami.current + 1 : key === CODE[0] ? 1 : 0;
      if (konami.current === CODE.length) {
        konami.current = 0;
        setCoinRain((n) => n + 1);
        play('coin');
        window.setTimeout(() => play('coin'), 350);
        window.setTimeout(() => play('coin'), 700);
        window.setTimeout(() => setCoinRain(0), 4200);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [play]);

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

      {/* Konami coin rain */}
      {coinRain > 0 && (
        <div
          key={coinRain}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
        >
          {Array.from({ length: 36 }, (_, i) => (
            <span
              key={i}
              className="px-coin-fall absolute top-0"
              style={{
                left: `${(i * 97) % 100}%`,
                animationDuration: `${1.6 + ((i * 37) % 10) / 6}s`,
                animationDelay: `${((i * 53) % 12) / 10}s`,
              }}
            >
              <PixelSprite def={coin} px={3} animated />
            </span>
          ))}
          <p className="absolute inset-x-0 top-24 text-center font-pixel text-sm text-pxyellow [text-shadow:3px_3px_0_#111]">
            ★ 30 LIVES ★
          </p>
        </div>
      )}
    </>
  );
}

const AdminPortal = lazy(() =>
  import('./admin/AdminPortal').then((m) => ({ default: m.AdminPortal })),
);

export default function App() {
  const [isAdmin, setIsAdmin] = useState(
    () => window.location.hash.replace(/\/$/, '') === '#/admin',
  );

  useEffect(() => {
    const onHash = () => setIsAdmin(window.location.hash.replace(/\/$/, '') === '#/admin');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  if (isAdmin) {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-dvh items-center justify-center bg-deep">
            <p className="font-pixel text-xs text-white">LOADING ADMIN…</p>
          </div>
        }
      >
        <AdminPortal />
      </Suspense>
    );
  }

  return (
    <SoundProvider>
      <ContentProvider>
        <Site />
      </ContentProvider>
    </SoundProvider>
  );
}

import { Screen, Reveal } from '../components/Screen';
import { PixelSprite } from '../components/PixelArt';
import { PixelButton } from '../components/PixelButton';
import { Clouds, TownStreet, BrickGround } from '../components/scenery';
import { hero } from '../sprites/art';
import { useContent } from '../data/ContentProvider';
import type { GameScreenProps } from '../nav';

/** Screen 1 — TITLE: name in giant chunky letters over a pixel town street. */
export function TitleScreen({ goTo }: GameScreenProps) {
  const { profile } = useContent();
  return (
    <Screen
      id="title"
      label="Title screen"
      index={1}
      total={10}
      scenery={
        <>
          <Clouds />
          <TownStreet />
          <BrickGround />
        </>
      }
    >
      <Reveal className="flex flex-col items-center text-center">
        <p className="mb-4 font-pixel text-xs text-pxyellow md:text-sm">LET'S PLAY</p>
        <h1 className="px-title text-4xl md:text-6xl lg:text-7xl">
          SACHI
          <br />
          ROKADIA
        </h1>
        <p className="mt-6 max-w-2xl text-2xl leading-snug text-white md:text-3xl">
          {profile.tagline}
        </p>
        <PixelSprite
          def={hero}
          px={6}
          animated
          bob
          className="mt-8"
          decorative={false}
          label="Sachi, the green-haired hero"
        />
        <PixelButton
          variant="pink"
          onClick={() => goTo('ready')}
          sfx="select"
          className="px-blink mt-10"
          ariaLabel="Press start to begin"
        >
          &gt;&gt; PRESS START &lt;&lt;
        </PixelButton>
      </Reveal>
    </Screen>
  );
}

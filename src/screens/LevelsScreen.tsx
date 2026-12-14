import { motion, useReducedMotion } from 'motion/react';
import { Screen, Reveal, SectionTitle } from '../components/Screen';
import { PixelSprite } from '../components/PixelArt';
import { ProjectCard } from '../components/ProjectCard';
import { Clouds, TownStreet, BrickGround } from '../components/scenery';
import { hero } from '../sprites/art';
import { useContent } from '../data/ContentProvider';
import type { GameScreenProps } from '../nav';

/** Screen 8 — LEVELS: each project is a stage on the street. */
export function LevelsScreen(_props: GameScreenProps) {
  const { projects } = useContent();
  const reduce = useReducedMotion();

  return (
    <Screen
      id="projects"
      label="Projects: levels"
      index={8}
      total={10}
      scenery={
        <>
          <Clouds count={2} />
          <TownStreet />
          <BrickGround />
        </>
      }
    >
      <Reveal className="flex flex-col">
        <SectionTitle>LEVELS</SectionTitle>
        <p className="mb-2 text-center text-white/85" style={{ fontSize: 22 }}>
          Six stages. The hero walks the street — all six are unlocked.
        </p>

        <PixelSprite
          def={hero}
          px={5}
          animated
          bob
          className="mb-4 ml-1"
          decorative={false}
          label="Hero walking through the project levels"
        />

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) =>
            reduce ? (
              <div key={p.level} className="flex h-full">
                <ProjectCard project={p} />
              </div>
            ) : (
              <motion.div
                key={p.level}
                className="flex h-full"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08, ease: 'easeOut' }}
              >
                <ProjectCard project={p} />
              </motion.div>
            ),
          )}
        </div>
      </Reveal>
    </Screen>
  );
}

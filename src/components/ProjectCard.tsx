import { PixelSprite } from './PixelArt';
import { PixelButton } from './PixelButton';
import { padlock } from '../sprites/art';
import { type Project } from '../data/content';

/**
 * One project "level": a speech-bubble card with title, tech chips,
 * bullets and a GitHub button. Locked projects show a padlock and
 * "LOCKED LEVEL" instead of placeholder text.
 *
 * All cards are equal height inside the row: the article stretches via
 * h-full, the inner column is flex, the bullet list absorbs slack
 * (flex-1) and the GitHub button is pinned to the bottom (mt-auto).
 */
export function ProjectCard({ project }: { project: Project }) {
  if (project.locked) {
    return (
      <article
        aria-label={`${project.title}: locked level`}
        className="h-full w-72 shrink-0 snap-center border-4 border-pxink bg-deepdark/90 px-notch p-5 text-center transition-transform duration-150 hover:-translate-y-1.5 md:w-80"
      >
        <div className="flex h-full flex-col items-center justify-center">
          <div className="mb-2 font-pixel text-[10px] text-pxpink">LEVEL {project.level}</div>
          <h3 className="mb-3 font-pixel text-base text-white">{project.title}</h3>
          <span className="my-2 inline-block motion-safe:animate-pulse">
            <PixelSprite def={padlock} px={5} />
          </span>
          <div className="mt-2 font-pixel text-xs text-pxyellow">LOCKED LEVEL</div>
          <p className="mt-3 text-pxink" style={{ fontSize: 20 }}>
            <span className="text-white/80">??? — details coming soon.</span>
          </p>
        </div>
      </article>
    );
  }

  return (
    <article
      aria-label={`Level ${project.level}: ${project.title}`}
      className="px-bubble px-notch h-full w-72 shrink-0 snap-center transition-transform duration-150 hover:-translate-y-1.5 md:w-80"
    >
      <div className="px-bubble-inner px-notch flex h-full flex-col p-5">
        <div className="font-pixel text-[10px]">
          <span className="bg-pxink px-2 py-1 text-pxyellow">LEVEL {project.level}</span>
        </div>
        <h3 className="my-3 font-pixel text-lg text-pxink">{project.title}</h3>
        <div className="mb-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.tech.map((t) => (
            <span
              key={t}
              className="border-2 border-pxink bg-panel px-2 py-1 font-pixel text-[8px] text-pxyellow"
            >
              {t}
            </span>
          ))}
        </div>
        <ul className="mb-4 flex-1 list-none space-y-2 text-left">
          {project.bullets.map((b, i) => (
            <li key={i} className="text-pxink" style={{ fontSize: 21, lineHeight: 1.3 }}>
              <span className="text-pxpink" aria-hidden="true">▸ </span>
              {b}
            </li>
          ))}
        </ul>
        {(project.demo || project.github) && (
          <div className="mt-auto flex w-full flex-col gap-2">
            {project.demo && (
              <PixelButton
                variant="green"
                href={project.demo}
                newTab
                sfx="select"
                className="w-full !px-4 !py-2 !text-[10px]"
              >
                LIVE DEMO ↗
              </PixelButton>
            )}
            {project.github && (
              <PixelButton
                variant="grey"
                href={project.github}
                newTab
                sfx="coin"
                className="w-full !px-4 !py-2 !text-[10px]"
              >
                VIEW ON GITHUB ↗
              </PixelButton>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

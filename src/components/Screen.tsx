import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ScreenProps {
  id: string;
  label: string;
  index: number;
  total: number;
  scenery?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * One full-viewport "game screen". Scenery renders full-bleed behind a
 * translucent pixel-bordered game window; dithered corners finish the look.
 */
export function Screen({
  id,
  label,
  index,
  total,
  scenery,
  children,
  className = '',
}: ScreenProps) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`relative flex min-h-[100dvh] snap-start items-center justify-center overflow-hidden px-3 py-16 md:px-8 md:py-12 ${className}`}
    >
      {scenery}
      <div className="dither dither-tl pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="dither dither-br pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="game-window relative w-full max-w-5xl px-4 py-10 md:px-10 md:py-12">
        <span
          className="absolute left-3 top-2 font-pixel text-[9px] tracking-wider text-pxyellow/70"
          aria-hidden="true"
        >
          {String(index).padStart(2, '0')}/{String(total).padStart(2, '0')}
        </span>
        {children}
      </div>
    </section>
  );
}

export function SectionTitle({
  children,
  variant = 'chunk',
  className = '',
}: {
  children: ReactNode;
  variant?: 'chunk' | 'neon';
  className?: string;
}) {
  return (
    <h2
      className={`${
        variant === 'chunk' ? 'px-title' : 'neon-pink'
      } mb-6 text-center text-xl md:mb-8 md:text-4xl ${className}`}
    >
      {children}
    </h2>
  );
}

/** Fade-and-rise entrance when a block scrolls into view (disabled under reduced motion). */
export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

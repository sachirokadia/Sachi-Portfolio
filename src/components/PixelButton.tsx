import type { MouseEvent, ReactNode } from 'react';
import { useSoundFX } from '../sound';

export type ButtonVariant = 'orange' | 'green' | 'pink' | 'blue' | 'grey';

interface PixelButtonProps {
  variant?: ButtonVariant;
  /** renders an <a> when set */
  href?: string;
  newTab?: boolean;
  download?: boolean | string;
  onClick?: (e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  disabled?: boolean;
  sfx?: 'click' | 'coin' | 'select';
}

/**
 * Chunky 3D pixel button with a pressed state. Plays a click blip
 * (only when sound is enabled in the HUD).
 */
export function PixelButton({
  variant = 'grey',
  href,
  newTab = false,
  download,
  onClick,
  className = '',
  children,
  ariaLabel,
  disabled = false,
  sfx = 'click',
}: PixelButtonProps) {
  const { play } = useSoundFX();
  const cls = `px-btn btn-${variant} inline-block px-6 py-3 text-sm md:text-base text-center ${className}`;

  const handle = (e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    play(sfx);
    onClick?.(e);
  };

  if (href) {
    return (
      <a
        href={href}
        className={cls}
        onClick={handle}
        aria-label={ariaLabel}
        download={download}
        target={newTab ? '_blank' : undefined}
        rel={newTab ? 'noreferrer' : undefined}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={cls}
      onClick={handle}
      aria-label={ariaLabel}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

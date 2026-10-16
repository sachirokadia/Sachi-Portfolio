import type { CSSProperties } from 'react';

/** A hand-drawn pixel sprite: rows of chars mapped through a palette. */
export interface SpriteDef {
  /** sprite width in pixels */
  w: number;
  /** sprite height in pixels */
  h: number;
  /** char -> hex color ('.' is always transparent) */
  palette: Record<string, string>;
  /** one entry per animation frame */
  frames: string[][];
}

interface PixelSpriteProps {
  def: SpriteDef;
  /** css px per sprite pixel */
  px?: number;
  /** alternate between the two frames (2-frame step animation) */
  animated?: boolean;
  /** gentle idle bob */
  bob?: boolean;
  className?: string;
  style?: CSSProperties;
  /** accessible name; only used when decorative={false} */
  label?: string;
  /** decorative sprites are hidden from assistive tech (default) */
  decorative?: boolean;
}

/**
 * Renders a SpriteDef as crisp inline SVG rects. In dev, warns if any row
 * doesn't match the declared width so broken art fails loudly, not silently.
 */
export function PixelSprite({
  def,
  px = 4,
  animated = false,
  bob = false,
  className = '',
  style,
  label,
  decorative = true,
}: PixelSpriteProps) {
  if (import.meta.env.DEV) {
    def.frames.forEach((rows) =>
      rows.forEach((row) => {
        if (row.length !== def.w) {
          // eslint-disable-next-line no-console
          console.warn(`[pixel-art] row length ${row.length} != declared width ${def.w}: "${row}"`);
        }
      }),
    );
  }

  const anim = animated && def.frames.length > 1;

  return (
    <span
      className={`inline-block leading-none ${bob ? 'px-bob' : ''} ${className}`}
      style={style}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
    >
      <svg
        width={def.w * px}
        height={def.h * px}
        viewBox={`0 0 ${def.w} ${def.h}`}
        shapeRendering="crispEdges"
        style={{ imageRendering: 'pixelated', display: 'block' }}
        className={anim ? 'px-anim' : undefined}
        aria-hidden="true"
        focusable="false"
      >
        {def.frames.map((rows, fi) => (
          <g key={fi} className={fi === 0 ? 'px-f0' : 'px-f1'}>
            {rows.flatMap((row, y) =>
              row
                .split('')
                .map((ch, x) =>
                  ch === '.' ? null : (
                    <rect
                      key={`${y}-${x}`}
                      x={x}
                      y={y}
                      width={1.02}
                      height={1.02}
                      fill={def.palette[ch] ?? '#FF00FF'}
                    />
                  ),
                ),
            )}
          </g>
        ))}
      </svg>
    </span>
  );
}

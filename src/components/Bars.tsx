import type { ReactNode } from 'react';

interface BarProps {
  label: string;
  pct: number;
  fill: string;
  icon?: ReactNode;
  sub?: string;
}

/** Segmented pixel progress bar with an accessible progressbar role. */
export function PixelBar({ label, pct, fill, icon, sub }: BarProps) {
  const clamped = Math.round(Math.min(100, Math.max(0, pct)));
  return (
    <div className="flex items-center gap-3">
      {icon}
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-baseline justify-between gap-2">
          <span className="font-pixel text-[10px] text-white">{label}</span>
          {sub && (
            <span className="truncate font-pixel text-[9px] text-pxcyan">{sub}</span>
          )}
        </div>
        <div
          className="relative h-8 border-4 border-pxink bg-deepdark"
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={label}
        >
          <div className="h-full" style={{ width: `${clamped}%`, background: fill }} />
          {/* segment ticks */}
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent 0, transparent calc(10% - 2px), rgba(0,0,0,0.5) calc(10% - 2px), rgba(0,0,0,0.5) 10%)',
            }}
          />
        </div>
      </div>
      <span className="w-16 shrink-0 text-right font-pixel text-xs text-pxyellow">
        {clamped}%
      </span>
    </div>
  );
}

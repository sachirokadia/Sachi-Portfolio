import { useId, type CSSProperties } from 'react';

/**
 * Original pixel scenery, all inline SVG on a crisp pixel grid.
 * Everything here is decorative (aria-hidden) — real content lives in HTML.
 */

/* ---------------- drifting pixel clouds (pink-orange gradient) ---------------- */
const CLOUD_PRESETS = [
  { top: '6%', dur: '75s', delay: '-18s', w: 170 },
  { top: '16%', dur: '105s', delay: '-60s', w: 120 },
  { top: '26%', dur: '90s', delay: '-35s', w: 200 },
  { top: '10%', dur: '120s', delay: '-90s', w: 140 },
];

export function Clouds({ count = 4 }: { count?: number }) {
  const id = useId();
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 h-2/3 overflow-hidden"
      aria-hidden="true"
    >
      {CLOUD_PRESETS.slice(0, count).map((c, i) => (
        <svg
          key={i}
          className="cloud-drift absolute left-0"
          style={{ top: c.top, animationDuration: c.dur, animationDelay: c.delay, width: c.w }}
          viewBox="0 0 60 24"
          shapeRendering="crispEdges"
          focusable="false"
        >
          <defs>
            <linearGradient id={`${id}-${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFD9E8" />
              <stop offset="1" stopColor="#F4A24A" />
            </linearGradient>
          </defs>
          <rect x="10" y="12" width="40" height="8" fill={`url(#${id}-${i})`} />
          <rect x="18" y="6" width="24" height="8" fill={`url(#${id}-${i})`} />
          <rect x="4" y="14" width="52" height="6" fill={`url(#${id}-${i})`} />
        </svg>
      ))}
    </div>
  );
}

/* ---------------- grass strip along the bottom ---------------- */
export function GrassStrip({ className = '' }: { className?: string }) {
  const id = useId();
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 ${className}`} aria-hidden="true">
      <svg
        className="block h-10 w-full"
        preserveAspectRatio="none"
        viewBox="0 0 320 24"
        shapeRendering="crispEdges"
        focusable="false"
      >
        <defs>
          <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="16" height="16" fill="#5FAD3E" />
            <rect x="2" y="3" width="2" height="2" fill="#3E8E33" />
            <rect x="9" y="8" width="2" height="2" fill="#3E8E33" />
            <rect x="5" y="11" width="2" height="2" fill="#7CCB5F" />
            <rect x="12" y="2" width="2" height="2" fill="#7CCB5F" />
          </pattern>
        </defs>
        <rect width="320" height="24" fill={`url(#${id})`} />
        {Array.from({ length: 40 }).map((_, i) => (
          <rect
            key={i}
            x={i * 8 + ((i * 37) % 5)}
            y={(i % 2) * 2}
            width="2"
            height={4 + (i % 3) * 2}
            fill={i % 3 ? '#3E8E33' : '#7CCB5F'}
          />
        ))}
        <rect width="320" height="3" fill="#2E6B26" />
      </svg>
    </div>
  );
}

/* ---------------- pixel bush ---------------- */
export function Bush({ className = '', style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 48 20"
      className={className}
      style={style}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="8" y="8" width="32" height="12" fill="#3E8E33" />
      <rect x="12" y="4" width="24" height="8" fill="#3E8E33" />
      <rect x="18" y="0" width="12" height="6" fill="#3E8E33" />
      <rect x="12" y="6" width="24" height="4" fill="#5FAD3E" />
      <rect x="10" y="10" width="28" height="4" fill="#5FAD3E" />
      <rect x="16" y="2" width="4" height="2" fill="#7CCB5F" />
      <rect x="28" y="6" width="4" height="2" fill="#7CCB5F" />
    </svg>
  );
}

/* ---------------- brick ground ---------------- */
export function BrickGround({ className = '' }: { className?: string }) {
  const id = useId();
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 ${className}`} aria-hidden="true">
      <svg
        className="block h-14 w-full"
        preserveAspectRatio="none"
        viewBox="0 0 320 28"
        shapeRendering="crispEdges"
        focusable="false"
      >
        <defs>
          <pattern id={id} width="32" height="14" patternUnits="userSpaceOnUse">
            <rect width="32" height="14" fill="#5E3A20" />
            <rect x="1" y="1" width="14" height="5" fill="#9A5B33" />
            <rect x="17" y="1" width="14" height="5" fill="#9A5B33" />
            <rect x="-7" y="8" width="14" height="5" fill="#9A5B33" />
            <rect x="9" y="8" width="14" height="5" fill="#9A5B33" />
            <rect x="25" y="8" width="14" height="5" fill="#9A5B33" />
          </pattern>
        </defs>
        <rect width="320" height="28" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}

/* ---------------- dirt ground ---------------- */
export function DirtGround({ className = '' }: { className?: string }) {
  const id = useId();
  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 ${className}`} aria-hidden="true">
      <svg
        className="block h-12 w-full"
        preserveAspectRatio="none"
        viewBox="0 0 320 24"
        shapeRendering="crispEdges"
        focusable="false"
      >
        <defs>
          <pattern id={id} width="24" height="12" patternUnits="userSpaceOnUse">
            <rect width="24" height="12" fill="#7A4A2B" />
            <rect x="3" y="2" width="3" height="2" fill="#5E3A20" />
            <rect x="14" y="6" width="4" height="2" fill="#5E3A20" />
            <rect x="8" y="8" width="2" height="2" fill="#8F5B36" />
            <rect x="19" y="2" width="2" height="2" fill="#8F5B36" />
          </pattern>
        </defs>
        <rect width="320" height="24" fill={`url(#${id})`} />
        <rect width="320" height="3" fill="#4E2E18" />
      </svg>
    </div>
  );
}

/* ---------------- night skyline + pixel moon ---------------- */
const BUILDINGS = [
  { x: 0, w: 56, h: 108 },
  { x: 60, w: 40, h: 148 },
  { x: 104, w: 64, h: 94 },
  { x: 172, w: 44, h: 128 },
  { x: 220, w: 60, h: 100 },
  { x: 284, w: 48, h: 138 },
  { x: 336, w: 64, h: 104 },
];

export function NightSkyline() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* stars */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true" focusable="false">
        {Array.from({ length: 26 }).map((_, i) => (
          <rect
            key={i}
            x={(i * 53) % 100}
            y={(i * 29) % 45}
            width="2"
            height="2"
            fill="#FFFFFF"
            opacity={0.5 + ((i * 7) % 5) / 10}
            transform="scale(4)"
          />
        ))}
      </svg>
      {/* pixel moon */}
      <svg
        viewBox="0 0 40 40"
        shapeRendering="crispEdges"
        className="absolute right-[10%] top-[7%] w-24 md:w-36"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="14" y="0" width="12" height="40" fill="#FFE9A3" />
        <rect x="8" y="4" width="24" height="32" fill="#FFE9A3" />
        <rect x="4" y="8" width="32" height="24" fill="#FFE9A3" />
        <rect x="0" y="14" width="40" height="12" fill="#FFE9A3" />
        <rect x="12" y="12" width="6" height="6" fill="#E8C96A" />
        <rect x="22" y="20" width="8" height="6" fill="#E8C96A" />
        <rect x="14" y="27" width="5" height="5" fill="#E8C96A" />
      </svg>
      {/* skyline */}
      <svg
        className="absolute bottom-0 left-0 h-44 w-full md:h-60"
        preserveAspectRatio="xMidYMax slice"
        viewBox="0 0 400 170"
        shapeRendering="crispEdges"
        aria-hidden="true"
        focusable="false"
      >
        {BUILDINGS.map((b, bi) => {
          const cols = Math.max(2, Math.floor((b.w - 12) / 13));
          const rows = Math.max(2, Math.floor((b.h - 18) / 15));
          return (
            <g key={bi}>
              <rect x={b.x} y={170 - b.h} width={b.w} height={b.h} fill="#241243" />
              <rect x={b.x} y={170 - b.h} width={b.w} height="4" fill="#3A2066" />
              {bi === 1 && <rect x={b.x + b.w / 2 - 2} y={170 - b.h - 22} width="4" height="22" fill="#241243" />}
              {bi === 1 && <rect x={b.x + b.w / 2 - 3} y={170 - b.h - 26} width="6" height="5" fill="#FF4FA3" />}
              {Array.from({ length: rows }).map((_, r) =>
                Array.from({ length: cols }).map((_, c) => {
                  const lit = (bi * 5 + r * 3 + c * 7) % 4 < 2;
                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={b.x + 7 + c * 13}
                      y={170 - b.h + 10 + r * 15}
                      width="7"
                      height="8"
                      fill={lit ? ((r + c) % 3 === 0 ? '#36E7E0' : '#FFE14D') : '#170B2E'}
                    />
                  );
                }),
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ---------------- stone castle tower on stepped mountains ---------------- */
export function CastleMountains() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <svg
        className="absolute bottom-0 left-0 h-56 w-full md:h-80"
        preserveAspectRatio="xMidYMax slice"
        viewBox="0 0 400 220"
        shapeRendering="crispEdges"
        aria-hidden="true"
        focusable="false"
      >
        {/* back ridge */}
        <path
          d="M0 220 V160 H50 V120 H100 V90 H140 V120 H190 V160 H240 V220 Z"
          fill="#453A6B"
        />
        {/* front mountain */}
        <path
          d="M150 220 V175 H195 V135 H235 V105 H265 V75 H285 V105 H305 V135 H345 V175 H400 V220 Z"
          fill="#6E7484"
        />
        {/* snow cap */}
        <path d="M265 75 V95 H255 V105 H275 V95 H285 V105 H315 V95 H305 V75 Z" fill="#EDEDF5" />
        {/* side wall */}
        <rect x="228" y="150" width="72" height="70" fill="#9AA0B0" />
        {Array.from({ length: 5 }).map((_, i) => (
          <rect key={i} x={228 + i * 16} y={140} width="10" height="12" fill="#9AA0B0" />
        ))}
        {/* main tower */}
        <rect x="300" y="90" width="64" height="130" fill="#A8AEC0" />
        {Array.from({ length: 5 }).map((_, i) => (
          <rect key={i} x={300 + i * 16} y={78} width="10" height="14" fill="#A8AEC0" />
        ))}
        <rect x="300" y="88" width="64" height="6" fill="#8A90A4" />
        {/* stone courses */}
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x="300" y={104 + i * 13} width="64" height="2" fill="#7A8094" />
        ))}
        {/* windows + arched door */}
        <rect x="312" y="112" width="8" height="12" fill="#2A1B3D" />
        <rect x="344" y="112" width="8" height="12" fill="#2A1B3D" />
        <rect x="326" y="158" width="12" height="6" fill="#2A1B3D" />
        <rect x="322" y="162" width="20" height="58" fill="#2A1B3D" />
        <rect x="326" y="190" width="4" height="4" fill="#FFE14D" />
      </svg>
    </div>
  );
}

/* ---------------- small town street: shops + bus stop ---------------- */
function Shop({
  x,
  w,
  body,
  stripe,
  sign,
}: {
  x: number;
  w: number;
  body: string;
  stripe: string;
  sign: string;
}) {
  const h = 112;
  const y = 172 - h;
  const stripes = Math.ceil(w / 12);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={body} />
      <rect x={x} y={y + h - 14} width={w} height={14} fill="rgba(0,0,0,0.18)" />
      {/* striped awning */}
      {Array.from({ length: stripes }).map((_, i) => (
        <rect key={i} x={x + i * 12} y={y} width={12} height={16} fill={i % 2 ? '#FFFFFF' : stripe} />
      ))}
      <rect x={x} y={y + 16} width={w} height={3} fill="#111111" opacity={0.25} />
      {/* sign board */}
      <rect x={x + 8} y={y + 26} width={w - 16} height={20} fill="#111111" />
      <rect x={x + 10} y={y + 28} width={w - 20} height={16} fill="#4B1D78" />
      <text
        x={x + w / 2}
        y={y + 41}
        textAnchor="middle"
        fontFamily="'Press Start 2P', monospace"
        fontSize="10"
        fill="#FFE14D"
      >
        {sign}
      </text>
      {/* window */}
      <rect x={x + 10} y={y + 56} width={Math.max(20, w / 2 - 18)} height={34} fill="#1E3A6E" />
      <rect x={x + 10} y={y + 71} width={Math.max(20, w / 2 - 18)} height={3} fill="#0E1E3E" />
      {/* door */}
      <rect x={x + w / 2 + 4} y={y + 56} width={28} height={h - 56} fill="#5E3A20" />
      <rect x={x + w / 2 + 9} y={y + 62} width={18} height={20} fill="#9AD0F0" />
    </g>
  );
}

export function TownStreet() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <svg
        className="absolute bottom-8 left-0 h-44 w-full md:h-56"
        preserveAspectRatio="xMidYMax slice"
        viewBox="0 0 400 172"
        shapeRendering="crispEdges"
        aria-hidden="true"
        focusable="false"
      >
        <Shop x={6} w={106} body="#E88BB0" stripe="#FF4FA3" sign="MART" />
        <Shop x={122} w={118} body="#6FD9D2" stripe="#36E7E0" sign="CAFE" />
        <Shop x={250} w={96} body="#F7C873" stripe="#F4A24A" sign="BOOKS" />
        {/* bus stop */}
        <rect x={368} y={80} width={6} height={92} fill="#9AA0B0" />
        <rect x={352} y={54} width={40} height={28} fill="#111111" />
        <rect x={354} y={56} width={36} height={24} fill="#2E5FE0" />
        <text
          x={372}
          y={73}
          textAnchor="middle"
          fontFamily="'Press Start 2P', monospace"
          fontSize="9"
          fill="#FFFFFF"
        >
          BUS
        </text>
        {/* bench */}
        <rect x={344} y={142} width={48} height={6} fill="#7A4A2B" />
        <rect x={348} y={148} width={5} height={24} fill="#5E3A20" />
        <rect x={383} y={148} width={5} height={24} fill="#5E3A20" />
      </svg>
    </div>
  );
}

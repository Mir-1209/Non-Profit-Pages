import { useId } from 'react';

/* Hand-built SVG ornaments for the dark Y2K look: halftone stars, liquid
   chrome drips, chrome chain and a dithered chrome orb. All original vector
   drawings — no external images. */

function starPath(R: number, r: number, points = 5, rot = -90) {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? R : r;
    const a = ((rot + (i * 180) / points) * Math.PI) / 180;
    pts.push(`${(Math.cos(a) * rad).toFixed(2)},${(Math.sin(a) * rad).toFixed(2)}`);
  }
  return `M${pts.join('L')}Z`;
}

const useSvgId = () => useId().replace(/[^a-zA-Z0-9]/g, '');

/** Halftone star with a dotted echo, after printed Y2K ephemera. */
export function HalftoneStar({ className = '', rotate = -12 }: { className?: string; rotate?: number }) {
  const id = useSvgId();
  return (
    <svg viewBox="-115 -115 230 230" className={className} aria-hidden="true">
      <defs>
        <pattern id={`${id}b`} width="5.2" height="5.2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="2.6" cy="2.6" r="2" fill="currentColor" />
        </pattern>
        <pattern id={`${id}s`} width="5.2" height="5.2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="2.6" cy="2.6" r="1.05" fill="currentColor" />
        </pattern>
        <mask id={`${id}m1`}>
          <path d={starPath(112, 50)} fill="#fff" />
          <path d={starPath(84, 37)} fill="#000" />
        </mask>
        <mask id={`${id}m2`}>
          <path d={starPath(100, 44)} fill="#fff" />
          <path d={starPath(86, 38)} fill="#000" />
        </mask>
      </defs>
      <g transform={`rotate(${rotate})`}>
        <rect x="-115" y="-115" width="230" height="230" fill={`url(#${id}s)`} mask={`url(#${id}m1)`} />
        <rect x="-115" y="-115" width="230" height="230" fill={`url(#${id}b)`} mask={`url(#${id}m2)`} />
        <path d={starPath(72, 32)} fill={`url(#${id}s)`} />
        <path d={starPath(64, 28)} fill={`url(#${id}b)`} />
        <path d={starPath(56, 24.5)} fill="currentColor" />
      </g>
    </svg>
  );
}

/** Liquid chrome running down from the top edge of a section. */
const DRIPS = [
  { x: 70, w: 26, len: 92 },
  { x: 190, w: 18, len: 58 },
  { x: 300, w: 34, len: 150 },
  { x: 410, w: 16, len: 70 },
  { x: 520, w: 24, len: 112 },
  { x: 660, w: 40, len: 164 },
  { x: 770, w: 18, len: 64 },
  { x: 880, w: 28, len: 126 },
  { x: 1010, w: 20, len: 84 },
  { x: 1120, w: 36, len: 142 },
  { x: 1240, w: 16, len: 60 },
  { x: 1350, w: 26, len: 104 },
];

export function ChromeDrip({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  const id = useSvgId();
  const band = (() => {
    let d = 'M0,0 H1440 V18 ';
    for (let x = 1440; x > 0; x -= 60) d += `Q${x - 30},${x % 120 === 0 ? 30 : 22} ${x - 60},18 `;
    return `${d}Z`;
  })();
  return (
    <svg
      viewBox="0 0 1440 175"
      preserveAspectRatio="xMidYMin slice"
      className={`block h-[110px] w-full sm:h-[150px] ${flip ? '-scale-y-100' : ''} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}v`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6f8fa" />
          <stop offset="0.35" stopColor="#9ba4ad" />
          <stop offset="0.55" stopColor="#2b3036" />
          <stop offset="0.75" stopColor="#dfe4e9" />
          <stop offset="1" stopColor="#6d757e" />
        </linearGradient>
        <linearGradient id={`${id}h`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1f2429" />
          <stop offset="0.22" stopColor="#f4f7fa" />
          <stop offset="0.45" stopColor="#8a939c" />
          <stop offset="0.68" stopColor="#252a30" />
          <stop offset="0.88" stopColor="#c9d0d7" />
          <stop offset="1" stopColor="#4a5158" />
        </linearGradient>
      </defs>
      <path d={band} fill={`url(#${id}v)`} />
      {DRIPS.map((p) => {
        const { x, w, len } = p;
        const neck = w * 0.22;
        const stem = `M${x - w / 2},18 C${x - w / 2},40 ${x - neck},${len * 0.5} ${x - neck},${len - w * 0.55} L${x + neck},${len - w * 0.55} C${x + neck},${len * 0.5} ${x + w / 2},40 ${x + w / 2},18 Z`;
        return (
          <g key={x}>
            <path d={stem} fill={`url(#${id}h)`} />
            <ellipse cx={x} cy={len - w * 0.32} rx={w * 0.4} ry={w * 0.48} fill={`url(#${id}h)`} />
            <path d={`M${x - neck * 0.5},30 L${x - neck * 0.5},${len - w * 0.7}`} stroke="#fff" strokeOpacity="0.7" strokeWidth="1.4" strokeLinecap="round" />
            <ellipse cx={x - w * 0.14} cy={len - w * 0.46} rx={w * 0.08} ry={w * 0.13} fill="#fff" fillOpacity="0.85" />
          </g>
        );
      })}
    </svg>
  );
}

/** A vertical chrome chain, alternating face-on and edge-on links. */
export function Chain({ links = 10, className = '' }: { links?: number; className?: string }) {
  const id = useSvgId();
  const step = 26;
  const h = links * step + 16;
  return (
    <svg viewBox={`0 0 40 ${h}`} className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a4047" />
          <stop offset="0.3" stopColor="#f5f8fb" />
          <stop offset="0.55" stopColor="#7f8891" />
          <stop offset="0.8" stopColor="#1f2429" />
          <stop offset="1" stopColor="#bfc6cd" />
        </linearGradient>
      </defs>
      {Array.from({ length: links }).map((_, i) =>
        i % 2 === 0 ? (
          <g key={i}>
            <rect x="7" y={i * step} width="26" height="40" rx="13" fill="none" stroke={`url(#${id}c)`} strokeWidth="6" />
            <rect x="9.5" y={i * step + 2.5} width="21" height="35" rx="10.5" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="0.8" />
          </g>
        ) : (
          <rect key={i} x="16" y={i * step} width="8" height="40" rx="4" fill={`url(#${id}c)`} stroke="#0b0e10" strokeWidth="0.6" />
        ),
      )}
    </svg>
  );
}

/** A dithered chrome sphere — the "globe" between the hero pills. */
export function ChromeOrb({ className = '' }: { className?: string }) {
  const id = useSvgId();
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}g`} cx="0.36" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.25" stopColor="#d9e8e0" />
          <stop offset="0.55" stopColor="#5d6b66" />
          <stop offset="0.8" stopColor="#14191b" />
          <stop offset="1" stopColor="#c8ffe2" />
        </radialGradient>
        <pattern id={`${id}d`} width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="1.5" height="1.5" fill="#000" fillOpacity="0.55" />
        </pattern>
        <clipPath id={`${id}c`}>
          <circle cx="50" cy="50" r="46" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="46" fill={`url(#${id}g)`} />
      <g clipPath={`url(#${id}c)`}>
        <rect width="100" height="100" fill={`url(#${id}d)`} />
        <path d="M4 58 C30 44 70 44 96 58" stroke="#c8ffe2" strokeOpacity="0.5" strokeWidth="1" fill="none" />
        <path d="M50 4 C36 30 36 70 50 96" stroke="#c8ffe2" strokeOpacity="0.35" strokeWidth="1" fill="none" />
      </g>
      <ellipse cx="36" cy="28" rx="11" ry="7" fill="#fff" fillOpacity="0.85" transform="rotate(-30 36 28)" />
    </svg>
  );
}

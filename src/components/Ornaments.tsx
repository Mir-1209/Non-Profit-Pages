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

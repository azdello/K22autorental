type GaugeProps = {
  id: string;
  max: number;
  step: number;
  redFrom?: number;
  unit: string;
  minor?: number;
  numSize?: number;
  flutter?: boolean;
  /** show numerals (hide on the small header gauges) */
  numerals?: boolean;
};

const C = 150;
const START = 135;
const SWEEP = 270;
const f = (n: number) => n.toFixed(2);
const pt = (r: number, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)];
};
const arc = (r: number, a1: number, a2: number) => {
  const [x1, y1] = pt(r, a1);
  const [x2, y2] = pt(r, a2);
  const large = a2 - a1 > 180 ? 1 : 0;
  return `M${f(x1)} ${f(y1)} A${r} ${r} 0 ${large} 1 ${f(x2)} ${f(y2)}`;
};

const NEEDLE = "M148.5 184 L151.5 184 L152.3 150 L150.7 40 L149.3 40 L147.7 150 Z";

export default function Gauge({
  id,
  max,
  step,
  redFrom,
  unit,
  minor = 4,
  numSize = 17,
  flutter = false,
  numerals = true,
}: GaugeProps) {
  const majors = Math.round(max / step);
  const ticks: { x1: number; y1: number; x2: number; y2: number; major: boolean; red: boolean }[] = [];
  const nums: { x: number; y: number; t: string; red: boolean }[] = [];
  for (let m = 0; m <= majors; m++) {
    for (let s = 0; s <= minor; s++) {
      if (m === majors && s > 0) break;
      const val = m * step + (s * step) / (minor + 1);
      const ang = START + (val / max) * SWEEP;
      const major = s === 0;
      const [x1, y1] = pt(major ? 100 : 108, ang);
      const [x2, y2] = pt(120, ang);
      ticks.push({ x1, y1, x2, y2, major, red: redFrom !== undefined && val >= redFrom });
      if (major) {
        const [nx, ny] = pt(86, ang);
        nums.push({ x: nx, y: ny, t: String(val), red: redFrom !== undefined && val >= redFrom });
      }
    }
  }
  const a0 = START + ((redFrom ?? max) / max) * SWEEP;

  return (
    <svg viewBox="0 0 300 300" className="gauge" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-chrome`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef1f4" />
          <stop offset="0.22" stopColor="#7c828b" />
          <stop offset="0.5" stopColor="#1b1d21" />
          <stop offset="0.78" stopColor="#9aa0a8" />
          <stop offset="1" stopColor="#2a2d32" />
        </linearGradient>
        <linearGradient id={`${id}-bevel`} x1="1" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#3a3e45" />
          <stop offset="0.5" stopColor="#0a0b0d" />
          <stop offset="1" stopColor="#4a4f57" />
        </linearGradient>
        <radialGradient id={`${id}-face`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#1d2128" />
          <stop offset="0.7" stopColor="#0b0d11" />
          <stop offset="1" stopColor="#040506" />
        </radialGradient>
        <linearGradient id={`${id}-needle`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff2a12" />
          <stop offset="0.5" stopColor="#ff9a3c" />
          <stop offset="1" stopColor="#ff2a12" />
        </linearGradient>
        <radialGradient id={`${id}-hub`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#8a9099" />
          <stop offset="0.45" stopColor="#2a2d33" />
          <stop offset="1" stopColor="#08090b" />
        </radialGradient>
        <linearGradient id={`${id}-glare`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.26" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-vig`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.7" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </radialGradient>
        <filter id={`${id}-glow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={`${id}-blur`} x="-50%" y="-20%" width="200%" height="140%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <clipPath id={`${id}-clip`}>
          <circle cx={C} cy={C} r="137" />
        </clipPath>
      </defs>

      {/* bezel */}
      <circle cx={C} cy={C} r="149" fill={`url(#${id}-chrome)`} stroke="#000" strokeWidth="0.8" />
      <circle cx={C} cy={C} r="142" fill={`url(#${id}-bevel)`} />
      <circle cx={C} cy={C} r="138" fill="#000" />
      {/* face */}
      <circle cx={C} cy={C} r="137" fill={`url(#${id}-face)`} />
      <circle cx={C} cy={C} r="128" stroke="#fff" strokeOpacity="0.06" strokeWidth="1" />

      <g clipPath={`url(#${id}-clip)`}>
        {/* red zone */}
        {redFrom !== undefined && (
          <>
            <path d={arc(124, a0, START + SWEEP)} stroke="#ff3b1d" strokeWidth="5" strokeLinecap="butt" opacity="0.95" filter={`url(#${id}-glow)`} />
          </>
        )}
        {/* ticks */}
        <g filter={`url(#${id}-glow)`}>
          {ticks.map((t, i) => (
            <line
              key={i}
              x1={f(t.x1)}
              y1={f(t.y1)}
              x2={f(t.x2)}
              y2={f(t.y2)}
              stroke={t.red ? "#ff5a3c" : "#eef2f6"}
              strokeOpacity={t.major ? 1 : 0.6}
              strokeWidth={t.major ? 2.6 : 1.2}
              strokeLinecap="round"
            />
          ))}
        </g>
        {numerals &&
          nums.map((n, i) => (
            <text
              key={i}
              x={f(n.x)}
              y={f(n.y)}
              textAnchor="middle"
              dominantBaseline="central"
              className="gNum"
              fontSize={numSize}
              fill={n.red ? "#ff5a3c" : "#e9edf2"}
            >
              {n.t}
            </text>
          ))}
        <text x={C} y="214" textAnchor="middle" className="gUnit" fontSize="12" fill="#8f98a5">
          {unit}
        </text>
        <rect x="124" y="222" width="52" height="16" rx="3" fill="#050607" stroke="#fff" strokeOpacity="0.1" />
        <text x={C} y="231" textAnchor="middle" dominantBaseline="central" className="gUnit" fontSize="10" fill="#ffb347">
          K22
        </text>

        {/* needle: shadow, glow, body */}
        <g transform="translate(4 6)" opacity="0.5">
          <g className={`gNeedle ${flutter ? "gFlutter" : ""}`}>
            <path d={NEEDLE} fill="#000" filter={`url(#${id}-blur)`} />
          </g>
        </g>
        <g className={`gNeedle ${flutter ? "gFlutter" : ""}`}>
          <path d={NEEDLE} fill="#ff6a2b" opacity="0.55" filter={`url(#${id}-blur)`} />
          <path d={NEEDLE} fill={`url(#${id}-needle)`} />
          <path d="M150 176 L150 48" stroke="#ffe3c4" strokeOpacity="0.9" strokeWidth="0.9" strokeLinecap="round" />
        </g>
        <circle cx={C} cy={C} r="16" fill={`url(#${id}-hub)`} stroke="#000" strokeWidth="0.8" />
        <circle cx={C} cy={C} r="9" fill="#14161a" stroke="#fff" strokeOpacity="0.12" />
        <circle cx={C} cy={C} r="3" fill="#ff6a2b" />

        {/* glass */}
        <circle cx={C} cy={C} r="137" fill={`url(#${id}-vig)`} />
        <path d="M30 112 Q150 6 270 112 Q150 58 30 112 Z" fill={`url(#${id}-glare)`} />
        <ellipse cx="150" cy="262" rx="82" ry="20" fill="#fff" opacity="0.035" />
      </g>
      <circle cx={C} cy={C} r="137" stroke="#fff" strokeOpacity="0.1" strokeWidth="1" />
    </svg>
  );
}

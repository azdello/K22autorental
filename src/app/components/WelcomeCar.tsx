const DOOR = "M210 140 L210 94 L214 56 Q216 50 224 50 L262 50 Q270 50 276 56 L304 98 L304 140 Z";

function Wheel({ cx }: { cx: number }) {
  const cy = 138;
  return (
    <g>
      <circle cx={cx} cy={cy} r="40" fill="#08090b" />
      <circle cx={cx} cy={cy} r="34" fill="#16181c" />
      <circle cx={cx} cy={cy} r="34" fill="none" stroke="#2c3036" strokeWidth="2" />
      <g className="wcSpokes" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <circle cx={cx} cy={cy} r="24" fill="url(#kRim)" />
        <circle cx={cx} cy={cy} r="21" fill="#1b1d21" />
        {[0, 72, 144, 216, 288].map((a) => (
          <g key={a} transform={`rotate(${a} ${cx} ${cy})`}>
            <path
              d={`M${cx - 3.2} ${cy - 5} L${cx - 2.2} ${cy - 20} L${cx + 2.2} ${cy - 20} L${cx + 3.2} ${cy - 5} Z`}
              fill="url(#kRim)"
            />
          </g>
        ))}
        <circle cx={cx} cy={cy} r="6" fill="url(#kRim)" />
        <circle cx={cx} cy={cy} r="2.4" fill="#0b0c0e" />
      </g>
    </g>
  );
}

export default function WelcomeCar() {
  return (
    <div
      className="wcStage"
      role="img"
      aria-label="A Toyota Kluger style SUV turning on a platform and opening its door to welcome you"
    >
      <div className="wcDisc" />
      <div className="wcPlatform">
        <span className="wcRimOuter" />
        <span className="wcTicks" />
        <span className="wcTop" />
      </div>
      <div className="wcBubble">Welcome to K22</div>
      <div className="wcPersp">
        <div className="wcTurn">
          <svg viewBox="0 0 440 200" fill="none">
            <defs>
              <linearGradient id="kBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#c3c9d2" />
                <stop offset="0.18" stopColor="#8d95a1" />
                <stop offset="0.55" stopColor="#4d535d" />
                <stop offset="1" stopColor="#23262c" />
              </linearGradient>
              <linearGradient id="kGlass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#8fa6b8" />
                <stop offset="0.5" stopColor="#1a2430" />
                <stop offset="1" stopColor="#0a1018" />
              </linearGradient>
              <linearGradient id="kRim" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#e9edf2" />
                <stop offset="1" stopColor="#7c838d" />
              </linearGradient>
              <linearGradient id="kBeam" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#fff6d6" stopOpacity="0.9" />
                <stop offset="1" stopColor="#fff6d6" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="kCabin" cx="0.5" cy="0.6" r="0.8">
                <stop offset="0" stopColor="#6a5238" />
                <stop offset="1" stopColor="#15110d" />
              </radialGradient>
            </defs>

            <ellipse cx="220" cy="178" rx="205" ry="10" fill="#000" opacity="0.55" />
            <ellipse className="wcSpill" cx="258" cy="175" rx="60" ry="6" fill="#ffb347" opacity="0.45" />
            <path className="wcBeam" d="M420 118 L440 104 L440 146 Z" fill="url(#kBeam)" />

            {/* body shell */}
            <path
              d="M22 152 L20 112 Q20 96 30 90 L44 82 L64 54 Q70 45 84 43 L238 41 Q258 41 270 50 L326 80 L394 88 Q421 94 422 120 L422 152 Z"
              fill="url(#kBody)"
            />
            {/* roof rails */}
            <path d="M80 38 L250 36" stroke="#cfd5dd" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M86 41 L88 38 M240 40 L242 36" stroke="#8a9099" strokeWidth="2" />
            {/* shoulder highlight and character line */}
            <path d="M34 98 L326 94 L394 96" stroke="#fff" strokeOpacity="0.4" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M30 124 L412 126" stroke="#000" strokeOpacity="0.35" strokeWidth="1.4" />
            {/* black lower cladding */}
            <path d="M22 146 L422 146 L422 152 L22 152 Z" fill="#0d0e10" />
            <path d="M22 140 L422 140" stroke="#0d0e10" strokeOpacity="0.5" strokeWidth="1" />

            {/* fixed side glass: second row and third row */}
            <path d="M148 52 L204 52 L204 90 L146 90 Z" fill="url(#kGlass)" />
            <path d="M86 52 L142 52 L140 90 L70 90 Q64 90 68 80 Z" fill="url(#kGlass)" />
            <path d="M144 52 L146 92" stroke="#0b0c0e" strokeWidth="5" />
            <path d="M70 91 L204 91 M146 91 L146 91" stroke="#d3d8df" strokeWidth="1.6" />
            {/* windscreen */}
            <path d="M270 50 L324 82 L306 90 L276 56 Z" fill="url(#kGlass)" />
            {/* tail light and spoiler */}
            <path d="M20 98 L28 96 L30 120 L21 120 Z" fill="#d6261a" />
            <path d="M44 80 L66 52" stroke="#0d0e10" strokeWidth="3" strokeLinecap="round" />
            {/* head light */}
            <path d="M398 100 L420 106 L421 116 L402 114 Z" fill="#fff8e0" />
            <path d="M404 120 L421 122 L421 126 L404 125 Z" fill="#d8dde4" />
            {/* rear handle */}
            <rect x="124" y="104" width="22" height="4" rx="2" fill="#12141a" />

            {Wheel({ cx: 110 })}
            {Wheel({ cx: 338 })}

            {/* interior shown when door opens */}
            <g className="wcInterior">
              <path d={DOOR} fill="url(#kCabin)" />
              <rect x="226" y="82" width="34" height="48" rx="12" fill="#7a5a36" />
              <rect x="232" y="58" width="24" height="30" rx="10" fill="#8f6a3f" />
              <ellipse cx="290" cy="100" rx="5" ry="14" fill="#202225" />
            </g>

            {/* front door */}
            <g className="wcDoor">
              <path d={DOOR} fill="url(#kBody)" stroke="#14161a" strokeOpacity="0.7" strokeWidth="1.6" />
              <path d="M216 56 L266 56 L290 92 L216 92 Z" fill="url(#kGlass)" />
              <path d="M216 93 L292 93" stroke="#d3d8df" strokeWidth="1.8" />
              <path d="M222 62 L240 56" stroke="#fff" strokeOpacity="0.45" strokeWidth="2" />
              <rect x="216" y="104" width="22" height="4" rx="2" fill="#12141a" />
              <path d="M284 78 L304 70 L306 82 L290 86 Z" fill="#20242a" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

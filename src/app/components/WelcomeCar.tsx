export default function WelcomeCar() {
  return (
    <div
      className="wcStage"
      role="img"
      aria-label="A K22 car turning on a platform and opening its door to welcome you"
    >
      <div className="wcDisc" />
      <div className="wcRing" />
      <div className="wcBubble">Welcome to K22</div>
      <div className="wcPersp">
        <div className="wcTurn">
          <svg viewBox="0 0 420 190" fill="none">
            <defs>
              <linearGradient id="wcBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffd166" />
                <stop offset="0.45" stopColor="#ff9d2e" />
                <stop offset="1" stopColor="#b85c00" />
              </linearGradient>
              <linearGradient id="wcGlass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#7fdcff" stopOpacity="0.9" />
                <stop offset="1" stopColor="#12202b" />
              </linearGradient>
              <linearGradient id="wcBeam" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#fff3c4" stopOpacity="0.85" />
                <stop offset="1" stopColor="#fff3c4" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="wcCabin" cx="0.5" cy="0.6" r="0.7">
                <stop offset="0" stopColor="#6b4a1e" />
                <stop offset="1" stopColor="#1a120a" />
              </radialGradient>
            </defs>

            <ellipse cx="200" cy="170" rx="165" ry="10" fill="#000" opacity="0.5" />
            <ellipse className="wcSpill" cx="205" cy="168" rx="85" ry="9" fill="#ffb347" />

            <path className="wcBeam" d="M374 118 L420 96 L420 142 Z" fill="url(#wcBeam)" />

            {/* body */}
            <path
              d="M24 144 L24 118 Q24 106 40 102 L108 94 L138 64 Q146 56 160 56 L242 56 Q256 56 266 66 L290 94 L350 102 Q376 106 376 128 L376 144 Z"
              fill="url(#wcBody)"
            />
            <path d="M30 122 L370 122" stroke="#fff" strokeOpacity="0.18" strokeWidth="1.5" />
            {/* windscreen */}
            <path d="M262 96 L254 68 L264 68 Q268 68 272 72 L288 94 Z" fill="url(#wcGlass)" />
            {/* lights */}
            <path d="M366 108 L376 112 L376 122 L364 120 Z" fill="#fff3c4" />
            <path d="M24 112 L36 110 L36 122 L24 124 Z" fill="#e5391f" />

            {/* wheel arches */}
            <circle cx="100" cy="142" r="36" fill="#0d0f12" />
            <circle cx="300" cy="142" r="36" fill="#0d0f12" />

            {/* interior revealed when the door opens */}
            <g className="wcInterior">
              <path
                d="M142 136 L142 96 L154 64 Q158 59 166 59 L238 59 Q246 59 252 66 L262 96 L262 136 Z"
                fill="url(#wcCabin)"
              />
              <rect x="176" y="84" width="40" height="46" rx="12" fill="#8a5a22" />
              <rect x="182" y="66" width="26" height="24" rx="10" fill="#a8702c" />
              <ellipse cx="244" cy="100" rx="6" ry="14" fill="#2b2b2b" />
              <path d="M150 66 L196 62 L196 92 L150 92 Z" fill="#101820" opacity="0.5" />
            </g>

            {/* door */}
            <g className="wcDoor">
              <path
                d="M142 136 L142 96 L154 64 Q158 59 166 59 L238 59 Q246 59 252 66 L262 96 L262 136 Z"
                fill="url(#wcBody)"
                stroke="#7a3d00"
                strokeOpacity="0.5"
                strokeWidth="1.5"
              />
              <path d="M156 66 Q160 62 166 62 L196 62 L196 92 L150 92 Z" fill="url(#wcGlass)" />
              <path d="M202 62 L238 62 Q244 62 248 68 L256 92 L202 92 Z" fill="url(#wcGlass)" />
              <rect x="154" y="102" width="24" height="5" rx="2.5" fill="#7a3d00" />
            </g>

            {/* wheels */}
            <g>
              <circle cx="100" cy="142" r="28" fill="#15171b" />
              <g className="wcSpokes" style={{ transformOrigin: "100px 142px" }}>
                <circle cx="100" cy="142" r="17" fill="#2a2d33" stroke="#ff9d2e" strokeWidth="3" />
                <path d="M100 126 V158 M84 142 H116 M89 131 L111 153 M111 131 L89 153" stroke="#ff9d2e" strokeWidth="2" />
              </g>
              <circle cx="300" cy="142" r="28" fill="#15171b" />
              <g className="wcSpokes" style={{ transformOrigin: "300px 142px" }}>
                <circle cx="300" cy="142" r="17" fill="#2a2d33" stroke="#ff9d2e" strokeWidth="3" />
                <path d="M300 126 V158 M284 142 H316 M289 131 L311 153 M311 131 L289 153" stroke="#ff9d2e" strokeWidth="2" />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

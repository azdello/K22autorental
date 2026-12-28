export default function SurroundView() {
  return (
    <div
      className="svFrame"
      role="img"
      aria-label="Animated mock of a 360 camera screen: a top-down view of an SUV reversing toward a wall beside a rear camera view with distance guidelines"
    >
      <div className="svScreen">
        <div className="svBar">
          <span className="svGear">R</span>
          <span className="svTitle">360 view</span>
          <span className="svRec">
            <i /> Live
          </span>
        </div>

        <div className="svPanes">
          {/* top-down pane */}
          <div className="svPane svTop">
            <svg viewBox="0 0 200 300" fill="none">
              <defs>
                <linearGradient id="svCar" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#8a919b" />
                  <stop offset="0.5" stopColor="#e3e7ec" />
                  <stop offset="1" stopColor="#8a919b" />
                </linearGradient>
                <radialGradient id="svFloor" cx="0.5" cy="0.5" r="0.7">
                  <stop offset="0" stopColor="#2d323b" />
                  <stop offset="1" stopColor="#15181d" />
                </radialGradient>
              </defs>
              <rect width="200" height="300" fill="url(#svFloor)" />

              {/* moving world */}
              <g className="svWorld">
                <path d="M30 140 V420 M170 140 V420" stroke="#e8e8e8" strokeOpacity="0.7" strokeWidth="3" />
                <path d="M100 150 V420" stroke="#e8e8e8" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="12 12" />
                <rect x="0" y="262" width="200" height="30" fill="#3b3f47" />
                <path d="M0 262 H200" stroke="#ffd166" strokeWidth="3" strokeDasharray="14 10" />
                <rect x="14" y="292" width="172" height="10" fill="#22252b" />
              </g>

              {/* camera coverage */}
              <path className="svWedge" d="M100 150 L20 40 Q100 5 180 40 Z" fill="#4cc9f0" />
              <path className="svWedge svW2" d="M100 150 L20 260 Q100 295 180 260 Z" fill="#4cc9f0" />
              <path className="svWedge svW3" d="M100 150 L20 40 L20 260 Z" fill="#4cc9f0" />
              <path className="svWedge svW4" d="M100 150 L180 40 L180 260 Z" fill="#4cc9f0" />

              {/* distance zones behind the car */}
              <path className="svZ svZg" d="M62 248 Q100 286 138 248" stroke="#3ddc84" strokeWidth="5" strokeLinecap="round" />
              <path className="svZ svZy" d="M70 238 Q100 264 130 238" stroke="#ffc83d" strokeWidth="5" strokeLinecap="round" />
              <path className="svZ svZr" d="M78 228 Q100 246 122 228" stroke="#ff4d3d" strokeWidth="5" strokeLinecap="round" />

              {/* car from above */}
              <g>
                <rect x="60" y="116" width="8" height="16" rx="3" fill="#0b0c0e" />
                <rect x="132" y="116" width="8" height="16" rx="3" fill="#0b0c0e" />
                <rect x="60" y="176" width="8" height="16" rx="3" fill="#0b0c0e" />
                <rect x="132" y="176" width="8" height="16" rx="3" fill="#0b0c0e" />
                <path d="M72 100 Q72 80 100 78 Q128 80 128 100 L130 214 Q130 222 122 222 L78 222 Q70 222 70 214 Z" fill="url(#svCar)" />
                <path d="M78 104 Q100 98 122 104 L120 124 L80 124 Z" fill="#1a2430" />
                <rect x="78" y="128" width="44" height="54" rx="6" fill="#aeb5bf" stroke="#7a818b" strokeWidth="1.5" />
                <path d="M80 134 V176 M120 134 V176" stroke="#5c626b" strokeWidth="2" />
                <path d="M80 186 L120 186 L118 202 L82 202 Z" fill="#1a2430" />
                <rect x="55" y="108" width="12" height="8" rx="3" fill="#9aa1ab" />
                <rect x="133" y="108" width="12" height="8" rx="3" fill="#9aa1ab" />
                <rect x="76" y="219" width="12" height="4" rx="2" fill="#ff4d3d" />
                <rect x="112" y="219" width="12" height="4" rx="2" fill="#ff4d3d" />
              </g>
            </svg>
            <span className="svChip">Top view</span>
          </div>

          {/* rear camera pane */}
          <div className="svPane svRear">
            <svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" fill="none">
              <defs>
                <linearGradient id="svSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#3a4150" />
                  <stop offset="1" stopColor="#1b1f27" />
                </linearGradient>
                <linearGradient id="svGround" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#2c3038" />
                  <stop offset="1" stopColor="#15171c" />
                </linearGradient>
              </defs>
              <rect width="200" height="300" fill="url(#svSky)" />
              <rect x="0" y="60" width="200" height="90" fill="#2a2f39" />
              <path d="M0 100 H200 M0 130 H200 M50 60 V150 M100 60 V150 M150 60 V150" stroke="#000" strokeOpacity="0.25" strokeWidth="2" />
              <path d="M0 150 H200 L200 300 H0 Z" fill="url(#svGround)" />
              <path d="M30 300 L88 150 M170 300 L112 150" stroke="#e8e8e8" strokeOpacity="0.8" strokeWidth="3" />
              {/* obstacle approaching */}
              <g className="svBollard">
                <rect x="92" y="150" width="16" height="44" rx="4" fill="#ff9d2e" />
                <rect x="92" y="162" width="16" height="7" fill="#fff" />
                <rect x="92" y="178" width="16" height="7" fill="#fff" />
              </g>
              {/* guidelines */}
              <path d="M38 300 Q54 236 86 176" stroke="#ff4d3d" strokeWidth="4" strokeLinecap="round" />
              <path d="M162 300 Q146 236 114 176" stroke="#ff4d3d" strokeWidth="4" strokeLinecap="round" />
              <path d="M86 176 Q96 156 102 150" stroke="#ffc83d" strokeWidth="4" strokeLinecap="round" opacity="0" />
              <path d="M54 252 Q64 224 80 196" stroke="#ffc83d" strokeWidth="4" strokeLinecap="round" />
              <path d="M146 252 Q136 224 120 196" stroke="#ffc83d" strokeWidth="4" strokeLinecap="round" />
              <path d="M70 212 Q76 196 84 180" stroke="#3ddc84" strokeWidth="4" strokeLinecap="round" />
              <path d="M130 212 Q124 196 116 180" stroke="#3ddc84" strokeWidth="4" strokeLinecap="round" />
              <path d="M10 300 Q100 276 190 300 L190 300 L10 300 Z" fill="#0b0c0e" />
            </svg>
            <span className="svChip">Rear</span>
            <div className="svDist" aria-hidden="true">
              <span className="d1">2.0 m</span>
              <span className="d2">1.0 m</span>
              <span className="d3">0.5 m</span>
              <span className="d4">Stop</span>
            </div>
          </div>
        </div>

        <div className="svTabs" aria-hidden="true">
          <span>Front</span>
          <span className="on">Rear</span>
          <span>Left</span>
          <span>Right</span>
        </div>
      </div>
    </div>
  );
}

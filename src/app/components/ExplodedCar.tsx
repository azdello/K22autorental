"use client";

import { useEffect, useRef } from "react";

// A side-on car drawn in line art that pulls apart as it scrolls into view.
// Each loose part is one of the things that come with the car.
export default function ExplodedCar() {
  const root = useRef<HTMLDivElement>(null);
  const g = useRef<Record<string, SVGGElement | null>>({});
  const word = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = (t: number) => t * t * (3 - 2 * t);
    const apply = (p: number) => {
      const e = ease(p);
      const s = (k: string, tf: string) => g.current[k]?.style.setProperty("transform", tf);
      s("cabin", `translate(0px, ${(-48 * e).toFixed(1)}px)`);
      s("shield", `translate(0px, ${(-72 * e).toFixed(1)}px)`);
      s("plate", `translate(${(78 * e).toFixed(1)}px, 0px)`);
      s("wheels", `translate(0px, ${(54 * e).toFixed(1)}px)`);
      s("tri", `translate(${(-48 * e).toFixed(1)}px, ${(12 * e).toFixed(1)}px)`);
      const lab = Math.min(1, Math.max(0, (p - 0.45) / 0.35));
      ["l1", "l2", "l3", "l4"].forEach((k) => g.current[k]?.style.setProperty("opacity", lab.toFixed(2)));
      g.current.ground?.style.setProperty("opacity", (1 - e * 0.7).toFixed(2));
      el.style.setProperty("--zoom", (0.92 + 0.1 * e).toFixed(3));
      word.current?.style.setProperty("transform", `translate3d(${((0.5 - p) * 60).toFixed(1)}px,0,0)`);
    };
    if (reduce) { apply(1); return; }
    let raf = 0;
    let cur = 0;
    let tgt = 0;
    let visible = false;
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { rootMargin: "150px" });
    io.observe(el);
    const measure = () => {
      const r = el.getBoundingClientRect();
      const c = r.top + r.height / 2;
      const vh = window.innerHeight;
      tgt = Math.min(1, Math.max(0, 1 - (c - vh * 0.4) / (vh * 0.5)));
    };
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      measure();
      cur += (tgt - cur) * 0.12;
      if (Math.abs(tgt - cur) < 0.0005) cur = tgt;
      apply(cur);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  const ref = (k: string) => (n: SVGGElement | null) => { g.current[k] = n; };
  const line = "var(--xl, rgba(255,255,255,.86))";

  return (
    <div className="xcar" ref={root} aria-hidden="true">
      <div className="xcarWord" ref={word}>K22</div>
      <div className="xcarLight" />
      <svg viewBox="0 0 1000 500" className="xcarSvg">
        <g ref={ref("ground")}>
          <line x1="90" y1="392" x2="900" y2="392" className="xGround" />
        </g>

        {/* body shell */}
        <g className="xPart">
          <path d="M170 340 L170 308 Q172 286 210 280 L350 262 L670 262 L800 278 Q840 286 844 312 L844 340 Z" fill="#0c0e12" stroke={line} />
          <circle cx="290" cy="340" r="56" fill="#07080a" stroke={line} />
          <circle cx="725" cy="340" r="56" fill="#07080a" stroke={line} />
          <line x1="520" y1="268" x2="520" y2="336" stroke="rgba(255,255,255,.35)" />
          <path d="M175 316 L196 316 M818 312 L840 312" stroke="#ff9d2e" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* cabin */}
        <g ref={ref("cabin")} className="xPart">
          <path d="M350 262 L410 190 Q416 182 426 182 L600 182 Q612 182 620 190 L686 262 Z" fill="#0c0e12" stroke={line} />
          <path d="M378 254 L422 200 L500 200 L500 254 Z" fill="rgba(255,157,46,.08)" stroke="rgba(255,255,255,.55)" />
          <path d="M516 254 L516 200 L594 200 L644 254 Z" fill="rgba(255,157,46,.08)" stroke="rgba(255,255,255,.55)" />
        </g>

        {/* wheels */}
        <g ref={ref("wheels")} className="xPart">
          {[290, 725].map((x) => (
            <g key={x}>
              <circle cx={x} cy="340" r="46" fill="#0a0b0e" stroke={line} />
              <circle cx={x} cy="340" r="26" fill="none" stroke="#ff9d2e" strokeWidth="3" />
              <circle cx={x} cy="340" r="6" fill="#ff9d2e" />
              {[0, 72, 144, 216, 288].map((a) => (
                <line key={a} x1={x} y1="340" x2={x + 26 * Math.cos((a * Math.PI) / 180)} y2={340 + 26 * Math.sin((a * Math.PI) / 180)} stroke="rgba(255,255,255,.5)" />
              ))}
            </g>
          ))}
          <g ref={ref("l3")} style={{ opacity: 0 }}>
            <line x1="725" y1="398" x2="725" y2="440" className="xLead" />
            <text x="725" y="468" textAnchor="middle" className="xLab">Maintenance</text>
          </g>
        </g>

        {/* shield: insurance */}
        <g ref={ref("shield")} className="xPart">
          <path d="M508 96 L548 108 L548 138 Q548 160 508 176 Q468 160 468 138 L468 108 Z" fill="rgba(255,157,46,.12)" stroke="#ff9d2e" strokeWidth="3" />
          <path d="M490 136 L503 149 L528 122" fill="none" stroke="#ff9d2e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <g ref={ref("l2")} style={{ opacity: 0 }}>
            <text x="566" y="142" className="xLab">Insurance options</text>
          </g>
        </g>

        {/* plate: rego */}
        <g ref={ref("plate")} className="xPart">
          <rect x="868" y="300" width="84" height="38" rx="5" fill="#0c0e12" stroke="#ff9d2e" strokeWidth="3" />
          <text x="910" y="326" textAnchor="middle" className="xPlate">K22</text>
          <g ref={ref("l1")} style={{ opacity: 0 }}>
            <line x1="910" y1="342" x2="910" y2="372" className="xLead" />
            <text x="940" y="396" textAnchor="end" className="xLab">Rego included</text>
          </g>
        </g>

        {/* triangle: roadside */}
        <g ref={ref("tri")} className="xPart">
          <path d="M96 380 L136 318 L176 380 Z" fill="rgba(255,157,46,.12)" stroke="#ff9d2e" strokeWidth="3" strokeLinejoin="round" />
          <line x1="136" y1="338" x2="136" y2="360" stroke="#ff9d2e" strokeWidth="4" strokeLinecap="round" />
          <circle cx="136" cy="370" r="2.5" fill="#ff9d2e" />
          <g ref={ref("l4")} style={{ opacity: 0 }}>
            <text x="136" y="412" textAnchor="middle" className="xLab">Roadside</text>
            <text x="136" y="440" textAnchor="middle" className="xLab">assistance</text>
          </g>
        </g>
      </svg>
    </div>
  );
}

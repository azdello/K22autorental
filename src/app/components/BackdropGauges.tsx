"use client";

import { useEffect, useMemo, useRef } from "react";

const C = 200;
const R = 168;
const rad = (d: number) => (d * Math.PI) / 180;
// value 0..1 maps to 135deg (bottom left) clockwise through 270deg
const pt = (v: number, r: number) => {
  const a = rad(135 + v * 270);
  return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
};
const arc = (v0: number, v1: number, r: number) => {
  const [x0, y0] = pt(v0, r);
  const [x1, y1] = pt(v1, r);
  const large = (v1 - v0) * 270 > 180 ? 1 : 0;
  return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
};

function Dial({ majors, label, red, innerRef, readRef, scale }: {
  majors: number;
  label: string;
  red: number;
  innerRef: (el: SVGGElement | null) => void;
  readRef: (el: SVGTextElement | null) => void;
  scale: number;
}) {
  const ticks = useMemo(() => {
    const out: { x1: number; y1: number; x2: number; y2: number; big: boolean }[] = [];
    const total = majors * 5;
    for (let i = 0; i <= total; i++) {
      const v = i / total;
      const big = i % 5 === 0;
      const [x1, y1] = pt(v, R);
      const [x2, y2] = pt(v, R - (big ? 20 : 10));
      out.push({ x1, y1, x2, y2, big });
    }
    return out;
  }, [majors]);
  const nums = useMemo(
    () =>
      Array.from({ length: majors + 1 }, (_, i) => {
        const [x, y] = pt(i / majors, R - 40);
        return { x, y, t: String(Math.round(i * scale)) };
      }),
    [majors, scale]
  );

  return (
    <svg viewBox="0 0 400 400" className="bgDialSvg" aria-hidden="true">
      <path d={arc(0, 1, R + 8)} className="bgRing" />
      <path d={arc(red, 1, R + 8)} className="bgRed" />
      {ticks.map((t, i) => (
        <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} className={t.big ? "bgTickB" : "bgTick"} />
      ))}
      {nums.map((n, i) => (
        <text key={i} x={n.x} y={n.y} className="bgNum" textAnchor="middle" dominantBaseline="middle">{n.t}</text>
      ))}
      <text x={C} y={C + 78} className="bgRead" textAnchor="middle" ref={readRef}>0</text>
      <text x={C} y={C + 100} className="bgUnit" textAnchor="middle">{label}</text>
      <g ref={innerRef} style={{ transformOrigin: `${C}px ${C}px` }}>
        <line x1={C} y1={C + 26} x2={C} y2={C - 138} className="bgNeedle" />
      </g>
      <circle cx={C} cy={C} r="9" className="bgHub" />
    </svg>
  );
}

// Faint instrument dials behind the page. Needles sweep on load, then follow
// how far down the page you are. Pure decoration.
export default function BackdropGauges() {
  const needles = useRef<(SVGGElement | null)[]>([null, null]);
  const reads = useRef<(SVGTextElement | null)[]>([null, null]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const set = (v: [number, number]) => {
      const deg = (x: number) => -135 + x * 270;
      needles.current[0]?.style.setProperty("transform", `rotate(${deg(v[0])}deg)`);
      needles.current[1]?.style.setProperty("transform", `rotate(${deg(v[1])}deg)`);
      if (reads.current[0]) reads.current[0].textContent = String(Math.round(v[0] * 180));
      if (reads.current[1]) reads.current[1].textContent = (v[1] * 8).toFixed(1);
    };
    if (reduce) {
      set([0.3, 0.25]);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    let sp = 0;
    let cur: [number, number] = [0, 0];
    const progress = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      sp = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    };
    progress();
    window.addEventListener("scroll", progress, { passive: true });
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const t = (now - t0) / 1000;
      let tgt: [number, number];
      if (t < 1.6) {
        const k = t < 0.8 ? t / 0.8 : 1 - (t - 0.8) / 0.8 * 0.85;
        const e = k * k * (3 - 2 * k);
        tgt = [e, e * 0.95];
      } else {
        const idle = Math.sin(t * 1.3) * 0.006;
        tgt = [0.12 + sp * 0.8 + idle, 0.2 + sp * 0.5 + Math.sin(t * 2.1) * 0.01];
      }
      const f = t < 1.6 ? 1 : 0.07;
      cur = [cur[0] + (tgt[0] - cur[0]) * f, cur[1] + (tgt[1] - cur[1]) * f];
      set(cur);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", progress);
    };
  }, []);

  return (
    <div className="bgGauges" aria-hidden="true">
      <div className="bgDial bgL">
        <Dial majors={9} label="km/h" red={0.86} scale={20} innerRef={(el) => { needles.current[0] = el; }} readRef={(el) => { reads.current[0] = el; }} />
      </div>
      <div className="bgDial bgR">
        <Dial majors={8} label="x1000 rpm" red={0.82} scale={1} innerRef={(el) => { needles.current[1] = el; }} readRef={(el) => { reads.current[1] = el; }} />
      </div>
    </div>
  );
}

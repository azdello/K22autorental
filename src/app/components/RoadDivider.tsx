"use client";

import { useEffect, useRef } from "react";

// A strip of road between sections. The centre line streams past, faster when
// you scroll quickly, and a pair of headlights travels along it as the strip
// moves through the screen.
export default function RoadDivider() {
  const root = useRef<HTMLDivElement>(null);
  const car = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const lights = car.current;
    if (!el || !lights) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let offset = 0;
    let last = performance.now();
    let lastY = window.scrollY;
    let vel = 0;
    let visible = false;
    let raf = 0;

    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { rootMargin: "100px" });
    io.observe(el);

    const place = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, 1 - (r.top + r.height / 2) / vh));
      lights.style.transform = `translateX(${(p * 120 - 10).toFixed(2)}vw)`;
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) { last = now; lastY = window.scrollY; return; }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const y = window.scrollY;
      const v = Math.abs(y - lastY) / Math.max(dt, 0.001);
      lastY = y;
      vel += (v - vel) * 0.1;
      offset = (offset + dt * (60 + Math.min(vel, 3000) * 0.25)) % 80;
      el.style.setProperty("--ro", `${-offset}px`);
      place();
    };

    if (reduce) {
      place();
    } else {
      raf = requestAnimationFrame(frame);
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <div className="road" ref={root} aria-hidden="true">
      <i className="roadEdge roadTop" />
      <i className="roadLine" />
      <i className="roadEdge roadBot" />
      <span className="roadCar" ref={car}>
        <b className="roadBeam" />
        <b className="roadLamp" />
        <b className="roadLamp" />
      </span>
    </div>
  );
}

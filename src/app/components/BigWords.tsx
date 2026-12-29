"use client";

import { useEffect, useRef } from "react";

// Two huge lines of type that slide in opposite directions as the band
// scrolls through the screen. One is outlined, one is solid amber.
export default function BigWords() {
  const root = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = false;
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { rootMargin: "200px" });
    io.observe(el);
    const update = () => {
      raf = 0;
      if (!visible) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, 1 - (r.top + r.height / 2 + window.innerHeight * 0.1) / (window.innerHeight * 1.2)));
      const w = window.innerWidth;
      a.current?.style.setProperty("transform", `translate3d(${(-p * w * 0.55).toFixed(1)}px,0,0)`);
      b.current?.style.setProperty("transform", `translate3d(${((p - 1) * w * 0.55).toFixed(1)}px,0,0)`);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    if (!reduce) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="bigWords" ref={root} aria-hidden="true">
      <div className="bwRow bwOutline" ref={a}>Book it. Collect it. Drive it. Book it. Collect it.</div>
      <div className="bwRow bwSolid" ref={b}>Cairnlea pickup. Cairnlea pickup. Cairnlea pickup.</div>
    </div>
  );
}

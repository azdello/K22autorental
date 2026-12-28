"use client";

import { useEffect } from "react";

const SPARKS = [6, 14, 23, 31, 39, 47, 55, 63, 71, 79, 87, 94];

export default function FxLayer() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const el = target && target.closest ? (target.closest(".spot") as HTMLElement | null) : null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const bar = document.getElementById("scrollbar");
    const onScroll = () => {
      if (!bar) return;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`;
    };
    onScroll();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div id="scrollbar" className="scrollbar" aria-hidden="true" />
      <div className="aurora" aria-hidden="true">
        <i />
        <i />
        <i />
        {SPARKS.map((left, n) => (
          <b
            key={left}
            style={{
              left: `${left}%`,
              animationDelay: `${(n * 0.9) % 9}s`,
              animationDuration: `${8 + (n % 4) * 2}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}

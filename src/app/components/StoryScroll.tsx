"use client";

import { useEffect, useRef } from "react";

type Chapter = { kicker: string; title: string; desc: string; big: string };

const svgp = { viewBox: "0 0 24 24", width: 28, height: 28, fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const ICONS = [
  <svg key="p" {...svgp}><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z" /></svg>,
  <svg key="c" {...svgp}><circle cx="12" cy="12" r="9" /><path d="M8 12.500l3 3 5-6" /></svg>,
  <svg key="l" {...svgp}><path d="M12 21s-7-6.200-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11z" /><circle cx="12" cy="10" r="2.500" /></svg>,
  <svg key="k" {...svgp}><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3M14 9l2 2" /></svg>,
];

// Four quick steps shown all at once (no pinned scrolling). The line fills
// and each step lights up as it scrolls into view.
export default function StoryScroll({ chapters }: { chapters: Chapter[] }) {
  const wrap = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".stepItem"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("lit");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.45 }
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  return (
    <section aria-label="How hiring works" className="steps">
      <h2 className="display secTitle">Four steps, one call.</h2>
      <ol className="stepList" ref={wrap}>
        {chapters.map((c, i) => (
          <li className="stepItem" key={c.kicker} style={{ "--i": i } as React.CSSProperties}>
            <span className="stepIco">{ICONS[i % ICONS.length]}</span>
            <span className="stepNo mono">{String(i + 1).padStart(2, "0")}</span>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

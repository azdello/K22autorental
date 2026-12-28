"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const svgp = { viewBox: "0 0 24 24", width: 26, height: 26, fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const ICONS = [
  <svg key="p" {...svgp}><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z" /></svg>,
  <svg key="c" {...svgp}><circle cx="12" cy="12" r="9" /><path d="M8 12.500l3 3 5-6" /></svg>,
  <svg key="l" {...svgp}><path d="M12 21s-7-6.200-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11z" /><circle cx="12" cy="10" r="2.500" /></svg>,
  <svg key="k" {...svgp}><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3M14 9l2 2" /></svg>,
];

type Chapter = { kicker: string; title: string; desc: string; big: string };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function StoryScroll({ chapters }: { chapters: Chapter[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const n = chapters.length;

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 0;
    let cur = 0;
    let raf = 0;
    let lastActive = 0;

    const read = () => {
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      target = clamp(-r.top / Math.max(total, 1)) * (n - 1);
    };
    const paint = () => {
      if (fill.current) fill.current.style.transform = `scaleY(${n > 1 ? cur / (n - 1) : 1})`;
      const a = clamp(Math.round(cur), 0, n - 1);
      if (a !== lastActive) {
        lastActive = a;
        setActive(a);
      }
    };
    const tick = () => {
      raf = requestAnimationFrame(tick);
      cur += (target - cur) * (reduce ? 1 : 0.11);
      if (Math.abs(target - cur) < 0.001) cur = target;
      paint();
    };
    read();
    cur = target;
    paint();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [n]);

  const jump = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (i / (n - 1)) * total, behavior: "smooth" });
  };

  return (
    <section className="story" ref={wrap} style={{ height: `${n * 62 + 40}vh` }} aria-label="How hiring works">
      <div className="storyStick">
        <div className="storyRail" aria-hidden="true">
          <span className="storyRailFill" ref={fill} />
        </div>

        <div className="storyText">
          <ol className="storyDots">
            {chapters.map((c, i) => (
              <li key={c.kicker}>
                <button type="button" className={i === active ? "on" : ""} onClick={() => jump(i)} aria-label={`Go to ${c.kicker}`}>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  <em>{c.kicker}</em>
                </button>
              </li>
            ))}
          </ol>

          <div className="storyHeads">
            {chapters.map((c, i) => (
              <div key={c.title} className={`storyHead ${i === active ? "on" : ""}`} aria-hidden={i !== active}>
                <h2 className="display">
                  {c.title.split(" ").map((w, k) => (
                    <span className="sw" key={k}>
                      <span style={{ transitionDelay: `${k * 70}ms` }}>{w}&nbsp;</span>
                    </span>
                  ))}
                </h2>
                <p className="lead">{c.desc}</p>
              </div>
            ))}
          </div>

          <div className="storyCta">
            <a href="tel:0430277558" className="btnSignal">Call 0430 277 558</a>
            <Link href="/enquiry" className="btnOutline">Send an enquiry</Link>
          </div>
        </div>

        <ol className="storyList">
          {chapters.map((c, i) => (
            <li key={c.kicker} className={`storyItem ${i === active ? "on" : ""} ${i < active ? "done" : ""}`}>
              <span className="storyIco">{ICONS[i % ICONS.length]}</span>
              <span className="storyItemText">
                <b>{c.kicker}</b>
                <i>{c.big}</i>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

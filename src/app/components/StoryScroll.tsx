"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Chapter = { kicker: string; title: string; desc: string; big: string };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export default function StoryScroll({ chapters }: { chapters: Chapter[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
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
      cards.current.forEach((c, i) => {
        if (!c) return;
        const d = i - cur; // 0 = front, >0 waiting behind, <0 gone
        const behind = clamp(d, 0, 3);
        const gone = clamp(-d, 0, 1);
        const x = behind * 34 - gone * 40;
        const y = behind * -26 - gone * 90;
        const z = behind * -110;
        const rz = behind * -3.5 + gone * 8;
        const op = d > 3 ? 0 : d >= 0 ? 1 - behind * 0.2 : 1 - gone;
        c.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(-14deg) rotateZ(${rz}deg)`;
        c.style.opacity = String(Math.max(op, 0));
        c.style.setProperty("--ct", String(1 - clamp(d * 1.6, 0, 1)));
        c.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
      });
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

        <div className="storyDeck" aria-hidden="true">
          {chapters.map((c, i) => (
            <div className="storyCard" key={c.kicker} ref={(e) => { cards.current[i] = e; }}>
              <span className="storyNum">{String(i + 1).padStart(2, "0")}</span>
              <b>{c.big}</b>
              <span className="storyKick">{c.kicker}</span>
              <i className="storyShine" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

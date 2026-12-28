"use client";

import { useEffect, useRef, useState } from "react";

function CountUp({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setV(0);
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 2400;
        const step = (now: number) => {
          const t = Math.min(1, (now - t0) / dur);
          setV(to * (1 - Math.pow(1 - t, 3)));
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  const shown = decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString("en-AU");
  return (
    <span ref={ref}>
      {shown}
      {suffix}
    </span>
  );
}

const stats = [
  { to: 1000, suffix: "+", label: "Happy renters" },
  { to: 59, suffix: "+", label: "Five-star Google reviews" },
  { to: 5, decimals: 1, suffix: "", label: "Average rating" },
  { to: 1, suffix: " call", label: "Is all it takes to book" },
];

const reviews = [
  {
    name: "Prabhjit S.",
    when: "A month ago",
    text: "Excellent rental car experience! The vehicle was clean, well maintained and in great condition. The booking and collection process was smooth, professional and helpful. Highly recommended for anyone looking for reliable car rental service.",
  },
  {
    name: "Jitendersingh T.",
    when: "2 months ago",
    text: "The service was friendly, professional, and hassle-free. The car was clean, well-maintained, and ready on time. I would definitely recommend K22 Auto Rentals to anyone looking for a reliable and trustworthy car rental service.",
  },
  {
    name: "Grishma K.",
    when: "2 months ago",
    text: "Very nice people, had a very good experience. They had reliable cars and very prompt service, always replied to my texts quickly and answered all my questions. Would recommend to my friends.",
  },
  {
    name: "Diamond S.",
    when: "2 months ago",
    text: "Great car rental service with very affordable rates. It's especially helpful and budget-friendly for students. Highly recommended!",
  },
];

function Stars() {
  return (
    <span className="stars" role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style={{ animationDelay: `${i * 90}ms` }}>
          <path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.300l6.600-.8z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}

export default function Proof() {
  return (
    <div className="proof">
      <div className="proofStats">
        {stats.map((s) => (
          <div className="proofStat" key={s.label}>
            <strong className="pn">
              <CountUp to={s.to} decimals={s.decimals} suffix={s.suffix} />
            </strong>
            <span className="pl">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="proofSlider">
        <div className="proofTrack">
          {[0, 1].map((k) => (
            <div className="proofSet" key={k} aria-hidden={k === 1}>
              {reviews.map((r) => (
                <figure className="proofCard" key={r.name + k}>
                  <Stars />
                  <blockquote>{r.text}</blockquote>
                  <figcaption>
                    <span className="proofAv" aria-hidden="true">{r.name[0]}</span>
                    <span>
                      <b>{r.name}</b>
                      <i>{r.when} on Google</i>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

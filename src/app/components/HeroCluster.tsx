"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import Gauge from "./Gauge";
import Lamps from "./Lamps";

export default function HeroCluster() {
  const sRef = useRef<HTMLDivElement>(null);
  const tRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = sRef.current;
    const t = tRef.current;
    if (!s || !t) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let booting = true;
    const set = (sv: number, tv: number) => {
      s.style.setProperty("--v", String(sv));
      t.style.setProperty("--v", String(tv));
    };
    const settle = () => {
      const p = Math.min(1, window.scrollY / 700);
      set(0.04 + p * 0.85, 0.18 + p * 0.5);
    };
    set(0, 0);
    const start = setTimeout(() => set(1, 1), 350);
    timer = setTimeout(() => {
      booting = false;
      settle();
    }, 1700);
    const onScroll = () => {
      if (!booting) settle();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(start);
      if (timer) clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="binnacle" aria-label="K22 Auto Rentals">
      <div className="binGrid">
        <div className="binG binSpeed" ref={sRef} style={{ "--v": 0 } as CSSProperties}>
          <Gauge id="bs" max={180} step={20} redFrom={160} unit="km/h" numSize={15} minor={1} />
        </div>

        <div className="tft heroTft">
          <div className="tftTop">
            <span className="clGear">D</span>
            <span>Ready to drive</span>
            <span className="tftRight">Victoria</span>
          </div>
          <h1 className="display tftH1">
            Rentals that
            <br />
            <span className="heroGlow">show up ready.</span>
          </h1>
          <p className="tftP">
            Personal use, delivery work, and taxi-ready sedans &amp; SUVs
            across Victoria. Call with your dates and vehicle type and we
            confirm availability on the spot.
          </p>
          <div className="tftCtas">
            <a href="tel:0430277558" className="btnSignal pulse">
              Call 0430 277 558
            </a>
            <Link href="/enquiry" className="btnOutline">
              Send an enquiry
            </Link>
          </div>
          <div className="tftBot">
            <Lamps className="lampsOn" />
            <div className="odo" aria-label="Pickup point Cairnlea">
              <small>Pickup</small>
              <span>Cairnlea</span>
            </div>
          </div>
        </div>

        <div className="binG binTach" ref={tRef} style={{ "--v": 0 } as CSSProperties}>
          <Gauge id="bt" max={8} step={1} redFrom={6.5} unit="x1000 rpm" numSize={17} minor={1} flutter />
        </div>
      </div>
    </section>
  );
}

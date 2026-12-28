"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import Gauge from "./Gauge";
import Lamps from "./Lamps";

const links = [
  { href: "/", label: "Home", icon: "M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z" },
  { href: "/fleet", label: "Fleet", icon: "M3 15l2-6h14l2 6M5 15v3M19 15v3M3 15h18M7 12h10" },
  { href: "/choose-us", label: "Why us", icon: "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z" },
  { href: "/enquiry", label: "Enquiry", icon: "M4 5h16v11H8l-4 4z" },
];
const BASE = [0.22, 0.3, 0.26, 0.34];

export default function ClusterHeader() {
  const pathname = usePathname() || "/";
  const active = links.findIndex((l) =>
    l.href === "/" ? pathname === "/" : pathname.startsWith(l.href)
  );
  const [boost, setBoost] = useState(true);
  const [p, setP] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    setBoost(true);
    const t = setTimeout(() => setBoost(false), 800);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0);
      setScrolled(window.scrollY > 50);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const sv = boost ? 1 : 0.05 + 0.9 * p;
  const tv = boost ? 1 : (active >= 0 ? BASE[active] : 0.2) + 0.3 * p;
  const k = hover !== null ? hover : active;
  const title = active >= 0 ? links[active].label : "K22";

  return (
    <>
      <header className={`cl ${scrolled ? "clS" : ""} ${boost ? "clBoot" : ""}`}>
        <div className="clIn container">
          <div className="clGauge" style={{ "--v": sv } as CSSProperties}>
            <Gauge id="hs" max={180} step={20} redFrom={160} unit="km/h" numerals={false} minor={1} />
          </div>

          <div className="clTft">
            <Link href="/" className="clLogo" aria-label="K22 Auto Rentals home">
              <Image
                src="/k22-logo.png"
                alt="K22 Auto Rentals logo"
                width={130}
                height={48}
                priority
                className="h-8 w-auto"
              />
            </Link>

            <nav aria-label="Primary" className="clTabs" onMouseLeave={() => setHover(null)}>
              <span
                className="clInd"
                aria-hidden="true"
                style={{ "--k": k < 0 ? 0 : k, opacity: k < 0 ? 0 : 1 } as CSSProperties}
              />
              {links.map((l, i) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={i === active ? "page" : undefined}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="clPage" aria-hidden="true">
              <span className="clGear">D</span>
              <span>{title}</span>
            </div>

            <div className="clRight">
              <Lamps className={boost ? "lampsOn" : ""} />
              <a href="tel:0430277558" className="clCall mono">
                <span className="navDot" aria-hidden="true" />
                <span className="clCallNum">0430 277 558</span>
                <span className="clCallTxt">Call</span>
              </a>
            </div>
          </div>

          <div className="clGauge" style={{ "--v": tv } as CSSProperties}>
            <Gauge id="ht" max={8} step={1} redFrom={6.5} unit="x1000 rpm" numerals={false} minor={1} flutter />
          </div>
        </div>
      </header>

      <nav aria-label="Primary mobile" className="dock">
        {links.map((l, i) => (
          <Link key={l.href} href={l.href} aria-current={i === active ? "page" : undefined}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d={l.icon} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{l.label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}

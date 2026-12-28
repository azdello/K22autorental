"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/fleet", label: "Fleet" },
  { href: "/choose-us", label: "Choose Us" },
  { href: "/enquiry", label: "Enquiry" },
];

export default function SiteNav() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<number | null>(null);

  const active = links.findIndex((l) =>
    l.href === "/" ? pathname === "/" : pathname.startsWith(l.href)
  );
  const k = hover !== null ? hover : active;

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--hairline)] bg-[var(--bg)]/80 backdrop-blur-md">
      <div className="container flex items-center justify-between gap-4 py-3 sm:py-4">
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/k22-logo.png"
            alt="K22 Auto Rentals logo"
            width={130}
            height={48}
            priority
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <nav
          aria-label="Primary"
          className="navPills hidden sm:grid"
          onMouseLeave={() => setHover(null)}
        >
          <span
            className="navPill"
            aria-hidden="true"
            style={
              {
                "--k": k < 0 ? 0 : k,
                opacity: k < 0 ? 0 : 1,
              } as React.CSSProperties
            }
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

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="tel:0430277558"
            className="mono navCall flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--ink)] border border-[var(--hairline-strong)] rounded-full px-3 py-2 sm:px-4 sm:py-2.5 hover:border-[var(--signal)] hover:text-[var(--signal)] transition-colors duration-300"
          >
            <span className="navDot" aria-hidden="true" />
            <span className="hidden min-[400px]:inline">0430 277 558</span>
            <span className="min-[400px]:hidden">Call</span>
          </a>
          <button
            type="button"
            className="burger sm:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <i />
            <i />
            <i />
          </button>
        </div>
      </div>

      <nav
        aria-label="Primary mobile"
        className={`drawer sm:hidden ${open ? "open" : ""}`}
      >
        {links.map((l, i) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={i === active ? "page" : undefined}
            onClick={() => setOpen(false)}
            style={{ "--i": i } as React.CSSProperties}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

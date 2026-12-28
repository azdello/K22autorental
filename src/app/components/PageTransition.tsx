"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const NAMES: Record<string, string> = {
  "/": "Home",
  "/fleet": "Fleet",
  "/choose-us": "Why us",
  "/enquiry": "Enquiry",
  "/contract": "Contract",
};

// A clear cover wipe between pages: the screen slides up over the old page,
// the route changes underneath, then it slides away to reveal the new one.
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const [phase, setPhase] = useState<"idle" | "in" | "out">("idle");
  const [label, setLabel] = useState("");
  const target = useRef<string | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    // New route has rendered: reveal it.
    if (busy.current) {
      window.scrollTo(0, 0);
      setPhase("out");
      const t = setTimeout(() => {
        setPhase("idle");
        busy.current = false;
        target.current = null;
      }, 620);
      return () => clearTimeout(t);
    }
  }, [pathname]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onClick = (e: MouseEvent) => {
      if (reduce || busy.current) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      if (url.pathname.startsWith("/api")) return;
      e.preventDefault();
      e.stopPropagation();
      busy.current = true;
      target.current = url.pathname + url.search + url.hash;
      setLabel(NAMES[url.pathname] || "K22");
      setPhase("in");
      setTimeout(() => {
        if (target.current) router.push(target.current);
      }, 420);
      // Safety: never leave the cover stuck.
      setTimeout(() => {
        if (busy.current) {
          setPhase("out");
          setTimeout(() => {
            setPhase("idle");
            busy.current = false;
          }, 620);
        }
      }, 4000);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return (
    <div className={`pgWipe ${phase}`} aria-hidden="true">
      <div className="pgWipeLine" />
      <div className="pgWipeLabel">{label}</div>
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Reveal from "./components/Reveal";
import StoryScroll from "./components/StoryScroll";
import FleetIcon from "./components/FleetIcon";
import HeroCluster from "./components/HeroCluster";

export const metadata: Metadata = {
  title: "K22 Auto Rentals | Vehicle Rentals in Victoria",
  description:
    "Personal use, delivery-ready, and taxi-ready sedan & SUV rentals across Victoria. Pickup in Cairnlea. Call or send an enquiry and we'll confirm availability fast.",
  alternates: { canonical: "/" },
};

const fleetPreview = [
  {
    name: "Hatchback",
    kind: "hatch" as const,
    hue: 195,
    desc: "Compact and easy to park, built for daily driving, commuting, and errands around town.",
    models: ["Echo", "Yaris"],
    status: "Call to confirm",
  },
  {
    name: "Sedan",
    kind: "sedan" as const,
    hue: 32,
    desc: "A smoother ride with extra boot space, better suited to longer trips or interstate runs.",
    models: ["Camry", "Corolla", "Civic", "Yaris"],
    status: "Call to confirm",
  },
  {
    name: "SUV / 7-seat",
    kind: "suv" as const,
    hue: 160,
    desc: "Extra room for families or crews, and a solid pick for longer-term hire.",
    models: ["Kluger", "CX-9"],
    status: "Limited spots",
  },
  {
    name: "Taxi-ready",
    kind: "taxi" as const,
    hue: 48,
    desc: "Sedan and SUV options already set up to meet taxi requirements, with guidance if you're new to it.",
    models: ["Camry", "Kluger"],
    status: "Call to confirm",
  },
];

const reasons = [
  {
    icon: "M5 13l4 4L19 7",
    title: "All-inclusive approach",
    desc: "Straightforward hire options with no confusing add-ons or hidden steps between you and the road.",
  },
  {
    icon: "M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    title: "Flexible terms",
    desc: "Short-term and long-term hire, so a weekend rental and a multi-month arrangement both work the same simple way.",
  },
  {
    icon: "M4 7h16M4 12h10M4 17h6",
    title: "Category match",
    desc: "Tell us whether it's personal use, delivery work, or taxi-ready, and we match you to the right vehicle for the job.",
  },
  {
    icon: "M13 3L5 14h6l-1 7 8-11h-6l1-7z",
    title: "Fast response",
    desc: "Call with your dates and we confirm availability on the spot, rather than leaving you waiting on a callback.",
  },
];

const chapters = [
  {
    kicker: "Call",
    title: "Call with your dates.",
    desc: "Tell us the vehicle type and dates you need, plus anything relevant like taxi use, so we can match you properly from the start.",
    big: "Dial",
  },
  {
    kicker: "Confirm",
    title: "We confirm on the spot.",
    desc: "We confirm the best option and next steps on the call itself, not with a delayed callback later.",
    big: "Yes",
  },
  {
    kicker: "Pickup",
    title: "Pick up in Cairnlea.",
    desc: "Collect the vehicle and you are ready to go, with no separate paperwork appointment beforehand.",
    big: "Cairnlea",
  },
  {
    kicker: "Go",
    title: "Short or long, same simple way.",
    desc: "A weekend rental and a multi-month arrangement work the same way, with no confusing add-ons.",
    big: "Go",
  },
];

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Stagger({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`stagger ${className}`.trim()}>{children}</div>;
}

export default function HomePage() {
  return (
    <div>
      {/* HERO */}
      <HeroCluster />

      {/* MARQUEE */}
      <div className="marquee mt-10" aria-hidden="true">
        <div className="marqueeTrack">
          {[0, 1].map((k) => (
            <div className="marqueeRow" key={k}>
              {["Personal use", "Delivery-ready", "Taxi-ready", "Short term", "Long term", "Pickup in Cairnlea", "One phone call"].map((t) => (
                <span key={t + k}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* STORY */}
      <div className="mt-16 sm:mt-24">
        <StoryScroll chapters={chapters} />
      </div>

      {/* STAT TILES */}
      <Reveal as="section" className="mt-14 sm:mt-20">
        <Stagger className="tiles">
          <div className="tile glass spot" style={{ "--i": 0 } as CSSProperties}>
            <b>Cairnlea</b>
            <span>Pickup point, convenient for Melbourne&rsquo;s west.</span>
          </div>
          <div className="tile glass spot" style={{ "--i": 1 } as CSSProperties}>
            <b>On the call</b>
            <span>We confirm availability while you&rsquo;re on the phone.</span>
          </div>
          <div className="tile glass spot" style={{ "--i": 2 } as CSSProperties}>
            <b>Four categories</b>
            <span>Personal, delivery-ready, and taxi-ready sedans &amp; SUVs.</span>
          </div>
        </Stagger>
      </Reveal>

      {/* ABOUT */}
      <Reveal as="section" className="mt-24 sm:mt-32">
        <p className="bigIntro">
          K22 Auto Rentals is a Victorian vehicle hire service for people who
          need a car without the runaround. A quick personal trip, a delivery
          run, or a taxi-ready sedan for work. Every booking starts with one
          phone call, and we confirm what&rsquo;s available before you hang
          up.
        </p>
      </Reveal>

      {/* WHY K22 */}
      <Reveal as="section" className="mt-24 sm:mt-32">
        <h2 className="display secTitle">
          Built around a fast, straightforward call.
        </h2>
        <p className="lead mt-4 max-w-md">
          Call or send a quick enquiry. Tell us what you need and we sort the
          rest.
        </p>
        <Stagger className="whyGrid mt-10">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="whyCard glass spot"
              style={{ "--i": i } as CSSProperties}
            >
              <span className="whyIcon">
                <Icon d={r.icon} />
              </span>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
          ))}
        </Stagger>
      </Reveal>

      {/* FLEET */}
      <Reveal as="section" className="mt-24 sm:mt-32">
        <div className="secHead">
          <h2 className="display secTitle">Four categories, one call away.</h2>
          <Link href="/fleet" className="textLink">
            See the full fleet
          </Link>
        </div>

        <Stagger className="fleetCards mt-10">
          {fleetPreview.map((v, i) => (
            <Link
              key={v.name}
              href={`/enquiry?type=${encodeURIComponent(v.name)}`}
              className="fleetCard glass spot shine"
              style={{ "--i": i, "--h": v.hue } as CSSProperties}
            >
              <div className="fleetArt" aria-hidden="true">
                <span className="fa1" />
                <span className="fa2" />
                <FleetIcon kind={v.kind} className="fleetIcon" />
              </div>
              <div className="fleetBody">
                <div className="fleetTop">
                  <h3>{v.name}</h3>
                  <span className="fleetStatus">
                    <span className="dot" aria-hidden="true" />
                    {v.status}
                  </span>
                </div>
                <p>{v.desc}</p>
                <div className="modelChips">
                  {v.models.map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
                <span className="cardGo">Enquire about this one</span>
              </div>
            </Link>
          ))}
        </Stagger>
      </Reveal>

      {/* FINAL CTA */}
      <Reveal as="section" className="mt-24 sm:mt-32">
        <div className="ctaBand shine">
          <div className="ctaGlow" aria-hidden="true" />
          <div className="relative">
            <h2 className="display secTitle max-w-md">
              Call us and we confirm availability.
            </h2>
            <p className="lead mt-4 max-w-sm">
              Have your dates, vehicle type, and contact details ready.
            </p>
          </div>
          <div className="relative flex flex-col sm:flex-row gap-4 shrink-0">
            <a href="tel:0430277558" className="btnSignal pulse">
              Call 0430 277 558
            </a>
            <Link href="/enquiry" className="btnOutline">
              Send an enquiry
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

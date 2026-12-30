import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Reveal from "./components/Reveal";
import Proof from "./components/Proof";
import StoryScroll from "./components/StoryScroll";
import FleetIcon from "./components/FleetIcon";
import ExplodedCar from "./components/ExplodedCar";
import BigWords from "./components/BigWords";
import RoadDivider from "./components/RoadDivider";
import Hero from "./components/Hero";

export const metadata: Metadata = {
  title: "Car Rental Melbourne West & North | K22 Auto Rentals",
  description:
    "Car rental across Melbourne's west and north: hatchbacks, sedans, SUVs and taxi-ready cars. Pickup in Cairnlea. Rated 5.0 on Google. Call 0430 277 558.",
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

const perks = [
  { icon: "M12 3l8 3v6c0 4.500-3.200 7.800-8 9-4.800-1.200-8-4.500-8-9V6z", title: "Roadside assistance", desc: "If something goes wrong on the road, help is a phone call away." },
  { icon: "M14.500 6.500a4 4 0 0 1-5 5L4 17l3 3 5.500-5.500a4 4 0 0 0 5-5L15 12l-2-2z", title: "Maintenance", desc: "Servicing is looked after, so the car is ready to drive when you collect it." },
  { icon: "M5 4h14v16H5zM9 9h6M9 13h6M9 17h3", title: "Rego included", desc: "Registration is covered, so there is no renewal to chase." },
  { icon: "M12 3l2.600 5.600 6 .7-4.500 4.100 1.200 6L12 16.500 6.700 19.400l1.200-6L3.400 9.300l6-.7z", title: "Comprehensive insurance options", desc: "Cover options are available. Ask us when you call or send an enquiry." },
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
      <Hero />

      {/* STORY */}
      <div className="mt-20 sm:mt-28">
        <StoryScroll chapters={chapters} />
      </div>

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

      <div className="mt-20 sm:mt-28"><BigWords /></div>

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

      <div className="mt-20 sm:mt-28"><RoadDivider /></div>

      {/* BENEFITS */}
      <Reveal as="section" className="mt-24 sm:mt-32">
        <h2 className="display secTitle max-w-xl">What comes with the car.</h2>
        <p className="lead mt-4 max-w-md">The boring parts are looked after, so you can just drive.</p>
        <ExplodedCar />
        <Stagger className="perks mt-6">
          {perks.map((x, i) => (
            <div className="perk" key={x.title} style={{ "--i": i } as CSSProperties}>
              <span className="perkIco"><Icon d={x.icon} /></span>
              <h3>{x.title}</h3>
              <p>{x.desc}</p>
            </div>
          ))}
        </Stagger>
      </Reveal>

      {/* PROOF */}
      <Reveal as="section" className="mt-24 sm:mt-32">
        <h2 className="display secTitle max-w-xl">Renters keep coming back.</h2>
        <p className="lead mt-4 max-w-md">Real reviews from our Google page.</p>
        <Proof />
      </Reveal>

      <div className="mt-20 sm:mt-28"><RoadDivider /></div>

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

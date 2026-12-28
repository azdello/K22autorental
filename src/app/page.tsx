import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Reveal from "./components/Reveal";
import Proof from "./components/Proof";
import StoryScroll from "./components/StoryScroll";
import FleetIcon from "./components/FleetIcon";
import HeroCluster from "./components/HeroCluster";

export const metadata: Metadata = {
  title: "Car Rental Melbourne West & North | K22 Auto Rentals",
  description:
    "Car rental across Melbourne's west and north: hatchbacks, sedans, SUVs and taxi-ready cars with unlimited kms. Pickup in Cairnlea. Rated 5.0 on Google. Call 0430 277 558.",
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

function Stagger({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`stagger ${className}`.trim()}>{children}</div>;
}

export default function HomePage() {
  return (
    <div>
      {/* HERO */}
      <HeroCluster />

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

      {/* PROOF */}
      <Reveal as="section" className="mt-24 sm:mt-32">
        <h2 className="display secTitle max-w-xl">Renters keep coming back.</h2>
        <p className="lead mt-4 max-w-md">Real reviews from our Google page.</p>
        <Proof />
      </Reveal>

      {/* AREAS */}
      <Reveal as="section" className="mt-24 sm:mt-32">
        <h2 className="display secTitle max-w-xl">Car rental across the west and north.</h2>
        <p className="lead mt-4 max-w-md">Pickup in Cairnlea, serving Melbourne&rsquo;s western and northern suburbs.</p>
        <div className="seoChips mt-8">
          {["cairnlea", "st-albans", "deer-park", "sunshine", "caroline-springs", "sydenham", "taylors-lakes", "keilor", "melton", "footscray", "werribee", "tullamarine", "essendon", "broadmeadows", "craigieburn", "reservoir", "preston", "epping"].map((s) => (
            <Link key={s} href={`/car-rental/${s}`}>{s.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ")}</Link>
          ))}
          <Link href="/car-rental">All suburbs</Link>
        </div>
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

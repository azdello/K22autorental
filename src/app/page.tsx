import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Reveal from "./components/Reveal";
import RouteTimeline from "./components/RouteTimeline";
import CarGlyph from "./components/CarGlyph";
import WelcomeCar from "./components/WelcomeCar";
import SurroundView from "./components/SurroundView";

export const metadata: Metadata = {
  title: "K22 Auto Rentals | Vehicle Rentals in Victoria",
  description:
    "Personal use, delivery-ready, and taxi-ready sedan & SUV rentals across Victoria. Pickup in Cairnlea. Call or send an enquiry and we'll confirm availability fast.",
  alternates: { canonical: "/" },
};

const fleetPreview = [
  {
    name: "Hatchback",
    hue: 195,
    desc: "Compact and easy to park, built for daily driving, commuting, and errands around town.",
    status: "Call to confirm",
  },
  {
    name: "Sedan",
    hue: 32,
    desc: "A smoother ride with extra boot space, better suited to longer trips or interstate runs.",
    status: "Call to confirm",
  },
  {
    name: "Taxi-ready",
    hue: 48,
    desc: "Sedan and SUV options already set up to meet taxi requirements, with guidance if you're new to it.",
    status: "Call to confirm",
  },
  {
    name: "SUV / 7-seat",
    hue: 160,
    desc: "Extra room for families or crews, and a solid pick for longer-term hire.",
    status: "Limited spots",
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

const steps = [
  {
    title: "Call with your dates",
    desc: "Tell us the vehicle type and dates you need, plus anything relevant like taxi use, so we can match you properly from the start.",
  },
  {
    title: "We confirm availability",
    desc: "We confirm the best option and next steps on the call itself, not with a delayed callback later.",
  },
  {
    title: "Pickup in Cairnlea",
    desc: "Collect the vehicle and you're ready to go, with no separate paperwork appointment beforehand.",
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
      <section className="heroGrid">
        <div>
          <span className="pill rise" style={{ "--i": 0 } as CSSProperties}>
            <span className="pillDot" aria-hidden="true" />
            Vehicle hire in Victoria
          </span>
          <h1
            className="display heroTitle rise"
            style={{ "--i": 1 } as CSSProperties}
          >
            Rentals that
            <br />
            <span className="heroGlow">show up ready.</span>
          </h1>
          <p
            className="lead mt-7 max-w-md rise"
            style={{ "--i": 2 } as CSSProperties}
          >
            Personal use, delivery work, and taxi-ready sedans &amp; SUVs
            across Victoria. Call with your dates and vehicle type and we
            confirm availability on the spot.
          </p>
          <div
            className="mt-9 flex flex-col sm:flex-row gap-4 rise"
            style={{ "--i": 3 } as CSSProperties}
          >
            <a href="tel:0430277558" className="btnSignal pulse">
              Call 0430 277 558
            </a>
            <Link href="/enquiry" className="btnOutline">
              Send an enquiry
            </Link>
          </div>
        </div>

        <div className="orbitWrap rise" style={{ "--i": 2 } as CSSProperties} aria-hidden="true">
          <div className="orbitBox">
            <svg viewBox="0 0 400 400" fill="none">
              <defs>
                <linearGradient id="k22g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ffd166" />
                  <stop offset="1" stopColor="#ff9d2e" />
                </linearGradient>
              </defs>
              <circle cx="200" cy="200" r="184" fill="#0f1114" stroke="rgba(255,255,255,.12)" strokeWidth="2" />
              <circle cx="200" cy="200" r="170" stroke="rgba(255,255,255,.06)" strokeWidth="1.5" />
              {Array.from({ length: 41 }).map((_, n) => {
                const ang = (135 + n * 6.75) * (Math.PI / 180);
                const major = n % 5 === 0;
                const r1 = major ? 140 : 150;
                const r2 = 162;
                return (
                  <line
                    key={n}
                    x1={(200 + r1 * Math.cos(ang)).toFixed(2)}
                    y1={(200 + r1 * Math.sin(ang)).toFixed(2)}
                    x2={(200 + r2 * Math.cos(ang)).toFixed(2)}
                    y2={(200 + r2 * Math.sin(ang)).toFixed(2)}
                    stroke={n > 32 ? "#ff5a3c" : major ? "#f3f2ee" : "rgba(255,255,255,.4)"}
                    strokeWidth={major ? 3 : 1.5}
                    strokeLinecap="round"
                  />
                );
              })}
              <path className="dialArc" d="M 82 318 A 168 168 0 1 1 318 318" pathLength="100" stroke="url(#k22g)" strokeWidth="6" strokeLinecap="round" />
              <g className="dialNeedle">
                <path d="M200 208 L196 196 L200 60 L204 196 Z" fill="#ff9d2e" />
                <circle cx="200" cy="200" r="12" fill="#1b1d21" stroke="#ff9d2e" strokeWidth="3" />
              </g>
              <g transform="translate(176 268) scale(2)" className="orbitCar">
                <CarGlyph />
              </g>
              <path className="dialRoad" d="M120 330 L280 330" stroke="rgba(255,255,255,.5)" strokeWidth="2" strokeDasharray="10 10" />
            </svg>
            <div className="orbitCore">
              <div className="display">Cairnlea</div>
              <small>Pickup point</small>
            </div>

            <div className="floatCard fc1">
              <span className="fcIcon">
                <Icon d="M5 13l4 4L19 7" />
              </span>
              <span>
                <b>Availability confirmed</b>
                <small>While you are on the call</small>
              </span>
            </div>
            <div className="floatCard fc2">
              <span className="fcIcon alt">
                <Icon d="M4 7h16M4 12h10M4 17h6" />
              </span>
              <span>
                <b>Sedan, SUV, taxi-ready</b>
                <small>Matched to the job</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SHOWROOM */}
      <Reveal as="section" className="mt-20 sm:mt-28">
        <div className="showroom glass">
          <div className="showText">
            <h2 className="display secTitle">Your car is ready when you are.</h2>
            <p className="lead max-w-sm">
              Choose a vehicle, call with your dates, and collect it in
              Cairnlea. We keep it simple.
            </p>
            <Link href="/enquiry" className="btnSignal">
              Send an enquiry
            </Link>
          </div>
          <WelcomeCar />
        </div>
      </Reveal>

      {/* 360 VIEW */}
      <Reveal as="section" className="mt-20 sm:mt-28">
        <div className="showroom glass">
          <SurroundView />
          <div className="showText">
            <h2 className="display secTitle">See all around the car.</h2>
            <p className="lead max-w-sm">
              A 360 camera joins four cameras into one bird&rsquo;s-eye view,
              so you can see the whole car and how close everything is
              before you move.
            </p>
          </div>
        </div>
      </Reveal>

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
                <svg viewBox="0 0 24 14" className="fleetCar">
                  <CarGlyph />
                </svg>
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
                <span className="cardGo">Enquire about this one</span>
              </div>
            </Link>
          ))}
        </Stagger>
      </Reveal>

      {/* HOW IT WORKS */}
      <Reveal as="section" className="mt-24 sm:mt-32">
        <h2 className="display secTitle">Three steps, one call.</h2>
        <div className="glass timelinePanel mt-10">
          <RouteTimeline steps={steps} />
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

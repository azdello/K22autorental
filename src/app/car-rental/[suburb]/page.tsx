import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AREAS, bySlug } from "../../lib/areas";
import { CtaBand, FaqList, Section, Trail, crumbs, faqLd, jsonLd, type Faq } from "../../components/SeoLanding";

const SITE = "https://k22autorentals.com";

export function generateStaticParams() {
  return AREAS.map((a) => ({ suburb: a.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ suburb: string }> }): Promise<Metadata> {
  const { suburb } = await params;
  const a = bySlug(suburb);
  if (!a) return {};
  const title = `Car Rental ${a.name} | Cheap Car Hire Near ${a.name}`;
  const description = `Car rental for ${a.name} and nearby suburbs. Hatchbacks, sedans, SUVs and taxi-ready cars, short or long term. Pickup in Cairnlea. Call 0430 277 558.`;
  return {
    title,
    description,
    alternates: { canonical: `/car-rental/${a.slug}` },
    openGraph: { title, description, url: `${SITE}/car-rental/${a.slug}`, type: "website", locale: "en_AU" },
  };
}

export default async function SuburbPage({ params }: { params: Promise<{ suburb: string }> }) {
  const { suburb } = await params;
  const a = bySlug(suburb);
  if (!a) notFound();

  const home = a.slug === "cairnlea";
  const faqs: Faq[] = [
    {
      q: `Where can I rent a car near ${a.name}?`,
      a: home
        ? "K22 Auto Rentals is based in Cairnlea, so you can collect your rental right here in the neighbourhood. Call 0430 277 558 with your dates and vehicle type and we confirm availability on the call."
        : `K22 Auto Rentals serves ${a.name} and the surrounding ${a.region === "west" ? "western" : "northern"} suburbs. Pickup is from Cairnlea. Call 0430 277 558 with your dates and vehicle type and we confirm availability on the call.`,
    },
    {
      q: `What cars can I hire in ${a.name}?`,
      a: "We have hatchbacks (Echo, Yaris), sedans (Camry, Corolla, Civic, Yaris) and SUVs (Kluger, CX-9). Taxi-ready options include the Camry and Kluger. Availability changes, so call to confirm.",
    },
    {
      q: `Can I rent a taxi-ready or delivery car in ${a.name}?`,
      a: "Yes. We have taxi-ready sedans and SUVs set up to meet taxi requirements, and vehicles suited to delivery work. Tell us the purpose when you call and we match you to the right car.",
    },
    {
      q: "Is it short term or long term?",
      a: "Both. A weekend rental and a multi-month arrangement work the same simple way, with no confusing add-ons.",
    },
    {
      q: "How do I book?",
      a: "Call 0430 277 558 or send a quick enquiry through the website. We confirm availability on the call, then you collect from Cairnlea.",
    },
  ];

  const nearby = a.near.map((s) => bySlug(s)).filter(Boolean) as NonNullable<ReturnType<typeof bySlug>>[];

  const ld = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    "@id": `${SITE}/#business`,
    name: "K22 Auto Rentals",
    url: SITE,
    telephone: "+61430277558",
    image: `${SITE}/k22-logo.png`,
    address: { "@type": "PostalAddress", addressLocality: "Cairnlea", addressRegion: "VIC", addressCountry: "AU" },
    areaServed: [a.name, ...nearby.map((n) => n.name)].map((n) => ({ "@type": "City", name: `${n}, Victoria` })),
  };

  return (
    <div className="seoPage">
      {jsonLd(ld)}
      {jsonLd(faqLd(faqs))}
      {jsonLd(crumbs([{ name: "Home", path: "/" }, { name: "Car rental", path: "/car-rental" }, { name: a.name, path: `/car-rental/${a.slug}` }]))}

      <Trail items={[{ name: "Home", href: "/" }, { name: "Car rental", href: "/car-rental" }, { name: a.name }]} />

      <h1 className="display secTitle seoH1">Car rental in {a.name}</h1>
      <p className="lead seoLead">
        {a.blurb} Choose a hatchback, sedan, SUV or taxi-ready car, and hire it for a weekend or a few months.
      </p>
      <div className="seoCtas">
        <a href="tel:0430277558" className="btnSignal">Call 0430 277 558</a>
        <Link href={`/enquiry?type=${encodeURIComponent("Car rental " + a.name)}`} className="btnOutline">Send an enquiry</Link>
      </div>

      <Section title={`Cars for hire near ${a.name}`}>
        <div className="seoGrid">
          <div><b>Hatchbacks</b><span>Echo, Yaris. Easy to park and cheap to run.</span></div>
          <div><b>Sedans</b><span>Camry, Corolla, Civic, Yaris. Comfortable with good boot space.</span></div>
          <div><b>SUVs</b><span>Kluger, CX-9. Room for the family or a crew.</span></div>
          <div><b>Taxi-ready</b><span>Camry and Kluger, set up to meet taxi requirements.</span></div>
        </div>
      </Section>

      <Section title={`Why renters in ${a.name} choose K22`}>
        <ul className="seoList">
          <li>One phone call. We confirm availability while you are on the line.</li>
          <li>Pickup in Cairnlea, with clear directions if it is your first time.</li>
          <li>Roadside assistance, maintenance and rego looked after, with comprehensive insurance options available.</li>
          <li>Short term or long term hire, with no confusing add-ons.</li>
          <li>Personal use, delivery work and taxi-ready cars, matched to what you need.</li>
          <li>Rated 5.0 on Google from 59+ reviews.</li>
        </ul>
      </Section>

      <Section title="Common questions">
        <FaqList faqs={faqs} />
      </Section>

      <Section title="Also serving nearby">
        <div className="seoChips">
          {nearby.map((n) => (
            <Link key={n.slug} href={`/car-rental/${n.slug}`}>Car rental {n.name}</Link>
          ))}
          <Link href="/car-rental">All suburbs</Link>
        </div>
      </Section>

      <CtaBand title={`Need a car in ${a.name}? Call us.`} />
    </div>
  );
}

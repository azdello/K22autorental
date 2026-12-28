import Link from "next/link";
import type { Metadata } from "next";
import { CtaBand, FaqList, Section, Trail, crumbs, faqLd, jsonLd, type Faq } from "../components/SeoLanding";

export const metadata: Metadata = {
  title: "Taxi Car Rental Melbourne | Taxi-Ready Camry & Kluger",
  description:
    "Taxi-ready Camry sedans and Kluger SUVs for hire in Melbourne. Set up to meet taxi requirements, short or long term. Pickup in Cairnlea. Call 0430 277 558.",
  alternates: { canonical: "/taxi-car-rental" },
};

const faqs: Faq[] = [
  { q: "Which cars are taxi-ready?", a: "We have taxi-ready Camry sedans and Kluger SUVs. Availability changes, so call 0430 277 558 to confirm what is free for your dates." },
  { q: "I am new to taxi driving. Can you help?", a: "Yes. Tell us it is for taxi use when you call and we guide you through what is needed before pickup." },
  { q: "Is it short term or long term?", a: "Both. Hire for a few days or several months, with roadside assistance, maintenance and rego looked after." },
  { q: "Where do I pick up?", a: "Cairnlea, in Melbourne's west. We serve the western and northern suburbs." },
];

export default function Page() {
  return (
    <div className="seoPage">
      {jsonLd(faqLd(faqs))}
      {jsonLd(crumbs([{ name: "Home", path: "/" }, { name: "Taxi car rental", path: "/taxi-car-rental" }]))}
      <Trail items={[{ name: "Home", href: "/" }, { name: "Taxi car rental" }]} />
      <h1 className="display secTitle seoH1">Taxi car rental in Melbourne</h1>
      <p className="lead seoLead">
        Taxi-ready sedans and SUVs, set up to meet taxi requirements, with guidance if you are getting started. Reliable cars for long shifts, with roadside assistance, maintenance and rego looked after.
      </p>
      <div className="seoCtas">
        <a href="tel:0430277558" className="btnSignal">Call 0430 277 558</a>
        <Link href={`/enquiry?type=${encodeURIComponent("Taxi-ready")}`} className="btnOutline">Send an enquiry</Link>
      </div>
      <Section title="Taxi-ready cars">
        <div className="seoGrid">
          <div><b>Camry sedan</b><span>Comfortable on long shifts, with good boot space for luggage.</span></div>
          <div><b>Kluger SUV</b><span>Extra room for larger fares and airport runs.</span></div>
        </div>
      </Section>
      <Section title="Common questions"><FaqList faqs={faqs} /></Section>
      <Section title="Suburbs we serve">
        <div className="seoChips"><Link href="/car-rental/sunshine">Sunshine</Link><Link href="/car-rental/tullamarine">Tullamarine</Link><Link href="/car-rental/broadmeadows">Broadmeadows</Link><Link href="/car-rental/craigieburn">Craigieburn</Link><Link href="/car-rental">All suburbs</Link></div>
      </Section>
      <CtaBand title="Ready to drive? Call us." />
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { CtaBand, FaqList, Section, Trail, crumbs, faqLd, jsonLd, type Faq } from "../components/SeoLanding";

export const metadata: Metadata = {
  title: "Delivery Driver Car Rental Melbourne | Hatchbacks & Sedans",
  description:
    "Reliable hatchbacks and sedans for delivery work in Melbourne's west and north. Yaris, Echo, Corolla and more, short or long term. Pickup in Cairnlea. Call 0430 277 558.",
  alternates: { canonical: "/delivery-car-rental" },
};

const faqs: Faq[] = [
  { q: "What cars suit delivery work?", a: "Hatchbacks like the Yaris and Echo, and sedans like the Corolla, are easy to park and cheap to run. Call to confirm what is available." },
  { q: "Is roadside assistance and maintenance covered?", a: "Yes. Roadside assistance, maintenance and rego come with the car. Comprehensive insurance options are available, so ask when you call." },
  { q: "How long can I hire for?", a: "A few days up to several months, and the process is the same either way." },
  { q: "How do I book?", a: "Call 0430 277 558 with your dates. We confirm availability on the call and you collect from Cairnlea." },
];

export default function Page() {
  return (
    <div className="seoPage">
      {jsonLd(faqLd(faqs))}
      {jsonLd(crumbs([{ name: "Home", path: "/" }, { name: "Delivery car rental", path: "/delivery-car-rental" }]))}
      <Trail items={[{ name: "Home", href: "/" }, { name: "Delivery car rental" }]} />
      <h1 className="display secTitle seoH1">Delivery driver car rental in Melbourne</h1>
      <p className="lead seoLead">
        Reliable, fuel-friendly cars for delivery work, kept in good condition and ready to go. Hire short or long term.
      </p>
      <div className="seoCtas">
        <a href="tel:0430277558" className="btnSignal">Call 0430 277 558</a>
        <Link href={`/enquiry?type=${encodeURIComponent("Delivery-Ready Vehicles")}`} className="btnOutline">Send an enquiry</Link>
      </div>
      <Section title="Cars for delivery">
        <div className="seoGrid">
          <div><b>Hatchbacks</b><span>Echo, Yaris. Easy to park for quick drop-offs.</span></div>
          <div><b>Sedans</b><span>Corolla, Camry, Civic. More boot space for bigger loads.</span></div>
        </div>
      </Section>
      <Section title="Common questions"><FaqList faqs={faqs} /></Section>
      <Section title="Suburbs we serve">
        <div className="seoChips"><Link href="/car-rental/st-albans">St Albans</Link><Link href="/car-rental/footscray">Footscray</Link><Link href="/car-rental/reservoir">Reservoir</Link><Link href="/car-rental/epping">Epping</Link><Link href="/car-rental">All suburbs</Link></div>
      </Section>
      <CtaBand title="Need wheels for work? Call us." />
    </div>
  );
}

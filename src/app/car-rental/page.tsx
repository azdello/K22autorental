import Link from "next/link";
import type { Metadata } from "next";
import { north, west } from "../lib/areas";
import { CtaBand, Trail, crumbs, jsonLd } from "../components/SeoLanding";

export const metadata: Metadata = {
  title: "Car Rental Melbourne West & North | All Suburbs We Serve",
  description:
    "K22 Auto Rentals serves Melbourne's west and north: Cairnlea, St Albans, Sunshine, Sydenham, Craigieburn, Broadmeadows, Reservoir and more. Hatchbacks, sedans, SUVs and taxi-ready cars. Call 0430 277 558.",
  alternates: { canonical: "/car-rental" },
};

export default function Hub() {
  return (
    <div className="seoPage">
      {jsonLd(crumbs([{ name: "Home", path: "/" }, { name: "Car rental", path: "/car-rental" }]))}
      <Trail items={[{ name: "Home", href: "/" }, { name: "Car rental" }]} />
      <h1 className="display secTitle seoH1">Car rental across Melbourne&rsquo;s west and north</h1>
      <p className="lead seoLead">
        We rent hatchbacks, sedans, SUVs and taxi-ready cars from Cairnlea, serving the western and northern suburbs. Find your suburb below, or call and we confirm on the spot.
      </p>
      <div className="seoCtas">
        <a href="tel:0430277558" className="btnSignal">Call 0430 277 558</a>
        <Link href="/enquiry" className="btnOutline">Send an enquiry</Link>
      </div>

      <section className="seoSec">
        <h2 className="display">Western suburbs</h2>
        <div className="seoChips">
          {west.map((a) => (
            <Link key={a.slug} href={`/car-rental/${a.slug}`}>Car rental {a.name}</Link>
          ))}
        </div>
      </section>
      <section className="seoSec">
        <h2 className="display">Northern suburbs</h2>
        <div className="seoChips">
          {north.map((a) => (
            <Link key={a.slug} href={`/car-rental/${a.slug}`}>Car rental {a.name}</Link>
          ))}
        </div>
      </section>
      <section className="seoSec">
        <h2 className="display">Rentals for work</h2>
        <div className="seoChips">
          <Link href="/taxi-car-rental">Taxi car rental Melbourne</Link>
          <Link href="/delivery-car-rental">Delivery driver car rental Melbourne</Link>
        </div>
      </section>
      <CtaBand title="Not sure which car? Call us." />
    </div>
  );
}

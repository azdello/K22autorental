import Link from "next/link";

const words = ["Rentals", "that", "show", "up", "ready."];

export default function Hero() {
  return (
    <section className="heroNew" aria-label="K22 Auto Rentals">
      <p className="heroKick">Car rental in Cairnlea, Victoria</p>
      <h1 className="heroH1">
        {words.map((w, i) => (
          <span className="hw" key={w}>
            <span style={{ animationDelay: `${120 + i * 90}ms` }}>{w}&nbsp;</span>
          </span>
        ))}
      </h1>
      <span className="heroRule" aria-hidden="true" />
      <p className="heroP">
        Personal use, delivery work, and taxi-ready sedans &amp; SUVs across Victoria. Call with your dates and vehicle type and we confirm availability on the spot.
      </p>
      <div className="heroCtas">
        <a href="tel:0430277558" className="btnSignal">Call 0430 277 558</a>
        <Link href="/enquiry" className="btnOutline">Send an enquiry</Link>
      </div>
      <dl className="heroFacts">
        <div><dt>Pickup</dt><dd>Cairnlea</dd></div>
        <div><dt>Distance</dt><dd>Unlimited kms</dd></div>
        <div><dt>Booking</dt><dd>One phone call</dd></div>
      </dl>
    </section>
  );
}

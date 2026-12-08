import type { Metadata } from "next";
import Link from "next/link";
import { sevensSeason, sevensStops, sevensTickets } from "@/data/sevens2026_27";
import RazBanner from "@/components/RazBanner";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/sevens/" },
  title: `HSBC SVNS ${sevensSeason} travel guide — every Sevens city`,
  openGraph: {
    siteName: `${site.name} — ${site.longName}`,
    type: "website",
    images: [{ url: "/brand/og-sevens.png", width: 1200, height: 630, alt: "T-RAZ 7evens travel guide" }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/og-sevens.png"] },
  description: `Travel guides for every stop of the HSBC SVNS ${sevensSeason} season: Dubai, Cape Town, Singapore, Perth, Vancouver, New York, Hong Kong, Valladolid and Bordeaux — getting to the stadium, where to stay and time differences.`,
};

export default function SevensHub() {
  return (
    <>
      {sevensStops.map((s) => (
        <JsonLd
          key={s.slug}
          data={{
            "@context": "https://schema.org",
            "@type": "SportsEvent",
            name: `HSBC SVNS ${s.city} ${s.startDate.slice(0, 4)}`,
            startDate: s.startDate,
            endDate: s.endDate,
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            sport: "Rugby sevens",
            location: {
              "@type": "StadiumOrArena",
              name: s.stadium,
              address: { "@type": "PostalAddress", addressLocality: s.city, addressCountry: s.country },
            },
            url: `${site.url}/sevens/${s.slug}/`,
          }}
        />
      ))}

      <section className="hero compact centered">
        <div className="container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="section-logo" src="/brand/traz-7evens-logo.webp" alt="T-RAZ 7evens travel guide" width={260} height={260} />
          <span className="eyebrow">Men&apos;s and women&apos;s Sevens</span>
          <h1>HSBC SVNS {sevensSeason}: follow the circuit</h1>
          <p className="lead">
            Nine cities, six series stops and a three-event World Championship.
            How to get to every stadium, where to stay and what time it is back
            home.
          </p>
          <div className="btn-row">
            <a className="btn btn-gold" href={sevensTickets.url} target="_blank" rel="noopener">
              {sevensTickets.label}
            </a>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">The {sevensSeason} season</h2>
          <p className="section-intro">
            Pick a city for its fan guide. Dates and venues from World Rugby;
            always confirm match-day transport on the official links in each
            guide.
          </p>
          <div className="grid">
            {sevensStops.map((s) => (
              <Link key={s.slug} className="card" href={`/sevens/${s.slug}/`}>
                <div className="meta">
                  {s.stage === "World Championship" ? "World Championship" : "Series"} · {s.dates}
                </div>
                <h3>
                  {s.flag} {s.city}
                </h3>
                <p>{s.stadium}</p>
                {s.result && (
                  <p className="fine">
                    Men: {s.result.men}
                    <br />
                    Women: {s.result.women}
                  </p>
                )}
                <div className="more">{s.result ? "Played — guide →" : "Fan guide →"}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <RazBanner
            title="Every Sevens result, pool and anthem"
            text="Follow the men's and women's series, learn the anthems of the Sevens nations and keep up with every tournament on RAZ 7evens."
            href={site.raz7evensUrl}
            cta="Open RAZ 7evens"
          />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { championsCup } from "@/data/domestic2026_27";
import ClubList from "@/components/ClubList";
import RazBanner from "@/components/RazBanner";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/champions-cup/" },
  title: "Investec Champions Cup 2026/27 travel guide — key dates, clubs, Lyon final",
  description:
    "Investec Champions Cup 2026/27: pool and knockout dates, all 24 clubs and their stadiums, and a fan guide to the final at OL Stadium, Lyon, on 22 May 2027.",
  openGraph: {
    siteName: `${site.name} — ${site.longName}`,
    type: "website",
    images: [{ url: "/brand/og-domestic.png", width: 1200, height: 630, alt: "T-RAZ Domestic travel guide" }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/og-domestic.png"] },
};

export default function ChampionsCupPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SportsEvent",
          name: "Investec Champions Cup Final 2027",
          startDate: "2027-05-22",
          sport: "Rugby union",
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          location: {
            "@type": "StadiumOrArena",
            name: "OL Stadium",
            address: { "@type": "PostalAddress", addressLocality: "Décines-Charpieu, Lyon", addressCountry: "France" },
          },
          url: `${site.url}/champions-cup/`,
        }}
      />

      <section className="hero compact centered">
        <div className="container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="section-logo" src="/brand/traz-domestic-logo.webp" alt="T-RAZ Domestic travel guide" width={260} height={260} />
          <span className="eyebrow">Domestic · Europe · {championsCup.season}</span>
          <h1>Investec Champions Cup 2026/27</h1>
          <p className="lead">
            Europe&apos;s club championship: 24 clubs from England, France,
            Ireland, Scotland, Wales and South Africa, ending with the final in
            Lyon on 22 May 2027.
          </p>
          <div className="btn-row">
            <Link className="btn btn-gold" href="/venues/ol-stadium/">
              Lyon final guide
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Key dates</h2>
            <ul className="list">
              {championsCup.rounds.map((r) => (
                <li key={r.label}>
                  <strong>{r.label}</strong>
                  <span>
                    {r.venueSlug ? <Link href={`/venues/${r.venueSlug}/`}>{r.dates}</Link> : r.dates}
                  </span>
                </li>
              ))}
            </ul>
            <p className="fine">{championsCup.challengeCupFinal}</p>
          </div>
          <div>
            <h2 className="section-title">Format</h2>
            <p className="section-intro">{championsCup.format}</p>
            <a className="btn btn-navy" href={championsCup.fixturesUrl} target="_blank" rel="noopener">
              Official fixtures and format →
            </a>
            <p className="fine">
              Pool fixtures and knockout pairings are on the official EPCR site.
              Buy tickets only through EPCR or the home club.
            </p>
          </div>
        </div>
      </section>

      {Object.entries(championsCup.clubs).map(([league, clubs]) => (
        <section key={league} style={{ paddingTop: 0 }}>
          <div className="container">
            <h2 className="section-title">{league} clubs</h2>
            <ClubList clubs={clubs} />
          </div>
        </section>
      ))}

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <p className="fine">
            Stadium guides for the PREM and TOP 14 clubs are coming with the
            Premiership and Top 14 guides.
          </p>
          <RazBanner />
        </div>
      </section>
    </>
  );
}

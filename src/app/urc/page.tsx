import type { Metadata } from "next";
import { urc } from "@/data/domestic2026_27";
import ClubList from "@/components/ClubList";
import RazBanner from "@/components/RazBanner";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/urc/" },
  title: "URC 2026/27 travel guide — every club's stadium, how to get there",
  description:
    "United Rugby Championship 2026/27 fan travel guide: all 16 clubs from Ireland, Scotland, Wales, Italy and South Africa, their home grounds, how to get there and where to stay.",
  openGraph: {
    siteName: `${site.name} — ${site.longName}`,
    type: "website",
    images: [{ url: "/brand/og-domestic.png", width: 1200, height: 630, alt: "T-RAZ Domestic travel guide" }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/og-domestic.png"] },
};

const countries = ["Ireland", "Scotland", "Wales", "Italy", "South Africa"];

export default function UrcPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SportsEvent",
          name: `${urc.name} ${urc.season}`,
          startDate: "2026-09-25",
          endDate: "2027-06-19",
          sport: "Rugby union",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          url: `${site.url}/urc/`,
        }}
      />

      <section className="hero compact centered">
        <div className="container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="section-logo" src="/brand/traz-domestic-logo.webp" alt="T-RAZ Domestic travel guide" width={260} height={260} />
          <span className="eyebrow">Domestic · {urc.season}</span>
          <h1>United Rugby Championship: the away-day guide</h1>
          <p className="lead">
            Sixteen clubs, five countries — from Galway to Pretoria. Every home
            ground, how to get there and where to stay.
          </p>
          <div className="info-row">
            <span className="pill">{urc.dates}</span>
            <span className="pill">Grand Final: Sat 19 June 2027</span>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">The season</h2>
          <p className="section-intro">{urc.format}</p>
          <div className="btn-row">
            <a className="btn btn-navy" href={urc.fixturesUrl} target="_blank" rel="noopener">
              Official URC fixtures →
            </a>
          </div>
          <p className="fine">
            Fixtures and kick-off times change for TV during the season, so we
            link to the official list. {urc.ticketsNote}
          </p>
        </div>
      </section>

      {countries.map((c) => (
        <section key={c} style={{ paddingTop: 0 }}>
          <div className="container">
            <h2 className="section-title">{c}</h2>
            <ClubList clubs={urc.clubs.filter((cl) => cl.country === c)} />
          </div>
        </section>
      ))}

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <RazBanner />
        </div>
      </section>
    </>
  );
}

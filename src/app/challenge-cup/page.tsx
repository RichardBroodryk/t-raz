import type { Metadata } from "next";
import Link from "next/link";
import { challengeCup } from "@/data/domestic2026_27";
import ClubList from "@/components/ClubList";
import RazBanner from "@/components/RazBanner";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/challenge-cup/" },
  title: "EPCR Challenge Cup 2026/27 travel guide — clubs, stadiums, Lyon final",
  description:
    "EPCR Challenge Cup 2026/27: key dates, all 18 clubs and their stadiums — from Toulon to Tbilisi and Bloemfontein — and the final at OL Stadium, Lyon, on 21 May 2027.",
  openGraph: {
    siteName: `${site.name} — ${site.longName}`,
    type: "website",
    images: [{ url: "/brand/og-domestic.png", width: 1200, height: 630, alt: "T-RAZ Domestic travel guide" }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/og-domestic.png"] },
};

export default function ChallengeCupPage() {
  return (
    <>
      <section className="hero compact centered">
        <div className="container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="section-logo" src="/brand/traz-domestic-logo.webp" alt="T-RAZ Domestic travel guide" width={260} height={260} />
          <span className="eyebrow">Domestic · Europe · {challengeCup.season}</span>
          <h1>EPCR Challenge Cup 2026/27</h1>
          <p className="lead">
            Eighteen clubs from six countries plus Georgia and South Africa, ending
            with the final in Lyon on Friday 21 May 2027 — the night before the
            Champions Cup final.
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
              {challengeCup.rounds.map((r) => (
                <li key={r.label}>
                  <strong>{r.label}</strong>
                  <span>{r.venueSlug ? <Link href={`/venues/${r.venueSlug}/`}>{r.dates}</Link> : r.dates}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-title">Format</h2>
            <p className="section-intro">{challengeCup.format}</p>
            <a className="btn btn-navy" href={challengeCup.fixturesUrl} target="_blank" rel="noopener">
              Official fixtures and format →
            </a>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Clubs and stadiums</h2>
          <ClubList clubs={challengeCup.clubs} />
          <p className="fine">Clubs from the official EPCR list. Buy tickets through EPCR or the home club.</p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <RazBanner />
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import type { Club } from "@/data/domestic2026_27";
import { getVenue } from "@/data/venues";
import ClubList from "@/components/ClubList";
import RazBanner from "@/components/RazBanner";

type Props = {
  title: string;
  eyebrow: string;
  lead: string;
  dates: string;
  format: string;
  fixturesUrl: string;
  fixturesLabel: string;
  clubs: Club[];
  finalVenueSlug?: string;
  finalLabel?: string;
  extra?: { label: string; venueSlug: string }[];
};

// Shared layout for league guides (Premiership, Top 14, ...).
export default function LeaguePage(p: Props) {
  const finalVenue = p.finalVenueSlug ? getVenue(p.finalVenueSlug) : undefined;
  return (
    <>
      <section className="hero compact centered">
        <div className="container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="section-logo" src="/brand/traz-domestic-logo.webp" alt="T-RAZ Domestic travel guide" width={260} height={260} />
          <span className="eyebrow">{p.eyebrow}</span>
          <h1>{p.title}</h1>
          <p className="lead">{p.lead}</p>
          <div className="info-row">
            <span className="pill">{p.dates}</span>
            {finalVenue && p.finalLabel && <span className="pill">{p.finalLabel}</span>}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">The season</h2>
          <p className="section-intro">{p.format}</p>
          <div className="btn-row">
            <a className="btn btn-navy" href={p.fixturesUrl} target="_blank" rel="noopener">
              {p.fixturesLabel} →
            </a>
            {finalVenue && (
              <Link className="btn btn-outline" href={`/venues/${finalVenue.slug}/`}>
                Final: {finalVenue.name} guide
              </Link>
            )}
            {p.extra?.map((e) => {
              const v = getVenue(e.venueSlug);
              return v ? (
                <Link key={e.label} className="btn btn-outline" href={`/venues/${v.slug}/`}>
                  {e.label}: {v.name} guide
                </Link>
              ) : null;
            })}
          </div>
          <p className="fine">
            Fixtures and kick-off times change for TV during the season, so we
            link to the official list. Buy tickets through the home club.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Clubs and stadiums</h2>
          <ClubList clubs={p.clubs} />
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

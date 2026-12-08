import type { Metadata } from "next";
import Link from "next/link";
import { womenDates, womenFixtures } from "@/data/sixNations2027";
import { getVenue } from "@/data/venues";
import RazBanner from "@/components/RazBanner";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/women/" },
  title: "Women's rugby travel guide — Women's Six Nations 2027, PWR, WXV, World Cup 2029",
  description:
    "T-RAZ Her Anthem Zone: fan travel guides for women's rugby — Women's Six Nations 2027 fixtures and stadiums, Premiership Women's Rugby, the WXV Global Series and the 2029 Women's Rugby World Cup in Australia.",
  openGraph: {
    siteName: `${site.name} — ${site.longName}`,
    type: "website",
    images: [{ url: "/brand/og-her.png", width: 1200, height: 630, alt: "T-RAZ Her Anthem Zone travel guide" }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/og-her.png"] },
};

const pwrClubs = [
  "Saracens",
  "Bristol Bears",
  "Harlequins",
  "Exeter Chiefs",
  "Sale Sharks",
  "Loughborough Lightning",
  "Leicester Tigers",
  "Gloucester-Hartpury",
  "Trailfinders Women",
];

export default function WomenPage() {
  const w6nVenues = Array.from(new Set(womenFixtures.map((f) => f.venueSlug).filter(Boolean) as string[]))
    .map((s) => getVenue(s)!)
    .filter(Boolean);
  const stoop = getVenue("twickenham-stoop");

  return (
    <>
      <section className="hero compact centered">
        <div className="container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="section-logo" src="/brand/traz-her-logo.webp" alt="T-RAZ Her Anthem Zone travel guide" width={260} height={260} />
          <span className="eyebrow">Women&apos;s rugby</span>
          <h1>Follow the women&apos;s game on the road</h1>
          <p className="lead">
            Record crowds, new competitions and a home World Cup in Australia in
            2029 — where to go, how to get to the stadium and where to stay.
          </p>
          <div className="btn-row">
            <Link className="btn btn-gold" href="/six-nations-2027/#women">
              Women&apos;s Six Nations 2027
            </Link>
          </div>
        </div>
      </section>

      <section id="six-nations">
        <div className="container">
          <h2 className="section-title">Guinness Women&apos;s Six Nations 2027</h2>
          <p className="section-intro">
            {womenDates}, every Saturday — from Twickenham and the Aviva to Galway,
            Sunderland and Parma. All fixtures with local and South African
            kick-off times are on the Six Nations page.
          </p>
          <div className="grid">
            {w6nVenues.map((v) => (
              <Link key={v.slug} className="card" href={`/venues/${v.slug}/`}>
                <div className="meta">
                  {v.flag} {v.city}
                </div>
                <h3>{v.name}</h3>
                <p>{v.intro}</p>
                <div className="more">Stadium guide →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="pwr" style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Premiership Women&apos;s Rugby 2026/27</h2>
            <p className="section-intro">
              England&apos;s top league, home to many of the world&apos;s best
              players. The season runs from 21–22 November 2026; semi-finals on
              12–13 June and the final on the weekend of 26–27 June 2027 at the
              Twickenham Stoop.
            </p>
            <div className="btn-row">
              {stoop && (
                <Link className="btn btn-navy" href={`/venues/${stoop.slug}/`}>
                  Final venue: {stoop.name} guide
                </Link>
              )}
              <a className="btn btn-outline" href="https://www.thepwr.com" target="_blank" rel="noopener">
                Official PWR fixtures →
              </a>
            </div>
          </div>
          <div>
            <h3>Clubs</h3>
            <ul className="team-list">
              {pwrClubs.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p className="fine">Women&apos;s home grounds vary by match — check each fixture on the PWR site.</p>
          </div>
        </div>
      </section>

      <section id="wxv" style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">WXV Global Series 2026–28</h2>
            <p className="section-intro">
              World Rugby&apos;s new women&apos;s international calendar: the top
              teams play home-and-away Tests arranged between unions, with more
              than 100 matches across 2026–28 and a centrally hosted Challenger
              event. In 2027, cross-over fixtures are played around the British
              &amp; Irish Lions Women&apos;s tour.
            </p>
            <a className="btn btn-outline" href="https://www.world.rugby/wxv/en/news/1015672/world-rugby-and-18-national-unions-launch-landmark-wxv-global-series" target="_blank" rel="noopener">
              About the WXV Global Series →
            </a>
          </div>
          <div id="rwc2029">
            <h2 className="section-title">Women&apos;s Rugby World Cup 2029</h2>
            <p className="section-intro">
              Australia hosts the 2029 Women&apos;s Rugby World Cup, two years
              after the men&apos;s tournament. Host cities and dates have not been
              announced yet — our World Cup 2027 city and stadium guides are a
              good head start.
            </p>
            <Link className="btn btn-outline" href="/world-cup-2027/">
              Australia city guides →
            </Link>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <RazBanner
            title="Learn the anthems before kick-off"
            text="Every nation's anthem, word for word, on Rugby Anthem Zone."
          />
        </div>
      </section>
    </>
  );
}

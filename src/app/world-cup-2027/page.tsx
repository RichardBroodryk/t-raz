import type { Metadata } from "next";
import Link from "next/link";
import {
  cities,
  stadiums,
  tournament,
  sources,
  getStadium,
  getCity,
} from "@/data/worldCup2027";
import RazBanner from "@/components/RazBanner";
import TravelEssentials from "@/components/TravelEssentials";

export const metadata: Metadata = {
  alternates: { canonical: "/world-cup-2027/" },
  title: "World Cup 2027 Australia — fan travel guide",
  description:
    "Rugby World Cup 2027 travel guide: all 7 Australian host cities and 8 stadiums, dates, time differences, where to stay, eat, drink and explore.",
};

export default function WorldCupPage() {
  const opener = getStadium(tournament.openingMatch.stadiumSlug)!;
  const finalVenue = getStadium(tournament.final.stadiumSlug)!;

  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">Fan travel guide · Australia</span>
          <h1>World Cup 2027</h1>
          <p className="tagline">{tournament.datesLabel}</p>
          <p className="lead">
            Opening Match: {tournament.openingMatch.label},{" "}
            {tournament.openingMatch.date}, {opener.name} ({getCity(opener.citySlug)!.name}).
            Final: {tournament.final.date}, {finalVenue.name} (Sydney).
          </p>
          <div className="facts">
            <div className="fact"><strong>{tournament.teams}</strong><span>teams</span></div>
            <div className="fact"><strong>{tournament.matches}</strong><span>matches</span></div>
            <div className="fact"><strong>{tournament.matchDays}</strong><span>match days</span></div>
            <div className="fact"><strong>{tournament.cities}</strong><span>host cities</span></div>
            <div className="fact"><strong>{tournament.venues}</strong><span>stadiums</span></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="raz-banner" style={{ marginBottom: 40 }}>
            <div>
              <span className="eyebrow">New</span>
              <h3>Follow your team</h3>
              <p>All 24 teams: match-by-match travel routes, home kick-off times and knockout paths.</p>
            </div>
            <Link className="btn btn-gold" href="/world-cup-2027/teams/">Find your team</Link>
          </div>
          <h2 className="section-title">The seven host cities</h2>
          <p className="section-intro">
            Australia is huge: Perth to Sydney is a four-to-five-hour flight.
            Plan your route around your team's matches.
          </p>
          <div className="grid">
            {cities.map((c) => (
              <Link key={c.slug} href={`/cities/${c.slug}/`} className="card">
                <div className="meta">{c.timeFromSouthAfrica} vs South Africa</div>
                <h3>{c.name}</h3>
                <p>{c.intro}</p>
                <div className="more">City guide →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">The eight stadiums</h2>
          <div className="grid">
            {stadiums.map((s) => (
              <Link key={s.slug} href={`/stadiums/${s.slug}/`} className="card">
                <div className="meta">
                  {getCity(s.citySlug)!.name} · {s.capacity.toLocaleString("en-ZA")} seats
                </div>
                <h3>{s.name}</h3>
                {s.knownAs && <p>Also known as {s.knownAs}</p>}
                <div className="more">Stadium guide →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div className="card">
            <h3>Tickets</h3>
            <p>
              Buy only through the official tournament site. Resale outside the
              official platform risks invalid tickets.
            </p>
            <p style={{ marginTop: 12 }}>
              <Link href="/world-cup-2027/tickets/">Tickets &amp; official packages guide →</Link>
            </p>
          </div>
          <div className="card">
            <h3>Before you fly</h3>
            <p>
              Most visitors need an Australian visa or electronic travel
              authority before departure — check the Australian Government's
              official visa site for your passport. Book flights between host
              cities early.
            </p>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <TravelEssentials />
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <RazBanner
            title="Learn every anthem before October"
            text="Rugby Anthem Zone has the anthems, lyrics and stories of the World Cup nations — so you can sing along in the stadium."
          />
          <p className="section-intro" style={{ marginTop: 24, fontSize: "0.85rem" }}>
            Sources:{" "}
            {sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && " · "}
                <a href={s.url} target="_blank" rel="noopener">{s.label}</a>
              </span>
            ))}
          </p>
        </div>
      </section>
    </>
  );
}

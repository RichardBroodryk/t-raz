import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { cities, tournament, stadiumsInCity } from "@/data/worldCup2027";
import RazBanner from "@/components/RazBanner";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1 className="hero-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/traz-logo.webp" alt="T-RAZ — Travel Rugby" width={440} height={294} />
          </h1>
          <p className="tagline">{site.tagline}</p>
          <p className="lead">
            Where to stay, eat, drink and explore in every city where rugby is
            played — built by fans, for fans on the road.
          </p>
          <div className="btn-row">
            <Link className="btn btn-gold" href="/world-cup-2027/">
              World Cup 2027 guide
            </Link>
            <Link className="btn btn-ghost" href="#cities">
              Browse host cities
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="eyebrow" style={{ color: "var(--navy-700)" }}>
            Australia · {tournament.datesLabel}
          </span>
          <h2 className="section-title">World Cup 2027: your travel hub</h2>
          <p className="section-intro">
            {tournament.matches} matches, {tournament.cities} host cities and{" "}
            {tournament.venues} stadiums across Australia. Everything you need to
            follow your team from the Opening Match in Perth to the Final in
            Sydney.
          </p>
          <Link className="btn btn-navy" href="/world-cup-2027/">
            Open the World Cup 2027 hub
          </Link>
        </div>
      </section>

      <section id="cities" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Host city guides</h2>
          <p className="section-intro">
            Stadium access, the best areas to stay, where fans eat and drink, and
            what to see between matches.
          </p>
          <div className="grid">
            {cities.map((c) => (
              <Link key={c.slug} href={`/cities/${c.slug}/`} className="card">
                <div className="meta">{c.state}</div>
                <h3>{c.name}</h3>
                <p>{c.intro}</p>
                <div className="more">
                  {stadiumsInCity(c.slug).map((s) => s.name).join(" · ")} →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Coming next</h2>
          <div className="grid">
            <div className="card">
              <h3>Test match venues</h3>
              <p>Twickenham, Ellis Park, Eden Park, the Aviva, Stade de France and more.</p>
            </div>
            <div className="card">
              <h3>Domestic leagues</h3>
              <p>URC, Currie Cup, Premiership, Top 14, Super Rugby and the European cups.</p>
            </div>
            <Link className="card" href="/six-nations-2027/">
              <div className="meta">Live now</div>
              <h3>Six Nations 2027</h3>
              <p>Every fixture with SA kick-off times, plus guides to Dublin, Edinburgh, Paris, Twickenham, Cardiff and Rome.</p>
              <div className="more">Plan your trip →</div>
            </Link>
            <Link className="card" href="/sevens/">
              <div className="meta">Live now</div>
              <h3>Sevens city guides</h3>
              <p>Every HSBC SVNS 2026/27 stop: Dubai to Bordeaux — stadium transport, where to stay, time differences.</p>
              <div className="more">Follow the circuit →</div>
            </Link>
            <Link className="card" href="/world-cup-2027/teams/">
              <div className="meta">Live now</div>
              <h3>Follow-your-team planner</h3>
              <p>All 24 teams: every match, city, kick-off time and travel leg in one plan.</p>
              <div className="more">Find your team →</div>
            </Link>
          </div>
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

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { teamRoutes, getTeamRoute } from "@/data/teams2027";
import { getStadium, getCity } from "@/data/worldCup2027";
import { flightsLink, hotelsLink } from "@/lib/booking";
import RazBanner from "@/components/RazBanner";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return teamRoutes.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTeamRoute(slug);
  if (!t) return {};
  return {
    title: `${t.nickname} World Cup 2027 travel route — fixtures, cities, kick-off times`,
    description: `Follow the ${t.nickname} (${t.name}) at World Cup 2027: every match, host city, ${t.homeTimeLabel} kick-off time and travel leg across Australia.`,
  };
}

export default async function TeamPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const team = getTeamRoute(slug);
  if (!team) notFound();

  return (
    <>
      {team.fixtures
        .filter((f) => f.stage.startsWith("Pool"))
        .map((f) => {
          const st = getStadium(f.stadiumSlug)!;
          const city = getCity(st.citySlug)!;
          return (
            <JsonLd
              key={f.startIso}
              data={{
                "@context": "https://schema.org",
                "@type": "SportsEvent",
                name: `${team.name} v ${f.opponent} — World Cup 2027, ${f.stage}`,
                startDate: f.startIso,
                eventStatus: "https://schema.org/EventScheduled",
                eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
                sport: "Rugby union",
                location: {
                  "@type": "StadiumOrArena",
                  name: st.name,
                  address: { "@type": "PostalAddress", addressLocality: city.name, addressRegion: city.state, addressCountry: "AU" },
                },
                competitor: [
                  { "@type": "SportsTeam", name: team.name },
                  { "@type": "SportsTeam", name: f.opponent },
                ],
                url: `${site.url}/teams/${team.slug}/`,
              }}
            />
          );
        })}
      <section className="hero compact">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/world-cup-2027/">World Cup 2027</Link> ›{" "}
            <Link href="/world-cup-2027/teams/">Follow your team</Link> › {team.name}
          </div>
          <span className="eyebrow">Pool {team.pool}</span>
          <h1>Follow the {team.nickname}</h1>
          <p className="lead">{team.intro}</p>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">Match by match</h2>
          <ol className="route">
            {team.fixtures.map((f) => {
              const st = getStadium(f.stadiumSlug)!;
              const city = getCity(st.citySlug)!;
              return (
                <li key={f.date + f.opponent} className="card">
                  <div className="meta">{f.stage}</div>
                  <h3>
                    {team.name} v {f.opponent}
                  </h3>
                  <p>
                    <strong>{f.date}</strong>
                    <br />
                    <Link href={`/stadiums/${st.slug}/`}>{st.name}</Link>,{" "}
                    <Link href={`/cities/${city.slug}/`}>{city.name}</Link>
                  </p>
                  <div className="kickoff">
                    <span>Kick-off {f.localKickOff} local</span>
                    <span>
                      {f.homeKickOff} {team.homeTimeLabel}
                    </span>
                  </div>
                  <div className="btn-row" style={{ marginTop: 14 }}>
                    <a className="btn btn-navy" href={hotelsLink(`${city.name}, Australia`)} target="_blank" rel="sponsored noopener">
                      Hotels in {city.name}
                    </a>
                    <Link className="btn btn-outline" href={`/cities/${city.slug}/`}>
                      {city.name} guide
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="fine">{team.knockoutNote}</p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Travel legs</h2>
          <ul className="list">
            {team.legs.map((l) => (
              <li key={l.from + l.to}>
                <strong>
                  {l.from} → {l.to}
                </strong>
                <span>{l.note}</span>
              </li>
            ))}
          </ul>
          <div className="btn-row" style={{ marginTop: 16 }}>
            <a className="btn btn-gold" href={flightsLink()} target="_blank" rel="sponsored noopener">
              Compare flights
            </a>
          </div>
          <p className="fine">
            Fixtures from the official schedule (February 2026); always confirm
            on the official tournament site.{" "}
            {team.sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && " · "}
                <a href={s.url} target="_blank" rel="noopener">{s.label}</a>
              </span>
            ))}
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <RazBanner
            title={`Sing with the ${team.nickname}`}
            text="Learn the anthem word for word before you get to the stadium — on Rugby Anthem Zone."
          />
        </div>
      </section>
    </>
  );
}

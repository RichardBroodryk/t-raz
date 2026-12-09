import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { teamRoutes, getTeamRoute, homeKickOff, teamSlug } from "@/data/teams2027";
import { officialSchedulePdf } from "@/data/fixtures2027";
import { getStadium, getCity } from "@/data/worldCup2027";
import { flightsLink, hotelsLink, partnerLinks } from "@/lib/booking";
import RazBanner from "@/components/RazBanner";
import TicketsBox from "@/components/TicketsBox";
import TravelEssentials from "@/components/TravelEssentials";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { TeamBadge, TeamName } from "@/components/TeamBadge";

type Params = { slug: string };

// "3rd Pool B/E/F" -> "a third-placed team from Pool B, E or F"
function describeSlot(slot: string) {
  const m = slot.match(/^(1st|2nd|3rd) Pool ([A-F/]+)$/);
  if (!m) return slot;
  const pools = m[2].split("/");
  if (m[1] === "1st") return `the winner of Pool ${pools[0]}`;
  if (m[1] === "2nd") return `the runner-up of Pool ${pools[0]}`;
  const list = pools.length > 1 ? `${pools.slice(0, -1).join(", ")} or ${pools[pools.length - 1]}` : pools[0];
  return `a third-placed team from Pool ${list}`;
}

export function generateStaticParams(): Params[] {
  return teamRoutes.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTeamRoute(slug);
  if (!t) return {};
  const who = t.nickname ? `${t.nickname} (${t.name})` : t.name;
  return {
    alternates: { canonical: `/teams/${t.slug}/` },
    title: `${t.nickname ?? t.name} World Cup 2027 travel route — fixtures, cities, kick-off times`,
    description: `Follow ${who} at World Cup 2027: all pool matches, host cities, ${t.homeTimeLabel} kick-off times, travel legs and knockout paths across Australia.`,
  };
}

export default async function TeamPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const team = getTeamRoute(slug);
  if (!team) notFound();
  const cityNames = team.cities.map((c) => getCity(c)!.name);

  return (
    <>
      {team.matches.map((m) => {
        const st = getStadium(m.stadiumSlug)!;
        const city = getCity(st.citySlug)!;
        return (
          <JsonLd
            key={m.startIso}
            data={{
              "@context": "https://schema.org",
              "@type": "SportsEvent",
              name: `${m.team1} v ${m.team2} — World Cup 2027, Pool ${m.pool}`,
              startDate: m.startIso,
              eventStatus: "https://schema.org/EventScheduled",
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              sport: "Rugby union",
              location: {
                "@type": "StadiumOrArena",
                name: st.name,
                address: { "@type": "PostalAddress", addressLocality: city.name, addressRegion: city.state, addressCountry: "AU" },
              },
              competitor: [
                { "@type": "SportsTeam", name: m.team1 },
                { "@type": "SportsTeam", name: m.team2 },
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
          <div className="hero-team">
            <TeamBadge name={team.name} size={64} />
            <h1>Follow {team.title}</h1>
          </div>
          <p className="lead">
            {team.name}&apos;s three pool matches take fans to{" "}
            {cityNames.length === 1
              ? cityNames[0]
              : `${cityNames.slice(0, -1).join(", ")} and ${cityNames[cityNames.length - 1]}`}
            . Here is every match, kick-off time and travel leg.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">Match by match</h2>
          <ol className="route">
            {team.matches.map((m) => {
              const st = getStadium(m.stadiumSlug)!;
              const city = getCity(st.citySlug)!;
              return (
                <li key={m.startIso} className="card">
                  <div className="meta">Pool {m.pool}</div>
                  <h3>
                    <span className="matchup">
                      <TeamName name={team.name} nickname={false} />
                      <span className="vs">v</span>
                      <Link href={`/teams/${teamSlug(m.opponent)}/`}><TeamName name={m.opponent} /></Link>
                    </span>
                  </h3>
                  <p>
                    <strong>{m.day}</strong>
                    <br />
                    <Link href={`/stadiums/${st.slug}/`}>{st.name}</Link>,{" "}
                    <Link href={`/cities/${city.slug}/`}>{city.name}</Link>
                  </p>
                  <div className="kickoff">
                    <span>Kick-off {m.localKickOff} local</span>
                    <span>
                      {homeKickOff(m.startIso, team.timeZone)} {team.homeTimeLabel}
                    </span>
                  </div>
                  <div className="btn-row" style={{ marginTop: 14 }}>
                    <a className="btn btn-navy" href={partnerLinks.toursKlookCity[city.slug] ?? hotelsLink(`${city.name}, Australia`)} target="_blank" rel="sponsored noopener">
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
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <TicketsBox team={team.name} />
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Travel legs</h2>
          {team.legs.length === 0 ? (
            <p className="section-intro">All three pool matches are in the same city — no travel between matches.</p>
          ) : (
            <ul className="list">
              {team.legs.map((l) => (
                <li key={l.fromCity + l.toCity}>
                  <strong>
                    {l.fromCity} → {l.toCity}
                  </strong>
                  <span>{l.note}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="btn-row" style={{ marginTop: 16 }}>
            <a className="btn btn-gold" href={flightsLink()} target="_blank" rel="sponsored noopener">
              Compare flights
            </a>
            <a className="btn btn-outline" href={partnerLinks.carHireQeeq} target="_blank" rel="sponsored noopener">
              Car hire
            </a>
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
          <h2 className="section-title">If they reach the knockouts</h2>
          <p className="section-intro">
            The top two in each pool, plus the four best third-placed teams, go
            through to the Round of 16.
          </p>
          <div className="two-col">
            {team.knockout.map((k) => {
              const st = getStadium(k.r16.stadiumSlug)!;
              const city = getCity(st.citySlug)!;
              const qst = k.qf ? getStadium(k.qf.stadiumSlug)! : null;
              const qcity = qst ? getCity(qst.citySlug)! : null;
              const opp = k.r16.home.includes(`Pool ${team.pool}`) ? k.r16.away : k.r16.home;
              return (
                <div key={k.finish} className="card">
                  <div className="meta">{k.finish}</div>
                  <h3>Round of 16 in {city.name}</h3>
                  <p>
                    {k.r16.day} at <Link href={`/stadiums/${st.slug}/`}>{st.name}</Link>, kick-off{" "}
                    {k.r16.localKickOff} local ({homeKickOff(k.r16.startIso, team.timeZone)}{" "}
                    {team.homeTimeLabel}), against {describeSlot(opp)}.
                  </p>
                  {k.qf && qst && qcity && (
                    <p style={{ marginTop: 10 }}>
                      Win, and the quarter-final is on {k.qf.day} at{" "}
                      <Link href={`/stadiums/${qst.slug}/`}>{qst.name}</Link>, {qcity.name}.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          <p className="fine">
            Semi-finals: 5–6 November · Final: Saturday 13 November 2027, Stadium
            Australia, Sydney. All times from World Rugby&apos;s{" "}
            <a href={officialSchedulePdf} target="_blank" rel="noopener">official match schedule</a>{" "}
            and subject to change.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <RazBanner
            title={`Sing with ${team.title}`}
            text="Learn the anthem word for word before you get to the stadium — on Rugby Anthem Zone."
          />
        </div>
      </section>
    </>
  );
}

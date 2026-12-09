import type { Metadata } from "next";
import Link from "next/link";
import { pools, teamRoutes, teamSlug, poolSource } from "@/data/teams2027";
import { officialSchedulePdf } from "@/data/fixtures2027";
import RazBanner from "@/components/RazBanner";
import { TeamName } from "@/components/TeamBadge";

export const metadata: Metadata = {
  alternates: { canonical: "/world-cup-2027/teams/" },
  title: "Follow your team — World Cup 2027 pools & routes",
  description:
    "All six World Cup 2027 pools and a city-by-city travel route for your team: matches, kick-off times, flights between host cities.",
};

export default function TeamsPage() {
  const withRoute = new Set(teamRoutes.map((t) => t.name));
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/world-cup-2027/">World Cup 2027</Link> › Follow your team
          </div>
          <h1>Follow your team</h1>
          <p className="lead">
            Pick your nation to see every pool match, host city, kick-off time
            in your home time zone, the travel legs and the knockout path.
          </p>
        </div>
      </section>
      <section>
        <div className="container grid">
          {Object.entries(pools).map(([pool, teams]) => (
            <div key={pool} className="card">
              <div className="meta">Pool {pool}</div>
              <ul className="team-list">
                {teams.map((t) => (
                  <li key={t}>
                    {withRoute.has(t) ? (
                      <Link href={`/teams/${teamSlug(t)}/`}><TeamName name={t} /> →</Link>
                    ) : (
                      <TeamName name={t} />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="container">
          <p className="fine">
            Pools from the official draw (3 December 2025,{" "}
            <a href={poolSource.url} target="_blank" rel="noopener">source</a>); fixtures checked against
            World Rugby&apos;s{" "}
            <a href={officialSchedulePdf} target="_blank" rel="noopener">official match schedule</a>.
          </p>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <RazBanner title="Know your rivals' anthems" text="Learn the anthem of every nation in your team's pool on Rugby Anthem Zone." />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { stadiums, getCity } from "@/data/worldCup2027";
import { sevensStops } from "@/data/sevens2026_27";
import { venues as euroVenues } from "@/data/venues";
import { competitionsAt } from "@/lib/venueTags";

export const metadata: Metadata = {
  alternates: { canonical: "/venues/" },
  title: "Rugby stadium guides A–Z — getting there, where to stay",
  description:
    "Every rugby stadium with a T-RAZ fan guide: World Cup 2027 venues in Australia and Six Nations 2027, URC, Champions Cup and HSBC SVNS Sevens stadiums — transport, where to stay and nearby pubs.",
};

type Venue = { name: string; place: string; href: string; tag: string };

export default function VenuesPage() {
  const venues: Venue[] = [
    ...stadiums.map((s) => {
      const city = getCity(s.citySlug)!;
      return {
        name: s.knownAs ? `${s.name} (${s.knownAs})` : s.name,
        place: `${city.name}, Australia`,
        href: `/stadiums/${s.slug}/`,
        tag: "World Cup 2027",
      };
    }),
    ...euroVenues.map((v) => ({
      name: v.knownAs && !v.name.includes(v.knownAs) ? `${v.name} (${v.knownAs})` : v.name,
      place: `${v.city}, ${v.country}`,
      href: `/venues/${v.slug}/`,
      tag: competitionsAt(v.slug).map((t) => t.label).join(" · ") || "Rugby",
    })),
    ...sevensStops.map((s) => ({
      name: s.stadium,
      place: `${s.city}, ${s.country}`,
      href: `/sevens/${s.slug}/`,
      tag: "Sevens",
    })),
  ].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <section className="hero compact centered">
        <div className="container">
          <span className="eyebrow">Venues</span>
          <h1>Rugby stadium guides</h1>
          <p className="lead">
            How to get there, where to stay and where to drink before kick-off —
            for every stadium T-RAZ covers. More venues are added with each new
            competition guide.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">A–Z</h2>
          <p className="section-intro">{venues.length} stadiums and counting.</p>
          <div className="grid">
            {venues.map((v) => (
              <Link key={v.href + v.name} className="card" href={v.href}>
                <div className="meta">{v.tag}</div>
                <h3>{v.name}</h3>
                <p>{v.place}</p>
                <div className="more">Fan guide →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

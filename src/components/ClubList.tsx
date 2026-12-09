import Link from "next/link";
import type { Club } from "@/data/domestic2026_27";
import { getVenue } from "@/data/venues";
import { getStadium, getCity } from "@/data/worldCup2027";
import { ClubBadge } from "@/components/ClubBadge";
import { clubCountryFlag } from "@/data/clubStyles";

// Clubs with their home ground and a link to the stadium guide.
export default function ClubList({ clubs }: { clubs: Club[] }) {
  return (
    <div className="grid">
      {clubs.map((c) => {
        const ev = c.venueSlug ? getVenue(c.venueSlug) : undefined;
        const ws = !ev && c.venueSlug ? getStadium(c.venueSlug) : undefined;
        const v = ev
          ? { name: ev.name, city: ev.city, href: `/venues/${ev.slug}/` }
          : ws
            ? { name: ws.knownAs ?? ws.name, city: getCity(ws.citySlug)!.name, href: `/stadiums/${ws.slug}/` }
            : undefined;
        const inner = (
          <>
            <div className="meta">
              {clubCountryFlag(c.country) && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="meta-flag" src={`/flags/4x3/${clubCountryFlag(c.country)}.svg`} alt="" width={18} height={13} />
              )}
              {c.country}
            </div>
            <div className="club-head">
              <ClubBadge name={c.name} />
              <h3>{c.name}</h3>
            </div>
            <p>
              {v ? `${v.name}, ${v.city}` : c.ground ?? "Stadium guide coming soon"}
              {c.note ? ` · ${c.note}` : ""}
            </p>
            {v && <div className="more">Stadium guide →</div>}
          </>
        );
        return v ? (
          <Link key={c.name} className="card" href={v.href}>
            {inner}
          </Link>
        ) : (
          <div key={c.name} className="card">
            {inner}
          </div>
        );
      })}
    </div>
  );
}

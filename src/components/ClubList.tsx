import Link from "next/link";
import type { Club } from "@/data/domestic2026_27";
import { getVenue } from "@/data/venues";

// Clubs with their home ground and a link to the stadium guide.
export default function ClubList({ clubs }: { clubs: Club[] }) {
  return (
    <div className="grid">
      {clubs.map((c) => {
        const v = c.venueSlug ? getVenue(c.venueSlug) : undefined;
        const inner = (
          <>
            <div className="meta">{c.country}</div>
            <h3>{c.name}</h3>
            <p>
              {v ? `${v.name}, ${v.city}` : c.ground ?? "Stadium guide coming soon"}
              {c.note ? ` · ${c.note}` : ""}
            </p>
            {v && <div className="more">Stadium guide →</div>}
          </>
        );
        return v ? (
          <Link key={c.name} className="card" href={`/venues/${v.slug}/`}>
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

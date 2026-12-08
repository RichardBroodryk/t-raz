import Link from "next/link";
import type { Fixture } from "@/data/sixNations2027";
import { homeTimeZone, localTime, matchDay, saTime } from "@/data/sixNations2027";
import { getVenue } from "@/data/venues";

// Fixtures grouped by round: local kick-off and South African time.
export default function FixtureList({ fixtures, women = false }: { fixtures: Fixture[]; women?: boolean }) {
  const rounds = Array.from(new Set(fixtures.map((f) => f.round)));
  return (
    <div className="fixture-rounds">
      {rounds.map((r) => (
        <div key={r} className="fixture-round">
          <h3>Round {r}</h3>
          <ul className="fixture-list">
            {fixtures
              .filter((f) => f.round === r)
              .map((f) => {
                const venue = f.venueSlug ? getVenue(f.venueSlug) : undefined;
                const tz = venue?.timeZone ?? homeTimeZone[f.home];
                return (
                  <li key={f.kickOff + f.home}>
                    <div className="fx-date">{matchDay(f.kickOff, tz)}</div>
                    <div className="fx-teams">
                      <strong>
                        {f.home}
                        {women ? " Women" : ""} v {f.away}
                        {women ? " Women" : ""}
                      </strong>
                      <span>
                        {venue ? (
                          <Link href={`/venues/${venue.slug}/`}>
                            {f.venueNote ?? venue.name}, {venue.city}
                          </Link>
                        ) : (
                          f.venueNote
                        )}
                      </span>
                    </div>
                    <div className="fx-time">
                      <span>{localTime(f.kickOff, tz)} local</span>
                      <span>{saTime(f.kickOff)} SA</span>
                    </div>
                  </li>
                );
              })}
          </ul>
        </div>
      ))}
    </div>
  );
}

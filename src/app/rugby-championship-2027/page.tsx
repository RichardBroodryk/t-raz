import type { Metadata } from "next";
import Link from "next/link";
import { rugbyChampionship2027, tests2027 } from "@/data/tests2027";
import type { Test } from "@/data/tests2027";
import { getVenue } from "@/data/venues";
import { getStadium, getCity } from "@/data/worldCup2027";
import { localTime, saTime } from "@/data/sixNations2027";
import RazBanner from "@/components/RazBanner";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { Matchup } from "@/components/TeamBadge";

export const metadata: Metadata = {
  alternates: { canonical: "/rugby-championship-2027/" },
  title: "Rugby Championship 2027 travel guide — All Blacks v Springboks, Bledisloe, SA kick-off times",
  description:
    "Rugby Championship 2027 and pre-World Cup Tests: confirmed fixtures with South African kick-off times — All Blacks v Springboks at Eden Park and Christchurch, the Bledisloe Cup at the MCG — plus stadium guides.",
};

function place(slug: string) {
  const v = getVenue(slug);
  if (v) return { name: v.name, city: v.city, country: v.country, href: `/venues/${v.slug}/`, tz: v.timeZone };
  const s = getStadium(slug)!;
  const c = getCity(s.citySlug)!;
  return { name: s.knownAs ?? s.name, city: c.name, country: "Australia", href: `/stadiums/${s.slug}/`, tz: c.timeZone };
}

function Row({ t }: { t: Test }) {
  const p = place(t.venueSlug);
  const day = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(t.date + "T12:00:00Z"));
  return (
    <li>
      <div className="fx-date">{day}</div>
      <div className="fx-teams">
        <strong>
          <Matchup home={t.home} away={t.away} />
        </strong>
        <span>
          <Link href={p.href}>
            {p.name}, {p.city}
          </Link>{" "}
          · {t.comp}
        </span>
      </div>
      <div className="fx-time">
        {t.kickOff ? (
          <>
            <span>{localTime(t.kickOff, p.tz)} local</span>
            <span>{saTime(t.kickOff)} SA</span>
          </>
        ) : (
          <span>Time TBC</span>
        )}
      </div>
    </li>
  );
}

export default function RugbyChampionship2027() {
  const trc = tests2027.filter((t) => t.comp.startsWith("Rugby Championship"));
  const other = tests2027.filter((t) => !t.comp.startsWith("Rugby Championship"));
  return (
    <>
      {tests2027.map((t) => {
        const p = place(t.venueSlug);
        return (
          <JsonLd
            key={t.date + t.home}
            data={{
              "@context": "https://schema.org",
              "@type": "SportsEvent",
              name: `${t.home} v ${t.away} — ${t.comp} 2027`,
              startDate: t.kickOff ?? t.date,
              eventStatus: "https://schema.org/EventScheduled",
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              sport: "Rugby union",
              location: {
                "@type": "StadiumOrArena",
                name: p.name,
                address: { "@type": "PostalAddress", addressLocality: p.city, addressCountry: p.country },
              },
              competitor: [
                { "@type": "SportsTeam", name: t.home },
                { "@type": "SportsTeam", name: t.away },
              ],
              url: `${site.url}/rugby-championship-2027/`,
            }}
          />
        );
      })}

      <section className="hero compact centered">
        <div className="container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="section-logo small" src="/brand/traz-mark.webp" alt="" width={140} height={70} style={{ maskImage: "none", WebkitMaskImage: "none" }} />
          <span className="eyebrow">International · {rugbyChampionship2027.dates}</span>
          <h1>Rugby Championship 2027 and the road to the World Cup</h1>
          <p className="lead">{rugbyChampionship2027.intro}</p>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">Rugby Championship 2027 — confirmed fixtures</h2>
          <p className="section-intro">{rugbyChampionship2027.tbc}</p>
          <ul className="fixture-list">
            {trc.map((t) => (
              <Row key={t.date + t.home} t={t} />
            ))}
          </ul>
        </div>
      </section>

      <section id="tests" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Pre-World Cup Tests</h2>
          <p className="section-intro">
            The last home Tests before the World Cup opens on 1 October 2027.
          </p>
          <ul className="fixture-list">
            {other.map((t) => (
              <Row key={t.date + t.home} t={t} />
            ))}
          </ul>
          <p className="fine">
            Fixtures as announced by New Zealand Rugby and Rugby Australia. Kick-off
            times are shown where announced. Buy tickets only through the home union.
          </p>
          <div className="btn-row" style={{ marginTop: 16 }}>
            <Link className="btn btn-gold" href="/world-cup-2027/">
              World Cup 2027 guide
            </Link>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <RazBanner
            title="Sing with the Springboks"
            text="Nkosi Sikelel' iAfrika, God Defend New Zealand, Advance Australia Fair and the Himno Nacional Argentino — word for word on RAZ International."
          />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getVenue, venues } from "@/data/venues";
import { menFixtures, womenFixtures, localTime, matchDay, saTime } from "@/data/sixNations2027";
import { mapsLink, partnerLinks, venueHotels } from "@/lib/booking";
import { tests2027 } from "@/data/tests2027";
import BookBox from "@/components/BookBox";
import RazBanner from "@/components/RazBanner";
import HospitalityBox from "@/components/HospitalityBox";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { clubsAt, competitionsAt } from "@/lib/venueTags";
import { Matchup } from "@/components/TeamBadge";
import { heroStyle, PhotoCredit } from "@/components/HeroPhoto";
import { venuePhotos } from "@/data/heroPhotos";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return venues.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const v = getVenue(slug);
  if (!v) return {};
  return {
    alternates: { canonical: `/venues/${v.slug}/` },
    title: `${v.name}, ${v.city} — how to get there, where to stay`,
    description: `Rugby fan guide to ${v.name}${v.knownAs ? ` (${v.knownAs})` : ""}: getting to the stadium by public transport, the best areas to stay in ${v.city}, airport tips and upcoming matches.`,
  };
}

export default async function VenuePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const v = getVenue(slug);
  if (!v) notFound();

  const matches = [
    ...menFixtures.filter((f) => f.venueSlug === v.slug).map((f) => ({ ...f, comp: "Six Nations", w: "" })),
    ...womenFixtures.filter((f) => f.venueSlug === v.slug).map((f) => ({ ...f, comp: "Women's Six Nations", w: " Women" })),
    ...tests2027
      .filter((t) => t.venueSlug === v.slug && t.kickOff)
      .map((t) => ({ round: 0, kickOff: t.kickOff!, home: t.home, away: t.away, venueSlug: t.venueSlug, venueNote: undefined, comp: t.comp, w: "" })),
  ].sort((a, b) => a.kickOff.localeCompare(b.kickOff));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "StadiumOrArena",
          name: v.name,
          ...(v.knownAs ? { alternateName: v.knownAs } : {}),
          url: `${site.url}/venues/${v.slug}/`,
          address: { "@type": "PostalAddress", addressLocality: v.city, addressCountry: v.country },
        }}
      />

      <section className="hero compact centered" style={heroStyle(venuePhotos[v.slug], true)}>
        <div className="container">
          <div className="breadcrumb">
            <Link href="/venues/">Venues</Link> › {v.name}
          </div>
          <span className="eyebrow">
            {v.flag} {v.city}, {v.country}
          </span>
          <h1>{v.name}</h1>
          {v.knownAs && <p className="tagline">Also known as {v.knownAs}</p>}
          <p className="lead">{v.intro}</p>
          {(() => {
            const clubs = clubsAt(v.slug);
            const comps = competitionsAt(v.slug);
            return (
              <div className="info-row">
                {clubs.map((c) => (
                  <span key={c.name} className="pill">Home of {c.name}</span>
                ))}
                {comps.map((t) => (
                  <Link key={t.label} className="pill" href={t.href} style={{ textDecoration: "none" }}>
                    {t.label}
                  </Link>
                ))}
              </div>
            );
          })()}
          <PhotoCredit photo={venuePhotos[v.slug]} />
        </div>
      </section>

      {matches.length > 0 && (
        <section style={{ paddingBottom: 0 }}>
          <div className="container">
            <h2 className="section-title">Upcoming matches</h2>
            <ul className="fixture-list">
              {matches.map((m) => (
                <li key={m.kickOff + m.home}>
                  <div className="fx-date">{matchDay(m.kickOff, v.timeZone)}</div>
                  <div className="fx-teams">
                    <strong>
                      <Matchup home={m.home} away={m.away} women={!!m.w} />
                    </strong>
                    <span>
                      {m.round > 0 ? (
                        <>
                          <Link href="/six-nations-2027/">{m.comp} 2027</Link>, round {m.round}
                        </>
                      ) : (
                        <Link href="/rugby-championship-2027/">{m.comp} 2027</Link>
                      )}
                      {m.venueNote ? ` · ${m.venueNote}` : ""}
                    </span>
                  </div>
                  <div className="fx-time">
                    <span>{localTime(m.kickOff, v.timeZone)} local</span>
                    <span>{saTime(m.kickOff)} SA</span>
                  </div>
                </li>
              ))}
            </ul>
            {menFixtures.some((f) => f.venueSlug === v.slug) && <HospitalityBox where={v.name} />}
          </div>
        </section>
      )}

      <section>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Getting to the stadium</h2>
            <ul className="list">
              {v.gettingThere.map((g) => (
                <li key={g}>
                  <span>{g}</span>
                </li>
              ))}
              {v.sources.map((src) => (
                <li key={src.url}>
                  <a href={src.url} target="_blank" rel="noopener">
                    {src.label} →
                  </a>
                </li>
              ))}
              <li>
                <a href={mapsLink(`${v.name}, ${v.city}`)} target="_blank" rel="noopener">
                  Open in Google Maps →
                </a>
              </li>
            </ul>
            {v.note && <p className="fine">{v.note}</p>}
          </div>
          <div>
            <h2 className="section-title">Where to stay</h2>
            <ul className="list">
              {v.stayAreas.map((a) => (
                <li key={a.area}>
                  <strong>{a.area}</strong>
                  <span>{a.why}</span>
                </li>
              ))}
              <li>
                <strong>Flying in</strong>
                <span>{v.airport}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <BookBox
            place={v.hotelSearch}
            label={v.city.replace(/ \(.*\)$/, "")}
            note="Big-match weekends fill hotels fast — compare prices as soon as your tickets are sorted."
            toursHref={v.klook ?? partnerLinks.toursKlook}
            hotelsHref={venueHotels(v.slug) ?? v.hotels ?? v.klook}
            asia={v.country === "Japan"}
            airport={v.airport}
          />
          {v.tiqets && (
            <div className="btn-row" style={{ marginTop: 16 }}>
              <a className="btn btn-outline" href={v.tiqets} target="_blank" rel="sponsored noopener">
                {v.tiqetsLabel ?? `${v.city.replace(/ \(.*\)$/, "")} attractions`}
              </a>
            </div>
          )}
          <p className="fine">
            Transport details checked against official sources in December 2026 —
            match-day services change, so confirm on the links above.
          </p>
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

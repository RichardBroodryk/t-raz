import type { Metadata } from "next";
import Link from "next/link";
import {
  menDates,
  menFixtures,
  sixNationsOfficial,
  womenDates,
  womenFixtures,
} from "@/data/sixNations2027";
import { getVenue, venues } from "@/data/venues";
import FixtureList from "@/components/FixtureList";
import RazBanner from "@/components/RazBanner";
import HospitalityBox from "@/components/HospitalityBox";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/six-nations-2027/" },
  title: "Six Nations 2027 travel guide — fixtures, stadiums, where to stay",
  description: `Guinness Six Nations 2027 (${menDates}) and Women's Six Nations (${womenDates}): every fixture with local and South African kick-off times, plus fan guides to Dublin, Edinburgh, Paris, Twickenham, Cardiff and Rome.`,
};

const sixNationsVenueSlugs = Array.from(
  new Set([...menFixtures, ...womenFixtures].map((f) => f.venueSlug).filter(Boolean) as string[])
);

export default function SixNations2027() {
  const all = [
    ...menFixtures.map((f) => ({ ...f, comp: "Six Nations 2027" })),
    ...womenFixtures.map((f) => ({ ...f, comp: "Women's Six Nations 2027", women: true })),
  ];
  return (
    <>
      {all.map((f) => {
        const v = f.venueSlug ? getVenue(f.venueSlug) : undefined;
        // Google needs a location: skip matches whose venue is not announced yet,
        // and give Parma matches the city until Italy names the stadium.
        const parma = !v && f.venueNote?.startsWith("Parma");
        if (!v && !parma) return null;
        const w = "women" in f ? " Women" : "";
        return (
          <JsonLd
            key={f.kickOff + f.home}
            data={{
              "@context": "https://schema.org",
              "@type": "SportsEvent",
              name: `${f.home}${w} v ${f.away}${w} — ${f.comp}, Round ${f.round}`,
              startDate: f.kickOff,
              eventStatus: "https://schema.org/EventScheduled",
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              sport: "Rugby union",
              location: v
                ? {
                    "@type": "StadiumOrArena",
                    name: v.name,
                    address: { "@type": "PostalAddress", addressLocality: v.city, addressCountry: v.country },
                  }
                : {
                    "@type": "Place",
                    name: "Parma",
                    address: { "@type": "PostalAddress", addressLocality: "Parma", addressCountry: "Italy" },
                  },
              competitor: [
                { "@type": "SportsTeam", name: `${f.home}${w}` },
                { "@type": "SportsTeam", name: `${f.away}${w}` },
              ],
              url: `${site.url}/six-nations-2027/`,
            }}
          />
        );
      })}

      <section className="hero compact centered">
        <div className="container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="section-logo small" src="/brand/traz-mark.webp" alt="" width={140} height={70} style={{ maskImage: "none", WebkitMaskImage: "none" }} />
          <span className="eyebrow">International · {menDates}</span>
          <h1>Six Nations 2027: the fan travel guide</h1>
          <p className="lead">
            Fifteen matches in Dublin, Edinburgh, Paris, London, Cardiff and Rome
            — plus the Women&apos;s Six Nations in April and May. Every fixture,
            kick-off in local and South African time, and how to get to each
            stadium.
          </p>
          <div className="btn-row">
            <a className="btn btn-gold" href="#men">Men&apos;s fixtures</a>
            <a className="btn btn-ghost" href="#women">Women&apos;s fixtures</a>
            <a className="btn btn-ghost" href="#venues">Stadium guides</a>
          </div>
        </div>
      </section>

      <section id="men">
        <div className="container">
          <h2 className="section-title">Guinness Six Nations 2027</h2>
          <p className="section-intro">
            {menDates}. Kick-off times from the official fixture list; South
            Africa (SAST) is 2 hours ahead of the UK and Ireland and 1 hour ahead
            of France and Italy in February and March.
          </p>
          <FixtureList fixtures={menFixtures} />
          <p className="fine">
            Source:{" "}
            <a href={sixNationsOfficial.fixtures} target="_blank" rel="noopener">
              official Six Nations fixtures
            </a>
            . Times can change for TV — check before you travel.
          </p>
          <HospitalityBox />
        </div>
      </section>

      <section id="women" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Guinness Women&apos;s Six Nations 2027</h2>
          <p className="section-intro">
            {womenDates}, all on Saturdays. Venues as announced by Six Nations
            Rugby and the unions — Wales and France have not yet named theirs.
          </p>
          <FixtureList fixtures={womenFixtures} women />
          <p className="fine">
            Source:{" "}
            <a href={sixNationsOfficial.womenFixtures} target="_blank" rel="noopener">
              official Women&apos;s Six Nations fixtures
            </a>
            .
          </p>
        </div>
      </section>

      <section id="venues" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Stadium guides</h2>
          <p className="section-intro">
            Getting there, where to stay and the nearest airport for every
            Six Nations stadium with a confirmed fixture.
          </p>
          <div className="grid">
            {venues
              .filter((v) => sixNationsVenueSlugs.includes(v.slug))
              .map((v) => (
                <Link key={v.slug} className="card" href={`/venues/${v.slug}/`}>
                  <div className="meta">
                    {v.flag} {v.city}
                  </div>
                  <h3>{v.name}</h3>
                  <p>{v.intro}</p>
                  <div className="more">Fan guide →</div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="notice" style={{ marginTop: 0 }}>
            <strong>Tickets:</strong> buy only through the official Six Nations
            site, the home union or their official hospitality partners.{" "}
            <a href={sixNationsOfficial.tickets} target="_blank" rel="noopener">
              sixnationsrugby.com →
            </a>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <RazBanner
            title="Sing every Six Nations anthem"
            text="Ireland's Call, Flower of Scotland, La Marseillaise, Hen Wlad Fy Nhadau, Il Canto degli Italiani and God Save the King — word for word on RAZ International."
          />
        </div>
      </section>
    </>
  );
}

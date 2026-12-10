import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSevensStop, sevensStops, sevensTickets } from "@/data/sevens2026_27";
import { mapsLink, partnerLinks } from "@/lib/booking";
import BookBox from "@/components/BookBox";
import RazBanner from "@/components/RazBanner";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { heroStyle, PhotoCredit } from "@/components/HeroPhoto";
import { sevensPhotos } from "@/data/heroPhotos";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return sevensStops.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getSevensStop(slug);
  if (!s) return {};
  return {
    alternates: { canonical: `/sevens/${s.slug}/` },
    openGraph: {
      siteName: `${site.name} — ${site.longName}`,
      type: "website",
      images: [{ url: "/brand/og-sevens.png", width: 1200, height: 630, alt: "T-RAZ 7evens travel guide" }],
    },
    twitter: { card: "summary_large_image", images: ["/brand/og-sevens.png"] },
    title: `${s.city} Sevens travel guide — getting to ${s.stadium}, where to stay`,
    description: `Fan guide to HSBC SVNS ${s.city} (${s.dates}): how to get to ${s.stadium}, the best areas to stay, airport tips and the time difference from South Africa.`,
  };
}

export default async function SevensStopPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const s = getSevensStop(slug);
  if (!s) notFound();
  const tiqets = s.tiqets ?? partnerLinks.attractionsTiqets[s.slug];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SportsEvent",
          name: `HSBC SVNS ${s.city} ${s.startDate.slice(0, 4)}`,
          startDate: s.startDate,
          endDate: s.endDate,
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          sport: "Rugby sevens",
          location: {
            "@type": "StadiumOrArena",
            name: s.stadium,
            address: { "@type": "PostalAddress", addressLocality: s.city, addressCountry: s.country },
          },
          url: `${site.url}/sevens/${s.slug}/`,
        }}
      />

      <section className="hero compact centered" style={heroStyle(sevensPhotos[s.slug], true)}>
        <div className="container">
          <div className="breadcrumb">
            <Link href="/sevens/">Sevens</Link> › {s.city}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="section-logo small" src="/brand/traz-7evens-logo.webp" alt="T-RAZ 7evens travel guide" width={130} height={130} />
          <span className="eyebrow">
            HSBC SVNS · {s.stage === "World Championship" ? "World Championship" : "Series"}
          </span>
          <h1>
            {s.flag} {s.city} Sevens
          </h1>
          <p className="lead">{s.intro}</p>
          <div className="info-row">
            <span className="pill">{s.dates}</span>
            <span className="pill">{s.stadium}</span>
            <span className="pill">{s.timeFromSouthAfrica}</span>
          </div>
          <PhotoCredit photo={sevensPhotos[s.slug]} />
        </div>
      </section>

      {s.result && (
        <section style={{ paddingBottom: 0 }}>
          <div className="container">
            <div className="notice" style={{ marginTop: 0 }}>
              <strong>{s.startDate.slice(0, 4)} results:</strong> Men — {s.result.men}. Women — {s.result.women}.
              This guide stays up for next season.
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Getting to the stadium</h2>
            <ul className="list">
              {s.gettingThere.map((g) => (
                <li key={g}>
                  <span>{g}</span>
                </li>
              ))}
              {s.sources.map((src) => (
                <li key={src.url}>
                  <a href={src.url} target="_blank" rel="noopener">
                    {src.label} →
                  </a>
                </li>
              ))}
              <li>
                <a href={mapsLink(`${s.stadium}, ${s.city}`)} target="_blank" rel="noopener">
                  Open in Google Maps →
                </a>
              </li>
            </ul>
            {s.note && <p className="fine">{s.note}</p>}
          </div>
          <div>
            <h2 className="section-title">Where to stay</h2>
            <ul className="list">
              {s.stayAreas.map((a) => (
                <li key={a.area}>
                  <strong>{a.area}</strong>
                  <span>{a.why}</span>
                </li>
              ))}
              <li>
                <strong>Flying in</strong>
                <span>{s.airport}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <BookBox
            place={s.hotelSearch}
            label={s.city}
            toursHref={s.klook ?? partnerLinks.toursKlook}
            hotelsHref={s.klook}
            airport={s.airport}
            asia={["Singapore", "Hong Kong China", "United Arab Emirates"].includes(s.country)}
            note="Sevens weekends fill hotels fast — compare prices as soon as your tickets are sorted."
          />
          <div className="btn-row" style={{ marginTop: 16 }}>
            <a className="btn btn-outline" href={sevensTickets.url} target="_blank" rel="noopener">
              {sevensTickets.label}
            </a>
            {tiqets && (
              <a className="btn btn-outline" href={tiqets} target="_blank" rel="sponsored noopener">
                {s.tiqetsLabel ?? `${s.city} attractions`}
              </a>
            )}
          </div>
          <p className="fine">
            Only buy tickets through svns.com or the official ticket partner it
            lists. Transport details checked against official sources in December
            2026 — match-day services change, so confirm on the links above.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <RazBanner
            title={`Follow ${s.city} on RAZ 7evens`}
            text="Results, pools, knockouts and the anthems of the Sevens nations — men's and women's."
            href={site.raz7evensUrl}
            cta="Open RAZ 7evens"
          />
        </div>
      </section>
    </>
  );
}

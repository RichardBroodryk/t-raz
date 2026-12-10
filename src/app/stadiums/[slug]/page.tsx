import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { stadiums, getStadium, getCity } from "@/data/worldCup2027";
import { mapsLink, partnerLinks } from "@/lib/booking";
import BookBox from "@/components/BookBox";
import RazBanner from "@/components/RazBanner";
import DraftNotice from "@/components/DraftNotice";
import PreMatchList from "@/components/PreMatchList";
import JsonLd from "@/components/JsonLd";
import { heroStyle, PhotoCredit } from "@/components/HeroPhoto";
import { site } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return stadiums.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const stadium = getStadium(slug);
  if (!stadium) return {};
  const city = getCity(stadium.citySlug)!;
  return {
    alternates: { canonical: `/stadiums/${stadium.slug}/` },
    title: `${stadium.name}, ${city.name} — rugby fan guide`,
    description: `How to get to ${stadium.name}${stadium.knownAs ? ` (${stadium.knownAs})` : ""} in ${city.name} for World Cup 2027, plus where to stay and drink nearby.`,
  };
}

export default async function StadiumPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const stadium = getStadium(slug);
  if (!stadium) notFound();
  const city = getCity(stadium.citySlug)!;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "StadiumOrArena",
          name: stadium.name,
          ...(stadium.knownAs ? { alternateName: stadium.knownAs } : {}),
          url: `${site.url}/stadiums/${stadium.slug}/`,
          maximumAttendeeCapacity: stadium.capacity,
          address: { "@type": "PostalAddress", addressLocality: city.name, addressRegion: city.state, addressCountry: "AU" },
        }}
      />
      <section className="hero compact" style={heroStyle(stadium.photo ?? city.photo)}>
        <div className="container">
          <div className="breadcrumb">
            <Link href="/world-cup-2027/">World Cup 2027</Link> ›{" "}
            <Link href={`/cities/${city.slug}/`}>{city.name}</Link> › {stadium.name}
          </div>
          <h1>{stadium.name}</h1>
          {stadium.knownAs && <p className="tagline">Also known as {stadium.knownAs}</p>}
          <div className="info-row">
            <span className="pill">{city.name}</span>
            <span className="pill">{stadium.capacity.toLocaleString("en-ZA")} seats</span>
          </div>
          <PhotoCredit photo={stadium.photo ?? city.photo} />
        </div>
      </section>

      <section>
        <div className="container two-col">
          <div>
            <h2 className="section-title">At World Cup 2027</h2>
            <ul className="list">
              <li>
                <strong>Matches</strong>
                <span>{stadium.hosts}</span>
              </li>
              {stadium.highlights.map((h) => (
                <li key={h}>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-title">Getting there</h2>
            <ul className="list">
              {stadium.gettingThere.map((g) => (
                <li key={g}>
                  <span>{g}</span>
                </li>
              ))}
              <li>
                <a href={stadium.officialTransport.url} target="_blank" rel="noopener">
                  Match-day transport: {stadium.officialTransport.label} →
                </a>
              </li>
              <li>
                <a
                  href={mapsLink(`${stadium.knownAs ?? stadium.name}, ${city.name}, Australia`)}
                  target="_blank"
                  rel="noopener"
                >
                  Open in Google Maps →
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <PreMatchList venues={stadium.preMatch} cityName={city.name} />
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <BookBox place={`${stadium.knownAs ?? stadium.name}, ${city.name}, Australia`} label={city.name} airport={city.airport} toursHref={partnerLinks.toursKlookCity[city.slug]} hotelsHref={partnerLinks.toursKlookCity[city.slug]} />
          {!stadium.verified && <DraftNotice />}
          <p style={{ marginTop: 20 }}>
            <Link href={`/cities/${city.slug}/`}>← Full {city.name} guide: stay, eat, drink, explore</Link>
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

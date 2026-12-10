import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cities, getCity, stadiumsInCity } from "@/data/worldCup2027";
import { mapsLink, partnerLinks } from "@/lib/booking";
import BookBox from "@/components/BookBox";
import PlaceItem, { PlaceCredits } from "@/components/PlaceItem";
import { placePhoto } from "@/data/placePhotos";
import RazBanner from "@/components/RazBanner";
import DraftNotice from "@/components/DraftNotice";
import PreMatchList from "@/components/PreMatchList";
import JsonLd from "@/components/JsonLd";
import { heroStyle, PhotoCredit } from "@/components/HeroPhoto";
import { site } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return cities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return {
    alternates: { canonical: `/cities/${city.slug}/` },
    title: `${city.name} rugby travel guide — World Cup 2027`,
    description: `Rugby fan guide to ${city.name}: getting to the stadium, best areas to stay, where to eat and drink, and what to see between matches at World Cup 2027.`,
  };
}

export default async function CityPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();
  const cityStadiums = stadiumsInCity(city.slug);
  const place = `${city.name}, Australia`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristDestination",
          name: city.name,
          description: city.intro,
          url: `${site.url}/cities/${city.slug}/`,
          containedInPlace: { "@type": "State", name: city.state, containedInPlace: { "@type": "Country", name: "Australia" } },
          touristType: "Rugby fans",
          includesAttraction: city.sights.map((s) => ({ "@type": "TouristAttraction", name: s.name, description: s.why })),
        }}
      />
      <section className="hero compact" style={heroStyle(city.photo)}>
        <div className="container">
          <div className="breadcrumb">
            <Link href="/world-cup-2027/">World Cup 2027</Link> › {city.name}
          </div>
          <h1>{city.name}</h1>
          <p className="lead">{city.intro}</p>
          <div className="info-row">
            <span className="pill">{city.state}</span>
            <span className="pill">{city.timeZone}</span>
            <span className="pill">{city.timeFromSouthAfrica} vs South Africa</span>
          </div>
          <PhotoCredit photo={city.photo} />
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">
            {cityStadiums.length > 1 ? "The stadiums" : "The stadium"}
          </h2>
          <div className="grid">
            {cityStadiums.map((s) => (
              <Link key={s.slug} href={`/stadiums/${s.slug}/`} className="card">
                <div className="meta">{s.capacity.toLocaleString("en-ZA")} seats</div>
                <h3>{s.name}</h3>
                <p>{s.hosts}</p>
                <div className="more">How to get there →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className={cityStadiums.length > 1 ? "container two-col" : "container"}>
          {cityStadiums.map((s) => (
            <PreMatchList
              key={s.slug}
              venues={s.preMatch}
              cityName={city.name}
              title={cityStadiums.length > 1 ? `Before a match at ${s.name}` : "Pre-match pubs, bars & food"}
            />
          ))}
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Where to stay</h2>
            <ul className="list">
              {city.stayAreas.map((a) => (
                <li key={a.area}>
                  <strong>{a.area}</strong>
                  <span>{a.why}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-title">Eat &amp; drink</h2>
            <ul className="list">
              {city.eatDrinkAreas.map((a) => (
                <PlaceItem key={a.area} photo={placePhoto(city.slug, a.area)} alt={`${a.area}, ${city.name}`}>
                  <strong>
                    <a href={mapsLink(`${a.area}, ${place}`)} target="_blank" rel="noopener">
                      {a.area}
                    </a>
                  </strong>
                  <span>{a.why}</span>
                </PlaceItem>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">See &amp; do</h2>
            {partnerLinks.attractionsTiqets[city.slug] && (
              <p className="section-intro" style={{ marginBottom: 12 }}>
                <a href={partnerLinks.attractionsTiqets[city.slug]} target="_blank" rel="sponsored noopener">
                  Skip-the-line tickets for {city.name} attractions (Tiqets) →
                </a>
              </p>
            )}
            <ul className="list">
              {city.sights.map((s) => (
                <PlaceItem key={s.name} photo={placePhoto(city.slug, s.name)} alt={s.name}>
                  <strong>{s.name}</strong>
                  <span>{s.why}</span>
                </PlaceItem>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-title">Day trips</h2>
            <ul className="list">
              {city.dayTrips.map((d) => (
                <PlaceItem key={d.name} photo={placePhoto(city.slug, d.name)} alt={d.name}>
                  <strong>{d.name}</strong>
                  <span>{d.why}</span>
                </PlaceItem>
              ))}
              <li>
                <strong>Arriving</strong>
                <span>{city.airport}</span>
                <span className="inline-links">
                  <a href={partnerLinks.transfersWelcomePickups} target="_blank" rel="sponsored noopener">Book an airport transfer →</a>
                  <a href={partnerLinks.carHireQeeq} target="_blank" rel="sponsored noopener">Car hire for day trips →</a>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <BookBox place={place} label={city.name} airport={city.airport} toursHref={partnerLinks.toursKlookCity[city.slug]} hotelsHref={partnerLinks.toursKlookCity[city.slug]} />
          {!city.verified && <DraftNotice />}
          <PlaceCredits
            items={[...city.sights.map((x) => x.name), ...city.dayTrips.map((x) => x.name), ...city.eatDrinkAreas.map((x) => x.area)].map((name) => ({ name, photo: placePhoto(city.slug, name) }))}
          />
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

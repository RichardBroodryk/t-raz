import { flightsTo, hotelsLink, partnerLinks, toursLink } from "@/lib/booking";

type Props = { place: string; label: string; note?: string; toursHref?: string; hotelsHref?: string; airport?: string; asia?: boolean };

export default function BookBox({ place, label, note = "Compare prices early: World Cup weeks book out fast.", toursHref, hotelsHref, airport, asia = false }: Props) {
  return (
    <div className="book-box">
      <h3>Plan your {label} trip</h3>
      <p>{note}</p>
      <div className="btn-row">
        <a className="btn btn-gold" href={hotelsHref ?? hotelsLink(place)} target="_blank" rel="sponsored noopener">
          Hotels in {label}
        </a>
        <a className="btn btn-ghost" href={toursHref ?? partnerLinks.toursKlook} target="_blank" rel="sponsored noopener">
          Tours &amp; activities
        </a>
        <a className="btn btn-ghost" href={flightsTo(airport)} target="_blank" rel="sponsored noopener">
          {airport ? `Flights to ${label}` : "Flights"}
        </a>
        <a className="btn btn-ghost" href={partnerLinks.esimAiralo} target="_blank" rel="sponsored noopener">
          eSIM data
        </a>
      </div>
      <div className="more-links">
        <span>More for your trip:</span>
        <a href={toursLink(label)} target="_blank" rel="sponsored noopener">Things to do in {label} (GetYourGuide)</a>
        <a href={partnerLinks.transfersKiwitaxi} target="_blank" rel="sponsored noopener">Airport transfers (Kiwitaxi)</a>
        <a href={partnerLinks.cityPassGoCity} target="_blank" rel="sponsored noopener">City sightseeing passes (Go City)</a>
        {asia && (
          <a href={partnerLinks.toursKKday} target="_blank" rel="sponsored noopener">Tours &amp; tickets in Asia (KKday)</a>
        )}
      </div>
      <p className="disclosure">
        Some links may earn T-RAZ a small commission at no extra cost to you.
        It keeps the guide free.
      </p>
    </div>
  );
}

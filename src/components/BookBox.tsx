import { hotelsLink, partnerLinks } from "@/lib/booking";

type Props = { place: string; label: string; note?: string; toursHref?: string; hotelsHref?: string };

export default function BookBox({ place, label, note = "Compare prices early: World Cup weeks book out fast.", toursHref, hotelsHref }: Props) {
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
        <a className="btn btn-ghost" href={partnerLinks.flightsKiwi} target="_blank" rel="sponsored noopener">
          Flights
        </a>
        <a className="btn btn-ghost" href={partnerLinks.esimAiralo} target="_blank" rel="sponsored noopener">
          eSIM data
        </a>
      </div>
      <p className="disclosure">
        Some links may earn T-RAZ a small commission at no extra cost to you.
        It keeps the guide free.
      </p>
    </div>
  );
}

import { partnerLinks } from "@/lib/booking";

// Travel essentials for fans flying to Australia (affiliate partners).
export default function TravelEssentials() {
  const items = [
    {
      title: "Mobile data on arrival",
      text: "An eSIM gives you Australian data the moment you land — no roaming bill, no SIM shop queue.",
      links: [
        { label: "Airalo eSIM", href: partnerLinks.esimAiralo },
        { label: "Saily eSIM", href: partnerLinks.esimSaily },
        { label: "Yesim eSIM", href: partnerLinks.esimYesim },
      ],
    },
    {
      title: "Flights between host cities",
      text: "Perth to the east coast is a 4–5 hour flight. Book domestic legs as soon as your matches are set.",
      links: [{ label: "Search flights (Kiwi.com)", href: partnerLinks.flightsKiwi }],
    },
    {
      title: "Airport transfers",
      text: "Have a driver waiting at arrivals — easiest after a long-haul flight with bags and flags.",
      links: [
        { label: "Welcome Pickups", href: partnerLinks.transfersWelcomePickups },
        { label: "Kiwitaxi", href: partnerLinks.transfersKiwitaxi },
      ],
    },
    {
      title: "Car hire for the drives",
      text: "Handy for the Gold Coast from Brisbane, the Hunter Valley from Newcastle, or exploring around Townsville.",
      links: [{ label: "Compare car hire (QEEQ)", href: partnerLinks.carHireQeeq }],
    },
    {
      title: "Things to do between matches",
      text: "Tours, day trips and attraction deals in every host city.",
      links: [
        { label: "Tours & deals (Klook)", href: partnerLinks.toursKlook },
        { label: "City sightseeing passes (Go City)", href: partnerLinks.cityPassGoCity },
      ],
    },
  ];
  return (
    <div>
      <h2 className="section-title">Travel essentials</h2>
      <div className="grid">
        {items.map((i) => (
          <div key={i.title} className="card">
            <h3>{i.title}</h3>
            <p>{i.text}</p>
            <div className="essential-links">
              {i.links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="sponsored noopener">{l.label} →</a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="fine">Partner links may earn T-RAZ a small commission at no extra cost to you.</p>
    </div>
  );
}

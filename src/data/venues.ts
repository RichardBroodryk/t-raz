// Stadium guides used across competitions (Six Nations now; URC, Champions
// Cup, Premiership, Top 14 and more to follow). One page per stadium at
// /venues/<slug>/, so every competition that plays there reuses it.
//
// Transport checked 8 December 2026 against official sources (stadium
// sites, Transport for Ireland, RATP, Edinburgh Trams, Transport for Wales,
// Roma Mobilità, the host clubs). Match-day services change: every guide
// links to the official page so fans can confirm before they travel.

export type Source = { label: string; url: string };

export type Venue = {
  slug: string;
  name: string;
  knownAs?: string;
  city: string;
  country: string;
  flag: string;
  timeZone: string; // IANA, for kick-off times
  intro: string;
  gettingThere: string[];
  sources: Source[];
  airport: string;
  stayAreas: { area: string; why: string }[];
  hotelSearch: string;
  klook?: string; // city-specific affiliate links (Travelpayouts)
  tiqets?: string;
  note?: string;
};

export const venues: Venue[] = [
  {
    slug: "aviva-stadium",
    name: "Aviva Stadium",
    city: "Dublin",
    country: "Ireland",
    flag: "🇮🇪",
    timeZone: "Europe/Dublin",
    intro:
      "Ireland's home on Lansdowne Road in Ballsbridge — a short DART ride or a long walk from the pubs of the city centre.",
    gettingThere: [
      "DART (southbound from the city-centre stations) to Lansdowne Road — the stadium is about a 2-minute walk.",
      "If Lansdowne Road is closed for the event, use Grand Canal Dock; after some events Pearse Street is the nearest open DART station. Check the Transport for Ireland notice for your match.",
      "Many fans walk from the city centre (St Stephen's Green / Grafton Street) — allow about 30 minutes.",
    ],
    sources: [
      { label: "Transport for Ireland — Aviva Stadium events", url: "https://www.transportforireland.ie/events/2026-events-at-the-aviva-stadium/" },
      { label: "Aviva Stadium", url: "https://www.avivastadium.ie" },
    ],
    airport: "Dublin Airport (DUB). Airport coaches and buses run to the city centre; from there take the DART or walk.",
    stayAreas: [
      { area: "Ballsbridge", why: "Right beside the stadium — walk to the match, with pubs on the doorstep." },
      { area: "City centre / Temple Bar", why: "The classic rugby-weekend base, a DART ride or 30-minute walk away." },
      { area: "Grand Canal Dock", why: "Modern hotels between the city and the stadium." },
    ],
    hotelSearch: "Ballsbridge, Dublin",
  },
  {
    slug: "murrayfield",
    name: "Scottish Gas Murrayfield",
    knownAs: "Murrayfield",
    city: "Edinburgh",
    country: "Scotland",
    flag: "🏴",
    timeZone: "Europe/London",
    intro:
      "Scotland's home, west of the city centre — the tram runs from the airport and Princes Street to a stop beside the stadium.",
    gettingThere: [
      "Edinburgh Trams to the Murrayfield Stadium stop, next to the Roseburn Street turnstiles. Trams run from the airport and the city centre — buy your ticket before boarding.",
      "Train to Haymarket, then walk about 15–20 minutes (or one stop by tram).",
      "Lothian buses 12, 26 and 31 from Haymarket stop about 5 minutes' walk from the stadium.",
    ],
    sources: [
      { label: "Scottish Rugby — getting to Murrayfield on match days", url: "https://scottishrugby.org/news-and-features/how-to-get-to-scottish-gas-murrayfield-on-six-nations-matchdays/" },
      { label: "Edinburgh Trams — Murrayfield Stadium stop", url: "https://edinburghtrams.com/stop/murrayfield-stadium" },
    ],
    airport: "Edinburgh Airport (EDI). The tram goes direct to the Murrayfield Stadium stop and on into the city centre.",
    stayAreas: [
      { area: "Haymarket / West End", why: "Closest to the stadium, next to Haymarket station." },
      { area: "Old Town / New Town", why: "The castle, the Royal Mile and Rose Street's pubs — on the tram line." },
      { area: "Leith", why: "Waterfront restaurants, now linked by tram." },
    ],
    hotelSearch: "Haymarket, Edinburgh",
    note: "The Hive Stadium (Edinburgh Rugby's ground, used for some Women's Six Nations matches) is on the Murrayfield site — same transport.",
  },
  {
    slug: "stade-de-france",
    name: "Stade de France",
    city: "Paris (Saint-Denis)",
    country: "France",
    flag: "🇫🇷",
    timeZone: "Europe/Paris",
    intro:
      "France's national stadium in Saint-Denis, just north of Paris — easy by RER from the city and direct from Charles de Gaulle airport.",
    gettingThere: [
      "RER B to La Plaine – Stade de France, or RER D to Stade de France – Saint-Denis: the quickest options.",
      "Metro line 13 to Saint-Denis – Porte de Paris. Metro line 14 to Saint-Denis – Pleyel is about a 20-minute walk.",
      "RATP sometimes changes RER services for works on event days, and late-night departures vary — check the RATP page for your match.",
    ],
    sources: [
      { label: "RATP — getting to the Stade de France", url: "https://www.ratp.fr/en/visiting-paris/places/stade-de-france" },
      { label: "Stade de France — public transport", url: "https://help.stadefrance.com/hc/en-us/articles/28943551719580-What-Metro-RER-train-tram-or-bus-lines-serve-Stade-de-France" },
    ],
    airport: "Paris Charles de Gaulle (CDG) is on RER B, which stops at La Plaine – Stade de France. Orly (ORY) is south of the city.",
    stayAreas: [
      { area: "Gare du Nord / Châtelet", why: "Central Paris on the RER B and D lines — a few stops to the stadium." },
      { area: "Saint-Denis", why: "Walking distance to the stadium and usually cheaper than central Paris." },
      { area: "Le Marais / Latin Quarter", why: "Classic Paris for the rest of the weekend, with easy RER links." },
    ],
    hotelSearch: "Gare du Nord, Paris",
  },
  {
    slug: "twickenham",
    name: "Allianz Stadium, Twickenham",
    knownAs: "Twickenham",
    city: "London",
    country: "England",
    flag: "🏴",
    timeZone: "Europe/London",
    intro:
      "The home of English rugby in south-west London — a train ride from Waterloo, with Richmond's riverside pubs nearby.",
    gettingThere: [
      "South Western Railway trains from London Waterloo to Twickenham (about 30–35 minutes, frequent on match days), then a 10–15 minute walk — follow the crowds.",
      "Whitton and St Margaret's stations are alternatives, each about a 20-minute walk.",
    ],
    sources: [
      { label: "Allianz Stadium Twickenham — getting here", url: "https://allianzstadiumtwickenham.com/getting-here" },
    ],
    airport: "London Heathrow (LHR) is closest to Twickenham. Gatwick, Stansted and Luton connect to central London by train.",
    stayAreas: [
      { area: "Richmond", why: "Riverside pubs and a short train or bus ride to the stadium." },
      { area: "Twickenham", why: "Walk to the ground — book very early for Six Nations weekends." },
      { area: "Waterloo / South Bank", why: "Central London with direct trains to Twickenham." },
    ],
    hotelSearch: "Richmond, London",
  },
  {
    slug: "principality-stadium",
    name: "Principality Stadium",
    city: "Cardiff",
    country: "Wales",
    flag: "🏴",
    timeZone: "Europe/London",
    intro:
      "Wales's home in the heart of Cardiff — one of the few great stadiums you can walk to from the station and the pubs.",
    gettingThere: [
      "Cardiff Central station is about a 5-minute walk. Cardiff Queen Street is about 15 minutes.",
      "Expect a queuing system at Cardiff Central after the match; some Valleys and Vale services may be sent to Queen Street — check Transport for Wales for your date.",
      "There is no public parking at the stadium; the council runs park-and-ride for big events.",
    ],
    sources: [
      { label: "Principality Stadium — getting here", url: "https://www.principalitystadium.wales/information/getting-here" },
      { label: "Transport for Wales — Principality Stadium", url: "https://tfw.wales/places/events/principality-stadium" },
    ],
    airport: "Cardiff Airport (CWL) is small; many fans fly into Bristol or London and come by train or coach (London to Cardiff is about 2 hours by train).",
    stayAreas: [
      { area: "City centre", why: "Walk to the stadium, with St Mary Street's pubs next door." },
      { area: "Cardiff Bay", why: "Waterfront restaurants, a short bus or train ride to the centre." },
    ],
    hotelSearch: "Cardiff city centre, Wales",
  },
  {
    slug: "stadio-olimpico",
    name: "Stadio Olimpico",
    city: "Rome",
    country: "Italy",
    flag: "🇮🇹",
    timeZone: "Europe/Rome",
    intro:
      "Italy's home in the Foro Italico, beside the Tiber — a Roman weekend with a Six Nations match in the middle.",
    gettingThere: [
      "Metro A to Flaminio, then tram 2 to Piazza Mancini and walk across the river (Ponte della Musica) to the stadium.",
      "Bus 32 from Ottaviano (Metro A) stops close to the stadium; bus 280 runs from Lepanto.",
      "Traffic is heavy before matches — public transport is usually quicker than a taxi.",
    ],
    sources: [
      { label: "Roma Mobilità — public transport", url: "https://romamobilita.it" },
      { label: "Stadium information (SS Lazio)", url: "https://sslazio.it/en/biglietteria/stadio-e-regolamenti" },
    ],
    airport: "Rome Fiumicino (FCO): the Leonardo Express train runs to Termini. Ciampino (CIA) serves budget airlines.",
    stayAreas: [
      { area: "Prati", why: "Near Ottaviano for the bus to the stadium, and walking distance to the Vatican." },
      { area: "Centro Storico", why: "Piazza Navona, the Pantheon and Trastevere's bars for the rest of the weekend." },
      { area: "Flaminio", why: "On the tram 2 line, quieter and close to the stadium." },
    ],
    hotelSearch: "Prati, Rome",
  },
  {
    slug: "dexcom-stadium",
    name: "Dexcom Stadium",
    knownAs: "The Sportsground",
    city: "Galway",
    country: "Ireland",
    flag: "🇮🇪",
    timeZone: "Europe/Dublin",
    intro:
      "Connacht's home on College Road, a walk from Eyre Square — compact, loud and in one of Ireland's liveliest small cities.",
    gettingThere: [
      "Walk from Galway Ceannt station (Eyre Square) — about 10 minutes along College Road.",
      "Bus Éireann and city buses run from Eyre Square; taxis are plentiful in the centre.",
      "Regular trains and coaches connect Galway with Dublin.",
    ],
    sources: [
      { label: "Connacht Rugby — getting to Dexcom Stadium", url: "https://www.connachtrugby.ie/dexcom-stadium/getting-to-dexcom-stadium/322/" },
    ],
    airport: "Shannon (SNN) is the nearest major airport; Dublin (DUB) has the most flights, with trains and coaches to Galway.",
    stayAreas: [
      { area: "Eyre Square / city centre", why: "Walk to the stadium and the station." },
      { area: "Latin Quarter", why: "Galway's famous pubs and live music." },
      { area: "Salthill", why: "Seafront promenade, a short taxi ride away." },
    ],
    hotelSearch: "Galway city centre, Ireland",
  },
  {
    slug: "stadium-of-light",
    name: "Stadium of Light",
    city: "Sunderland",
    country: "England",
    flag: "🏴",
    timeZone: "Europe/London",
    intro:
      "Sunderland's riverside stadium in the North East, home to record crowds for the Red Roses.",
    gettingThere: [
      "Tyne and Wear Metro to St Peter's or Stadium of Light station — about a 10-minute walk.",
      "After matches, head to St Peter's for trains towards South Hylton and Stadium of Light station for trains towards Newcastle (club advice).",
      "There is no public parking on the stadium complex — use city-centre car parks or the Metro.",
    ],
    sources: [
      { label: "Sunderland AFC — getting to the Stadium of Light", url: "https://www.safc.com/matchday/getting-to-the-sol" },
    ],
    airport: "Newcastle Airport (NCL) is on the Metro, which runs through to Sunderland.",
    stayAreas: [
      { area: "Sunderland city centre", why: "Walk or one Metro stop to the stadium." },
      { area: "Roker / Seaburn", why: "Seafront hotels north of the river." },
      { area: "Newcastle", why: "Bigger choice of hotels and nightlife, direct on the Metro." },
    ],
    hotelSearch: "Sunderland, England",
  },
  {
    slug: "franklins-gardens",
    name: "Franklin's Gardens",
    city: "Northampton",
    country: "England",
    flag: "🏴",
    timeZone: "Europe/London",
    intro:
      "Northampton Saints' home and a Women's Rugby World Cup 2025 venue — about an hour from London by train.",
    gettingThere: [
      "Northampton station is about a 10–15 minute walk along Weedon Road; the stadium is on the left.",
      "Several bus services run along Weedon Road with stops outside the ground; taxis wait outside the station.",
      "Direct trains from London Euston take about an hour.",
    ],
    sources: [
      { label: "Northampton Saints — how to find us", url: "https://www.northamptonsaints.co.uk/club/about-us/how-find-us" },
    ],
    airport: "London Luton (LTN) and Birmingham (BHX) are the nearest airports; London Heathrow via Euston.",
    stayAreas: [
      { area: "Northampton town centre", why: "Hotels within walking distance of the station and the ground." },
    ],
    hotelSearch: "Northampton, England",
  },
];

export function getVenue(slug: string) {
  return venues.find((v) => v.slug === slug);
}

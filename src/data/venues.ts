// Stadium guides used across competitions (Six Nations, URC, Champions
// Cup; Premiership, Top 14 and more to follow). One page per stadium at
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
  {
    slug: "rds-arena",
    name: "RDS Arena",
    city: "Dublin",
    country: "Ireland",
    flag: "🇮🇪",
    timeZone: "Europe/Dublin",
    intro:
      "Leinster's home in Ballsbridge, a few minutes from the Aviva Stadium — Leinster's biggest matches often move to the Aviva.",
    gettingThere: [
      "DART to Sandymount or Lansdowne Road — both about a 5-minute walk from the RDS.",
      "On Aviva Stadium match days Lansdowne Road gets very busy; use Sandymount instead.",
      "Several Dublin Bus routes stop at Donnybrook bus garage, about 10 minutes' walk away.",
    ],
    sources: [
      { label: "RDS — getting here by train", url: "https://www.rds.ie/getting-here/from-train-stations" },
      { label: "Transport for Ireland — Leinster matches", url: "https://www.transportforireland.ie/events/leinster-in-bkt-united-rugby-championship-investec-champions-cup/" },
    ],
    airport: "Dublin Airport (DUB). Airport coaches run to the city centre; from there take the DART.",
    stayAreas: [
      { area: "Ballsbridge", why: "Walk to the RDS and the Aviva, with pubs on Baggot Street and Haddington Road." },
      { area: "City centre / Temple Bar", why: "The classic Dublin base, a short DART ride away." },
    ],
    hotelSearch: "Ballsbridge, Dublin",
  },
  {
    slug: "thomond-park",
    name: "Thomond Park",
    city: "Limerick",
    country: "Ireland",
    flag: "🇮🇪",
    timeZone: "Europe/Dublin",
    intro:
      "Munster's fortress on the north side of Limerick — one of rugby's great atmospheres, close to the city centre.",
    gettingThere: [
      "From Colbert station in the city centre it is about 2.5 km — around 30 minutes on foot.",
      "Bus 302 from Henry Street stops at Cratloe Road, next to the stadium.",
      "There is no parking at Thomond Park on match days; use the city-centre car parks.",
    ],
    sources: [
      { label: "Munster Rugby — Thomond Park", url: "https://www.munsterrugby.ie/the-club/stadia/thomond-park/" },
      { label: "Transport for Ireland — Munster at Thomond Park", url: "https://www.transportforireland.ie/events/munster-rugby-matches-at-thomond-park/" },
    ],
    airport: "Shannon Airport (SNN) is the closest, about 25 km away. Dublin has more flights, with trains and coaches to Limerick.",
    stayAreas: [
      { area: "Limerick city centre", why: "Walkable to the ground, with plenty of pubs for before and after." },
      { area: "King's Island / St Mary's", why: "Next to King John's Castle, between the centre and the stadium." },
    ],
    hotelSearch: "Limerick city centre, Ireland",
    note: "Some Munster home matches are played at Virgin Media Park in Cork — check the fixture.",
  },
  {
    slug: "affidea-stadium",
    name: "Affidea Stadium",
    knownAs: "Ravenhill",
    city: "Belfast",
    country: "Northern Ireland",
    flag: "🏉",
    timeZone: "Europe/London",
    intro:
      "Ulster's home at Ravenhill in south-east Belfast, about 3 km from City Hall.",
    gettingThere: [
      "Ulster runs free Park & Ride and free city-centre shuttle buses for home matches — details on the club's match-day page.",
      "Metro bus 6A from the Waterfront Hall towards Galwally to Onslow Gardens, then a short walk.",
      "Walking from City Hall takes about 35–40 minutes via Cromac Street and the Ormeau Road.",
    ],
    sources: [
      { label: "Ulster Rugby — match-day info", url: "https://ulster.rugby/matchday-info" },
    ],
    airport: "George Best Belfast City (BHD) is closest to the city; Belfast International (BFS) has more routes.",
    stayAreas: [
      { area: "City centre / Cathedral Quarter", why: "Pubs, restaurants and the free match-day shuttle." },
      { area: "Ormeau Road", why: "Between the centre and the ground, with good bars." },
    ],
    hotelSearch: "Belfast city centre",
  },
  {
    slug: "scotstoun",
    name: "Scotstoun Stadium",
    city: "Glasgow",
    country: "Scotland",
    flag: "🏴",
    timeZone: "Europe/London",
    intro:
      "Glasgow Warriors' home in the West End — compact, noisy and a short hop from Partick and Byres Road.",
    gettingThere: [
      "Train to Scotstounhill, then about 15 minutes on foot — the Northland Drive (north-west) gate is quickest.",
      "First Glasgow buses run along Dumbarton Road, a short walk from the turnstiles; First Bus has offered free travel to and from the stadium on game days.",
      "There is no public parking at the stadium on match days.",
    ],
    sources: [
      { label: "Glasgow Warriors — match-day information", url: "https://glasgowwarriors.org/tickets-and-events/match-day-information/" },
      { label: "First Bus — Glasgow Warriors travel", url: "https://www.firstbus.co.uk/greater-glasgow/plan-journey/glasgow-warriors" },
    ],
    airport: "Glasgow Airport (GLA), about 15 km away. Edinburgh Airport is about an hour by road or rail.",
    stayAreas: [
      { area: "West End (Partick / Byres Road)", why: "Closest lively area to Scotstoun, full of bars and restaurants." },
      { area: "City centre", why: "More hotels, with trains and buses out to the stadium." },
    ],
    hotelSearch: "West End, Glasgow",
  },
  {
    slug: "cardiff-arms-park",
    name: "Cardiff Arms Park",
    city: "Cardiff",
    country: "Wales",
    flag: "🏴",
    timeZone: "Europe/London",
    intro:
      "Cardiff Rugby's historic home, right beside the Principality Stadium in the city centre.",
    gettingThere: [
      "About a 10-minute walk from Cardiff Central station: along Wood Street into Westgate Street — the ground is on your left.",
      "Cardiff Central bus station is next to the railway station.",
      "Parking at the ground is limited to season-ticket holders.",
    ],
    sources: [
      { label: "Cardiff Rugby — getting here", url: "https://cardiffrugby.wales/cardiff-arms-park/getting-here" },
    ],
    airport: "Cardiff Airport (CWL), or Bristol and London with trains to Cardiff Central (London is about 2 hours).",
    stayAreas: [
      { area: "City centre", why: "Walk to the ground, with St Mary Street's pubs next door." },
      { area: "Cardiff Bay", why: "Waterfront restaurants, a short bus or train ride away." },
    ],
    hotelSearch: "Cardiff city centre, Wales",
  },
  {
    slug: "rodney-parade",
    name: "Rodney Parade",
    city: "Newport",
    country: "Wales",
    flag: "🏴",
    timeZone: "Europe/London",
    intro:
      "The Dragons' home across the River Usk from Newport city centre.",
    gettingThere: [
      "Newport station is about a 10–15 minute walk: cross the river on the Newport City Footbridge and the ground is straight ahead.",
      "Newport bus station is about 10 minutes' walk away.",
      "There is no parking at Rodney Parade unless pre-booked.",
    ],
    sources: [
      { label: "Dragons RFC — travel to Rodney Parade", url: "https://dragonsrfc.wales/travel-to-rodney-parade.html" },
    ],
    airport: "Cardiff (CWL) and Bristol (BRS) are the nearest airports. Cardiff is a short train ride away.",
    stayAreas: [
      { area: "Newport city centre", why: "Walk to the ground and the station." },
      { area: "Cardiff", why: "Bigger choice of hotels and nightlife, a short train ride from Newport." },
    ],
    hotelSearch: "Newport, Wales",
  },
  {
    slug: "parc-y-scarlets",
    name: "Parc y Scarlets",
    city: "Llanelli",
    country: "Wales",
    flag: "🏴",
    timeZone: "Europe/London",
    intro:
      "The Scarlets' modern home on the edge of Llanelli, in the heart of West Wales rugby country.",
    gettingThere: [
      "The stadium is about 2 miles from Llanelli station — the club advises against the 40-minute walk.",
      "The Scarlets run a match-day shuttle from Carmarthen station via Kidwelly, Burry Port, Llanelli town centre and Llanelli station.",
      "First Cymru local buses (including the L1) stop nearby; taxis wait at Llanelli station. Car parks are for permit holders.",
    ],
    sources: [
      { label: "Scarlets — tickets and travel information", url: "https://scarlets.wales/tickets-travel-information" },
      { label: "Traveline Cymru — regional rugby travel", url: "https://traveline.cymru/special-events/welsh-regional-rugby-union-travel" },
    ],
    airport: "Cardiff Airport (CWL); many fans also fly to Bristol or London and come by train.",
    stayAreas: [
      { area: "Llanelli", why: "Closest to the ground, on the shuttle route." },
      { area: "Swansea", why: "More hotels and nightlife, a short train ride from Llanelli." },
    ],
    hotelSearch: "Llanelli, Wales",
  },
  {
    slug: "st-helens",
    name: "St Helen's",
    city: "Swansea",
    country: "Wales",
    flag: "🏴",
    timeZone: "Europe/London",
    intro:
      "The historic seafront ground on Mumbles Road, the Ospreys' home from 2026/27.",
    gettingThere: [
      "Bus 4/4A runs from Swansea railway station to St Helen's; the stops are on Mumbles Road directly outside the ground.",
      "It is an easy walk along the seafront from the city centre.",
      "There is no supporter parking inside the ground; public parking is on Mumbles Road. Add PlusBus to a rail ticket for day bus travel.",
    ],
    sources: [
      { label: "Ospreys — St Helen's accessibility and travel", url: "https://www.ospreysrugby.com/accessbility-st-helens" },
    ],
    airport: "Cardiff (CWL) and Bristol (BRS); London is about 3 hours by train.",
    stayAreas: [
      { area: "Swansea city centre / Marina", why: "Walk along the seafront to the ground." },
      { area: "Mumbles", why: "Seaside village with pubs and restaurants, on the coast road past St Helen's." },
    ],
    hotelSearch: "Swansea, Wales",
  },
  {
    slug: "stadio-monigo",
    name: "Stadio Monigo",
    city: "Treviso",
    country: "Italy",
    flag: "🇮🇹",
    timeZone: "Europe/Rome",
    intro:
      "Benetton's home on the western edge of Treviso — a short trip from the canals of the old town, and under an hour from Venice.",
    gettingThere: [
      "The stadium is about 4 km from the old town and the station — a short taxi ride.",
      "Local buses (Mobilità di Marca) serve the area; check routes and times before the match.",
      "There is a large car park beside the stadium.",
    ],
    sources: [
      { label: "Mobilità di Marca — Treviso buses", url: "https://www.mobilitadimarca.it" },
    ],
    airport: "Treviso airport (TSF) is close to the city; Venice Marco Polo (VCE) has more flights.",
    stayAreas: [
      { area: "Treviso old town", why: "Canals, osterie and the station, a short ride to the stadium." },
      { area: "Venice / Mestre", why: "Make a city break of it — regular trains run to Treviso." },
    ],
    hotelSearch: "Treviso, Italy",
  },
  {
    slug: "stadio-lanfranchi",
    name: "Stadio Sergio Lanfranchi",
    city: "Parma",
    country: "Italy",
    flag: "🇮🇹",
    timeZone: "Europe/Rome",
    intro:
      "Zebre Parma's home in the north of the city — and a food lover's rugby trip.",
    gettingThere: [
      "The stadium is at Via S. Leonardo 110/A, north of the centre, about 2 km from the A1 motorway exit.",
      "City buses (TEP) run from the railway station and centre — check routes before you travel; taxis are a short ride.",
    ],
    sources: [
      { label: "Zebre Parma — how to get to us", url: "https://www.zebreparma.it/en-ww/how-to-get-to-us.aspx" },
    ],
    airport: "Bologna (BLQ) and Milan airports, with regular trains to Parma.",
    stayAreas: [
      { area: "Parma centro storico", why: "The cathedral, piazzas and the best food in Italy." },
      { area: "Station area", why: "Handy for trains and buses to the stadium." },
    ],
    hotelSearch: "Parma, Italy",
  },
  {
    slug: "loftus-versfeld",
    name: "Loftus Versfeld",
    city: "Pretoria",
    country: "South Africa",
    flag: "🇿🇦",
    timeZone: "Africa/Johannesburg",
    intro:
      "The Bulls' home in Pretoria — the high-altitude fortress of northern rugby.",
    gettingThere: [
      "Gautrain to Hatfield station, about 2.8 km away — roughly a 30-minute walk, or a short e-hailing ride.",
      "For some big matches Gautrain and PRASA have run special trains from Pretoria station to Loftus — check announcements for your match.",
      "Many fans drive; allow plenty of time for match-day traffic and parking.",
    ],
    sources: [
      { label: "Gautrain", url: "https://www.gautrain.co.za" },
    ],
    airport: "OR Tambo International (JNB). Gautrain runs from the airport to Hatfield with one change.",
    stayAreas: [
      { area: "Hatfield", why: "Closest to the stadium and on the Gautrain." },
      { area: "Brooklyn / Menlyn", why: "Restaurants, malls and hotels a short drive away." },
    ],
    hotelSearch: "Hatfield, Pretoria",
  },
  {
    slug: "ellis-park",
    name: "Emirates Airline Park",
    knownAs: "Ellis Park",
    city: "Johannesburg",
    country: "South Africa",
    flag: "🇿🇦",
    timeZone: "Africa/Johannesburg",
    intro:
      "The Lions' home and scene of the 1995 World Cup final, just east of Johannesburg's centre.",
    gettingThere: [
      "For major matches, take the Gautrain to Park Station and transfer to the PRASA train to Ellis Park station (free for ticket holders at recent Springbok Tests).",
      "Park-and-ride has been run for big matches; expect road closures around the stadium.",
      "Check the Lions' and Gautrain's announcements for your match — services vary by event.",
    ],
    sources: [
      { label: "Gautrain", url: "https://www.gautrain.co.za" },
      { label: "SAnews — Gautrain and PRASA for rugby fans", url: "https://www.sanews.gov.za/south-africa/gautrain-prasa-collaborate-transport-rugby-fans" },
    ],
    airport: "OR Tambo International (JNB). Gautrain from the airport to Park Station with one change.",
    stayAreas: [
      { area: "Sandton / Rosebank", why: "Safe, well-serviced hotel hubs on the Gautrain." },
      { area: "Melville / Parkhurst", why: "Restaurant and bar streets a short drive from the stadium." },
    ],
    hotelSearch: "Rosebank, Johannesburg",
  },
  {
    slug: "kings-park",
    name: "Hollywoodbets Kings Park",
    knownAs: "Kings Park",
    city: "Durban",
    country: "South Africa",
    flag: "🇿🇦",
    timeZone: "Africa/Johannesburg",
    intro:
      "The Sharks' 'Shark Tank' in Stamford Hill, less than 2 km from Durban's beachfront.",
    gettingThere: [
      "Match-day parking on the stadium's outer fields has been sold in advance through the Sharks — buy before you go.",
      "Shuttles run on match days, and metered cabs and e-hailing are reliable alternatives.",
      "The stadium is on Jacko Jackson Drive, Stamford Hill, close to the M4.",
    ],
    sources: [
      { label: "South African Tourism — Kings Park", url: "https://southafrica.net/gl/en/travel/article/welcome-to-the-shark-tank-jonsson-kings-park-stadium-durban" },
    ],
    airport: "King Shaka International (DUR), north of the city — about 35 km to the stadium.",
    stayAreas: [
      { area: "Beachfront (Golden Mile)", why: "Close to the stadium and the sea." },
      { area: "Umhlanga", why: "Upmarket hotels and restaurants, between the airport and the city." },
      { area: "Morningside / Florida Road", why: "Durban's restaurant strip, near the stadium." },
    ],
    hotelSearch: "Durban beachfront",
  },
  {
    slug: "dhl-stadium",
    name: "DHL Stadium",
    knownAs: "Cape Town Stadium",
    city: "Cape Town",
    country: "South Africa",
    flag: "🇿🇦",
    timeZone: "Africa/Johannesburg",
    intro:
      "The Stormers' home in Green Point, between Table Mountain and the V&A Waterfront.",
    gettingThere: [
      "There is no public parking at the stadium. The City runs a free MyCiTi shuttle from the city centre for big events — park in town and ride in.",
      "The Fan Walk runs from the city centre along Waterkant Street, over the Buitengracht pedestrian bridge and along Somerset Road to the stadium.",
      "Check the City of Cape Town's event notice for shuttle times and road closures.",
    ],
    sources: [
      { label: "City of Cape Town — event transport", url: "https://www.capetown.gov.za/Media-and-news" },
      { label: "MyCiTi", url: "https://www.myciti.org.za" },
    ],
    airport: "Cape Town International (CPT), about 25 minutes by car. MyCiTi route A01 runs to the city centre.",
    stayAreas: [
      { area: "Green Point / De Waterkant", why: "Walking distance to the stadium and the Fan Walk." },
      { area: "V&A Waterfront", why: "Hotels and restaurants a walk from the stadium." },
      { area: "City Bowl", why: "On the Fan Walk and shuttle routes." },
    ],
    hotelSearch: "Green Point, Cape Town",
    note: "Cape Town also hosts the HSBC SVNS Sevens at this stadium every December — see the T-RAZ Sevens guide.",
  },
  {
    slug: "ol-stadium",
    name: "OL Stadium",
    knownAs: "Groupama Stadium",
    city: "Lyon (Décines)",
    country: "France",
    flag: "🇫🇷",
    timeZone: "Europe/Paris",
    intro:
      "Venue of the 2027 Investec Champions Cup and EPCR Challenge Cup finals, in Décines on Lyon's eastern edge.",
    gettingThere: [
      "Tram T3 to Décines Grand Large, then about 800 m on foot (OL Vallée stop on event days).",
      "Event shuttle buses have run from Vaulx-en-Velin La Soie (metro A), Meyzieu Panettes and Eurexpo.",
      "From Lyon Saint-Exupéry airport, the Rhônexpress and tram T3 take about 45 minutes. Final-weekend transport will be announced closer to the date.",
    ],
    sources: [
      { label: "TCL — Lyon public transport", url: "https://www.tcl.fr" },
      { label: "EPCR — Lyon 2027 finals", url: "https://www.epcrugby.com/champions-cup/icc-format" },
    ],
    airport: "Lyon Saint-Exupéry (LYS), east of the city and close to the stadium. Paris to Lyon is about 2 hours by high-speed train.",
    stayAreas: [
      { area: "Part-Dieu", why: "Main station and on tram T3 to the stadium." },
      { area: "Presqu'île", why: "Lyon's centre between the rivers — bouchons, bars and squares." },
      { area: "Vieux Lyon", why: "The Renaissance old town, a metro ride from Part-Dieu." },
    ],
    hotelSearch: "Part-Dieu, Lyon",
  },
];

export function getVenue(slug: string) {
  return venues.find((v) => v.slug === slug);
}

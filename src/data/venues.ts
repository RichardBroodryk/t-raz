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
  tiqetsLabel?: string; // button text when the Tiqets link is for a nearby city
  hotels?: string; // paid hotel search link (e.g. Klook Hotels); else Booking.com search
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
    klook: "https://klook.tpx.lu/qlF56ko6",
    tiqets: "https://tiqets.tpx.lu/ykpN1sWG",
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
    klook: "https://klook.tpx.lu/LEZapQ1W",
    tiqets: "https://tiqets.tpx.lu/cwjDPVci",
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
    klook: "https://klook.tpx.lu/girpD25W",
    tiqets: "https://tiqets.tpx.lu/qP20ZXZA",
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
    klook: "https://klook.tpx.lu/iKtoprHP",
    tiqets: "https://tiqets.tpx.lu/4JNWWkix",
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
    klook: "https://klook.tpx.lu/JpZVz87y",
    tiqets: "https://tiqets.tpx.lu/95hRrLrc",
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
    klook: "https://klook.tpx.lu/JP8B51RA",
    tiqets: "https://tiqets.tpx.lu/sjBD5hEP",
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
    klook: "https://klook.tpx.lu/5Ju5pwDj",
    tiqets: "https://tiqets.tpx.lu/OdaRMaWt",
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
    klook: "https://klook.tpx.lu/4MKHReCU",
    tiqets: "https://tiqets.tpx.lu/jIiVYeS3",
    tiqetsLabel: "Newcastle attractions",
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
    klook: "https://klook.tpx.lu/qlF56ko6",
    tiqets: "https://tiqets.tpx.lu/ykpN1sWG",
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
    klook: "https://klook.tpx.lu/fK2K9T1a",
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
    klook: "https://klook.tpx.lu/Hwerk8uB",
    tiqets: "https://tiqets.tpx.lu/usJooQ5t",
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
    klook: "https://klook.tpx.lu/bmGB5vhp",
    tiqets: "https://tiqets.tpx.lu/dCHEqXW7",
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
    klook: "https://klook.tpx.lu/JpZVz87y",
    tiqets: "https://tiqets.tpx.lu/95hRrLrc",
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
    klook: "https://klook.tpx.lu/JpZVz87y",
    tiqets: "https://tiqets.tpx.lu/95hRrLrc",
    tiqetsLabel: "Cardiff attractions",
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
    klook: "https://klook.tpx.lu/kAX4tNW2",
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
    hotels: "https://klook.tpx.lu/IT7bYnE8",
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
    klook: "https://klook.tpx.lu/MiTHNoOo",
    tiqets: "https://tiqets.tpx.lu/wOYdDHQF",
    tiqetsLabel: "Venice attractions",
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
    klook: "https://klook.tpx.lu/613UTDMT",
    tiqets: "https://tiqets.tpx.lu/xjOG3VmU",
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
    klook: "https://klook.tpx.lu/a1a0rTIG",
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
    klook: "https://klook.tpx.lu/qtIBEhPi",
    tiqets: "https://tiqets.tpx.lu/RDGeTQhR",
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
    klook: "https://klook.tpx.lu/IvGVH1mr",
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
    klook: "https://klook.tpx.lu/d8SByaBW",
    tiqets: "https://tiqets.tpx.lu/UmWnu58L",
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
    klook: "https://klook.tpx.lu/0tjOFtBw",
    tiqets: "https://tiqets.tpx.lu/NMBoq8Pt",
  },
  {
    "slug": "recreation-ground",
    "name": "The Recreation Ground",
    "city": "Bath",
    "country": "England",
    "flag": "🏴",
    "timeZone": "Europe/London",
    "intro": "Bath Rugby's riverside home, a few minutes' walk from the Roman Baths and the abbey.",
    "gettingThere": [
      "Bath Spa station is about a 10-minute walk — follow the River Avon from the station (and the crowds in blue, black and white).",
      "The bus station is next to the railway station.",
      "There is no parking at the Rec; use the city's park-and-ride sites."
    ],
    "sources": [
      {
        "label": "Bath Rugby",
        "url": "https://www.bathrugby.com"
      }
    ],
    "airport": "Bristol Airport (BRS) is closest; London Paddington is about 1h30 by train.",
    "stayAreas": [
      {
        "area": "Bath city centre",
        "why": "Walk to the ground past the abbey and the Roman Baths."
      },
      {
        "area": "Widcombe",
        "why": "Pubs just across the river from the station."
      }
    ],
    "hotelSearch": "Bath city centre, England",
    "klook": "https://klook.tpx.lu/bMUguCVq",
    "tiqets": "https://tiqets.tpx.lu/Pscm3ztY",
    "knownAs": "The Rec",
    "note": "The Rec is being redeveloped: in 2026/27 Bath play two home matches (rounds 16 and 18) at the Select Car Leasing Stadium, Reading."
  },
  {
    "slug": "ashton-gate",
    "name": "Ashton Gate",
    "city": "Bristol",
    "country": "England",
    "flag": "🏴",
    "timeZone": "Europe/London",
    "intro": "Bristol Bears' home in south Bristol, shared with Bristol City FC.",
    "gettingThere": [
      "Dedicated match-day buses run to the stadium, including the AG3 from Temple Meads station and the city centre (First Bus).",
      "The metrobus m2 stops about 450 m away; routes 24, 75 and 76 also serve the area.",
      "Walking from Temple Meads takes about 40–45 minutes."
    ],
    "sources": [
      {
        "label": "First Bus — Bristol Bears match-day buses",
        "url": "https://www.firstbus.co.uk/bristol-bath-and-west/plan-journey/bristol-bears-rugby"
      }
    ],
    "airport": "Bristol Airport (BRS), about 20–30 minutes by road.",
    "stayAreas": [
      {
        "area": "Harbourside",
        "why": "Waterfront bars and restaurants, on the bus routes to the stadium."
      },
      {
        "area": "Temple Meads / city centre",
        "why": "Handy for trains and the AG3 match-day bus."
      }
    ],
    "hotelSearch": "Harbourside, Bristol",
    "klook": "https://klook.tpx.lu/bjdPVSTF",
    "note": "Bristol host Gloucester at the Principality Stadium, Cardiff, in round 13 of the 2026/27 PREM."
  },
  {
    "slug": "sandy-park",
    "name": "Sandy Park",
    "city": "Exeter",
    "country": "England",
    "flag": "🏴",
    "timeZone": "Europe/London",
    "intro": "Exeter Chiefs' home on the eastern edge of the city, by the M5.",
    "gettingThere": [
      "Train to Digby & Sowton — less than 10 minutes' walk using the bridge over the A379 (from Exmouth-line trains, use Newcourt).",
      "There is no on-site parking on match days; the Digby park-and-ride is a few minutes' walk.",
      "The route from Digby & Sowton station is wheelchair accessible."
    ],
    "sources": [
      {
        "label": "Exeter Chiefs — getting to Sandy Park",
        "url": "https://www.exeterchiefs.co.uk/match-day/getting-to-sandy-park"
      }
    ],
    "airport": "Exeter Airport (EXT) is close by; Bristol has more flights. London to Exeter is about 2h30 by train.",
    "stayAreas": [
      {
        "area": "Exeter city centre",
        "why": "The cathedral quarter and quayside, a short train ride to Digby & Sowton."
      },
      {
        "area": "Topsham",
        "why": "Riverside village with good pubs, on the Exmouth line."
      }
    ],
    "hotelSearch": "Exeter city centre, England",
    "klook": "https://klook.tpx.lu/HfURvZX9",
  },
  {
    "slug": "kingsholm",
    "name": "Kingsholm",
    "city": "Gloucester",
    "country": "England",
    "flag": "🏴",
    "timeZone": "Europe/London",
    "intro": "Gloucester's famous old ground and its Shed, a short walk from the city centre.",
    "gettingThere": [
      "Gloucester station is about a 10-minute walk — turn right out of the station and follow the signs.",
      "The bus station (Gloucester Transport Hub) is next to the railway station.",
      "Parking at the ground is very limited."
    ],
    "sources": [
      {
        "label": "Gloucester Rugby",
        "url": "https://www.gloucesterrugby.co.uk"
      }
    ],
    "airport": "Bristol (BRS) and Birmingham (BHX) are the nearest airports, with trains to Gloucester.",
    "stayAreas": [
      {
        "area": "Gloucester city centre and docks",
        "why": "Walk to the ground, with the historic docks for food and drink."
      },
      {
        "area": "Cheltenham",
        "why": "Bigger choice of hotels, a short train ride away."
      }
    ],
    "hotelSearch": "Gloucester, England",
    "klook": "https://klook.tpx.lu/YOjJhR8Q",
  },
  {
    "slug": "twickenham-stoop",
    "name": "Twickenham Stoop",
    "city": "London",
    "country": "England",
    "flag": "🏴",
    "timeZone": "Europe/London",
    "intro": "Harlequins' home, just across the road from Allianz Stadium Twickenham.",
    "gettingThere": [
      "Train to Twickenham (direct from London Waterloo), then a short walk to the Stoop.",
      "Official match-day parking is at the Rosebine car park, about 6 minutes' walk; parking nearby is in demand, so book ahead.",
      "Bus 267 serves Twickenham from Hammersmith."
    ],
    "sources": [
      {
        "label": "Harlequins",
        "url": "https://www.quins.co.uk"
      }
    ],
    "airport": "London Heathrow (LHR) is closest.",
    "stayAreas": [
      {
        "area": "Twickenham / Richmond",
        "why": "Riverside pubs and a short trip to the ground."
      },
      {
        "area": "Waterloo / South Bank",
        "why": "Central London with direct trains to Twickenham."
      }
    ],
    "hotelSearch": "Richmond, London",
    "klook": "https://klook.tpx.lu/iKtoprHP",
    "tiqets": "https://tiqets.tpx.lu/4JNWWkix",
    "knownAs": "The Stoop",
    "note": "In 2026/27 Harlequins also play two home matches at Allianz Stadium Twickenham (v Northampton and v Newcastle)."
  },
  {
    "slug": "welford-road",
    "name": "Mattioli Woods Welford Road",
    "city": "Leicester",
    "country": "England",
    "flag": "🏴",
    "timeZone": "Europe/London",
    "intro": "Leicester Tigers' historic home, walkable from the station and the city centre.",
    "gettingThere": [
      "From Leicester station: turn right, cross the road, turn left onto Waterloo Way and walk up to Tigers Way — the stadium is in front of you.",
      "Frequent buses run from the city centre in under 10 minutes.",
      "There is no parking at the Crumbie car park on match days."
    ],
    "sources": [
      {
        "label": "Leicester Tigers",
        "url": "https://www.leicestertigers.com"
      }
    ],
    "airport": "East Midlands Airport (EMA) is closest; Birmingham (BHX) has more flights. London St Pancras to Leicester is about an hour.",
    "stayAreas": [
      {
        "area": "Leicester city centre",
        "why": "Walk to the ground, with plenty of pubs for match day."
      }
    ],
    "hotelSearch": "Leicester city centre, England",
    "klook": "https://klook.tpx.lu/ShpmATWw",
    "knownAs": "Welford Road"
  },
  {
    "slug": "kingston-park",
    "name": "Kingston Park",
    "city": "Newcastle",
    "country": "England",
    "flag": "🏴",
    "timeZone": "Europe/London",
    "intro": "Newcastle Red Bulls' home in the north of the city, on the Metro line to the airport.",
    "gettingThere": [
      "Kingston Park and Bank Foot Metro stations are each about a 5–10 minute walk.",
      "Both are on the Airport branch: trains every 15 minutes, about 20 minutes to the city centre and 5 minutes to the airport.",
      "Park-and-ride sites connect to the Metro."
    ],
    "sources": [
      {
        "label": "Newcastle Red Bulls — the stadium",
        "url": "https://www.newcastleredbulls.com/en/misc/stadium"
      }
    ],
    "airport": "Newcastle Airport (NCL) is about 5 minutes away by Metro.",
    "stayAreas": [
      {
        "area": "Newcastle Quayside / city centre",
        "why": "The famous nightlife, 20 minutes by Metro."
      },
      {
        "area": "Gosforth",
        "why": "Leafy suburb with good pubs, on the way to the ground."
      }
    ],
    "hotelSearch": "Newcastle upon Tyne city centre",
    "klook": "https://klook.tpx.lu/FftWamvl",
    "tiqets": "https://tiqets.tpx.lu/jIiVYeS3",
  },
  {
    "slug": "corpacq-stadium",
    "name": "CorpAcq Stadium",
    "city": "Salford (Manchester)",
    "country": "England",
    "flag": "🏴",
    "timeZone": "Europe/London",
    "intro": "Sale Sharks' home in Salford, west of Manchester city centre near the Trafford Centre.",
    "gettingThere": [
      "The nearest Metrolink stop is Trafford Centre, about a 20-minute walk; match-day shuttles and a Sale Sharks park-and-ride have run from the Trafford Centre.",
      "Bus routes 67 and 100 stop a short distance from the ground.",
      "General parking at the stadium is limited."
    ],
    "sources": [
      {
        "label": "TfGM — getting to the stadium",
        "url": "https://tfgm.com/getting-to-aj-bell-stadium"
      },
      {
        "label": "Sale Sharks",
        "url": "https://www.salesharks.com"
      }
    ],
    "airport": "Manchester Airport (MAN), about 25 minutes by road.",
    "stayAreas": [
      {
        "area": "Manchester city centre",
        "why": "Huge choice of hotels and nightlife."
      },
      {
        "area": "Salford Quays / MediaCityUK",
        "why": "Waterside hotels, on the Metrolink."
      }
    ],
    "hotelSearch": "Salford Quays, Manchester",
    "klook": "https://klook.tpx.lu/ssN3jdH0",
    "tiqets": "https://tiqets.tpx.lu/3siGUGiR",
    "tiqetsLabel": "Manchester attractions",
    "knownAs": "Salford Community Stadium"
  },
  {
    "slug": "stonex-stadium",
    "name": "StoneX Stadium",
    "city": "London (Barnet)",
    "country": "England",
    "flag": "🏴",
    "timeZone": "Europe/London",
    "intro": "Saracens' home in north London, at Barnet Copthall.",
    "gettingThere": [
      "Free Saracens shuttle buses run on match days from Mill Hill Broadway, Mill Hill East and Edgware stations.",
      "Mill Hill Broadway is on Thameslink (about 17 minutes from St Pancras); Mill Hill East is on the Northern line (change at Finchley Central).",
      "Bus 221 also stops on Pursley Road by the stadium."
    ],
    "sources": [
      {
        "label": "Saracens — getting to StoneX Stadium",
        "url": "https://www.saracens.com/match-day/getting-to-stonex-stadium/"
      }
    ],
    "airport": "London Luton (LTN) is the nearest; Heathrow and the other London airports by train.",
    "stayAreas": [
      {
        "area": "King's Cross / St Pancras",
        "why": "Direct Thameslink trains to Mill Hill Broadway."
      },
      {
        "area": "Hendon / Mill Hill",
        "why": "Closest to the ground."
      }
    ],
    "hotelSearch": "Kings Cross, London",
    "klook": "https://klook.tpx.lu/iKtoprHP",
    "tiqets": "https://tiqets.tpx.lu/4JNWWkix",
    "note": "Saracens host Harlequins at Tottenham Hotspur Stadium in round 11 of the 2026/27 PREM."
  },
  {
    "slug": "stade-jean-dauger",
    "name": "Stade Jean-Dauger",
    "city": "Bayonne",
    "country": "France",
    "flag": "🇫🇷",
    "timeZone": "Europe/Paris",
    "intro": "Aviron Bayonnais' home in the Basque Country, close to the city centre and the Nive.",
    "gettingThere": [
      "About 2 km from Bayonne station — around 10 minutes by city bus, or a 25-minute walk.",
      "Several Txik Txak (Chronoplus) lines, including tram-bus T2, serve the stadium.",
      "Biarritz is a short bus ride away for the beaches."
    ],
    "sources": [
      {
        "label": "Txik Txak — Basque Country buses",
        "url": "https://www.txiktxak.fr/en/visit-the-basque-country-with-txik-txak/"
      }
    ],
    "airport": "Biarritz Pays Basque airport (BIQ), a few kilometres away.",
    "stayAreas": [
      {
        "area": "Petit Bayonne / Grand Bayonne",
        "why": "The old town's bars and restaurants, walking distance to the stadium."
      },
      {
        "area": "Biarritz",
        "why": "Seaside resort a short bus ride away."
      }
    ],
    "hotelSearch": "Bayonne, France",
    "klook": "https://klook.tpx.lu/NjccwqiT",
    "hotels": "https://klook.tpx.lu/P4jZEwt3",
    "tiqets": "https://tiqets.tpx.lu/4TsBrKLu",
  },
  {
    "slug": "chaban-delmas",
    "name": "Stade Chaban-Delmas",
    "city": "Bordeaux",
    "country": "France",
    "flag": "🇫🇷",
    "timeZone": "Europe/Paris",
    "intro": "Union Bordeaux Bègles' atmospheric home, a short tram ride from the centre.",
    "gettingThere": [
      "Tram A to the Stade Chaban-Delmas stop — about 10–15 minutes from the city centre.",
      "Lianes 9 and other buses also stop nearby.",
      "Trams run until midnight (1 am Thursday to Saturday)."
    ],
    "sources": [
      {
        "label": "TBM — Bordeaux stadiums and venues",
        "url": "https://webviews.infotbm.com/en/news/bordeaux-stadiums-venues-major-metropolitan-events.html"
      }
    ],
    "airport": "Bordeaux–Mérignac (BOD), with tram and shuttle links to the city.",
    "stayAreas": [
      {
        "area": "Centre / Saint-Pierre",
        "why": "Old-town bars and restaurants, on tram A."
      },
      {
        "area": "Chartrons",
        "why": "Wine bars and riverside dining."
      }
    ],
    "hotelSearch": "Bordeaux centre, France",
    "klook": "https://klook.tpx.lu/pBCUyu1n",
    "tiqets": "https://tiqets.tpx.lu/94ixlrZQ",
    "note": "Top 14 semi-finals (June 2027) are at Stade Atlantique, Bordeaux — see its guide."
  },
  {
    "slug": "stade-pierre-fabre",
    "name": "Stade Pierre-Fabre",
    "city": "Castres",
    "country": "France",
    "flag": "🇫🇷",
    "timeZone": "Europe/Paris",
    "intro": "Castres Olympique's home in the heart of Tarn rugby country.",
    "gettingThere": [
      "The stadium is about 20–25 minutes' walk (1.7–2.3 km) from Castres station.",
      "A coach stop (Fuzies – Av Jean Desplats) is under 10 minutes' walk away."
    ],
    "sources": [
      {
        "label": "Tourisme Occitanie — Castres Olympique",
        "url": "https://www.tourisme-occitanie.com/fr/fiche/fete-et-manifestation/castres-olympique-castres_TFOFMACRTL1739444531/"
      }
    ],
    "airport": "Toulouse–Blagnac (TLS) is the main airport, with trains and coaches to Castres.",
    "stayAreas": [
      {
        "area": "Castres centre",
        "why": "Riverside old town, walking distance to the stadium."
      }
    ],
    "hotelSearch": "Castres, France",
    "hotels": "https://klook.tpx.lu/wqAtLxmA",
  },
  {
    "slug": "marcel-michelin",
    "name": "Stade Marcel-Michelin",
    "city": "Clermont-Ferrand",
    "country": "France",
    "flag": "🇫🇷",
    "timeZone": "Europe/Paris",
    "intro": "ASM Clermont Auvergne's famous yellow-and-blue cauldron.",
    "gettingThere": [
      "Tram A to the Stade Marcel-Michelin stop, a few minutes from the main entrance.",
      "Park in the city-centre car parks on tram line A (Jaude, Salins, Carmes) and ride in.",
      "T2C bus B also stops at the stadium."
    ],
    "sources": [
      {
        "label": "T2C — Clermont public transport",
        "url": "https://www.t2c.fr"
      }
    ],
    "airport": "Clermont-Ferrand Auvergne airport (CFE); Lyon (LYS) has more flights.",
    "stayAreas": [
      {
        "area": "Place de Jaude / centre",
        "why": "On tram A, with the cathedral and old town nearby."
      }
    ],
    "hotelSearch": "Clermont-Ferrand, France",
    "hotels": "https://klook.tpx.lu/Y2vUFV5U",
  },
  {
    "slug": "marcel-deflandre",
    "name": "Stade Marcel-Deflandre",
    "city": "La Rochelle",
    "country": "France",
    "flag": "🇫🇷",
    "timeZone": "Europe/Paris",
    "intro": "Stade Rochelais' sold-out yellow-and-black home in the Atlantic port city.",
    "gettingThere": [
      "Yélo city buses stop at Annette Epaud on Avenue Jean Guiton, under 5 minutes' walk from the stadium.",
      "Taxis run from the station and the old port."
    ],
    "sources": [
      {
        "label": "Yélo — La Rochelle public transport",
        "url": "https://yelo.agglo-larochelle.fr"
      }
    ],
    "airport": "La Rochelle–Île de Ré airport (LRH); Paris to La Rochelle is about 3 hours by TGV.",
    "stayAreas": [
      {
        "area": "Vieux-Port",
        "why": "The towers, the harbour and the best restaurants."
      },
      {
        "area": "Station area",
        "why": "Handy for trains and buses."
      }
    ],
    "hotelSearch": "La Rochelle Vieux Port, France",
    "hotels": "https://klook.tpx.lu/AzreVcbv",
    "tiqets": "https://tiqets.tpx.lu/ZtFNqzUZ",
  },
  {
    "slug": "gerland",
    "name": "Matmut Stadium de Gerland",
    "city": "Lyon",
    "country": "France",
    "flag": "🇫🇷",
    "timeZone": "Europe/Paris",
    "intro": "LOU Rugby's home in the Gerland district, the old Stade de Gerland.",
    "gettingThere": [
      "Metro B to Stade de Gerland – Le LOU, less than 100 m from the entrance — about 10 minutes from Part-Dieu.",
      "Tram T1 stops at Debourg, about 600 m away."
    ],
    "sources": [
      {
        "label": "Ville de Lyon — Matmut Stadium",
        "url": "https://www.lyon.fr/lieu/stade/matmut-stadium-ex-stade-de-gerland"
      }
    ],
    "airport": "Lyon Saint-Exupéry (LYS): Rhônexpress tram to Part-Dieu, then metro B.",
    "stayAreas": [
      {
        "area": "Presqu'île",
        "why": "Lyon's centre, with bouchons and bars."
      },
      {
        "area": "Part-Dieu",
        "why": "Main station, direct metro to the stadium."
      }
    ],
    "hotelSearch": "Lyon Presqu'ile, France",
    "klook": "https://klook.tpx.lu/0tjOFtBw",
    "tiqets": "https://tiqets.tpx.lu/NMBoq8Pt",
    "knownAs": "Stade de Gerland"
  },
  {
    "slug": "septeo-stadium",
    "name": "Septeo Stadium",
    "city": "Montpellier",
    "country": "France",
    "flag": "🇫🇷",
    "timeZone": "Europe/Paris",
    "intro": "Montpellier Hérault Rugby's modern home in the south-west of the city.",
    "gettingThere": [
      "Tram line 5 (direction Grès de Montpellier) to Yves du Manoir or Ovalie.",
      "Check TaM for works and diversions around the new tram line before the match."
    ],
    "sources": [
      {
        "label": "Montpellier Hérault Rugby — 2026/27 venue information (PDF)",
        "url": "https://www.montpellier-rugby.com/wp-content/uploads/2026/09/Plaquette_26-27_EVENEMENTIEL_V4.pdf"
      }
    ],
    "airport": "Montpellier–Méditerranée (MPL), with shuttle buses to the city.",
    "stayAreas": [
      {
        "area": "Écusson (old town)",
        "why": "Squares, cafés and the Place de la Comédie."
      },
      {
        "area": "Port Marianne",
        "why": "Modern district with hotels and restaurants."
      }
    ],
    "hotelSearch": "Montpellier centre, France",
    "klook": "https://klook.tpx.lu/4S4i3Bjw",
    "tiqets": "https://tiqets.tpx.lu/lJyPtkVc",
  },
  {
    "slug": "stade-du-hameau",
    "name": "Stade du Hameau",
    "city": "Pau",
    "country": "France",
    "flag": "🇫🇷",
    "timeZone": "Europe/Paris",
    "intro": "Section Paloise's home, with the Pyrenees on the horizon.",
    "gettingThere": [
      "Free Idélis match-day shuttles run every 15 minutes, from two hours before to two hours after matches.",
      "Bus T2 (Monday–Saturday) stops at Pau Stades du Hameau; line D runs on Sundays.",
      "There is a large car park shared with the neighbouring stadium."
    ],
    "sources": [
      {
        "label": "Pau tourism — Stade du Hameau",
        "url": "https://en.tourismepau.com/discover/here-and-nowhere-else/meeting-and-sharing/major-stadiums-en/"
      }
    ],
    "airport": "Pau Pyrénées airport (PUF); Biarritz and Toulouse have more flights.",
    "stayAreas": [
      {
        "area": "Pau centre / Boulevard des Pyrénées",
        "why": "Mountain views, the château and the best bars."
      }
    ],
    "hotelSearch": "Pau, France",
    "klook": "https://klook.tpx.lu/OPAfIstS",
  },
  {
    "slug": "aime-giral",
    "name": "Stade Aimé-Giral",
    "city": "Perpignan",
    "country": "France",
    "flag": "🇫🇷",
    "timeZone": "Europe/Paris",
    "intro": "USAP's passionate Catalan home, just north of Perpignan's centre.",
    "gettingThere": [
      "About 2 km from the centre; Sankéo city buses run from Variétés every 15 minutes (about 6 minutes).",
      "Taxis from the station or the centre are a short ride."
    ],
    "sources": [
      {
        "label": "Sankéo — Perpignan buses",
        "url": "https://www.sankeo.com"
      }
    ],
    "airport": "Perpignan airport (PGF); Barcelona is about 2 hours away.",
    "stayAreas": [
      {
        "area": "Perpignan old town",
        "why": "Castillet, Catalan tapas bars and squares."
      }
    ],
    "hotelSearch": "Perpignan, France",
    "hotels": "https://klook.tpx.lu/pRiHtfqh",
    "tiqets": "https://tiqets.tpx.lu/se5wzeVo",
  },
  {
    "slug": "plenitude-arena",
    "name": "Plenitude Arena",
    "city": "Paris (La Défense)",
    "country": "France",
    "flag": "🇫🇷",
    "timeZone": "Europe/Paris",
    "intro": "Racing 92's covered arena at La Défense — formerly Paris La Défense Arena.",
    "gettingThere": [
      "RER A, RER E, Metro 1, tram T2 and Transilien L and U to La Défense (Grande Arche); take exit 2 (Dôme – Valmy / Arena) and follow the signs.",
      "RER A to Nanterre-Préfecture or RER E to Nanterre-La-Folie are alternatives."
    ],
    "sources": [
      {
        "label": "Plenitude Arena — getting here",
        "url": "https://www.parisladefense-arena.com/en/itinerary/"
      }
    ],
    "airport": "Paris Charles de Gaulle (CDG) and Orly (ORY), both linked to central Paris by RER.",
    "stayAreas": [
      {
        "area": "La Défense",
        "why": "Business hotels next to the arena."
      },
      {
        "area": "Central Paris (Étoile / Champs-Élysées)",
        "why": "Metro 1 and RER A run direct to La Défense."
      }
    ],
    "hotelSearch": "La Defense, Paris",
    "klook": "https://klook.tpx.lu/girpD25W",
    "tiqets": "https://tiqets.tpx.lu/qP20ZXZA",
    "knownAs": "Paris La Défense Arena"
  },
  {
    "slug": "jean-bouin",
    "name": "Stade Jean-Bouin",
    "city": "Paris",
    "country": "France",
    "flag": "🇫🇷",
    "timeZone": "Europe/Paris",
    "intro": "Stade Français' home in the 16th arrondissement, next to the Parc des Princes.",
    "gettingThere": [
      "Metro 9 to Porte de Saint-Cloud (about 5 minutes' walk) or Metro 10 to Porte d'Auteuil (about 10 minutes).",
      "Porte d'Auteuil is normally westbound only, with eastbound trains added on event days.",
      "Arrive early — the metro and walkways get busy before kick-off."
    ],
    "sources": [
      {
        "label": "RATP",
        "url": "https://www.ratp.fr/en"
      }
    ],
    "airport": "Paris Charles de Gaulle (CDG) and Orly (ORY).",
    "stayAreas": [
      {
        "area": "Auteuil / 16th arrondissement",
        "why": "Quiet and close to the stadium."
      },
      {
        "area": "Saint-Germain / central Paris",
        "why": "Metro 9 and 10 run west to the stadium."
      }
    ],
    "hotelSearch": "Paris 16e, France",
    "klook": "https://klook.tpx.lu/girpD25W",
    "tiqets": "https://tiqets.tpx.lu/qP20ZXZA",
  },
  {
    "slug": "stade-mayol",
    "name": "Stade Mayol",
    "city": "Toulon",
    "country": "France",
    "flag": "🇫🇷",
    "timeZone": "Europe/Paris",
    "intro": "RC Toulon's iconic ground on the quayside, right by the port.",
    "gettingThere": [
      "In the city centre beside the port — about 15 minutes' walk from Toulon station.",
      "Wheelchair access is by lift."
    ],
    "sources": [
      {
        "label": "Provence-Alpes-Côte d'Azur tourism — Stade Mayol",
        "url": "https://provence-alpes-cotedazur.com/que-faire/detente-et-loisirs/toutes-les-activites-detente-et-loisirs/stade-mayol-toulon-fr-4726977/"
      }
    ],
    "airport": "Toulon-Hyères (TLN) is closest; Marseille (MRS) and Nice (NCE) have more flights.",
    "stayAreas": [
      {
        "area": "Toulon port / old town",
        "why": "Walk to the ground along the harbour."
      },
      {
        "area": "Le Mourillon",
        "why": "Beaches and seafood restaurants."
      }
    ],
    "hotelSearch": "Toulon, France",
    "hotels": "https://klook.tpx.lu/x1XqiqSj",
  },
  {
    "slug": "ernest-wallon",
    "name": "Stade Ernest-Wallon",
    "city": "Toulouse",
    "country": "France",
    "flag": "🇫🇷",
    "timeZone": "Europe/Paris",
    "intro": "Stade Toulousain's home in the north of the city — the most decorated club in Europe.",
    "gettingThere": [
      "A match-day shuttle runs from Barrière de Paris (metro B), starting two hours before kick-off.",
      "Parking around the stadium is very limited — the club recommends public transport."
    ],
    "sources": [
      {
        "label": "Stade Toulousain — getting to the stadium",
        "url": "https://www.to13.com/en/fan-zone/venir-au-stade/"
      }
    ],
    "airport": "Toulouse–Blagnac (TLS), with tram and shuttle links to the city.",
    "stayAreas": [
      {
        "area": "Capitole / centre",
        "why": "The pink-brick old town, on metro A and B."
      },
      {
        "area": "Saint-Cyprien",
        "why": "Lively bars across the Garonne."
      }
    ],
    "hotelSearch": "Toulouse Capitole, France",
    "tiqets": "https://tiqets.tpx.lu/BiqEjxRw",
    "klook": "https://klook.tpx.lu/sKCTJPTQ",
    "note": "Toulouse also play some big matches at the Stadium de Toulouse, in the city centre."
  },
  {
    "slug": "la-rabine",
    "name": "Stade de la Rabine",
    "city": "Vannes",
    "country": "France",
    "flag": "🇫🇷",
    "timeZone": "Europe/Paris",
    "intro": "RC Vannes' home by the marina in Brittany's Gulf of Morbihan.",
    "gettingThere": [
      "The stadium is on the marina, walkable from the town centre; from the station allow about 20 minutes on foot.",
      "Kicéo city bus line 2 runs to the port."
    ],
    "sources": [
      {
        "label": "Kicéo — Vannes buses",
        "url": "https://www.kiceo.fr"
      }
    ],
    "airport": "Nantes (NTE) and Rennes (RNS) airports, with trains to Vannes.",
    "stayAreas": [
      {
        "area": "Vannes old town",
        "why": "Medieval walls, half-timbered houses and crêperies."
      },
      {
        "area": "Port area",
        "why": "Next to the stadium."
      }
    ],
    "hotelSearch": "Vannes, France",
    "hotels": "https://klook.tpx.lu/Ra2JMRgy",
  },
  {
    "slug": "stade-atlantique",
    "name": "Stade Atlantique",
    "city": "Bordeaux",
    "country": "France",
    "flag": "🇫🇷",
    "timeZone": "Europe/Paris",
    "intro": "Bordeaux's big stadium in the north of the city — host of the Top 14 semi-finals and the HSBC SVNS finale.",
    "gettingThere": [
      "Tram C to Parc des Expositions (destination 'Parc des Expos – Stade'): about 15 minutes from Quinconces and 34 minutes from Saint-Jean station.",
      "Stadium shuttles have run from Tram A (Cenon Gare) and Tram B (La Cité du Vin), with park-and-ride at Parc des Expositions."
    ],
    "sources": [
      {
        "label": "Bordeaux Métropole — getting to Stade Atlantique",
        "url": "https://sedeplacer.bordeaux-metropole.fr/actualites/how-can-i-get-to-stade-atlantique-for-the-sevens-international-rugby-tournament"
      }
    ],
    "airport": "Bordeaux–Mérignac (BOD): airport tram, then Tram C — about 1h15.",
    "stayAreas": [
      {
        "area": "Centre / Quinconces",
        "why": "On Tram C, 15 minutes to the stadium."
      },
      {
        "area": "Saint-Jean",
        "why": "Main station, direct Tram C."
      }
    ],
    "hotelSearch": "Bordeaux centre, France",
    "klook": "https://klook.tpx.lu/pBCUyu1n",
    "tiqets": "https://tiqets.tpx.lu/94ixlrZQ",
    "knownAs": "Matmut Atlantique"
  },
  {
    "slug": "eden-park",
    "name": "Eden Park",
    "city": "Auckland",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "timeZone": "Pacific/Auckland",
    "intro": "New Zealand's national stadium and the Blues' home, in the inner-west suburb of Kingsland.",
    "gettingThere": [
      "Western Line train from Waitematā (Britomart) to Kingsland — about 20 minutes — then a 10-minute walk.",
      "For selected events Auckland Transport runs event buses from the city centre — check the AT events page.",
      "Trains run every 10–20 minutes; extra services run after big matches."
    ],
    "sources": [
      {
        "label": "Auckland Transport — getting to Eden Park",
        "url": "https://at.govt.nz/bus-train-ferry/events/eden-park/"
      }
    ],
    "airport": "Auckland Airport (AKL), about 30–40 minutes by road; the AirportLink bus connects with trains.",
    "stayAreas": [
      {
        "area": "Kingsland / Mount Eden",
        "why": "Walk to the ground, with cafés and bars on Dominion Road and Kingsland's main street."
      },
      {
        "area": "City centre / Viaduct",
        "why": "Harbour-side hotels and nightlife, a train ride away."
      }
    ],
    "hotelSearch": "Kingsland, Auckland",
    "klook": "https://klook.tpx.lu/y8G1pq3X",
    "tiqets": "https://tiqets.tpx.lu/W7l7TsGj",
  },
  {
    "slug": "fmg-stadium-waikato",
    "name": "FMG Stadium Waikato",
    "city": "Hamilton",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "timeZone": "Pacific/Auckland",
    "intro": "The Chiefs' home, on the edge of Hamilton's city centre.",
    "gettingThere": [
      "An easy 15–20 minute walk from the city centre.",
      "A free rugby shuttle bus has run to the stadium on match days — wave it down at official stops along the route.",
      "Regular buses towards Frankton or Waikato Hospital stop on Ulster Street, about 5 minutes' walk away."
    ],
    "sources": [
      {
        "label": "FMG Stadium Waikato — getting here",
        "url": "https://fmgstadiumwaikato.co.nz/home/getting-here"
      }
    ],
    "airport": "Hamilton Airport (HLZ) is small; most visitors fly into Auckland (AKL), about 1h30 by road.",
    "stayAreas": [
      {
        "area": "Hamilton city centre / Hood Street",
        "why": "Walk to the stadium, with the city's bars nearby."
      }
    ],
    "hotelSearch": "Hamilton, New Zealand",
    "klook": "https://klook.tpx.lu/ZABbLPGh",
    "tiqets": "https://tiqets.tpx.lu/W7l7TsGj",
    "tiqetsLabel": "Auckland attractions",
  },
  {
    "slug": "one-nz-stadium",
    "name": "One New Zealand Stadium",
    "city": "Christchurch",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "timeZone": "Pacific/Auckland",
    "intro": "The Crusaders' new roofed home in central Christchurch, opened in April 2026 — host of Super Round 2027.",
    "gettingThere": [
      "About 400–500 m from the central Bus Interchange and an 8-minute walk from The Terrace.",
      "Metro's pre-booked Event Direct shuttles run from pick-up points around the city to Latimer Square and Ara, a short walk away.",
      "There is no on-site parking and nearby roads close on event days."
    ],
    "sources": [
      {
        "label": "Metro — getting to One New Zealand Stadium",
        "url": "https://www.metroinfo.co.nz/news/unpacking-your-options-to-get-to-one-new-zealand-stadium-at-te-kaha/"
      },
      {
        "label": "Crusaders — stadium FAQs",
        "url": "https://crusaders.co.nz/latest/news/one-nz-stadium-faqs/"
      }
    ],
    "airport": "Christchurch Airport (CHC), about 20–25 minutes by road.",
    "stayAreas": [
      {
        "area": "Central city / The Terrace",
        "why": "Walk to the stadium, with riverside bars on The Terrace."
      },
      {
        "area": "Riccarton",
        "why": "Hotels and restaurants a short bus ride west."
      }
    ],
    "hotelSearch": "Christchurch central city",
    "klook": "https://klook.tpx.lu/vRmHC5AR",
    "tiqets": "https://tiqets.tpx.lu/G3ZjmQG7",
    "knownAs": "Te Kaha"
  },
  {
    "slug": "forsyth-barr",
    "name": "Forsyth Barr Stadium",
    "city": "Dunedin",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "timeZone": "Pacific/Auckland",
    "intro": "The Highlanders' roofed stadium, a walk from the Octagon in the student city.",
    "gettingThere": [
      "An easy 20-minute walk from the Octagon.",
      "Timetabled Orbus services run from the city centre to the Albany Street / Fourth Street area.",
      "Parking nearby is limited; free parking is available in the harbour area, with a walkway from Wickliffe Street."
    ],
    "sources": [
      {
        "label": "Forsyth Barr Stadium — getting here",
        "url": "https://forsythbarrstadium.co.nz/your-visit/getting-here"
      }
    ],
    "airport": "Dunedin Airport (DUD), about 30 minutes south of the city.",
    "stayAreas": [
      {
        "area": "The Octagon / city centre",
        "why": "Bars, restaurants and an easy walk to the stadium."
      }
    ],
    "hotelSearch": "Dunedin, New Zealand",
    "klook": "https://klook.tpx.lu/mWJVUQdE",
  },
  {
    "slug": "hnry-stadium",
    "name": "Hnry Stadium",
    "city": "Wellington",
    "country": "New Zealand",
    "flag": "🇳🇿",
    "timeZone": "Pacific/Auckland",
    "intro": "The Hurricanes' home on Waterloo Quay — 'the Cake Tin' — right next to Wellington's railway station.",
    "gettingThere": [
      "From Wellington Railway Station, walk the 650 m Fran Wilde Walkway — about 5–10 minutes.",
      "The bus terminal is next to the walkway entrance; all regional train services arrive at Wellington station.",
      "From the Interislander ferry, take the shuttle to the railway station and walk."
    ],
    "sources": [
      {
        "label": "Hnry Stadium — getting here",
        "url": "https://www.hnrystadium.co.nz/plan-your-visit/getting-here"
      }
    ],
    "airport": "Wellington Airport (WLG), about 20 minutes by road.",
    "stayAreas": [
      {
        "area": "Lambton Quay / CBD",
        "why": "Walk to the stadium along the quay."
      },
      {
        "area": "Courtenay Place / Cuba Street",
        "why": "Wellington's bar and restaurant heart."
      }
    ],
    "hotelSearch": "Wellington CBD, New Zealand",
    "klook": "https://klook.tpx.lu/tJlI59kl",
    "knownAs": "Sky Stadium"
  },
  {
    "slug": "gio-stadium",
    "name": "GIO Stadium Canberra",
    "city": "Canberra",
    "country": "Australia",
    "flag": "🇦🇺",
    "timeZone": "Australia/Sydney",
    "intro": "The Brumbies' home in Bruce, north-west of the city centre.",
    "gettingThere": [
      "Free chartered game-day buses (CDC Canberra) run from Gungahlin, Belconnen, Tuggeranong, Woden, Civic and Queanbeyan, dropping off at the East Gate.",
      "If you miss the shuttles, the R9 is the closest regular bus route.",
      "Allow extra time for the trip home after big matches."
    ],
    "sources": [
      {
        "label": "GIO Stadium Canberra — public transport",
        "url": "https://giostadiumcanberra.com.au/public-transport/"
      },
      {
        "label": "Transport Canberra — Brumbies home games",
        "url": "https://www.transport.act.gov.au/news/events/event-items/brumbies-and-raiders-home-games-at-gio-stadium"
      }
    ],
    "airport": "Canberra Airport (CBR), about 20 minutes by road; Sydney is about 3 hours by road.",
    "stayAreas": [
      {
        "area": "Civic (city centre)",
        "why": "Hotels, bars and the game-day buses."
      },
      {
        "area": "Braddon",
        "why": "Canberra's café and bar strip, next to Civic."
      }
    ],
    "hotelSearch": "Civic, Canberra",
    "tiqets": "https://tiqets.tpx.lu/PI3DHTlc",
    "klook": "https://klook.tpx.lu/BEWB7iDs",
    "note": "In 2027 the Brumbies play two home matches at Manuka Oval, south of the city centre."
  },
  {
    "slug": "hbf-park",
    "name": "HBF Park",
    "city": "Perth",
    "country": "Australia",
    "flag": "🇦🇺",
    "timeZone": "Australia/Perth",
    "intro": "The Western Force's home on the edge of Perth's CBD — also the Perth Sevens venue.",
    "gettingThere": [
      "Train to Claisebrook station — a short walk. Armadale, Midland, Airport and Ellenbrook line trains stop there; East Perth station is also walkable.",
      "Event tickets usually include free Transperth travel — keep your ticket on you.",
      "Parking nearby is very limited. Address: 310 Pier Street, Perth."
    ],
    "sources": [
      {
        "label": "HBF Park — getting here",
        "url": "https://www.hbfpark.com.au/visit/getting-here"
      },
      {
        "label": "Transperth — event journey planner",
        "url": "https://www.transperth.wa.gov.au/Journey-Planner/Events"
      }
    ],
    "airport": "Perth Airport (PER). The Airport line runs to the city and stops at Claisebrook.",
    "stayAreas": [
      {
        "area": "Perth CBD",
        "why": "One train stop or a 20-minute walk to the stadium."
      },
      {
        "area": "Northbridge",
        "why": "Bars and food, walking distance to the ground."
      }
    ],
    "hotelSearch": "East Perth, Perth, Australia",
    "klook": "https://klook.tpx.lu/to0ltkNw",
    "tiqets": "https://tiqets.tpx.lu/1vvPMdez",
    "knownAs": "Perth Rectangular Stadium"
  },
  {
    "slug": "hfc-bank-stadium",
    "name": "HFC Bank Stadium",
    "city": "Suva",
    "country": "Fiji",
    "flag": "🇫🇯",
    "timeZone": "Pacific/Fiji",
    "intro": "Fiji's national stadium in Suva — one of three Fijian Drua home venues, with Churchill Park (Lautoka) and Govind Park (Ba).",
    "gettingThere": [
      "The stadium is in Laucala Bay, east of Suva's centre — taxis are plentiful and cheap.",
      "Lautoka and Ba matches are on the west of Viti Levu, close to Nadi International Airport.",
      "Check the Drua's announcements for match-day transport and gate times."
    ],
    "sources": [
      {
        "label": "Fijian Drua",
        "url": "https://drua.rugby"
      }
    ],
    "airport": "Nadi International (NAN) is Fiji's main airport (best for Lautoka and Ba); Nausori (SUV) serves Suva.",
    "stayAreas": [
      {
        "area": "Suva city / waterfront",
        "why": "Hotels near the stadium and the market."
      },
      {
        "area": "Nadi / Denarau",
        "why": "Resort hotels close to Lautoka and Ba matches."
      }
    ],
    "hotelSearch": "Suva, Fiji",
    "klook": "https://klook.tpx.lu/yBdYVxRN",
    "knownAs": "National Stadium",
    "note": "2027 Drua home matches are split between Suva, Lautoka (Churchill Park) and Ba (Govind Park) — check each fixture."
  },
  {
    "slug": "mcg",
    "name": "Melbourne Cricket Ground",
    "knownAs": "The MCG",
    "city": "Melbourne",
    "country": "Australia",
    "flag": "🇦🇺",
    "timeZone": "Australia/Melbourne",
    "intro": "Australia's biggest stadium, in Yarra Park beside the city centre — host of the 2027 Bledisloe Cup Test.",
    "gettingThere": [
      "Train to Jolimont (Hurstbridge or Mernda lines from the City Loop) — about 5 minutes' walk through Yarra Park.",
      "Richmond station is about 850 m away, walking via Punt Road Oval.",
      "Trams 48 and 75 stop at Jolimont; tram 70 runs along Flinders Street past Melbourne Park, with a footbridge to the MCG."
    ],
    "sources": [
      {
        "label": "MCG — getting to the 'G",
        "url": "https://www.mcg.org.au/plan-a-visit/get-to-the-mcg"
      },
      {
        "label": "PTV — getting to and from the MCG",
        "url": "https://ptv.vic.gov.au/more/lets-go-to-the-footy/your-guide-getting-to-and-from-the-g"
      }
    ],
    "airport": "Melbourne Airport (MEL): SkyBus to Southern Cross station, about 30 minutes.",
    "stayAreas": [
      {
        "area": "Melbourne CBD",
        "why": "Walk or tram to the MCG, with laneway bars and restaurants."
      },
      {
        "area": "Richmond",
        "why": "Pubs on Swan Street, a walk from the ground."
      },
      {
        "area": "Southbank",
        "why": "Riverside hotels, a short walk away."
      }
    ],
    "hotelSearch": "Melbourne CBD, Australia",
    "klook": "https://klook.tpx.lu/nX2W07Uk",
    "tiqets": "https://tiqets.tpx.lu/3KCkRfxe",
  },
  {
    "slug": "toyota-stadium-bloemfontein",
    "name": "Toyota Stadium",
    "city": "Bloemfontein",
    "country": "South Africa",
    "flag": "🇿🇦",
    "timeZone": "Africa/Johannesburg",
    "intro": "The Cheetahs' home on Kings Way, Bloemfontein — a 2010 World Cup venue.",
    "gettingThere": [
      "Spectator entrance is from Att Horak Avenue; roads around the stadium close on big match days.",
      "Toyota drivers with a match ticket have been offered free parking inside the stadium; park-and-ride has run for Springbok Tests.",
      "Use secure parking with guards and keep valuables out of sight."
    ],
    "sources": [
      {
        "label": "Toyota Cheetahs — stadium",
        "url": "https://fscheetahs.co.za/stadium-facts"
      }
    ],
    "airport": "Bram Fischer International (BFN), about 15 minutes by road.",
    "stayAreas": [
      {
        "area": "Westdene / Brandwag",
        "why": "Restaurants and guesthouses close to the stadium."
      },
      {
        "area": "Waterfront area",
        "why": "Hotels and shopping near the Loch Logan Waterfront."
      }
    ],
    "hotelSearch": "Bloemfontein, South Africa",
    "hotels": "https://klook.tpx.lu/oMPxOZms",
    "knownAs": "Free State Stadium"
  },
  {
    "slug": "noevir-stadium-kobe",
    "name": "Noevir Stadium Kobe",
    "city": "Kobe",
    "country": "Japan",
    "flag": "🇯🇵",
    "timeZone": "Asia/Tokyo",
    "intro": "The Kobelco Kobe Steelers' roofed home by the harbour — a 2019 World Cup venue.",
    "gettingThere": [
      "Kobe Subway Kaigan Line from Sannomiya-Hanadokeimae to Misaki-koen (about 10 minutes), then a 5-minute walk.",
      "Wadamisaki station (one stop earlier) is about 6 minutes' walk.",
      "JR Hyogo station is also walkable and can be quieter after the match."
    ],
    "sources": [
      {
        "label": "Kobe City — Misaki Park Stadium access",
        "url": "https://www.rugbyworldcup.com/news/439508"
      }
    ],
    "airport": "Kobe Airport (UKB) for domestic flights; Kansai International (KIX) by ferry or train.",
    "stayAreas": [
      {
        "area": "Sannomiya",
        "why": "Kobe's centre, 10 minutes by subway."
      },
      {
        "area": "Harborland",
        "why": "Waterfront hotels close to the stadium."
      }
    ],
    "hotelSearch": "Sannomiya, Kobe",
    "klook": "https://klook.tpx.lu/e6KJRWzS",
    "tiqets": "https://tiqets.tpx.lu/ug94AOWn",
    "knownAs": "Misaki Park Stadium"
  },
  {
    "slug": "national-stadium-tokyo",
    "name": "Japan National Stadium",
    "city": "Tokyo",
    "country": "Japan",
    "flag": "🇯🇵",
    "timeZone": "Asia/Tokyo",
    "intro": "The Tokyo 2020 Olympic Stadium — host of Urayasu D-Rocks' League One matches in 2027.",
    "gettingThere": [
      "Toei Oedo Line to Kokuritsu-Kyogijo (exit A2) — about a minute's walk.",
      "JR Chuo-Sobu Line to Sendagaya or Shinanomachi — about 5 minutes.",
      "Tokyo Metro Ginza Line to Gaiemmae — about 10–15 minutes."
    ],
    "sources": [
      {
        "label": "Japan Sport Council — access",
        "url": "https://www.jpnsport.go.jp/corp/english/about/tabid/398/Default.aspx"
      }
    ],
    "airport": "Tokyo Haneda (HND) and Narita (NRT).",
    "stayAreas": [
      {
        "area": "Shinjuku",
        "why": "Huge choice of hotels, a short train ride away."
      },
      {
        "area": "Shibuya / Harajuku",
        "why": "Close to the stadium and Tokyo's nightlife."
      }
    ],
    "hotelSearch": "Shinjuku, Tokyo",
    "klook": "https://klook.tpx.lu/sO7KcJ7r",
    "tiqets": "https://tiqets.tpx.lu/x3CVxytw",
    "knownAs": "MUFG Stadium"
  },
  {
    "slug": "kumagaya-rugby-stadium",
    "name": "Kumagaya Rugby Stadium",
    "city": "Kumagaya (Saitama)",
    "country": "Japan",
    "flag": "🇯🇵",
    "timeZone": "Asia/Tokyo",
    "intro": "Saitama Wild Knights' home in Kumagaya, north of Tokyo — a 2019 World Cup venue.",
    "gettingThere": [
      "The stadium is 3–4 km from Kumagaya station (about 50 minutes on foot).",
      "Match-day shuttle buses have run from Kumagaya station; local buses leave from the north exit towards the sports park.",
      "Kumagaya is about 40 minutes from Tokyo by Shinkansen."
    ],
    "sources": [
      {
        "label": "Kumagaya City — rugby",
        "url": "https://www.city.kumagaya.lg.jp/kumagaya-rugby/"
      }
    ],
    "airport": "Tokyo Narita (NRT) and Haneda (HND), then train via Tokyo or Omiya.",
    "stayAreas": [
      {
        "area": "Kumagaya",
        "why": "Closest to the stadium, by the station."
      },
      {
        "area": "Omiya / Tokyo",
        "why": "More hotels, with Shinkansen links to Kumagaya."
      }
    ],
    "hotelSearch": "Kumagaya, Saitama",
    "klook": "https://klook.tpx.lu/He1QjnS8",
    "tiqets": "https://tiqets.tpx.lu/x3CVxytw",
    "tiqetsLabel": "Tokyo attractions",
  },
];

export function getVenue(slug: string) {
  return venues.find((v) => v.slug === slug);
}

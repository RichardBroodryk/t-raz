// HSBC SVNS 2026/27 — fan travel guides.
//
// Checked 7 December 2026 against official sources: World Rugby's season
// calendar, the venues' own "getting here" pages and the city transport
// operators (RTA/event organiser, MyCiTi, The Kallang, Transperth,
// TransLink, NJ Transit/PATH, MTR, AUVASA, TBM/Bordeaux Métropole).
// Match-day services change every year: each guide links to the official
// page so fans can confirm before they travel.

export type Source = { label: string; url: string };

export type SevensStop = {
  slug: string;
  city: string;
  country: string;
  flag: string;
  stadium: string;
  dates: string;
  startDate: string; // ISO, for structured data
  endDate: string;
  stage: "Series" | "World Championship";
  timeFromSouthAfrica: string;
  intro: string;
  result?: { men: string; women: string };
  gettingThere: string[];
  sources: Source[];
  airport: string;
  stayAreas: { area: string; why: string }[];
  hotelSearch: string;
  klook?: string; // city-specific Klook affiliate link (Travelpayouts)
  tiqets?: string; // city-specific Tiqets affiliate link (Travelpayouts)
  tiqetsLabel?: string; // button text when the link is for a nearby city
  note?: string;
};

export const sevensSeason = "2026/27";
export const sevensTickets: Source = {
  label: "Official tickets — svns.com",
  url: "https://www.svns.com",
};

export const sevensStops: SevensStop[] = [
  {
    slug: "dubai",
    city: "Dubai",
    country: "United Arab Emirates",
    flag: "🇦🇪",
    stadium: "The Sevens Stadium",
    dates: "28–29 November 2026",
    startDate: "2026-11-28",
    endDate: "2026-11-29",
    stage: "Series",
    timeFromSouthAfrica: "2 hours ahead of South Africa",
    intro:
      "The season opener: a three-day festival of rugby, music and fancy dress on the edge of the desert, about half an hour from Downtown Dubai.",
    result: {
      men: "Fiji beat Argentina 19–14",
      women: "New Zealand beat Japan 27–0",
    },
    gettingThere: [
      "There is no metro station at the stadium. Most fans use the free event shuttles, which have run every 15 minutes in the evening between the stadium and DMCC (JLT) Metro, Financial Centre (DIFC) Metro, Sports City and Studio City.",
      "Taxis and ride-hailing work well, but allow extra time after the last match — queues build quickly.",
      "Driving: event parking has been available at the stadium. Allow about 30 minutes from Downtown outside peak traffic.",
    ],
    sources: [
      { label: "Visit Dubai — event page", url: "https://www.visitdubai.com/en/whats-on/dubai-events-calendar/dubai-7s" },
    ],
    airport: "Dubai International (DXB). Taxis and the metro connect the airport with the shuttle stops.",
    stayAreas: [
      { area: "Dubai Marina / JLT", why: "Next to DMCC Metro, one of the shuttle stops — the easiest base for the Sevens." },
      { area: "Downtown / DIFC", why: "Close to Financial Centre Metro shuttle stop, and the classic Dubai sights." },
    ],
    hotelSearch: "Dubai Marina, Dubai",
    klook: "https://klook.tpx.lu/3vyQ4BHN",
  },
  {
    slug: "cape-town",
    city: "Cape Town",
    country: "South Africa",
    flag: "🇿🇦",
    stadium: "Cape Town Stadium",
    dates: "5–6 December 2026",
    startDate: "2026-12-05",
    endDate: "2026-12-06",
    stage: "Series",
    timeFromSouthAfrica: "Local time (SAST)",
    intro:
      "The Blitzboks' home party in Green Point, with Table Mountain over the stands and the Waterfront a short walk away.",
    result: {
      men: "Argentina beat South Africa 24–17",
      women: "New Zealand beat Australia 41–10",
    },
    gettingThere: [
      "There is no parking at the stadium. The City runs a free MyCiTi shuttle from the city centre on event days — park in town and ride in.",
      "The Fan Walk runs from the city centre along Waterkant Street, over the Buitengracht pedestrian bridge and along Somerset Road to the stadium gates.",
      "Check the last shuttle times before you go — they have finished earlier on the Sunday.",
    ],
    sources: [
      { label: "City of Cape Town — event transport", url: "https://www.capetown.gov.za/Media-and-news" },
      { label: "MyCiTi", url: "https://www.myciti.org.za" },
    ],
    airport: "Cape Town International (CPT), about 25 minutes by car to Green Point. MyCiTi route A01 runs to the city centre.",
    stayAreas: [
      { area: "Green Point / De Waterkant", why: "Walking distance to the stadium and the Fan Walk." },
      { area: "V&A Waterfront", why: "Hotels, restaurants and a walk to the stadium along the promenade side." },
      { area: "City Bowl", why: "On the Fan Walk and shuttle routes, with plenty of bars for after the matches." },
    ],
    hotelSearch: "Green Point, Cape Town",
    klook: "https://klook.tpx.lu/d8SByaBW",
    tiqets: "https://tiqets.tpx.lu/UmWnu58L",
  },
  {
    slug: "singapore",
    city: "Singapore",
    country: "Singapore",
    flag: "🇸🇬",
    stadium: "National Stadium, The Kallang",
    dates: "30–31 January 2027",
    startDate: "2027-01-30",
    endDate: "2027-01-31",
    stage: "Series",
    timeFromSouthAfrica: "6 hours ahead of South Africa",
    intro:
      "Air-conditioned seats under a retractable roof, hawker food all around and one of the easiest stadiums in the world to reach by train.",
    gettingThere: [
      "MRT: Stadium station (Circle Line, CC6) connects directly to The Kallang.",
      "Also walkable: Tanjong Rhu (Thomson–East Coast Line, TE23), Mountbatten (CC7) and Kallang (East–West Line, EW10).",
      "Buses 10, 14, 16, 70 and 196 stop nearby. Stations get busy after matches — leave a little early or linger at Kallang Wave Mall.",
    ],
    sources: [
      { label: "The Kallang — getting to the National Stadium", url: "https://www.thekallang.com.sg/en/plan-your-visit/get-to-the-kallang/national-stadium.html" },
    ],
    airport: "Singapore Changi (SIN). The MRT reaches Stadium station with one or two changes; taxis are quick and good value.",
    stayAreas: [
      { area: "Kallang / Katong", why: "Closest to the stadium, with great local food in Katong." },
      { area: "Marina Bay / City Hall", why: "On the Circle Line — a few stops to Stadium station — and the main sights." },
    ],
    hotelSearch: "Kallang, Singapore",
    klook: "https://klook.tpx.lu/xiws5W75",
    tiqets: "https://tiqets.tpx.lu/d6FQCsH8",
  },
  {
    slug: "perth",
    city: "Perth",
    country: "Australia",
    flag: "🇦🇺",
    stadium: "HBF Park",
    dates: "6–7 February 2027",
    startDate: "2027-02-06",
    endDate: "2027-02-07",
    stage: "Series",
    timeFromSouthAfrica: "6 hours ahead of South Africa",
    intro:
      "A compact rectangular ground on the edge of the CBD — summer sun, a short walk from Northbridge's bars.",
    gettingThere: [
      "Train to Claisebrook station — a short walk to the stadium. Armadale, Midland, Airport and Ellenbrook line trains stop there. East Perth station is also walkable.",
      "Event tickets usually include free Transperth travel before and after — keep your ticket on you. If you collect tickets at the venue, pay the normal fare to get there.",
      "Parking nearby is very limited. Address: 310 Pier Street, Perth.",
    ],
    sources: [
      { label: "HBF Park — getting here", url: "https://www.hbfpark.com.au/visit/getting-here" },
      { label: "Transperth — event journey planner", url: "https://www.transperth.wa.gov.au/Journey-Planner/Events" },
    ],
    airport: "Perth Airport (PER). The Airport line runs to the city and stops at Claisebrook.",
    stayAreas: [
      { area: "Perth CBD", why: "One train stop or a 20-minute walk to the stadium." },
      { area: "Northbridge", why: "Perth's bar and food quarter, walking distance to the ground." },
      { area: "East Perth", why: "Right next to the stadium, by the river." },
    ],
    hotelSearch: "East Perth, Perth, Australia",
    klook: "https://klook.tpx.lu/to0ltkNw",
  },
  {
    slug: "vancouver",
    city: "Vancouver",
    country: "Canada",
    flag: "🇨🇦",
    stadium: "BC Place",
    dates: "6–7 March 2027",
    startDate: "2027-03-06",
    endDate: "2027-03-07",
    stage: "Series",
    timeFromSouthAfrica: "10 hours behind South Africa",
    intro:
      "Downtown's covered stadium, famous for one of the loudest fancy-dress crowds on the circuit.",
    gettingThere: [
      "SkyTrain Expo Line to Stadium–Chinatown station, then about 5–6 minutes' walk up Beatty Street to the gates.",
      "Canada Line: Yaletown–Roundhouse station is about 11 minutes' walk.",
      "Buses 6, 23 and 257 stop within a few minutes' walk. Accessible drop-off is on Pacific Boulevard under Gate F.",
    ],
    sources: [
      { label: "BC Place — getting here", url: "https://bcplace.com/getting-here" },
      { label: "TransLink — BC Place", url: "https://www.translink.ca/rider-guide/destinations/bc-place" },
    ],
    airport: "Vancouver International (YVR). The Canada Line runs to Yaletown–Roundhouse in about 25 minutes.",
    stayAreas: [
      { area: "Downtown / Yaletown", why: "Walking distance to BC Place, with plenty of pubs." },
      { area: "Gastown", why: "Historic bars and restaurants, a short walk or one SkyTrain stop away." },
    ],
    hotelSearch: "Downtown Vancouver, Canada",
    klook: "https://klook.tpx.lu/e2zFxnqB",
    tiqets: "https://tiqets.tpx.lu/BxTBztpB",
  },
  {
    slug: "new-york",
    city: "New York",
    country: "USA",
    flag: "🇺🇸",
    stadium: "Sports Illustrated Stadium, Harrison NJ",
    dates: "13–14 March 2027",
    startDate: "2027-03-13",
    endDate: "2027-03-14",
    stage: "Series",
    timeFromSouthAfrica: "7 hours behind South Africa (6 hours from Sunday 14 March, when US clocks change)",
    intro:
      "Across the Hudson in Harrison, New Jersey — the former Red Bull Arena, a short PATH ride from Manhattan.",
    gettingThere: [
      "PATH train to Harrison station, a 5–10 minute walk to the stadium. From the World Trade Center, the Newark-bound PATH goes direct (about 25 minutes).",
      "From Midtown: NJ Transit from New York Penn Station to Newark Penn, then PATH one stop to Harrison — or PATH to Journal Square and change for Newark.",
      "Harrison station gets crowded after matches; walking across the bridge to Newark Penn Station is a known alternative.",
    ],
    sources: [
      { label: "NJ Transit — getting to the stadium", url: "https://www.njtransit.com/redbullarena" },
      { label: "PATH", url: "https://www.panynj.gov/path/en/index.html" },
    ],
    airport: "Newark (EWR) is closest — AirTrain to Newark Airport station, NJ Transit to Newark Penn, then PATH. JFK and LaGuardia are further.",
    stayAreas: [
      { area: "Lower Manhattan", why: "Direct PATH trains from the World Trade Center to Harrison." },
      { area: "Jersey City", why: "On the PATH line, usually cheaper than Manhattan, with skyline views." },
      { area: "Newark", why: "Closest to the stadium and the airport." },
    ],
    hotelSearch: "Jersey City, New Jersey",
    klook: "https://klook.tpx.lu/950SWrmt",
    tiqets: "https://tiqets.tpx.lu/NS9kS8vh",
  },
  {
    slug: "hong-kong",
    city: "Hong Kong",
    country: "Hong Kong China",
    flag: "🇭🇰",
    stadium: "Kai Tak Stadium, Kai Tak Sports Park",
    dates: "9–11 April 2027",
    startDate: "2027-04-09",
    endDate: "2027-04-11",
    stage: "World Championship",
    timeFromSouthAfrica: "6 hours ahead of South Africa",
    intro:
      "The most famous Sevens of all, now in its new home on the old Kai Tak airport runway — the first leg of the World Championship.",
    gettingThere: [
      "MTR Tuen Ma Line to Kai Tak or Sung Wong Toi station (Exit D), then about 10–12 minutes' walk to the stadium.",
      "Expect very large crowds — public transport is strongly recommended. Have your Octopus or contactless card ready before the gates.",
    ],
    sources: [
      { label: "MTR — Kai Tak Sports Park", url: "https://www.mtr.com.hk/en/customer/main/kaitak-sports-park-mtr.html" },
      { label: "Discover Hong Kong — Kai Tak Sports Park", url: "https://www.discoverhongkong.com/eng/explore/attractions/kai-tak-sports-park.html" },
    ],
    airport: "Hong Kong International (HKG). Airport Express to Kowloon, then a short MTR or taxi ride to Kai Tak.",
    stayAreas: [
      { area: "Tsim Sha Tsui / Kowloon", why: "Harbour views and nightlife, with quick MTR links to Kai Tak." },
      { area: "Kai Tak / Kowloon City", why: "Closest to the stadium, and Kowloon City is a food lover's district." },
      { area: "Wan Chai / Causeway Bay", why: "The traditional Sevens party base on Hong Kong Island." },
    ],
    hotelSearch: "Kowloon, Hong Kong",
    klook: "https://klook.tpx.lu/tEsYkxRc",
    tiqets: "https://tiqets.tpx.lu/fOEzkqf1",
  },
  {
    slug: "valladolid",
    city: "Valladolid",
    country: "Spain",
    flag: "🇪🇸",
    stadium: "Estadio José Zorrilla",
    dates: "21–23 May 2027",
    startDate: "2027-05-21",
    endDate: "2027-05-23",
    stage: "World Championship",
    timeFromSouthAfrica: "Same time as South Africa",
    intro:
      "Spain's rugby heartland hosts the second leg of the World Championship — tapas, Ribera del Duero wine and a city that loves the game.",
    gettingThere: [
      "City bus operator AUVASA runs extra and shuttle services to the José Zorrilla for big rugby and football matches — check its site for event routes and times.",
      "Regular city bus lines also stop near the stadium; taxis from the centre are a short ride.",
    ],
    sources: [
      { label: "AUVASA (Valladolid city buses)", url: "https://www.auvasa.es" },
    ],
    airport: "Most visitors fly into Madrid (MAD), then take the high-speed train from Madrid Chamartín to Valladolid (about 1 hour). Valladolid's own airport has few flights.",
    stayAreas: [
      { area: "Centro / Plaza Mayor", why: "Tapas bars, the old town and the bus links to the stadium." },
      { area: "Campo Grande / station area", why: "Handy for the high-speed train from Madrid." },
    ],
    hotelSearch: "Valladolid, Spain",
    klook: "https://klook.tpx.lu/ouGGQrRc",
    tiqets: "https://tiqets.tpx.lu/sr7jGDnJ",
    tiqetsLabel: "Madrid attractions",
  },
  {
    slug: "bordeaux",
    city: "Bordeaux",
    country: "France",
    flag: "🇫🇷",
    stadium: "Stade Atlantique",
    dates: "Late May 2027 (to be confirmed)",
    startDate: "2027-05-28",
    endDate: "2027-05-30",
    stage: "World Championship",
    timeFromSouthAfrica: "Same time as South Africa",
    intro:
      "The grand finale, where the World Champions are crowned — in a wine capital that hosted Rugby World Cup 2023 matches at the same stadium.",
    note: "World Rugby lists the final weekend as late May 2027; exact dates are still to be confirmed.",
    gettingThere: [
      "Tram C to the Parc des Expositions stop — check the destination reads 'Parc des Expos – Stade'. About 15 minutes from Quinconces in the centre and about 34 minutes from Bordeaux Saint-Jean station.",
      "Organisers have also run stadium shuttles from Tram A (Cenon Gare) and Tram B (La Cité du Vin), and a park-and-ride at Parc des Expositions.",
    ],
    sources: [
      { label: "Bordeaux Métropole — getting to Stade Atlantique for the Sevens", url: "https://sedeplacer.bordeaux-metropole.fr/actualites/how-can-i-get-to-stade-atlantique-for-the-sevens-international-rugby-tournament" },
      { label: "TBM — Bordeaux trams", url: "https://www.infotbm.com/en" },
    ],
    airport: "Bordeaux–Mérignac (BOD): airport tram into the city, then change for Tram C — about 1 hour 15 minutes in total. Paris to Bordeaux is about 2 hours by high-speed train.",
    stayAreas: [
      { area: "Centre / Quinconces", why: "On Tram C, 15 minutes to the stadium, with the old town on the doorstep." },
      { area: "Jardin Public area", why: "Leafy and close to the centre, on the Tram C line." },
      { area: "Saint-Jean", why: "Next to the main railway station, direct Tram C to the stadium." },
    ],
    hotelSearch: "Bordeaux centre, France",
    klook: "https://klook.tpx.lu/pBCUyu1n",
    tiqets: "https://tiqets.tpx.lu/94ixlrZQ",
  },
];

export function getSevensStop(slug: string) {
  return sevensStops.find((s) => s.slug === slug);
}

// =====================================================
// T-RAZ — WORLD CUP 2027 (AUSTRALIA) DATA
//
// Two kinds of content live here:
//  1. TOURNAMENT FACTS (dates, venues, capacities, match
//     allocations): taken from World Rugby / Rugby Australia
//     announcements — see `sources` below.
//  2. TRAVEL GUIDANCE (areas, transport, sights): stadium
//     transport checked against the official transport and
//     stadium sites (Dec 2026); city areas and sights checked
//     for closures (e.g. Reef HQ is closed until ~2029).
//     Set `verified: false` on anything newly added until
//     it has been checked — the site then shows a draft note.
//
// Rule: never add a specific restaurant, bar or hotel here
// unless it has been checked to exist and be open.
// =====================================================

export type Source = { label: string; url: string };

export const sources: Source[] = [
  {
    label: "World Rugby — seven host cities confirmed",
    url: "https://www.world.rugby/news/981084/australia-preparing-for-a-nationwide-festival-of-rugby-as-seven-host-cities-confirmed",
  },
  {
    label: "World Rugby — eight venues selected",
    url: "https://www.world.rugby/news/1019915/eight-state-of-the-art-venues-across-australia-to-host-mens-rugby-world-cup-2027",
  },
  {
    label: "World Rugby — schedule, dates and tickets",
    url: "https://www.world.rugby/news/1020949/mens-rugby-world-cup-2027-schedule-revealed-with-first-tickets-available-from-18-february",
  },
  {
    label: "Rugby Australia — stadiums locked in",
    url: "https://www.rugby.com.au/news/stadiums-locked-in-for-2027-rugby-world-cup-2026121",
  },
];

export const officialScheduleUrl =
  "https://www.rugbyworldcup.com/2027";

export const tournament = {
  name: "Rugby World Cup 2027",
  host: "Australia",
  startDate: "2027-10-01",
  endDate: "2027-11-13",
  datesLabel: "1 October – 13 November 2027",
  teams: 24,
  matches: 52,
  matchDays: 19,
  cities: 7,
  venues: 8,
  openingMatch: {
    label: "Australia v Hong Kong China",
    date: "1 October 2027",
    stadiumSlug: "perth-stadium",
  },
  final: { date: "13 November 2027", stadiumSlug: "stadium-australia" },
};

// Optional hero photo. Only use images you are allowed to use
// commercially (your own, Unsplash/Pexels licence, or CC BY / CC BY-SA
// with the credit shown). Files go in /public/photos/.
export type Photo = {
  src: string; // e.g. "/photos/perth.jpg"
  alt: string;
  credit: string; // e.g. "Photo: Jane Smith / Unsplash"
  sourceUrl?: string;
  license?: { name: string; url: string }; // required for CC BY / CC BY-SA
  modified?: string; // e.g. "cropped" — CC licences require noting changes
};

export type Venue = {
  name: string;
  kind: "Pub" | "Brewery" | "Sports bar" | "Bar" | "Food & drink precinct" | "Restaurant & bar";
  note: string;
  checkedSource: string; // where existence/location was confirmed (Dec 2026)
};

export type Stadium = {
  slug: string;
  name: string; // tournament name
  knownAs?: string; // everyday / commercial name (can change)
  citySlug: string;
  capacity: number;
  hosts: string; // match allocation, as announced
  highlights: string[];
  gettingThere: string[];
  officialTransport: Source; // official planner for match-day transport
  preMatch: Venue[]; // checked to exist; always "check hours before you go"
  photo?: Photo;
  verified: boolean; // transport details checked against official sources
};

export type City = {
  slug: string;
  name: string;
  state: string;
  timeZone: string;
  timeFromSouthAfrica: string;
  intro: string;
  stadiumSlugs: string[];
  stayAreas: { area: string; why: string }[];
  eatDrinkAreas: { area: string; why: string }[];
  sights: { name: string; why: string }[];
  dayTrips: { name: string; why: string }[];
  airport: string;
  photo?: Photo;
  verified: boolean;
};

export const stadiums: Stadium[] = [
  {
    slug: "stadium-australia",
    photo: {
      src: "/photos/stadium-australia.webp",
      alt: "Accor Stadium, Sydney",
      credit: "Photo: Adam.J.W.C. / Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Australia_Stadium.jpg",
      license: { name: "CC BY-SA 2.5", url: "https://creativecommons.org/licenses/by-sa/2.5" },
      modified: "resized and cropped",
    },
    name: "Stadium Australia",
    knownAs: "Accor Stadium",
    citySlug: "sydney",
    capacity: 82000,
    hosts: "The Final on 13 November 2027 (full match list: see the official schedule)",
    highlights: [
      "Largest venue of the tournament",
      "Hosted the 2003 Rugby World Cup final",
      "In Sydney Olympic Park, west of the city centre",
    ],
    gettingThere: [
      "Train to Olympic Park station, then a 5–10 minute walk along Olympic Boulevard",
      "On big event days, express trains run from Central via Redfern and Strathfield",
      "Many event tickets include train travel — check your ticket",
      "There is usually no parking at the stadium on major event days",
    ],
    officialTransport: {
      label: "Transport for NSW — events",
      url: "https://transportnsw.info/events",
    },
    preMatch: [
      {
        name: "The Locker Room",
        kind: "Sports bar",
        note: "Between Olympic Park station and the stadium — the obvious meeting point",
        checkedSource: "https://www.timeout.com/sydney/hotels/become-a-concert-pro-with-these-hacks-to-sydney-olympic-park",
      },
      {
        name: "The Brewery Bar + Kitchen",
        kind: "Pub",
        note: "At the Novotel, between the station and the stadium; open late on event days",
        checkedSource: "https://www.sydney.com/destinations/sydney/sydney-west/sydney-olympic-park/food-and-drink/the-brewery-bar-and-kitchen",
      },
      {
        name: "Boulevard Brasserie & Bar",
        kind: "Restaurant & bar",
        note: "Sit-down pre-match meal with views of the stadium (Novotel)",
        checkedSource: "https://sitchu.com.au/sydney/restaurants/best-restaurants-sydney-olympic-park",
      },
    ],
    verified: true,
  },
  {
    slug: "sydney-football-stadium",
    name: "Sydney Football Stadium",
    knownAs: "Allianz Stadium",
    citySlug: "sydney",
    capacity: 42500,
    hosts: "Three pool matches and two Round of 16 matches",
    highlights: [
      "Modern rectangular stadium at Moore Park, close to the city",
      "Next to the Sydney Cricket Ground and the Entertainment Quarter",
    ],
    gettingThere: [
      "Light rail (L2 or L3) from Chalmers Street at Central to the Moore Park stop, right by the stadium",
      "Or walk about 20–25 minutes (2.3 km) from Central's Devonshire Street exit",
      "Surry Hills and Paddington are walkable for pre-match food and drinks",
    ],
    officialTransport: {
      label: "Transport for NSW — getting to Moore Park",
      url: "https://transportnsw.info/travel-info/visiting-nsw/getting-to-moore-park",
    },
    preMatch: [
      {
        name: "Captain Cook Hotel",
        kind: "Pub",
        note: "Renovated corner pub with courtyard, right by Moore Park",
        checkedSource: "https://www.timeout.com/sydney/bars/the-best-pubs-near-the-scg-and-allianz-stadium",
      },
      {
        name: "The Bat & Ball Hotel",
        kind: "Pub",
        note: "A pre-game institution since 1929, on the walk from Surry Hills",
        checkedSource: "https://www.timeout.com/sydney/bars/the-best-pubs-near-the-scg-and-allianz-stadium",
      },
      {
        name: "Entertainment Quarter",
        kind: "Food & drink precinct",
        note: "Bars and restaurants next to the stadium, including Watson's with a big screen",
        checkedSource: "https://www.entertainmentquarter.com.au/where-to-go-for-a-drink-or-feed-near-the-scg-your-guide-to-pre-and-post-game-eats-at-the-entertainment-quarter",
      },
      {
        name: "Aurora Hotel",
        kind: "Pub",
        note: "Popular stop in Surry Hills on the walk from Central",
        checkedSource: "https://www.timeout.com/sydney/bars/the-best-pubs-near-the-scg-and-allianz-stadium",
      },
    ],
    photo: {
      src: "/photos/sydney-football-stadium.webp",
      alt: "Sydney Football Stadium at dusk",
      credit: "Photo: Simon_sees / Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/w/index.php?curid=138852956",
      license: { name: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0/" },
      modified: "cropped",
    },
    verified: true,
  },
  {
    slug: "perth-stadium",
    photo: {
      src: "/photos/perth-stadium.webp",
      alt: "Optus Stadium, Perth",
      credit: "Photo: Calistemon / Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Eastern_scoreboard_at_Perth_Stadium,_November_2026_01.jpg",
      license: { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0" },
      modified: "resized and cropped",
    },
    name: "Perth Stadium",
    knownAs: "Optus Stadium",
    citySlug: "perth",
    capacity: 60000,
    hosts: "The Opening Match: Australia v Hong Kong China, 1 October 2027 (full match list: see the official schedule)",
    highlights: [
      "Opening Match venue",
      "On the Burswood peninsula, across the Swan River from the city",
    ],
    gettingThere: [
      "Train to Perth Stadium station, right next to the ground",
      "Or train to East Perth and walk over the Matagarup Bridge across the Swan River",
      "There is no parking at the stadium on major event days",
    ],
    officialTransport: {
      label: "Transperth — Optus Stadium",
      url: "https://www.transperth.wa.gov.au/Journey-Planner/Optus-Stadium",
    },
    preMatch: [
      {
        name: "The Camfield",
        kind: "Pub",
        note: "Huge pub about 100 m from the stadium: several bars, big screens and a beer garden — arrive early",
        checkedSource: "https://www.visitperth.com/eat-and-drink/bars-and-pubs/venues/the-camfield",
      },
      {
        name: "Blasta Brewing",
        kind: "Brewery",
        note: "Brewery near Burswood station, a short walk to the ground",
        checkedSource: "https://www.victoriapark.wa.gov.au/gamedayplans.aspx",
      },
      {
        name: "The Globe",
        kind: "Pub",
        note: "Big CBD beer garden across the road from the station for stadium trains",
        checkedSource: "https://perthisok.com/eat-drink/the-globe-food-drink-perth-cbd",
      },
    ],
    verified: true,
  },
  {
    slug: "adelaide-oval",
    name: "Adelaide Oval",
    citySlug: "adelaide",
    capacity: 53000,
    hosts: "Returning 2003 venue (full match list: see the official schedule)",
    highlights: [
      "One of the world's most beautiful sports grounds",
      "A short walk from the city centre across the River Torrens",
    ],
    gettingThere: [
      "Train to Adelaide Railway Station on North Terrace, then about 5 minutes on foot over the Riverbank footbridge",
      "Tram to the Festival Plaza stop on King William Road, about 500 m away",
      "For many events, match tickets include free Adelaide Metro travel — check your ticket",
    ],
    officialTransport: {
      label: "Adelaide Metro — transport to Adelaide Oval",
      url: "https://adelaidemetro.com.au/plan-a-trip/transport-to-adelaide-oval",
    },
    preMatch: [
      {
        name: "Home Ground",
        kind: "Bar",
        note: "On the riverbank, a short stroll over the footbridge to the Oval",
        checkedSource: "https://www.indailysa.com.au/citymag/food-drink/2026/04/09/a-foodies-guide-to-gather-round",
      },
      {
        name: "The Guardsman",
        kind: "Sports bar",
        note: "Next to Adelaide Railway Station on North Terrace, with plenty of screens",
        checkedSource: "https://www.experienceadelaide.com.au/blog/help-me-find-a-post-footy-pub/",
      },
      {
        name: "Cathedral Hotel",
        kind: "Pub",
        note: "Heritage pub in North Adelaide with a terrace near the Oval",
        checkedSource: "https://www.timeout.com/adelaide/bars/adelaides-best-pubs",
      },
    ],
    photo: {
      src: "/photos/adelaide-oval.webp",
      alt: "Wallabies v Springboks rugby test at Adelaide Oval",
      credit: "Photo: WolfishJT / Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/w/index.php?curid=122678277",
      license: { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
      modified: "cropped",
    },
    verified: true,
  },
  {
    slug: "docklands-stadium",
    name: "Docklands Stadium",
    knownAs: "Marvel Stadium",
    citySlug: "melbourne",
    capacity: 53000,
    hosts: "Every match played with the roof closed (full match list: see the official schedule)",
    highlights: [
      "The only tournament venue with a roof",
      "On the western edge of the city centre",
    ],
    gettingThere: [
      "Train to Southern Cross station, then about 4 minutes on foot over the Bourke Street pedestrian bridge",
      "Trams stop beside the stadium on Bourke Street and Harbour Esplanade",
      "The city's Free Tram Zone covers the city centre; touch on with myki if your trip starts or ends outside it",
    ],
    officialTransport: {
      label: "Marvel Stadium — getting here",
      url: "https://marvelstadium.com.au/getting-here/",
    },
    preMatch: [
      {
        name: "Moon Dog Doglands",
        kind: "Food & drink precinct",
        note: "Outside Gate 7 — open on Marvel Stadium event days only",
        checkedSource: "https://whatson.melbourne.vic.gov.au/eat-and-drink/moon-dog-doglands",
      },
      {
        name: "Quarterhouse",
        kind: "Pub",
        note: "Three-level pub opposite Southern Cross station, with screens and a rooftop",
        checkedSource: "https://concreteplayground.com/australia/food-drink/now-open-quarterhouse-southern-cross-station",
      },
    ],
    photo: {
      src: "/photos/docklands-stadium.webp",
      alt: "Aerial view of Docklands Stadium, Melbourne",
      credit: "Photo: Bob Tan / Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/w/index.php?curid=77126627",
      license: { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
      modified: "cropped",
    },
    verified: true,
  },
  {
    slug: "brisbane-stadium",
    name: "Brisbane Stadium",
    knownAs: "Suncorp Stadium",
    citySlug: "brisbane",
    capacity: 52500,
    hosts: "Returning 2003 venue (full match list: see the official schedule)",
    highlights: [
      "Famous rectangular ground at Lang Park, Milton",
      "Caxton Street nearby is a classic pre-match strip",
    ],
    gettingThere: [
      "Train to Milton station, about 700 m from the stadium",
      "Or walk 10–15 minutes from Roma Street station along Caxton Street",
      "For many events, match tickets include free train and bus travel — check your ticket",
    ],
    officialTransport: {
      label: "Suncorp Stadium — public transport",
      url: "https://suncorpstadium.com.au/plan-your-visit/getting-here/public-transport",
    },
    preMatch: [
      {
        name: "The Caxton Hotel",
        kind: "Pub",
        note: "Dating to 1864 and the unofficial home of big-match nights — a short walk to the stadium",
        checkedSource: "https://www.indailyqld.com.au/theweekendedition-brisbane/best-of/2026/06/16/brisbanes-best-sports-bars",
      },
      {
        name: "Caxton Street Brewing Co.",
        kind: "Brewery",
        note: "Brewery in Petrie Terrace, about 10 minutes' walk from the stadium",
        checkedSource: "https://visit.brisbane.qld.au/inspiration/pre-and-post-game-at-suncorp-stadium",
      },
      {
        name: "Brewski",
        kind: "Bar",
        note: "Craft beer bar on Caxton Street",
        checkedSource: "https://craftypint.com/bar/406/Brewski",
      },
    ],
    photo: {
      src: "/photos/brisbane-stadium.webp",
      alt: "Rugby match under lights at Brisbane Stadium",
      credit: "Photo: MarioBayo / Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/w/index.php?curid=147781733",
      license: { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
      modified: "cropped",
    },
    verified: true,
  },
  {
    slug: "newcastle-stadium",
    photo: {
      src: "/photos/newcastle-stadium.webp",
      alt: "McDonald Jones Stadium, Newcastle",
      credit: "Photo: Holdenman05 / Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Hunter_Stadium_Day_(cropped).JPG",
      license: { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0" },
      modified: "resized and cropped",
    },
    name: "Newcastle Stadium",
    knownAs: "McDonald Jones Stadium",
    citySlug: "newcastle",
    capacity: 30000,
    hosts: "Four pool matches — Newcastle's first Rugby World Cup",
    highlights: ["World Cup debut venue", "In Broadmeadow, west of the city centre"],
    gettingThere: [
      "Train to Broadmeadow station, then a 15–20 minute walk (about 1.5 km)",
      "For big events, free shuttle buses have run from the city centre and suburbs",
      "General parking at the stadium is often unavailable on big event days",
    ],
    officialTransport: {
      label: "Transport for NSW — events",
      url: "https://transportnsw.info/events",
    },
    preMatch: [
      {
        name: "General Roberts Hotel",
        kind: "Pub",
        note: "Big local pub close to the stadium, plenty of room for groups",
        checkedSource: "https://www.hunterhunter.com.au/newcastle/eat-drink/best-sports-bars-newcastle/",
      },
      {
        name: "Wests Leagues Club",
        kind: "Sports bar",
        note: "About a 10-minute walk; a popular gathering point for home and away fans",
        checkedSource: "https://aleagues.com.au/?p=209331",
      },
      {
        name: "Sunnyside Tavern",
        kind: "Pub",
        note: "In Broadmeadow, less than a kilometre from the stadium",
        checkedSource: "https://www.timeout.com/sydney/bars/sunnyside-tavern",
      },
      {
        name: "Grainfed Brewing Company",
        kind: "Brewery",
        note: "Craft brewery in Lambton, close to the stadium",
        checkedSource: "https://www.hunterhunter.com.au/newcastle/life-style/new-to-newcastle/",
      },
    ],
    verified: true,
  },
  {
    slug: "north-queensland-stadium",
    photo: {
      src: "/photos/north-queensland-stadium.webp",
      alt: "Queensland Country Bank Stadium, Townsville",
      credit: "Photo: Greditdesu / Wikimedia Commons",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Queensland_Country_Bank_Stadium_on_a_non_game_day.jpg",
      license: { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0" },
      modified: "resized and cropped",
    },
    name: "North Queensland Stadium",
    knownAs: "Queensland Country Bank Stadium",
    citySlug: "townsville",
    capacity: 25000,
    hosts: "Four pool matches — Townsville's first Rugby World Cup",
    highlights: [
      "Opened in 2020; roof design inspired by the pandanus plant",
      "Right on the edge of the city centre, by Ross Creek",
    ],
    gettingThere: [
      "Walk about 1.1 km (around 13 minutes) from the city centre, over Lowths Bridge to Gate A",
      "There is no public parking at the stadium — park in the city and walk",
      "Shuttles have run from Lou Lister Park on event days",
    ],
    officialTransport: {
      label: "Queensland Country Bank Stadium — getting here",
      url: "https://queenslandcountrybankstadium.com.au/plan-your-visit/getting-here",
    },
    preMatch: [
      {
        name: "The TapHouse Townsville",
        kind: "Bar",
        note: "Award-winning craft beer bar on Flinders Street, a short walk to the stadium",
        checkedSource: "https://www.queensland.com/sg/en/things-to-do/food-and-drink/p-64e1ffe18344c93404789642-the-taphouse-townsville",
      },
      {
        name: "Molly Malone's",
        kind: "Pub",
        note: "Irish pub in the city centre with live music on weekends",
        checkedSource: "https://www.theurbanlist.com/townsville/a-list/best-townsville-pubs",
      },
      {
        name: "The Commonwealth Hotel",
        kind: "Pub",
        note: "Pub close to the stadium",
        checkedSource: "https://www.queensland.com/sg/en/things-to-do/food-and-drink/p-64e1ffe18344c93404789642-the-taphouse-townsville",
      },
    ],
    verified: true,
  },
];

export const cities: City[] = [
  {
    slug: "sydney",
    name: "Sydney",
    state: "New South Wales",
    timeZone: "AEDT (UTC+11) from 3 October 2027",
    timeFromSouthAfrica: "+9 hours (+8 before 3 October)",
    intro:
      "Host of the Final and two venues. Harbour, beaches and the biggest rugby crowd of the tournament.",
    stadiumSlugs: ["stadium-australia", "sydney-football-stadium"],
    stayAreas: [
      { area: "City centre / Circular Quay", why: "Best for sightseeing and trains to Olympic Park" },
      { area: "Surry Hills", why: "Walkable to the Sydney Football Stadium, full of bars and cafés" },
      { area: "Parramatta", why: "Closer to Stadium Australia and usually cheaper" },
    ],
    eatDrinkAreas: [
      { area: "The Rocks", why: "Historic pubs by the harbour" },
      { area: "Surry Hills & Paddington", why: "Pre- and post-match for Moore Park games" },
      { area: "Darling Harbour", why: "Big waterfront venues that show the matches" },
    ],
    sights: [
      { name: "Sydney Opera House & Harbour Bridge", why: "The classic first-day walk" },
      { name: "Bondi to Coogee coastal walk", why: "Cliffs, beaches and ocean pools" },
      { name: "Manly ferry", why: "The cheapest harbour cruise there is" },
    ],
    dayTrips: [{ name: "Blue Mountains", why: "About two hours west by train" }],
    airport: "Sydney Airport (SYD), about 15 minutes by train to Central",
    photo: { src: "/photos/sydney.webp", alt: "Sydney Opera House and Harbour Bridge", credit: "Photo: Caleb / Unsplash" },
    verified: true,
  },
  {
    slug: "perth",
    name: "Perth",
    state: "Western Australia",
    timeZone: "AWST (UTC+8, no daylight saving)",
    timeFromSouthAfrica: "+6 hours",
    intro:
      "Where it all kicks off: the Opening Match on 1 October. Australia's closest major city to South Africa.",
    stadiumSlugs: ["perth-stadium"],
    stayAreas: [
      { area: "City centre / East Perth", why: "Walk to the stadium over the Matagarup Bridge" },
      { area: "Northbridge", why: "Nightlife on the doorstep" },
      { area: "Fremantle", why: "Port-town character, train link to the city" },
    ],
    eatDrinkAreas: [
      { area: "Northbridge", why: "Perth's main bar and restaurant district" },
      { area: "Elizabeth Quay & the city", why: "Waterfront spots close to the stadium walk" },
      { area: "Fremantle", why: "Breweries, markets and fish and chips" },
    ],
    sights: [
      { name: "Kings Park", why: "City views and botanic gardens" },
      { name: "Cottesloe Beach", why: "Indian Ocean sunsets" },
    ],
    dayTrips: [
      { name: "Rottnest Island", why: "Ferry from Fremantle or Perth; home of the quokka" },
      { name: "Swan Valley", why: "Wineries and breweries 30 minutes from the city" },
    ],
    airport: "Perth Airport (PER), linked to the city by train",
    photo: { src: "/photos/perth.webp", alt: "Perth city skyline across the Swan River", credit: "Photo: Steve Doig / Unsplash" },
    verified: true,
  },
  {
    slug: "melbourne",
    name: "Melbourne",
    state: "Victoria",
    timeZone: "AEDT (UTC+11) from 3 October 2027",
    timeFromSouthAfrica: "+9 hours (+8 before 3 October)",
    intro:
      "Australia's sports capital. Every match is played under the closed roof of Docklands Stadium.",
    stadiumSlugs: ["docklands-stadium"],
    stayAreas: [
      { area: "City centre (CBD)", why: "Free trams, walk to the stadium" },
      { area: "Southbank", why: "Riverside, near the arts and casino precinct" },
      { area: "St Kilda", why: "Beachside, lively, tram to the city" },
    ],
    eatDrinkAreas: [
      { area: "CBD laneways", why: "Hidden bars and cafés everywhere" },
      { area: "Fitzroy & Collingwood", why: "Pubs and live music" },
      { area: "Docklands waterfront", why: "Right next to the stadium" },
    ],
    sights: [
      { name: "MCG tour & Australian Sports Museum", why: "Essential for any sports fan (closed on MCG event days)" },
      { name: "Queen Victoria Market", why: "Food, coffee and souvenirs" },
    ],
    dayTrips: [
      { name: "Great Ocean Road", why: "One of the world's great coastal drives" },
      { name: "Yarra Valley", why: "Wine country about an hour away" },
    ],
    airport: "Melbourne Airport (MEL), SkyBus to Southern Cross station",
    photo: { src: "/photos/melbourne.webp", alt: "Southbank and the Yarra River at dusk, Melbourne", credit: "Photo: Taso Katsionis / Unsplash" },
    verified: true,
  },
  {
    slug: "brisbane",
    name: "Brisbane",
    state: "Queensland",
    timeZone: "AEST (UTC+10, no daylight saving)",
    timeFromSouthAfrica: "+8 hours",
    intro:
      "Warm spring weather, a river city and one of the best rectangular stadiums in the world.",
    stadiumSlugs: ["brisbane-stadium"],
    stayAreas: [
      { area: "City centre", why: "Walk or train to the stadium" },
      { area: "South Bank", why: "Parklands, river and restaurants" },
      { area: "Paddington / Milton", why: "Closest to the stadium" },
    ],
    eatDrinkAreas: [
      { area: "Caxton Street", why: "The traditional pre-match strip by the stadium" },
      { area: "Fortitude Valley", why: "Brisbane's nightlife district" },
      { area: "Howard Smith Wharves", why: "Riverside venues under the Story Bridge" },
    ],
    sights: [
      { name: "South Bank Parklands", why: "City beach, markets and river walks" },
      { name: "Lone Pine Koala Sanctuary", why: "Hold a koala; boat trip up the river" },
    ],
    dayTrips: [
      { name: "Gold Coast", why: "Beaches about an hour south" },
      { name: "Sunshine Coast", why: "Quieter beaches and hinterland to the north" },
    ],
    airport: "Brisbane Airport (BNE), Airtrain to the city",
    photo: { src: "/photos/brisbane.webp", alt: "The Story Bridge lit up at night over the Brisbane River", credit: "Photo: Michael / Unsplash" },
    verified: true,
  },
  {
    slug: "adelaide",
    name: "Adelaide",
    state: "South Australia",
    timeZone: "ACDT (UTC+10:30) from 3 October 2027",
    timeFromSouthAfrica: "+8.5 hours (+7.5 before 3 October)",
    intro:
      "Compact, walkable and surrounded by wine country, with a stadium a stroll from the city.",
    stadiumSlugs: ["adelaide-oval"],
    stayAreas: [
      { area: "City centre", why: "Walk to Adelaide Oval" },
      { area: "North Adelaide", why: "Quiet, historic, right next to the ground" },
      { area: "Glenelg", why: "Beachside, tram to the city" },
    ],
    eatDrinkAreas: [
      { area: "Rundle Street (East End)", why: "Pubs and restaurants" },
      { area: "Peel & Leigh Street laneways", why: "Small bars" },
      { area: "Adelaide Central Market", why: "Food hall and produce" },
    ],
    sights: [
      { name: "RoofClimb Adelaide Oval", why: "Walk across the stadium roof, 50 m above the field" },
      { name: "Adelaide Botanic Garden", why: "Free and central" },
    ],
    dayTrips: [
      { name: "Barossa Valley", why: "Famous wine region about an hour away" },
      { name: "Kangaroo Island", why: "Wildlife; ferry or short flight" },
    ],
    airport: "Adelaide Airport (ADL), about 15 minutes from the city",
    photo: { src: "/photos/adelaide.webp", alt: "The River Torrens and Riverbank footbridge in Adelaide", credit: "Photo: Jasmine Lafreniere / Unsplash" },
    verified: true,
  },
  {
    slug: "newcastle",
    name: "Newcastle",
    state: "New South Wales",
    timeZone: "AEDT (UTC+11) from 3 October 2027",
    timeFromSouthAfrica: "+9 hours (+8 before 3 October)",
    intro:
      "A first-time host city: surf beaches, a lively harbour and the Hunter Valley on the doorstep.",
    stadiumSlugs: ["newcastle-stadium"],
    stayAreas: [
      { area: "City centre / Honeysuckle", why: "Harbourfront, close to the beaches" },
      { area: "Merewether & Bar Beach", why: "Beach stays" },
      { area: "Sydney (day trip)", why: "Many fans visit from Sydney, about 2.5–3 hours away by train" },
    ],
    eatDrinkAreas: [
      { area: "Darby Street", why: "Cafés, pubs and restaurants" },
      { area: "Honeysuckle", why: "Harbourside dining" },
    ],
    sights: [
      { name: "Bathers Way coastal walk", why: "Beach to beach along the coast" },
      { name: "Nobbys Beach & lighthouse", why: "Harbour entrance views" },
    ],
    dayTrips: [{ name: "Hunter Valley", why: "Australia's oldest wine region, under an hour away" }],
    airport: "Newcastle Airport (NTL); Sydney Airport by train or road",
    photo: { src: "/photos/newcastle.webp", alt: "Nobbys Beach and lighthouse, Newcastle", credit: "Photo: Dominic Suryaputra / Unsplash" },
    verified: true,
  },
  {
    slug: "townsville",
    name: "Townsville",
    state: "Queensland",
    timeZone: "AEST (UTC+10, no daylight saving)",
    timeFromSouthAfrica: "+8 hours",
    intro:
      "Tropical North Queensland and a first-time host: the Great Barrier Reef and Magnetic Island next door.",
    stadiumSlugs: ["north-queensland-stadium"],
    stayAreas: [
      { area: "City centre", why: "Walk to the stadium" },
      { area: "The Strand", why: "Beachfront promenade" },
      { area: "Magnetic Island", why: "Island stay, short ferry ride" },
    ],
    eatDrinkAreas: [
      { area: "Flinders Street", why: "Main pub and bar strip, near the stadium" },
      { area: "Palmer Street", why: "Restaurant row across Ross Creek" },
      { area: "The Strand", why: "Waterfront cafés" },
    ],
    sights: [
      { name: "Castle Hill", why: "Sunrise walk with views over the city" },
      { name: "The Strand & Rock Pool", why: "Beachfront promenade with a free, netted saltwater swimming pool" },
    ],
    dayTrips: [
      { name: "Magnetic Island", why: "Beaches and wild koalas, 20 minutes by ferry" },
      { name: "Great Barrier Reef", why: "Snorkel and dive trips" },
    ],
    airport: "Townsville Airport (TSV), about 10 minutes from the city",
    photo: { src: "/photos/townsville.webp", alt: "Palm trees along The Strand, Townsville", credit: "Photo: Steve Davidson / Unsplash" },
    verified: true,
  },
];

export const getCity = (slug: string) => cities.find((c) => c.slug === slug);
export const getStadium = (slug: string) => stadiums.find((s) => s.slug === slug);
export const stadiumsInCity = (citySlug: string) =>
  stadiums.filter((s) => s.citySlug === citySlug);

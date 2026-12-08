// Domestic and club competitions, 2026/27.
//
// Clubs and home grounds from the official URC club pages
// (stats.unitedrugby.com) and club announcements; Champions Cup clubs,
// format and dates from EPCR (epcrugby.com). Checked 8 December 2026.
// Weekly fixtures are not copied here: each hub links to the official
// fixture list, which stays up to date.

export type Club = {
  name: string;
  country: string;
  venueSlug?: string; // stadium guide in src/data/venues.ts
  ground?: string; // shown when there is no guide yet
  note?: string;
};

export const urc = {
  name: "United Rugby Championship",
  short: "URC",
  season: "2026/27",
  dates: "25 September 2026 – 19 June 2027",
  format:
    "16 clubs from Ireland, Scotland, Wales, Italy and South Africa. 18 rounds of league matches, then quarter-finals (from 28 May), semi-finals (5 June) and the Grand Final on Saturday 19 June 2027.",
  fixturesUrl: "https://www.unitedrugby.com",
  ticketsNote: "Buy through the home club's official ticket site.",
  clubs: [
    { name: "Leinster", country: "Ireland", venueSlug: "rds-arena", note: "Big matches often at the Aviva Stadium" },
    { name: "Munster", country: "Ireland", venueSlug: "thomond-park", note: "Some home matches at Virgin Media Park, Cork" },
    { name: "Ulster", country: "Ireland", venueSlug: "affidea-stadium" },
    { name: "Connacht", country: "Ireland", venueSlug: "dexcom-stadium" },
    { name: "Glasgow Warriors", country: "Scotland", venueSlug: "scotstoun" },
    { name: "Edinburgh", country: "Scotland", venueSlug: "murrayfield", note: "Hive Stadium, on the Murrayfield site" },
    { name: "Cardiff Rugby", country: "Wales", venueSlug: "cardiff-arms-park" },
    { name: "Dragons", country: "Wales", venueSlug: "rodney-parade" },
    { name: "Scarlets", country: "Wales", venueSlug: "parc-y-scarlets" },
    { name: "Ospreys", country: "Wales", venueSlug: "st-helens" },
    { name: "Benetton", country: "Italy", venueSlug: "stadio-monigo" },
    { name: "Zebre Parma", country: "Italy", venueSlug: "stadio-lanfranchi" },
    { name: "Vodacom Bulls", country: "South Africa", venueSlug: "loftus-versfeld" },
    { name: "Lions", country: "South Africa", venueSlug: "ellis-park" },
    { name: "Hollywoodbets Sharks", country: "South Africa", venueSlug: "kings-park" },
    { name: "DHL Stormers", country: "South Africa", venueSlug: "dhl-stadium" },
  ] as Club[],
};

export const championsCup = {
  name: "Investec Champions Cup",
  season: "2026/27",
  format:
    "24 clubs — eight each from the PREM, the URC and the TOP 14 — in four pools of six. Each club plays four pool matches; the top three in each pool reach the Round of 16, with the last four places going to the clubs with the most match points across all pools.",
  rounds: [
    { label: "Pool round 1", dates: "16–18 October 2026" },
    { label: "Pool round 2", dates: "11–13 December 2026" },
    { label: "Pool round 3", dates: "8–10 January 2027" },
    { label: "Pool round 4", dates: "15–17 January 2027" },
    { label: "Round of 16", dates: "2–4 April 2027" },
    { label: "Quarter-finals", dates: "9–11 April 2027" },
    { label: "Semi-finals", dates: "1–2 May 2027" },
    { label: "Final", dates: "Saturday 22 May 2027 — OL Stadium, Lyon", venueSlug: "ol-stadium" },
  ],
  challengeCupFinal: "The EPCR Challenge Cup final is at the same stadium the day before, Friday 21 May 2027.",
  fixturesUrl: "https://www.epcrugby.com/champions-cup/icc-format",
  clubs: {
    URC: [
      { name: "Glasgow Warriors", country: "Scotland", venueSlug: "scotstoun" },
      { name: "Leinster", country: "Ireland", venueSlug: "rds-arena", note: "Big matches often at the Aviva Stadium" },
      { name: "DHL Stormers", country: "South Africa", venueSlug: "dhl-stadium" },
      { name: "Vodacom Bulls", country: "South Africa", venueSlug: "loftus-versfeld" },
      { name: "Munster", country: "Ireland", venueSlug: "thomond-park" },
      { name: "Cardiff Rugby", country: "Wales", venueSlug: "cardiff-arms-park" },
      { name: "Lions", country: "South Africa", venueSlug: "ellis-park" },
      { name: "Connacht", country: "Ireland", venueSlug: "dexcom-stadium" },
    ] as Club[],
    PREM: [
      { name: "Northampton Saints", country: "England", venueSlug: "franklins-gardens" },
      { name: "Bath Rugby", country: "England" },
      { name: "Leicester Tigers", country: "England" },
      { name: "Exeter Chiefs", country: "England" },
      { name: "Saracens", country: "England" },
      { name: "Bristol Bears", country: "England" },
      { name: "Sale Sharks", country: "England" },
      { name: "Gloucester Rugby", country: "England" },
    ] as Club[],
    "TOP 14": [
      { name: "Union Bordeaux Bègles", country: "France" },
      { name: "Stade Toulousain", country: "France" },
      { name: "Montpellier Hérault Rugby", country: "France" },
      { name: "Stade Français Paris", country: "France" },
      { name: "Section Paloise", country: "France" },
      { name: "Racing 92", country: "France" },
      { name: "Stade Rochelais", country: "France" },
      { name: "ASM Clermont Auvergne", country: "France" },
    ] as Club[],
  },
};

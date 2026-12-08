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
      { name: "Bath Rugby", country: "England", venueSlug: "recreation-ground" },
      { name: "Leicester Tigers", country: "England", venueSlug: "welford-road" },
      { name: "Exeter Chiefs", country: "England", venueSlug: "sandy-park" },
      { name: "Saracens", country: "England", venueSlug: "stonex-stadium" },
      { name: "Bristol Bears", country: "England", venueSlug: "ashton-gate" },
      { name: "Sale Sharks", country: "England", venueSlug: "corpacq-stadium" },
      { name: "Gloucester Rugby", country: "England", venueSlug: "kingsholm" },
    ] as Club[],
    "TOP 14": [
      { name: "Union Bordeaux Bègles", country: "France", venueSlug: "chaban-delmas" },
      { name: "Stade Toulousain", country: "France", venueSlug: "ernest-wallon" },
      { name: "Montpellier Hérault Rugby", country: "France", venueSlug: "septeo-stadium" },
      { name: "Stade Français Paris", country: "France", venueSlug: "jean-bouin" },
      { name: "Section Paloise", country: "France", venueSlug: "stade-du-hameau" },
      { name: "Racing 92", country: "France", venueSlug: "plenitude-arena" },
      { name: "Stade Rochelais", country: "France", venueSlug: "marcel-deflandre" },
      { name: "ASM Clermont Auvergne", country: "France", venueSlug: "marcel-michelin" },
    ] as Club[],
  },
};

export const premiership = {
  name: "Gallagher PREM",
  season: "2026/27",
  dates: "25 September 2026 – 19 June 2027",
  format:
    "Ten English clubs play home and away, then the top four meet in the semi-finals (11–12 June 2027) and the final at Allianz Stadium, Twickenham, on Saturday 19 June 2027.",
  finalVenueSlug: "twickenham",
  fixturesUrl: "https://www.premiershiprugby.com",
  clubs: [
    { name: "Bath Rugby", country: "England", venueSlug: "recreation-ground" },
    { name: "Bristol Bears", country: "England", venueSlug: "ashton-gate" },
    { name: "Exeter Chiefs", country: "England", venueSlug: "sandy-park" },
    { name: "Gloucester Rugby", country: "England", venueSlug: "kingsholm" },
    { name: "Harlequins", country: "England", venueSlug: "twickenham-stoop" },
    { name: "Leicester Tigers", country: "England", venueSlug: "welford-road" },
    { name: "Newcastle Red Bulls", country: "England", venueSlug: "kingston-park" },
    { name: "Northampton Saints", country: "England", venueSlug: "franklins-gardens" },
    { name: "Sale Sharks", country: "England", venueSlug: "corpacq-stadium" },
    { name: "Saracens", country: "England", venueSlug: "stonex-stadium" },
  ] as Club[],
};

export const top14 = {
  name: "Top 14",
  season: "2026/27",
  dates: "5 September 2026 – June 2027",
  format:
    "Fourteen French clubs play 26 rounds. The top six reach the play-offs: barrages on 12–13 June, semi-finals at Stade Atlantique, Bordeaux (18–19 June) and the final at the Stade de France (26 June 2027, to be confirmed).",
  finalVenueSlug: "stade-de-france",
  semiVenueSlug: "stade-atlantique",
  fixturesUrl: "https://top14.lnr.fr",
  clubs: [
    { name: "Aviron Bayonnais", country: "France", venueSlug: "stade-jean-dauger" },
    { name: "Union Bordeaux Bègles", country: "France", venueSlug: "chaban-delmas" },
    { name: "Castres Olympique", country: "France", venueSlug: "stade-pierre-fabre" },
    { name: "ASM Clermont Auvergne", country: "France", venueSlug: "marcel-michelin" },
    { name: "Stade Rochelais", country: "France", venueSlug: "marcel-deflandre" },
    { name: "LOU Rugby", country: "France", venueSlug: "gerland" },
    { name: "Montpellier Hérault Rugby", country: "France", venueSlug: "septeo-stadium" },
    { name: "Section Paloise", country: "France", venueSlug: "stade-du-hameau" },
    { name: "USA Perpignan", country: "France", venueSlug: "aime-giral" },
    { name: "Racing 92", country: "France", venueSlug: "plenitude-arena" },
    { name: "Stade Français Paris", country: "France", venueSlug: "jean-bouin" },
    { name: "RC Toulon", country: "France", venueSlug: "stade-mayol" },
    { name: "Stade Toulousain", country: "France", venueSlug: "ernest-wallon" },
    { name: "RC Vannes", country: "France", venueSlug: "la-rabine" },
  ] as Club[],
};

export const superRugby = {
  name: "Super Rugby Pacific",
  season: "2027",
  dates: "12 February – 26 June 2027",
  format:
    "Ten teams from New Zealand, Australia and Fiji (Moana Pasifika left after 2026). Sixteen regular-season rounds, then play-offs and the Grand Final on 26 June 2027. Super Round returns to Christchurch.",
  fixturesUrl: "https://super.rugby",
  clubs: [
    { name: "Blues", country: "New Zealand", venueSlug: "eden-park" },
    { name: "Chiefs", country: "New Zealand", venueSlug: "fmg-stadium-waikato" },
    { name: "Crusaders", country: "New Zealand", venueSlug: "one-nz-stadium" },
    { name: "Highlanders", country: "New Zealand", venueSlug: "forsyth-barr" },
    { name: "Hurricanes", country: "New Zealand", venueSlug: "hnry-stadium" },
    { name: "Brumbies", country: "Australia", venueSlug: "gio-stadium", note: "Two matches at Manuka Oval" },
    { name: "Reds", country: "Australia", venueSlug: "brisbane-stadium" },
    { name: "Waratahs", country: "Australia", venueSlug: "sydney-football-stadium" },
    { name: "Western Force", country: "Australia", venueSlug: "hbf-park" },
    { name: "Fijian Drua", country: "Fiji", venueSlug: "hfc-bank-stadium", note: "Also Lautoka and Ba" },
  ] as Club[],
};

export const challengeCup = {
  name: "EPCR Challenge Cup",
  season: "2026/27",
  format:
    "18 clubs in three pools of six; each plays four pool matches. The top three in each pool plus the three best-placed clubs across all pools reach the Round of 16, joined by four clubs from the Investec Champions Cup.",
  rounds: [
    { label: "Pool rounds", dates: "16–18 Oct, 11–13 Dec 2026, 8–10 and 15–17 Jan 2027" },
    { label: "Round of 16", dates: "2–4 April 2027" },
    { label: "Quarter-finals", dates: "9–11 April 2027" },
    { label: "Semi-finals", dates: "1–2 May 2027" },
    { label: "Final", dates: "Friday 21 May 2027 — OL Stadium, Lyon", venueSlug: "ol-stadium" },
  ],
  fixturesUrl: "https://www.epcrugby.com/challenge-cup/ecc-format",
  clubs: [
    { name: "Aviron Bayonnais", country: "France", venueSlug: "stade-jean-dauger" },
    { name: "Benetton", country: "Italy", venueSlug: "stadio-monigo" },
    { name: "Black Lion", country: "Georgia", ground: "Tbilisi (Mikheil Meskhi Stadium or Avchala — check the fixture)" },
    { name: "Castres Olympique", country: "France", venueSlug: "stade-pierre-fabre" },
    { name: "Dragons", country: "Wales", venueSlug: "rodney-parade" },
    { name: "Edinburgh", country: "Scotland", venueSlug: "murrayfield", note: "Hive Stadium" },
    { name: "Harlequins", country: "England", venueSlug: "twickenham-stoop" },
    { name: "Hollywoodbets Sharks", country: "South Africa", venueSlug: "kings-park" },
    { name: "LOU Rugby", country: "France", venueSlug: "gerland" },
    { name: "Newcastle Red Bulls", country: "England", venueSlug: "kingston-park" },
    { name: "Ospreys", country: "Wales", venueSlug: "st-helens" },
    { name: "RC Toulon", country: "France", venueSlug: "stade-mayol" },
    { name: "RC Vannes", country: "France", venueSlug: "la-rabine" },
    { name: "Scarlets", country: "Wales", venueSlug: "parc-y-scarlets" },
    { name: "Toyota Cheetahs", country: "South Africa", venueSlug: "toyota-stadium-bloemfontein" },
    { name: "USA Perpignan", country: "France", venueSlug: "aime-giral" },
    { name: "Ulster", country: "Ireland", venueSlug: "affidea-stadium" },
    { name: "Zebre Parma", country: "Italy", venueSlug: "stadio-lanfranchi" },
  ] as Club[],
};

export const leagueOne = {
  name: "Japan Rugby League One",
  season: "2026/27",
  dates: "12 December 2026 – 6 June 2027",
  format:
    "Twelve Division 1 teams each play 18 regular-season matches (seven opponents twice, four once). The top six reach the play-offs, with the final on Sunday 6 June 2027. Teams use several grounds during the season — check each fixture's venue on the official site.",
  fixturesUrl: "https://league-one.jp/en/",
  clubs: [
    { name: "Kobelco Kobe Steelers", country: "Kobe, Hyogo", venueSlug: "noevir-stadium-kobe", note: "Champions" },
    { name: "Saitama Wild Knights", country: "Kumagaya, Saitama", venueSlug: "kumagaya-rugby-stadium" },
    { name: "Urayasu D-Rocks", country: "Urayasu, Chiba", venueSlug: "national-stadium-tokyo", note: "Two matches at the National Stadium" },
    { name: "Kubota Spears Funabashi Tokyo Bay", country: "Funabashi, Chiba", ground: "Chiba / Tokyo grounds" },
    { name: "Tokyo Suntory Sungoliath", country: "Tokyo", ground: "Tokyo grounds" },
    { name: "Toshiba Brave Lupus Tokyo", country: "Tokyo", ground: "Tokyo grounds" },
    { name: "Ricoh BlackRams Tokyo", country: "Tokyo", ground: "Tokyo grounds" },
    { name: "Tochigi Honda Heat", country: "Utsunomiya, Tochigi", ground: "Honda Heat Green Stadium" },
    { name: "Toyota Verblitz", country: "Toyota, Aichi", ground: "Aichi grounds" },
    { name: "Mitsubishi Sagamihara Dynaboars", country: "Sagamihara, Kanagawa", ground: "Sagamihara Gion Stadium" },
    { name: "Yokohama Canon Eagles", country: "Yokohama, Kanagawa", ground: "Kanagawa grounds" },
    { name: "Shizuoka BlueRevs", country: "Shizuoka", ground: "Shizuoka grounds" },
  ] as Club[],
};

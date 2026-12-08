// International Tests 2027 (Rugby Championship and pre-World Cup Tests).
//
// Only fixtures announced by the unions are listed: New Zealand Rugby
// (allblacks.com, 7 December 2026) and Rugby Australia (rugby.com.au).
// South Africa's and Argentina's home fixtures had not been announced
// when this was checked (8 December 2026).

export type Test = {
  comp: string;
  date: string; // ISO date (local)
  kickOff?: string; // ISO UTC, when announced
  home: string;
  away: string;
  venueSlug: string; // venue guide (src/data/venues.ts) or World Cup stadium
  note?: string;
};

export const rugbyChampionship2027 = {
  dates: "10 July – August 2027",
  intro:
    "A shortened Rugby Championship in World Cup year: New Zealand, Australia, South Africa and Argentina. The All Blacks host the Springboks twice in July.",
  tbc: "South Africa's and Argentina's home fixtures have not been announced yet — we'll add them as soon as they are.",
};

export const tests2027: Test[] = [
  { comp: "Rugby Championship", date: "2027-07-10", kickOff: "2027-07-10T07:10:00Z", home: "New Zealand", away: "South Africa", venueSlug: "eden-park" },
  { comp: "Rugby Championship", date: "2027-07-10", home: "Australia", away: "Argentina", venueSlug: "sydney-football-stadium" },
  { comp: "Rugby Championship", date: "2027-07-17", kickOff: "2027-07-17T07:10:00Z", home: "New Zealand", away: "South Africa", venueSlug: "one-nz-stadium" },
  { comp: "Rugby Championship", date: "2027-07-17", home: "Australia", away: "Argentina", venueSlug: "north-queensland-stadium" },
  { comp: "Rugby Championship · Bledisloe Cup", date: "2027-07-31", home: "Australia", away: "New Zealand", venueSlug: "mcg" },
  { comp: "Rugby Championship · Bledisloe Cup", date: "2027-08-07", kickOff: "2027-08-07T07:10:00Z", home: "New Zealand", away: "Australia", venueSlug: "eden-park" },
  { comp: "Pre-World Cup Test", date: "2027-09-17", kickOff: "2027-09-17T07:10:00Z", home: "New Zealand", away: "Scotland", venueSlug: "forsyth-barr" },
  { comp: "Pre-World Cup Test", date: "2027-09-18", home: "Australia", away: "Ireland", venueSlug: "gio-stadium" },
];

// Guinness Six Nations 2027 — men's and women's fixtures.
//
// Dates and kick-off times from the official fixtures on
// sixnationsrugby.com (checked 8 December 2026), stored in UTC.
// Women's venues as announced by Six Nations Rugby and the unions;
// where a union has not announced a venue yet, venueSlug is empty and
// venueNote says what is known.

export type Fixture = {
  round: number;
  kickOff: string; // ISO, UTC
  home: string;
  away: string;
  venueSlug?: string; // a guide in src/data/venues.ts
  venueNote?: string; // shown when there is no guide (or as extra detail)
};

export const sixNationsOfficial = {
  fixtures: "https://www.sixnationsrugby.com/en/m6n/fixtures",
  womenFixtures: "https://www.sixnationsrugby.com/en/w6n/fixtures",
  tickets: "https://www.sixnationsrugby.com",
};

export const menDates = "5 February – 13 March 2027";
export const womenDates = "10 April – 15 May 2027";

export const menFixtures: Fixture[] = [
  { round: 1, kickOff: "2027-02-05T20:10:00Z", home: "Ireland", away: "England", venueSlug: "aviva-stadium" },
  { round: 1, kickOff: "2027-02-06T14:10:00Z", home: "Scotland", away: "Italy", venueSlug: "murrayfield" },
  { round: 1, kickOff: "2027-02-06T16:40:00Z", home: "France", away: "Wales", venueSlug: "stade-de-france" },
  { round: 2, kickOff: "2027-02-13T14:10:00Z", home: "Italy", away: "Ireland", venueSlug: "stadio-olimpico" },
  { round: 2, kickOff: "2027-02-13T16:40:00Z", home: "Scotland", away: "Wales", venueSlug: "murrayfield" },
  { round: 2, kickOff: "2027-02-14T15:10:00Z", home: "England", away: "France", venueSlug: "twickenham" },
  { round: 3, kickOff: "2027-02-20T14:10:00Z", home: "Wales", away: "Ireland", venueSlug: "principality-stadium" },
  { round: 3, kickOff: "2027-02-20T16:40:00Z", home: "England", away: "Italy", venueSlug: "twickenham" },
  { round: 3, kickOff: "2027-02-21T15:10:00Z", home: "France", away: "Scotland", venueSlug: "stade-de-france" },
  { round: 4, kickOff: "2027-03-05T20:10:00Z", home: "Scotland", away: "Ireland", venueSlug: "murrayfield" },
  { round: 4, kickOff: "2027-03-06T14:10:00Z", home: "Italy", away: "France", venueSlug: "stadio-olimpico" },
  { round: 4, kickOff: "2027-03-06T16:40:00Z", home: "Wales", away: "England", venueSlug: "principality-stadium" },
  { round: 5, kickOff: "2027-03-13T14:10:00Z", home: "Italy", away: "Wales", venueSlug: "stadio-olimpico" },
  { round: 5, kickOff: "2027-03-13T16:40:00Z", home: "England", away: "Scotland", venueSlug: "twickenham" },
  { round: 5, kickOff: "2027-03-13T20:10:00Z", home: "Ireland", away: "France", venueSlug: "aviva-stadium" },
];

const PARMA = "Parma (Italy's women's home venue)";
const TBC = "Venue to be confirmed";

export const womenFixtures: Fixture[] = [
  { round: 1, kickOff: "2027-04-10T11:30:00Z", home: "Italy", away: "France", venueNote: PARMA },
  { round: 1, kickOff: "2027-04-10T13:45:00Z", home: "Wales", away: "England", venueNote: TBC },
  { round: 1, kickOff: "2027-04-10T16:00:00Z", home: "Scotland", away: "Ireland", venueSlug: "murrayfield" },
  { round: 2, kickOff: "2027-04-17T11:15:00Z", home: "Italy", away: "Wales", venueNote: PARMA },
  { round: 2, kickOff: "2027-04-17T13:30:00Z", home: "Ireland", away: "France", venueSlug: "dexcom-stadium" },
  { round: 2, kickOff: "2027-04-17T15:45:00Z", home: "England", away: "Scotland", venueSlug: "stadium-of-light" },
  { round: 3, kickOff: "2027-04-24T11:30:00Z", home: "Wales", away: "Ireland", venueNote: TBC },
  { round: 3, kickOff: "2027-04-24T13:45:00Z", home: "France", away: "Scotland", venueNote: TBC },
  { round: 3, kickOff: "2027-04-24T16:00:00Z", home: "England", away: "Italy", venueSlug: "franklins-gardens" },
  { round: 4, kickOff: "2027-05-08T11:30:00Z", home: "France", away: "Wales", venueNote: TBC },
  { round: 4, kickOff: "2027-05-08T13:45:00Z", home: "Ireland", away: "England", venueSlug: "aviva-stadium" },
  { round: 4, kickOff: "2027-05-08T16:00:00Z", home: "Scotland", away: "Italy", venueSlug: "murrayfield", venueNote: "Hive Stadium, at Murrayfield" },
  { round: 5, kickOff: "2027-05-15T11:15:00Z", home: "Italy", away: "Ireland", venueNote: PARMA },
  { round: 5, kickOff: "2027-05-15T13:30:00Z", home: "Scotland", away: "Wales", venueSlug: "murrayfield", venueNote: "Hive Stadium, at Murrayfield" },
  { round: 5, kickOff: "2027-05-15T15:45:00Z", home: "England", away: "France", venueSlug: "twickenham" },
];

const fmt = (iso: string, timeZone: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone, ...opts }).format(new Date(iso));

export function matchDay(iso: string, timeZone: string) {
  return fmt(iso, timeZone, { weekday: "short", day: "numeric", month: "short" });
}
export function localTime(iso: string, timeZone: string) {
  return fmt(iso, timeZone, { hour: "2-digit", minute: "2-digit", hour12: false });
}
export function saTime(iso: string) {
  return fmt(iso, "Africa/Johannesburg", { hour: "2-digit", minute: "2-digit", hour12: false });
}

// Time zone for fixtures without a venue guide (by home nation).
export const homeTimeZone: Record<string, string> = {
  Ireland: "Europe/Dublin",
  Scotland: "Europe/London",
  England: "Europe/London",
  Wales: "Europe/London",
  France: "Europe/Paris",
  Italy: "Europe/Rome",
};

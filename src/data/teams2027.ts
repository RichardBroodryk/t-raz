// =====================================================
// T-RAZ — WORLD CUP 2027 TEAMS & ROUTES
//
// Pools: official draw, Sydney, 3 December 2025.
// Every team's route is BUILT from fixtures2027.ts (checked
// against World Rugby's official schedule), so all 24 teams
// stay correct automatically if fixtures are updated.
// =====================================================

import type { Source } from "./worldCup2027";
import { getStadium, getCity } from "./worldCup2027";
import {
  poolMatches,
  roundOf16,
  quarterFinals,
  type PoolMatch,
  type KnockoutMatch,
} from "./fixtures2027";

export const pools: Record<string, string[]> = {
  A: ["New Zealand", "Australia", "Chile", "Hong Kong China"],
  B: ["South Africa", "Italy", "Georgia", "Romania"],
  C: ["Argentina", "Fiji", "Spain", "Canada"],
  D: ["Ireland", "Scotland", "Uruguay", "Portugal"],
  E: ["France", "Japan", "USA", "Samoa"],
  F: ["England", "Wales", "Tonga", "Zimbabwe"],
};

export const poolSource: Source = {
  label: "Rugby World Cup — pools confirmed",
  url: "https://www.rugbyworldcup.com/2027/en/news/1019390/pools-confirmed-for-mens-rugby-world-cup-2027-in-australia",
};

type TeamInfo = {
  name: string;
  nickname?: string; // used as "Follow the <nickname>"
  timeZone: string; // IANA zone used for "home" kick-off times
  homeTimeLabel: string;
};

export const teamInfo: TeamInfo[] = [
  { name: "New Zealand", nickname: "All Blacks", timeZone: "Pacific/Auckland", homeTimeLabel: "NZ time" },
  { name: "Australia", nickname: "Wallabies", timeZone: "Australia/Sydney", homeTimeLabel: "Sydney time" },
  { name: "Chile", nickname: "Cóndores", timeZone: "America/Santiago", homeTimeLabel: "Chile time" },
  { name: "Hong Kong China", timeZone: "Asia/Hong_Kong", homeTimeLabel: "Hong Kong time" },
  { name: "South Africa", nickname: "Springboks", timeZone: "Africa/Johannesburg", homeTimeLabel: "SA time" },
  { name: "Italy", nickname: "Azzurri", timeZone: "Europe/Rome", homeTimeLabel: "Italy time" },
  { name: "Georgia", nickname: "Lelos", timeZone: "Asia/Tbilisi", homeTimeLabel: "Georgia time" },
  { name: "Romania", nickname: "Oaks", timeZone: "Europe/Bucharest", homeTimeLabel: "Romania time" },
  { name: "Argentina", nickname: "Pumas", timeZone: "America/Argentina/Buenos_Aires", homeTimeLabel: "Argentina time" },
  { name: "Fiji", nickname: "Flying Fijians", timeZone: "Pacific/Fiji", homeTimeLabel: "Fiji time" },
  { name: "Spain", nickname: "Leones", timeZone: "Europe/Madrid", homeTimeLabel: "Spain time" },
  { name: "Canada", timeZone: "America/Toronto", homeTimeLabel: "Toronto time" },
  { name: "Ireland", timeZone: "Europe/Dublin", homeTimeLabel: "Irish time" },
  { name: "Scotland", timeZone: "Europe/London", homeTimeLabel: "UK time" },
  { name: "Uruguay", nickname: "Teros", timeZone: "America/Montevideo", homeTimeLabel: "Uruguay time" },
  { name: "Portugal", nickname: "Lobos", timeZone: "Europe/Lisbon", homeTimeLabel: "Portugal time" },
  { name: "France", nickname: "Les Bleus", timeZone: "Europe/Paris", homeTimeLabel: "France time" },
  { name: "Japan", nickname: "Brave Blossoms", timeZone: "Asia/Tokyo", homeTimeLabel: "Japan time" },
  { name: "USA", nickname: "Eagles", timeZone: "America/New_York", homeTimeLabel: "New York time" },
  { name: "Samoa", nickname: "Manu Samoa", timeZone: "Pacific/Apia", homeTimeLabel: "Samoa time" },
  { name: "England", timeZone: "Europe/London", homeTimeLabel: "UK time" },
  { name: "Wales", timeZone: "Europe/London", homeTimeLabel: "UK time" },
  { name: "Tonga", nickname: "ʻIkale Tahi", timeZone: "Pacific/Tongatapu", homeTimeLabel: "Tonga time" },
  { name: "Zimbabwe", nickname: "Sables", timeZone: "Africa/Harare", homeTimeLabel: "Zimbabwe time" },
];

export const teamSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

const CITY_COORDS: Record<string, [number, number]> = {
  sydney: [-33.87, 151.21],
  perth: [-31.95, 115.86],
  melbourne: [-37.81, 144.96],
  brisbane: [-27.47, 153.03],
  adelaide: [-34.93, 138.6],
  newcastle: [-32.93, 151.78],
  townsville: [-19.26, 146.82],
};

function distanceKm(a: string, b: string) {
  const [la1, lo1] = CITY_COORDS[a];
  const [la2, lo2] = CITY_COORDS[b];
  const r = Math.PI / 180;
  const h =
    Math.sin(((la2 - la1) * r) / 2) ** 2 +
    Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin(((lo2 - lo1) * r) / 2) ** 2;
  return Math.round((2 * 6371 * Math.asin(Math.sqrt(h))) / 50) * 50;
}

/** Kick-off converted to the team's home time zone, e.g. "Sun 05:45". */
export function homeKickOff(startIso: string, timeZone: string) {
  const d = new Date(startIso);
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("weekday")} ${get("hour")}:${get("minute")}`;
}

export type RouteMatch = PoolMatch & { opponent: string };
export type Leg = { fromCity: string; toCity: string; km: number; note: string };
export type KnockoutPath = { finish: string; r16: KnockoutMatch; qf?: KnockoutMatch };

export type TeamRoute = TeamInfo & {
  slug: string;
  pool: string;
  title: string; // "the All Blacks" / "Ireland"
  matches: RouteMatch[];
  legs: Leg[];
  knockout: KnockoutPath[];
  cities: string[];
};

function legNote(km: number) {
  if (km <= 300) return `About ${km} km — easy by train or road.`;
  const hours = Math.round((km / 780 + 0.5) * 2) / 2;
  return `About ${km.toLocaleString("en-GB")} km — roughly ${hours} hours' flying. Book domestic flights early.`;
}

function buildRoute(info: TeamInfo): TeamRoute {
  const pool = Object.entries(pools).find(([, t]) => t.includes(info.name))![0];
  const matches: RouteMatch[] = poolMatches
    .filter((m) => m.team1 === info.name || m.team2 === info.name)
    .sort((a, b) => a.startIso.localeCompare(b.startIso))
    .map((m) => ({ ...m, opponent: m.team1 === info.name ? m.team2 : m.team1 }));

  const citySlugs = matches.map((m) => getStadium(m.stadiumSlug)!.citySlug);
  const legs: Leg[] = [];
  for (let i = 1; i < citySlugs.length; i++) {
    const from = citySlugs[i - 1];
    const to = citySlugs[i];
    if (from === to) continue;
    const km = distanceKm(from, to);
    legs.push({ fromCity: getCity(from)!.name, toCity: getCity(to)!.name, km, note: legNote(km) });
  }

  const knockout: KnockoutPath[] = (["1st", "2nd"] as const).map((pos) => {
    const slot = `${pos} Pool ${pool}`;
    const r16 = roundOf16.find((k) => k.home === slot || k.away === slot)!;
    const n = Number(r16.id.split("-")[1]);
    const qf = quarterFinals.find((q) => q.fromR16.includes(n));
    return { finish: pos === "1st" ? "If they win the pool" : "If they finish second", r16, qf };
  });

  return {
    ...info,
    slug: teamSlug(info.name),
    pool,
    title: info.nickname ? `the ${info.nickname}` : info.name,
    matches,
    legs,
    knockout,
    cities: [...new Set(citySlugs)],
  };
}

export const teamRoutes: TeamRoute[] = teamInfo.map(buildRoute);
export const getTeamRoute = (slug: string) => teamRoutes.find((t) => t.slug === slug);

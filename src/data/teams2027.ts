// =====================================================
// T-RAZ — WORLD CUP 2027 TEAMS & ROUTES
//
// Pools: official draw, Sydney, 3 December 2025.
// Fixtures: official schedule released 3 February 2026,
// as reported by SA media (see `sources`). Add a team's
// route only once every match has been checked.
// =====================================================

import type { Source } from "./worldCup2027";

export type Fixture = {
  stage: string;
  opponent: string;
  date: string; // e.g. "Sunday 3 October 2027"
  stadiumSlug: string;
  localKickOff: string;
  homeKickOff: string; // kick-off in the team's home time zone
  startIso: string; // local kick-off with UTC offset, for Google
};

export type Leg = { from: string; to: string; note: string };

export type TeamRoute = {
  slug: string;
  name: string;
  nickname: string;
  pool: string;
  homeTimeLabel: string;
  intro: string;
  fixtures: Fixture[];
  legs: Leg[];
  knockoutNote: string;
  sources: Source[];
};

export const pools: Record<string, string[]> = {
  A: ["New Zealand", "Australia", "Chile", "Hong Kong China"],
  B: ["South Africa", "Italy", "Georgia", "Romania"],
  C: ["Argentina", "Fiji", "Spain", "Canada"],
  D: ["Ireland", "Scotland", "Uruguay", "Portugal"],
  E: ["France", "Japan", "USA", "Samoa"],
  F: ["England", "Wales", "Tonga", "Zimbabwe"],
};

export const poolSource: Source = {
  label: "Springboks — pool locked in for RWC defence in Australia",
  url: "https://springboks.rugby/news-features/articles/2025/12/03/boks-pool-locked-in-for-rwc-defence-in-australia",
};

export const teamRoutes: TeamRoute[] = [
  {
    slug: "south-africa",
    name: "South Africa",
    nickname: "Springboks",
    pool: "B",
    homeTimeLabel: "SA time",
    intro:
      "The back-to-back champions start their title defence in Adelaide, then cross the country to Brisbane and Perth. Three Sunday pool matches, three different cities.",
    fixtures: [
      {
        stage: "Pool B",
        opponent: "Italy",
        date: "Sunday 3 October 2027",
        startIso: "2027-10-03T14:15:00+10:30",
        stadiumSlug: "adelaide-oval",
        localKickOff: "14:15",
        homeKickOff: "05:45",
      },
      {
        stage: "Pool B",
        opponent: "Georgia",
        date: "Sunday 10 October 2027",
        startIso: "2027-10-10T16:45:00+10:00",
        stadiumSlug: "brisbane-stadium",
        localKickOff: "16:45",
        homeKickOff: "08:45",
      },
      {
        stage: "Pool B",
        opponent: "Romania",
        date: "Sunday 17 October 2027",
        startIso: "2027-10-17T19:15:00+08:00",
        stadiumSlug: "perth-stadium",
        localKickOff: "19:15",
        homeKickOff: "13:15",
      },
      {
        stage: "Round of 16 (if they win Pool B)",
        opponent: "Best third-placed team from Pool D, E or F",
        date: "Saturday 23 October 2027",
        startIso: "2027-10-23T18:45:00+08:00",
        stadiumSlug: "perth-stadium",
        localKickOff: "18:45",
        homeKickOff: "12:45",
      },
    ],
    legs: [
      {
        from: "Johannesburg / Cape Town",
        to: "Adelaide",
        note: "No direct flights: most routes connect via Perth, Sydney, Melbourne or a Middle East / Asian hub. Perth is the shortest hop from South Africa.",
      },
      {
        from: "Adelaide",
        to: "Brisbane",
        note: "Domestic flight of roughly 3 hours. A week between matches — time for the Gold Coast or Sunshine Coast.",
      },
      {
        from: "Brisbane",
        to: "Perth",
        note: "The longest leg: roughly 5.5 hours, crossing two time zones. Perth then hosts both the Romania match and a Pool B winner's Round of 16.",
      },
    ],
    knockoutNote:
      "Win Pool B and the Boks stay in Perth for the Round of 16. If they finish second, their Round of 16 is also in Perth, on Sunday 24 October, against the Pool F winner. Quarter-finals are on 30–31 October, semi-finals on 5–6 November and the Final at Stadium Australia, Sydney, on 13 November.",
    sources: [
      {
        label: "SuperSport — Boks to kick off RWC 2027 campaign in Adelaide",
        url: "https://mobi.supersport.com/rugby/news/d94c1cd8-cba7-4940-8452-0ef210230bd4/boks-to-kick-off-rwc-2027-campaign-in-adelaide",
      },
      {
        label: "The Citizen — all fixtures, venues and kick-off times",
        url: "https://www.citizen.co.za/sport/rugby/rugby-world-cup-2027-fixtures-venues-kick-off-times-confirmed",
      },
      {
        label: "Rugby World Cup — Pool F Winner v Pool B Runner-Up",
        url: "https://www.rugbyworldcup.com/2027/en/match/21b146e3-fa40-43b2-adca-656e0436fa5e",
      },
    ],
  },
];

export const getTeamRoute = (slug: string) => teamRoutes.find((t) => t.slug === slug);
export const teamSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

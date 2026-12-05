// =====================================================
// T-RAZ — WORLD CUP 2027 TICKETS & OFFICIAL PACKAGES
//
// Source: World Rugby announcements (copied exactly):
//  - Official Travel Agents, 19 November 2025
//  - Official Hospitality Agents, 4 November 2026
// Tickets: sold only via tickets.rugbyworldcup.com
// (Ticketmaster is the official ticketing service provider).
// Tickets bought from unauthorised platforms will be cancelled.
//
// referralUrl: fill in when a referral/affiliate deal is agreed
// with an agent. Until then the button links to the official
// Rugby World Cup Experiences directory.
// =====================================================

import type { Source } from "./worldCup2027";

export const officialTicketsUrl = "https://tickets.rugbyworldcup.com";
export const experiencesUrl = "https://experiences.rugbyworldcup.com";

export type Agent = { name: string; referralUrl?: string };
export type AgentRegion = { region: string; agents: Agent[] };

export const travelAgentRegions: AgentRegion[] = [
  { region: "South Africa", agents: [{ name: "Edusport" }, { name: "Rennies BCD" }, { name: "SA Rugby Travel" }] },
  { region: "New Zealand", agents: [{ name: "All Blacks Travel & Hospitality" }] },
  { region: "Australia", agents: [{ name: "Events Travel" }, { name: "Sportsnet" }] },
  {
    region: "United Kingdom",
    agents: [{ name: "Gullivers Sport Travel UK" }, { name: "England Rugby Travel" }, { name: "Scotland Rugby Travel" }],
  },
  { region: "Ireland", agents: [{ name: "Killester Travel" }] },
  { region: "European Union (excl. Ireland)", agents: [{ name: "Couleur Rugby" }] },
  { region: "South America", agents: [{ name: "Tower Travel" }] },
  { region: "Japan", agents: [{ name: "JTB Japan" }] },
  { region: "Rest of the World", agents: [{ name: "Southern World" }, { name: "Dream Set Go" }] },
];

export const hospitalityAgents: Agent[] = [
  { name: "VenuesLive" },
  { name: "AT Events" },
  { name: "Sports & Entertainment Ltd (SEL)" },
  { name: "MatchPoint Hospitality" },
  { name: "Global Sports" },
  { name: "JTB Corp. (exclusive agent in Japan)" },
  { name: "Sodexo Live!" },
  { name: "Pitch Experiences" },
  { name: "Fanatics Sports" },
  { name: "ES Sport" },
];

// Which official travel-agent region serves each team's home fans.
const EU = ["France", "Italy", "Spain", "Portugal", "Romania"];
const UK = ["England", "Scotland", "Wales"];
const SOUTH_AMERICA = ["Argentina", "Chile", "Uruguay"];

export function agentRegionForTeam(team: string): AgentRegion {
  const name =
    team === "South Africa" ? "South Africa"
    : team === "New Zealand" ? "New Zealand"
    : team === "Australia" ? "Australia"
    : team === "Ireland" ? "Ireland"
    : team === "Japan" ? "Japan"
    : UK.includes(team) ? "United Kingdom"
    : EU.includes(team) ? "European Union (excl. Ireland)"
    : SOUTH_AMERICA.includes(team) ? "South America"
    : "Rest of the World";
  return travelAgentRegions.find((r) => r.region === name)!;
}

export const ticketSources: Source[] = [
  {
    label: "World Rugby — Official Travel Agents appointed",
    url: "https://www.world.rugby/news/1018795/official-travel-agents-appointed-for-mens-rugby-world-cup-australia-2027",
  },
  {
    label: "World Rugby — Official Hospitality Agents appointed",
    url: "https://www.world.rugby/news/1048979/official-hospitality-agents-appointed-for-mens-rugby-world-cup-australia-2027",
  },
  {
    label: "World Rugby — ticketing programme (official channels only)",
    url: "https://www.world.rugby/news/1002155/mens-rugby-world-cup-2027-ticketing-programme-unveiled-a-new-era-of-openness-and-inclusivity",
  },
];

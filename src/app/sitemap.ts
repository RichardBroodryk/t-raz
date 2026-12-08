import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { cities, stadiums } from "@/data/worldCup2027";
import { teamRoutes } from "@/data/teams2027";
import { sevensStops } from "@/data/sevens2026_27";
import { venues } from "@/data/venues";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/world-cup-2027/",
    "/world-cup-2027/teams/",
    "/world-cup-2027/tickets/",
    "/about/",
    "/sevens/",
    "/venues/",
    "/six-nations-2027/",
    "/domestic/",
    "/urc/",
    "/champions-cup/",
    "/premiership/",
    "/top-14/",
    "/super-rugby/",
    "/rugby-championship-2027/",
    "/women/",
    "/challenge-cup/",
    "/league-one/",
    ...venues.map((v) => `/venues/${v.slug}/`),
    ...sevensStops.map((s) => `/sevens/${s.slug}/`),
    ...teamRoutes.map((t) => `/teams/${t.slug}/`),
    ...cities.map((c) => `/cities/${c.slug}/`),
    ...stadiums.map((s) => `/stadiums/${s.slug}/`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}

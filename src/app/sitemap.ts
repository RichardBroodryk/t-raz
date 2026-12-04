import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { cities, stadiums } from "@/data/worldCup2027";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/world-cup-2027/",
    "/about/",
    ...cities.map((c) => `/cities/${c.slug}/`),
    ...stadiums.map((s) => `/stadiums/${s.slug}/`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}

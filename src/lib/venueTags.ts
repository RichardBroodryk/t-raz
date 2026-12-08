import { menFixtures, womenFixtures } from "@/data/sixNations2027";
import { tests2027 } from "@/data/tests2027";
import { urc, championsCup, premiership, top14, superRugby, challengeCup, leagueOne } from "@/data/domestic2026_27";

// Which competitions use a stadium — shown on the venue page and Venues A–Z.
export function competitionsAt(slug: string) {
  const tags: { label: string; href: string }[] = [];
  if (menFixtures.some((f) => f.venueSlug === slug)) tags.push({ label: "Six Nations 2027", href: "/six-nations-2027/" });
  if (womenFixtures.some((f) => f.venueSlug === slug)) tags.push({ label: "Women's Six Nations 2027", href: "/six-nations-2027/#women" });
  if (tests2027.some((t) => t.venueSlug === slug)) tags.push({ label: "Tests 2027", href: "/rugby-championship-2027/" });
  if (urc.clubs.some((c) => c.venueSlug === slug)) tags.push({ label: "URC", href: "/urc/" });
  if (premiership.clubs.some((c) => c.venueSlug === slug)) tags.push({ label: "Premiership", href: "/premiership/" });
  if (premiership.finalVenueSlug === slug) tags.push({ label: "Premiership final 2027", href: "/premiership/" });
  if (superRugby.clubs.some((c) => c.venueSlug === slug)) tags.push({ label: "Super Rugby Pacific", href: "/super-rugby/" });
  if (top14.clubs.some((c) => c.venueSlug === slug)) tags.push({ label: "Top 14", href: "/top-14/" });
  if (top14.semiVenueSlug === slug) tags.push({ label: "Top 14 semi-finals 2027", href: "/top-14/" });
  if (top14.finalVenueSlug === slug) tags.push({ label: "Top 14 final 2027", href: "/top-14/" });
  if (Object.values(championsCup.clubs).flat().some((c) => c.venueSlug === slug)) tags.push({ label: "Champions Cup", href: "/champions-cup/" });
  if (challengeCup.clubs.some((c) => c.venueSlug === slug)) tags.push({ label: "Challenge Cup", href: "/challenge-cup/" });
  if (leagueOne.clubs.some((c) => c.venueSlug === slug)) tags.push({ label: "League One", href: "/league-one/" });
  if (championsCup.rounds.some((r) => r.venueSlug === slug)) tags.push({ label: "Champions Cup final 2027", href: "/champions-cup/" });
  if (challengeCup.rounds.some((r) => r.venueSlug === slug)) tags.push({ label: "Challenge Cup final 2027", href: "/challenge-cup/" });
  return tags;
}

export function clubsAt(slug: string) {
  const all = [...urc.clubs, ...premiership.clubs, ...top14.clubs, ...superRugby.clubs, ...challengeCup.clubs, ...leagueOne.clubs, ...Object.values(championsCup.clubs).flat()];
  return Array.from(new Map(all.filter((c) => c.venueSlug === slug).map((c) => [c.name, c])).values());
}

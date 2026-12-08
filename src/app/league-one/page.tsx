import type { Metadata } from "next";
import { leagueOne } from "@/data/domestic2026_27";
import LeaguePage from "@/components/LeaguePage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/league-one/" },
  title: "Japan Rugby League One 2026/27 travel guide — teams, stadiums, how to get there",
  description:
    "Japan Rugby League One 2026/27 fan travel guide: the 12 Division 1 teams, where they play, stadium guides for Kobe, Tokyo's National Stadium and Kumagaya, and the final on 6 June 2027.",
  openGraph: {
    siteName: `${site.name} — ${site.longName}`,
    type: "website",
    images: [{ url: "/brand/og-domestic.png", width: 1200, height: 630, alt: "T-RAZ Domestic travel guide" }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/og-domestic.png"] },
};

export default function LeagueOnePage() {
  return (
    <LeaguePage
      title="Japan Rugby League One: the away-day guide"
      eyebrow="Domestic · Japan · 2026/27"
      lead="Twelve teams and many of the world's best players — where they play, how to get there and where to stay."
      dates={leagueOne.dates}
      format={leagueOne.format}
      fixturesUrl={leagueOne.fixturesUrl}
      fixturesLabel="Official League One fixtures"
      clubs={leagueOne.clubs}
    />
  );
}

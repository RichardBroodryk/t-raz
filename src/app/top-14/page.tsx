import type { Metadata } from "next";
import { top14 } from "@/data/domestic2026_27";
import LeaguePage from "@/components/LeaguePage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/top-14/" },
  title: "Top 14 2026/27 travel guide — every club's stadium, how to get there",
  description: "Top 14 2026/27 fan travel guide: all 14 French clubs, their stadiums, how to get there by tram, metro and bus, where to stay, and the play-offs in Bordeaux and Paris.",
  openGraph: {
    siteName: `${site.name} — ${site.longName}`,
    type: "website",
    images: [{ url: "/brand/og-domestic.png", width: 1200, height: 630, alt: "T-RAZ Domestic travel guide" }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/og-domestic.png"] },
};

export default function Top14Page() {
  return (
    <LeaguePage
      title="Top 14: the away-day guide"
      eyebrow="Domestic · France · 2026/27"
      lead="Fourteen clubs from Toulon to Vannes — every ground, how to get there and where to stay."
      dates={top14.dates}
      format={top14.format}
      fixturesUrl={top14.fixturesUrl}
      fixturesLabel="Official Top 14 fixtures (LNR)"
      clubs={top14.clubs}
      finalVenueSlug={top14.finalVenueSlug}
      finalLabel="Final: Stade de France"
      extra={[{ label: "Semi-finals", venueSlug: top14.semiVenueSlug }]}
    />
  );
}

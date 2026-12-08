import type { Metadata } from "next";
import { premiership } from "@/data/domestic2026_27";
import LeaguePage from "@/components/LeaguePage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/premiership/" },
  title: "Premiership 2026/27 travel guide — every club's stadium, how to get there",
  description: "Gallagher PREM 2026/27 fan travel guide: all 10 clubs, their stadiums, how to get there by train and bus, where to stay, and the final at Twickenham.",
  openGraph: {
    siteName: `${site.name} — ${site.longName}`,
    type: "website",
    images: [{ url: "/brand/og-domestic.png", width: 1200, height: 630, alt: "T-RAZ Domestic travel guide" }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/og-domestic.png"] },
};

export default function PremiershipPage() {
  return (
    <LeaguePage
      title="Gallagher PREM: the away-day guide"
      eyebrow="Domestic · England · 2026/27"
      lead="Ten clubs from Bath to Newcastle — every ground, how to get there and where to stay."
      dates={premiership.dates}
      format={premiership.format}
      fixturesUrl={premiership.fixturesUrl}
      fixturesLabel="Official PREM fixtures"
      clubs={premiership.clubs}
      finalVenueSlug={premiership.finalVenueSlug}
      finalLabel="Final: Twickenham, 19 June 2027"
    />
  );
}

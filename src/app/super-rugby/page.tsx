import type { Metadata } from "next";
import { superRugby } from "@/data/domestic2026_27";
import LeaguePage from "@/components/LeaguePage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/super-rugby/" },
  title: "Super Rugby Pacific 2027 travel guide — every team's stadium, how to get there",
  description: "Super Rugby Pacific 2027 fan travel guide: all 10 teams in New Zealand, Australia and Fiji, their stadiums, how to get there and where to stay.",
  openGraph: {
    siteName: `${site.name} — ${site.longName}`,
    type: "website",
    images: [{ url: "/brand/og-domestic.png", width: 1200, height: 630, alt: "T-RAZ Domestic travel guide" }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/og-domestic.png"] },
};

export default function SuperRugbyPage() {
  return (
    <LeaguePage
      title="Super Rugby Pacific: the away-day guide"
      eyebrow="Domestic · New Zealand, Australia & Fiji · 2027"
      lead="Ten teams from Auckland to Perth and Suva — every ground, how to get there and where to stay."
      dates={superRugby.dates}
      format={superRugby.format}
      fixturesUrl={superRugby.fixturesUrl}
      fixturesLabel="Official Super Rugby fixtures"
      clubs={superRugby.clubs}
      extra={[{ label: "Super Round", venueSlug: "one-nz-stadium" }]}
    />
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { menu } from "@/lib/menu";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/domestic/" },
  title: "Club rugby travel guides — URC, Champions Cup, Premiership, Top 14",
  description:
    "T-RAZ Domestic: fan travel guides to the club competitions with an international following — URC, Investec Champions Cup, EPCR Challenge Cup, Premiership, Top 14, Super Rugby Pacific and Japan League One.",
  openGraph: {
    siteName: `${site.name} — ${site.longName}`,
    type: "website",
    images: [{ url: "/brand/og-domestic.png", width: 1200, height: 630, alt: "T-RAZ Domestic travel guide" }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/og-domestic.png"] },
};

export default function DomesticPage() {
  const items = menu.find((m) => m.label === "Domestic")?.items ?? [];
  return (
    <>
      <section className="hero compact centered">
        <div className="container">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="section-logo" src="/brand/traz-domestic-logo.webp" alt="T-RAZ Domestic travel guide" width={260} height={260} />
          <span className="eyebrow">Club rugby</span>
          <h1>Follow your club on the road</h1>
          <p className="lead">
            Away-day guides to the club competitions fans travel for: every
            stadium, how to get there and where to stay.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="grid">
            {items.map((i) =>
              i.href && i.href !== "/domestic/" ? (
                <Link key={i.label} className="card" href={i.href}>
                  <div className="meta">Live now</div>
                  <h3>{i.label}</h3>
                  {i.note && <p>{i.note}</p>}
                  <div className="more">Open guide →</div>
                </Link>
              ) : i.href ? null : (
                <div key={i.label} className="card">
                  <div className="meta">Coming soon</div>
                  <h3>{i.label}</h3>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </>
  );
}

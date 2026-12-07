import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  verification: {
    // Google Search Console ownership check (public by design)
    google: "k-Z0Kwy_ZWlCz8LYXCGkL3K2f4rROpWhaXGPMcX7EHc",
  },
  openGraph: {
    siteName: `${site.name} — ${site.longName}`,
    type: "website",
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#030f40",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: `${site.name} — ${site.longName}`,
            alternateName: site.name,
            url: `${site.url}/`,
            description: site.description,
            inLanguage: "en",
          }}
        />
        <header className="site-header">
          <div className="container">
            <Link href="/" className="brand" aria-label="T-RAZ home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/traz-mark.webp" alt="" width={76} height={38} className="brand-logo" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/traz-wordmark.webp" alt="T-RAZ" width={120} height={20} className="brand-word" />
              <span className="brand-sub">{site.longName}</span>
            </Link>
            <nav className="nav" aria-label="Main">
              <Link href="/world-cup-2027/">World Cup<span className="hide-sm"> 2027</span></Link>
              <Link href="/#cities">Cities</Link>
              <Link href="/sevens/">Sevens</Link>
              <Link href="/world-cup-2027/tickets/">Tickets</Link>
              <Link href="/about/">About</Link>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        {/* Travelpayouts Drive: turns partner links (Booking.com, GetYourGuide…)
            into T-RAZ affiliate links. Same file as the dashboard snippet. */}
        <Script
          id="travelpayouts-drive"
          src="https://emrldtp.com/NjExODM2.js?t=611836"
          strategy="afterInteractive"
          data-cmp-ab="2"
        />

        <footer className="site-footer">
          <div className="container footer-grid">
            <div>
              <h4>T-RAZ</h4>
              <p>{site.tagline}</p>
              <p>
                A sister site of <a href={site.razUrl}>Rugby Anthem Zone</a>.
              </p>
            </div>
            <div>
              <h4>Independent guide</h4>
              <p>
                T-RAZ is an independent fan travel guide. It is not affiliated
                with, or endorsed by, World Rugby, Rugby World Cup Limited or any
                union or competition.
              </p>
            </div>
            <div>
              <h4>Good to know</h4>
              <p>
                <Link href="/about/">About, privacy &amp; affiliate links</Link>
              </p>
              <p>© {new Date().getFullYear()} Rugby Anthem Zone</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

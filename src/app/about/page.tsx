import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/about/" },
  title: "About T-RAZ, privacy & affiliate links",
  description: "Who makes T-RAZ, how the guide is funded, and how we handle your privacy.",
};

export default function AboutPage() {
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <span className="eyebrow">{site.longName}</span>
          <h1>About T-RAZ</h1>
          <p className="tagline">{site.tagline}</p>
        </div>
      </section>
      <section>
        <div className="container prose">
          <h2>What T-RAZ is</h2>
          <p>
            T-RAZ is a free travel guide for rugby fans: where to stay, eat,
            drink and explore in the cities that host international and domestic
            rugby. It is the sister site of{" "}
            <a href={site.razUrl}>Rugby Anthem Zone</a>.
          </p>

          <h2>Independent</h2>
          <p>
            T-RAZ is an independent fan guide. It is not affiliated with, or
            endorsed by, World Rugby, Rugby World Cup Limited, any national
            union, competition, team, stadium or city. Event names are used
            only to describe the events the guide covers. For official match
            information and tickets, always use the official tournament
            channels.
          </p>

          <h2>How the guide stays free</h2>
          <p>
            Some booking links (for example hotels, tours and flights) are
            affiliate links. If you book through them, T-RAZ may earn a small
            commission at no extra cost to you. This never changes what we
            recommend. The affiliate networks we work with or have applied to
            include Travelpayouts, Stay22, GetYourGuide, Impact and Awin.
          </p>

          <h2>Privacy</h2>
          <p>
            T-RAZ does not ask you to create an account and does not collect
            personal information such as your name or email.
          </p>
          <p>
            To earn commission, T-RAZ uses the affiliate networks Travelpayouts
            and Stay22. Their scripts recognise links to booking partners (for
            example hotels and tours) and may use cookies or similar technology
            so that a booking can be credited to T-RAZ. When you follow a link to a
            booking partner, that partner&apos;s own privacy policy applies.
          </p>

          <h2>Credits</h2>
          <p>
            Photos: Wikimedia Commons contributors, credited on each page.
            Flags: <a href="https://github.com/lipis/flag-icons" target="_blank" rel="noopener">flag-icons</a>{" "}
            (MIT licence) and{" "}
            <a href="https://github.com/jdecked/twemoji" target="_blank" rel="noopener">Twemoji</a> flag
            emoji (CC BY 4.0, via the country-flag-emoji-polyfill font). Team
            nicknames are used descriptively. T-RAZ does not use official
            union or club emblems: the club badges are T-RAZ&apos;s own simple
            designs in each club&apos;s colours.
          </p>

          <h2>Contact</h2>
          <p>
            Questions, corrections or partnership enquiries:{" "}
            <a href="mailto:rugbyanthemzone@outlook.com">rugbyanthemzone@outlook.com</a>.
            This address is shared by T-RAZ and its sister site{" "}
            <a href={site.tcazUrl}>T-CAZ</a>.
          </p>
          <p>
            Follow us on TikTok:{" "}
            <a href={site.tiktokUrl} target="_blank" rel="noopener me">@raz69148</a>
          </p>
          <p>Site builder: RF Broodryk.</p>

          <h2>Accuracy</h2>
          <p>
            We check details carefully, but transport, opening times and venue
            arrangements change. Please confirm locally before you travel.
          </p>
        </div>
      </section>
    </>
  );
}

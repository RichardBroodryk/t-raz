import type { Metadata } from "next";
import Link from "next/link";
import {
  officialTicketsUrl,
  experiencesUrl,
  travelAgentRegions,
  hospitalityAgents,
  ticketSources,
} from "@/data/tickets2027";
import RazBanner from "@/components/RazBanner";

export const metadata: Metadata = {
  alternates: { canonical: "/world-cup-2027/tickets/" },
  title: "World Cup 2027 tickets & official travel packages — buy safely",
  description:
    "Where to buy Rugby World Cup 2027 tickets safely, plus every official travel agent and hospitality agent by country for ticket-inclusive packages.",
};

export default function TicketsPage() {
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/world-cup-2027/">World Cup 2027</Link> › Tickets &amp; packages
          </div>
          <h1>Tickets &amp; packages</h1>
          <p className="lead">
            How to get World Cup 2027 tickets without getting caught out — and
            the official agents who sell ticket + travel packages in your country.
          </p>
          <div className="btn-row">
            <a className="btn btn-gold" href={officialTicketsUrl} target="_blank" rel="noopener">
              Official ticket site
            </a>
            <a className="btn btn-ghost" href={experiencesUrl} target="_blank" rel="noopener">
              Official packages directory
            </a>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="warning-box">
            <h2>Only buy from official channels</h2>
            <p>
              World Rugby sells match tickets only through{" "}
              <a href={officialTicketsUrl} target="_blank" rel="noopener">tickets.rugbyworldcup.com</a>{" "}
              (Ticketmaster is the official ticketing provider). Tickets bought
              from unauthorised or unofficial platforms will be cancelled, and
              you may be refused entry. An official resale platform is due to
              open closer to the tournament.
            </p>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Three safe ways in</h2>
          <div className="grid">
            <div className="card">
              <div className="meta">1 · Tickets only</div>
              <h3>Official ticket site</h3>
              <p>Buy match tickets directly and book your own flights and hotels with our city guides.</p>
              <p style={{ marginTop: 12 }}>
                <a href={officialTicketsUrl} target="_blank" rel="noopener">tickets.rugbyworldcup.com →</a>
              </p>
            </div>
            <div className="card">
              <div className="meta">2 · Ticket + travel package</div>
              <h3>Official Travel Agents</h3>
              <p>Flights, hotels and match tickets together, sold by agents appointed for your country.</p>
              <p style={{ marginTop: 12 }}><a href="#travel-agents">See agents by country ↓</a></p>
            </div>
            <div className="card">
              <div className="meta">3 · Premium</div>
              <h3>Official hospitality</h3>
              <p>Premium seats, lounges, food and drinks on match day, sold by official hospitality agents.</p>
              <p style={{ marginTop: 12 }}><a href="#hospitality">See hospitality agents ↓</a></p>
            </div>
          </div>
        </div>
      </section>

      <section id="travel-agents" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Official Travel Agents by country</h2>
          <p className="section-intro">
            Only these agencies are authorised to sell ticket-inclusive travel
            packages for World Cup 2027.
          </p>
          <div className="grid">
            {travelAgentRegions.map((r) => (
              <div key={r.region} className="card">
                <div className="meta">{r.region}</div>
                <ul className="agent-list">
                  {r.agents.map((a) => (
                    <li key={a.name}>
                      <a href={a.referralUrl ?? experiencesUrl} target="_blank" rel={a.referralUrl ? "sponsored noopener" : "noopener"}>
                        {a.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="hospitality" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Official Hospitality Agents</h2>
          <div className="card">
            <ul className="agent-list two-cols">
              {hospitalityAgents.map((a) => (
                <li key={a.name}>
                  <a href={a.referralUrl ?? experiencesUrl} target="_blank" rel={a.referralUrl ? "sponsored noopener" : "noopener"}>
                    {a.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="fine">
            Agent lists as published by World Rugby; check the{" "}
            <a href={experiencesUrl} target="_blank" rel="noopener">official directory</a> for
            each agent&apos;s contact details. Some links on T-RAZ may earn a
            referral fee at no extra cost to you. Sources:{" "}
            {ticketSources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && " · "}
                <a href={s.url} target="_blank" rel="noopener">{s.label}</a>
              </span>
            ))}
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Got tickets? Plan the rest</h2>
          <div className="btn-row">
            <Link className="btn btn-navy" href="/world-cup-2027/teams/">Follow your team</Link>
            <Link className="btn btn-outline" href="/#cities">City guides</Link>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <RazBanner />
        </div>
      </section>
    </>
  );
}

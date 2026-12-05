import Link from "next/link";
import { officialTicketsUrl, experiencesUrl, agentRegionForTeam } from "@/data/tickets2027";

// Tickets box for a team page: official tickets + that country's official package agents.
export default function TicketsBox({ team }: { team: string }) {
  const region = agentRegionForTeam(team);
  return (
    <div className="tickets-box">
      <div>
        <span className="eyebrow">Tickets</span>
        <h3>Get tickets — the safe way</h3>
        <p>
          World Cup 2027 tickets are sold only through the official ticketing
          site. Tickets bought from unofficial sellers will be cancelled.
        </p>
        <div className="btn-row">
          <a className="btn btn-gold" href={officialTicketsUrl} target="_blank" rel="noopener">
            Official tickets
          </a>
          <Link className="btn btn-ghost" href="/world-cup-2027/tickets/">
            Tickets &amp; packages guide
          </Link>
        </div>
      </div>
      <div className="tickets-agents">
        <strong>Ticket + travel packages for fans from {region.region === "Rest of the World" ? "outside the listed regions" : region.region}</strong>
        <ul>
          {region.agents.map((a) => (
            <li key={a.name}>
              <a href={a.referralUrl ?? experiencesUrl} target="_blank" rel={a.referralUrl ? "sponsored noopener" : "noopener"}>
                {a.name} →
              </a>
            </li>
          ))}
        </ul>
        <span className="fine-light">Official Travel Agents appointed by World Rugby.</span>
      </div>
    </div>
  );
}

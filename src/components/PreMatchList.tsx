import type { Venue } from "@/data/worldCup2027";
import { mapsLink } from "@/lib/booking";

type Props = { venues: Venue[]; cityName: string; title?: string };

export default function PreMatchList({ venues, cityName, title = "Pre-match pubs, bars & food" }: Props) {
  if (!venues.length) return null;
  return (
    <div>
      <h2 className="section-title">{title}</h2>
      <ul className="list">
        {venues.map((v) => (
          <li key={v.name}>
            <span className="kind">{v.kind}</span>
            <strong>
              <a href={mapsLink(`${v.name}, ${cityName}, Australia`)} target="_blank" rel="noopener">
                {v.name}
              </a>
            </strong>
            <span>{v.note}</span>
          </li>
        ))}
      </ul>
      <p className="fine">
        Checked December 2026. Match days get busy and hours change — check
        with the venue before you go.
      </p>
    </div>
  );
}

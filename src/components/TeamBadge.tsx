import { nicknameFor, styleFor } from "@/data/teamStyles";

// Round flag badge (flag-icons, MIT), or a colour badge where there is no flag.
export function TeamBadge({ name, size = 30 }: { name: string; size?: number }) {
  const s = styleFor(name);
  if (!s) return null;
  if (s.flag) {
    return (
      <span className="team-badge flag" style={{ width: size, height: size }} title={name}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/flags/1x1/${s.flag}.svg`} alt="" width={size} height={size} />
      </span>
    );
  }
  return (
    <span
      className="team-badge"
      aria-hidden="true"
      title={name}
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * (s.code.length > 2 ? 0.3 : 0.38)),
        background: `linear-gradient(135deg, ${s.colors[0]} 0 55%, ${s.colors[1]} 55% 100%)`,
      }}
    >
      {s.code}
    </span>
  );
}

// Badge + name + nickname, e.g. "South Africa · Springboks".
export function TeamName({ name, women = false, nickname = true, suffix = "" }: { name: string; women?: boolean; nickname?: boolean; suffix?: string }) {
  const nick = nickname ? nicknameFor(name, women) : undefined;
  return (
    <span className="team-name">
      <TeamBadge name={name} />
      <span>
        {name}
        {suffix}
        {nick && <em className="team-nick"> · {nick}</em>}
      </span>
    </span>
  );
}

// "Home v Away" with badges.
export function Matchup({ home, away, women = false }: { home: string; away: string; women?: boolean }) {
  const suffix = women ? " Women" : "";
  return (
    <span className="matchup">
      <TeamName name={home} women={women} suffix={suffix} />
      <span className="vs">v</span>
      <TeamName name={away} women={women} suffix={suffix} />
    </span>
  );
}

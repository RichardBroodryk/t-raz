import { clubStyles } from "@/data/clubStyles";

// A club colour badge (T-RAZ's own design, not the club's logo).
export function ClubBadge({ name, size = 34 }: { name: string; size?: number }) {
  const s = clubStyles[name];
  if (!s) return null;
  const n = s.code.length;
  return (
    <span
      className="team-badge"
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * (n > 3 ? 0.22 : n > 2 ? 0.3 : 0.38)),
        letterSpacing: n > 3 ? "-0.02em" : undefined,
        background: `linear-gradient(135deg, ${s.colors[0]} 0 55%, ${s.colors[1]} 55% 100%)`,
      }}
    >
      {s.code}
    </span>
  );
}
